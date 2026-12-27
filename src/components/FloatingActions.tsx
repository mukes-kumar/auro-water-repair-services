import {MessageCircle, Phone} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';

export function FloatingActions() {
  const whatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I would like to enquire about water purifier repair or RO servicing.`
  );

  return (
    <>
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Auro Water Purifier Services on WhatsApp"
        className="fixed right-5 bottom-5 z-30 hidden items-center gap-2 rounded-full bg-[#0f766e] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-transform duration-150 hover:scale-[1.03] hover:bg-[#115e59] md:inline-flex"
      >
        <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
        WhatsApp
      </a>

      <div className="fixed right-3 bottom-3 z-30 flex items-center gap-2 md:hidden">
        <a
          href={buildTelUrl()}
          aria-label="Call Auro Water Purifier Services"
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#082036] px-4 text-xs font-semibold text-white shadow-lg shadow-slate-900/25 dark:bg-[#22d3ee] dark:text-[#051320]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#0f766e] px-4 text-xs font-semibold text-white shadow-lg shadow-slate-900/25"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
