import {siteConfig} from '../config/siteConfig';

export function buildTelUrl(): string {
  const digits = siteConfig.contact.phoneE164.replace(/[^\d+]/g, '');
  return `tel:${digits}`;
}

export function buildMailtoUrl(subject?: string): string | null {
  if (!siteConfig.contact.email) return null;
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${siteConfig.contact.email}${query}`;
}

export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppMessage(details: {
  serviceCategory?: string;
  purifierType?: string;
  brandModel?: string;
  locality?: string;
  preferredDate?: string;
  preferredTime?: string;
  fullName?: string;
  phone?: string;
  issueDescription?: string;
  photoName?: string;
  referenceId?: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName}, I would like to book a water purifier service.`,
    details.referenceId ? `Reference: ${details.referenceId}` : '',
    details.serviceCategory ? `Service: ${details.serviceCategory}` : '',
    details.purifierType ? `Purifier Type: ${details.purifierType}` : '',
    details.brandModel ? `Brand / Model: ${details.brandModel}` : '',
    details.locality ? `City / Locality: ${details.locality}` : '',
    details.preferredDate ? `Preferred Date: ${details.preferredDate}` : '',
    details.preferredTime ? `Preferred Time: ${details.preferredTime}` : '',
    details.fullName ? `Name: ${details.fullName}` : '',
    details.phone ? `Mobile: ${details.phone}` : '',
    details.issueDescription ? `Issue: ${details.issueDescription}` : '',
    details.photoName ? `Photo selected: ${details.photoName} (I can attach it here in chat)` : '',
  ].filter(Boolean);

  return lines.join('\n');
}

export function isSafeExternalUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
