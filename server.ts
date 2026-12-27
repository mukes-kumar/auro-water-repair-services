import dotenv from 'dotenv';
import express, {type Request, type Response, type NextFunction} from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {fileURLToPath} from 'url';
import {z} from 'zod';
import {
  escapeHtmlAttr,
  injectHeadSeo,
  LEGACY_REDIRECTS,
  ROUTE_SEO_MANIFEST,
} from './serverSeo.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT || 3000);

// Basic in-memory rate limiter for public form endpoints
const rateBuckets = new Map<string, {count: number; resetAt: number}>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(ip, {count: 1, resetAt: now + RATE_WINDOW_MS});
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateBuckets.entries()) {
    if (value.resetAt <= now) {
      rateBuckets.delete(key);
    }
  }
}, 5 * 60 * 1000).unref();

function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

function isSafeWebhookUrl(raw: string | undefined): URL | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host === '169.254.169.254' ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

const bookingSchema = z.object({
  fullName: z.string().min(2).max(100),
  phone: z.string().min(7).max(24).regex(/^[+\d\s\-()]+$/),
  locality: z.string().min(2).max(140),
  brandModel: z.string().max(120).optional().or(z.literal('')),
  purifierType: z.enum(['RO', 'UV', 'UF', 'RO+UV', 'Other']),
  serviceCategory: z.string().min(2).max(100),
  issueDescription: z.string().min(5).max(1200),
  preferredDate: z.string().min(8).max(20),
  preferredTime: z.string().min(2).max(40),
  photoName: z.string().max(160).optional().or(z.literal('')),
  website: z.string().max(0).optional(),
});

const contactSchema = z.object({
  fullName: z.string().min(2).max(100),
  phone: z.string().min(7).max(24).regex(/^[+\d\s\-()]+$/),
  email: z.string().email().max(150).optional().or(z.literal('')),
  topic: z.string().min(2).max(80),
  message: z.string().min(10).max(1500),
  website: z.string().max(0).optional(),
});

