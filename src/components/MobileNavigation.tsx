import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, MessageCircle, Phone, X} from 'lucide-react';
import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/links';
import {LogoMark} from './LogoMark';

export function MobileNavigation({open, onClose}: {open: boolean; onClose: () => void}) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const whatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I need assistance with water purifier repair or servicing.`
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onClose}
            className="absolute inset-0 bg-[#051320]/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl dark:bg-[#051320]"
          >
            <div className="flex items-center justify-between border-b border-[#d6e6ed] px-5 py-4 dark:border-[#1a3b59]">
              <Link to="/" onClick={onClose}>
                <LogoMark />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6e6ed] text-[#082036] dark:border-[#1a3b59] dark:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile menu">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">Services</p>
                <Link
                  to="/services"
                  onClick={onClose}
                  className="text-xs font-semibold text-[#0369a1] dark:text-[#22d3ee]"
                >
                  View all
                </Link>
              </div>
              <div className="mb-6 space-y-0.5 border-b border-[#d6e6ed] pb-5 dark:border-[#1a3b59]">
                {siteConfig.services.map((service) => (
                  <Link
                    key={service.id}
                    to={service.slug}
                    onClick={onClose}
                    className="flex min-h-[42px] items-center justify-between rounded-lg px-2 text-[14.5px] font-medium text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:text-white dark:hover:bg-[#0d2740]"
                  >
                    {service.title}
                    <ArrowRight className="h-4 w-4 text-[#5a748a] dark:text-[#84a4bc]" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <p className="mb-2 text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">Company</p>
              <div className="space-y-0.5">
                {[
                  {label: 'Home', to: '/'},
                  {label: 'About Us', to: '/about'},
                  {label: 'Service Areas', to: '/service-areas'},
                  {label: 'Blog & Guides', to: '/blog'},
                  {label: 'Contact Us', to: '/contact'},
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className="flex min-h-[42px] items-center rounded-lg px-2 text-[15px] font-medium text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:text-white dark:hover:bg-[#0d2740]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="border-t border-[#d6e6ed] bg-[#f2f8fa] p-5 dark:border-[#1a3b59] dark:bg-[#091d30]">
              <Link
                to="/book-service"
                onClick={onClose}
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#082036] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320]"
              >
                Book a Service
              </Link>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <a
                  href={buildTelUrl()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#d6e6ed] bg-white px-3 text-sm font-medium text-[#082036] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:text-white"
                >
                  <Phone className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  Call Us
                </a>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#d6e6ed] bg-white px-3 text-sm font-medium text-[#082036] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#0d9488] dark:text-[#2dd4bf]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
