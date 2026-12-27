import {Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {buildMailtoUrl, buildTelUrl, buildWhatsAppUrl, isSafeExternalUrl} from '../utils/links';
import {LogoMark} from './LogoMark';

export function Footer() {
  const year = new Date().getFullYear();
  const mailtoUrl = buildMailtoUrl('Enquiry for Auro Water Purifier Services');
  const whatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I have a question about RO water purifier repair or servicing.`
  );

  const socialEntries = [
    {label: 'Facebook', href: siteConfig.socialLinks.facebook},
    {label: 'Instagram', href: siteConfig.socialLinks.instagram},
    {label: 'YouTube', href: siteConfig.socialLinks.youtube},
    {label: 'Google Business', href: siteConfig.socialLinks.googleBusiness},
  ].filter((item) => item.href && isSafeExternalUrl(item.href));

  return (
    <footer className="border-t border-[#15314b] bg-[#051320] text-[#b0c8d9]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex">
              <LogoMark inverted />
            </Link>
            <p className="mt-1.5 text-xs font-medium text-[#67e8f9]">{siteConfig.brandTagline}</p>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#92aec3]">
              Independent repair, routine servicing, filter replacement, membrane inspection, leakage checks, and
              installation for domestic and office water purifiers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildTelUrl()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#22d3ee] px-4 text-sm font-semibold text-[#051320] transition-colors hover:bg-[#67e8f9] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#224768] px-4 text-sm font-semibold text-white transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Water Purifier Services</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <Link to={service.slug} className="text-[#92aec3] transition-colors hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/services" className="text-[#92aec3] transition-colors hover:text-white">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#92aec3] transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="text-[#92aec3] transition-colors hover:text-white">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-[#92aec3] transition-colors hover:text-white">
                  Blog &amp; Guides
                </Link>
              </li>
              <li>
                <Link to="/book-service" className="text-[#92aec3] transition-colors hover:text-white">
                  Book a Service
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#92aec3] transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Contact &amp; Coverage</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#92aec3]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" aria-hidden="true" />
                <span>
                  <a href={buildTelUrl()} className="tabular-nums text-white hover:underline">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  {!siteConfig.contact.isConfigured && (
                    <span className="block text-xs text-[#7393ac]">Placeholder — update in siteConfig.ts</span>
                  )}
                </span>
              </li>
              {mailtoUrl && (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" aria-hidden="true" />
                  <a href={mailtoUrl} className="hover:text-white hover:underline">
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" aria-hidden="true" />
                <span>
                  {siteConfig.contact.addressLine
                    ? `${siteConfig.contact.addressLine}${siteConfig.contact.cityStatePin ? `, ${siteConfig.contact.cityStatePin}` : ''}`
                    : 'Verified address & hours configurable in siteConfig.ts'}
                </span>
              </li>
            </ul>
            <div className="mt-5 border-t border-[#15314b] pt-4">
              <p className="text-xs font-medium text-[#7393ac]">
                {siteConfig.serviceAreas.some((a) => a.isConfigured) ? 'Service areas' : 'Service zone templates'}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#b0c8d9]">
                {siteConfig.serviceAreas.map((area) => (
                  <Link key={area.slug} to={`/service-areas/${area.slug}`} className="hover:text-[#22d3ee]">
                    {area.locality}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-[#15314b] pt-6 text-xs leading-relaxed text-[#7393ac]">
          {siteConfig.independentNotice}
        </p>

        <div className="mt-5 flex flex-col gap-4 text-xs text-[#7393ac] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {siteConfig.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socialEntries.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