function getBaseUrl(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured.startsWith('http') && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
  const host = (req.headers['x-forwarded-host'] as string) || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`.replace(/\/+$/, '');
}

const DUPLICATE_QUERY_KEYS = new Set(['service', 'issue', 'q', 'search', 'category', 'filter', 'page', 'sort']);

function hasDuplicateParams(query: Request['query']): boolean {
  return Object.keys(query).some((key) => DUPLICATE_QUERY_KEYS.has(key.toLowerCase()));
}

function createReferenceId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

async function forwardToWebhook(
  webhookUrl: URL,
  payload: Record<string, unknown>
): Promise<{ok: boolean; status: number}> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (process.env.BOOKING_WEBHOOK_SECRET) {
    headers.Authorization = `Bearer ${process.env.BOOKING_WEBHOOK_SECRET}`;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(webhookUrl.toString(), {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return {ok: response.ok, status: response.status};
  } finally {
    clearTimeout(timer);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({limit: '100kb'}));

  // Robots.txt — allow crawling of pages and static assets while blocking APIs and duplicate search URLs
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const robots = [
      'User-agent: *',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      'Disallow: /*?q=',
      'Disallow: /*?search=',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain').send(robots);
  });

  // Dynamic XML Sitemap containing strictly canonical, indexable URLs
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const urls = ROUTE_SEO_MANIFEST.filter((entry) => entry.indexable)
      .map((entry) => {
        const loc = escapeHtmlAttr(`${baseUrl}${entry.path}`);
        const lastmod = entry.articlePublished || today;
        return [
          '  <url>',
          `    <loc>${loc}</loc>`,
          `    <lastmod>${lastmod}</lastmod>`,
          `    <changefreq>${entry.changefreq}</changefreq>`,
          `    <priority>${entry.priority}</priority>`,
          '  </url>',
        ].join('\n');
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // API endpoints (always X-Robots-Tag: noindex, nofollow)
  app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  app.get('/api/config/status', (_req: Request, res: Response) => {
    const webhookUrl = isSafeWebhookUrl(process.env.BOOKING_WEBHOOK_URL);
    res.json({
      bookingBackendConfigured: Boolean(webhookUrl),
      mode: webhookUrl ? 'live' : 'demo',
    });
  });

  app.post('/api/bookings', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests from this connection. Please wait a few minutes or message us on WhatsApp.',
      });
      return;
    }

    const parsed = bookingSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted booking fields and try again.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      res.status(400).json({ok: false, code: 'VALIDATION_ERROR', message: 'Unable to process request.'});
      return;
    }

    const cleanBooking = {
      type: 'water_purifier_booking',
      referenceId: createReferenceId('AURO'),
      receivedAt: new Date().toISOString(),
      fullName: sanitizeText(data.fullName),
      phone: sanitizeText(data.phone),
      locality: sanitizeText(data.locality),
      brandModel: sanitizeText(data.brandModel || ''),
      purifierType: data.purifierType,
      serviceCategory: sanitizeText(data.serviceCategory),
      issueDescription: sanitizeText(data.issueDescription),
      preferredDate: sanitizeText(data.preferredDate),
      preferredTime: sanitizeText(data.preferredTime),
      photoName: sanitizeText(data.photoName || ''),
    };

    const webhookUrl = isSafeWebhookUrl(process.env.BOOKING_WEBHOOK_URL);
    if (!webhookUrl) {
      res.status(200).json({
        ok: false,
        demo: true,
        code: 'BACKEND_NOT_CONFIGURED',
        referenceId: cleanBooking.referenceId,
        message:
          'Demo mode: no live booking backend is connected yet. Please tap Send via WhatsApp below to send your enquiry directly.',
      });
      return;
    }

    try {
      const upstream = await forwardToWebhook(webhookUrl, cleanBooking);
      if (!upstream.ok) {
        res.status(502).json({
          ok: false,
          code: 'DELIVERY_FAILED',
          message:
            'We could not reach the booking server right now. Please send your request via WhatsApp or call us directly.',
        });
        return;
      }
      res.status(201).json({
        ok: true,
        demo: false,
        referenceId: cleanBooking.referenceId,
        message: 'Your service request has been received. Our team will contact you to confirm the visit window.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        code: 'DELIVERY_FAILED',
        message:
          'Connection timed out while submitting your booking. Please use WhatsApp or call us so we can schedule your visit.',
      });
    }
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many messages sent recently. Please try again later or reach us on WhatsApp.',
      });
      return;
    }

    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please complete all required fields with valid information.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      res.status(400).json({ok: false, code: 'VALIDATION_ERROR', message: 'Unable to process request.'});
      return;
    }

    const cleanMessage = {
      type: 'contact_enquiry',
      referenceId: createReferenceId('MSG'),
      receivedAt: new Date().toISOString(),
      fullName: sanitizeText(data.fullName),
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email || ''),
      topic: sanitizeText(data.topic),
      message: sanitizeText(data.message),
    };

    const webhookUrl = isSafeWebhookUrl(process.env.BOOKING_WEBHOOK_URL);
    if (!webhookUrl) {
      res.status(200).json({
        ok: false,
        demo: true,
        code: 'BACKEND_NOT_CONFIGURED',
        referenceId: cleanMessage.referenceId,
        message:
          'Demo mode: the contact form backend is not connected yet. Please continue on WhatsApp so your message is delivered.',
      });
      return;
    }

    try {
      const upstream = await forwardToWebhook(webhookUrl, cleanMessage);
      if (!upstream.ok) {
        res.status(502).json({
          ok: false,
          code: 'DELIVERY_FAILED',
          message: 'We could not deliver your message right now. Please message us on WhatsApp instead.',
        });
        return;
      }
      res.status(201).json({
        ok: true,
        demo: false,
        referenceId: cleanMessage.referenceId,
        message: 'Thank you for reaching out. We have received your message and will reply shortly.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        code: 'DELIVERY_FAILED',
        message: 'Network error while sending your message. Please try WhatsApp for an immediate reply.',
      });
    }
  });

  // 301 Permanent Redirects for replaced legacy URLs + trailing slash normalization
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    if (req.path.startsWith('/api/') || req.path.startsWith('/@') || /\.[a-zA-Z0-9]+$/.test(req.path)) {
      next();
      return;
    }
    const lowerPath = req.path.toLowerCase();
    const normalized = lowerPath.length > 1 ? lowerPath.replace(/\/+$/, '') : lowerPath;

    if (LEGACY_REDIRECTS[normalized]) {
      const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
      res.redirect(301, `${LEGACY_REDIRECTS[normalized]}${qs}`);
      return;
    }

    const cleanCanonical =
      req.path.length > 1 ? req.path.replace(/\/+$/, '').toLowerCase() : req.path.toLowerCase();
    if (req.path !== cleanCanonical) {
      const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
      res.redirect(301, `${cleanCanonical}${qs}`);
      return;
    }
    next();
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ok: false, message: 'Endpoint not found.'});
        return;
      }
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, template);
        const {html, statusCode, robots} = injectHeadSeo(
          transformed,
          getBaseUrl(req),
          req.path,
          hasDuplicateParams(req.query)
        );
        if (robots.includes('noindex')) {
          res.setHeader('X-Robots-Tag', robots);
        }
        res.status(statusCode).type('text/html').send(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        res.status(500).send('Internal server error.');
      }
    });
  } else {
    const distDir = path.resolve(__dirname, '.');
    app.use(express.static(distDir, {index: false, maxAge: '7d'}));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ok: false, message: 'Endpoint not found.'});
        return;
      }
      const indexHtml = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtml)) {
        res.status(404).send('Build output not found.');
        return;
      }
      const template = fs.readFileSync(indexHtml, 'utf-8');
      const {html, statusCode, robots} = injectHeadSeo(
        template,
        getBaseUrl(req),
        req.path,
        hasDuplicateParams(req.query)
      );
      if (robots.includes('noindex')) {
        res.setHeader('X-Robots-Tag', robots);
      }
      res.status(statusCode).type('text/html').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Auro Water Purifier Services server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
