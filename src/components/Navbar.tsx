import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, ChevronDown, Menu} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {LogoMark} from './LogoMark';
import {MobileNavigation} from './MobileNavigation';
import {ThemeToggle} from './ThemeToggle';

const primaryLinks = [
  {label: 'Service Areas', to: '/service-areas'},
  {label: 'About', to: '/about'},
  {label: 'Blog', to: '/blog'},
  {label: 'Contact', to: '/contact'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isServiceRoute = location.pathname === '/services' || location.pathname.startsWith('/services/');

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#d6e6ed] bg-white/95 backdrop-blur-md dark:border-[#1a3b59] dark:bg-[#051320]/95'
            : 'border-b border-transparent bg-white dark:bg-[#051320]'
        }`}
      >
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Clean single-line brand mark */}
          <Link to="/" aria-label="Auro Water Purifier Services home" className="shrink-0">
            <LogoMark />
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={`group relative inline-flex items-center gap-1 py-1 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isServiceRoute || servicesOpen
                    ? 'text-[#082036] dark:text-white'
                    : 'text-[#3f586e] hover:text-[#082036] dark:text-[#b0c8d9] dark:hover:text-white'
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left bg-[#0891b2] transition-transform duration-200 dark:bg-[#22d3ee] ${
                    isServiceRoute ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: 6}}
                    transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute left-0 top-full mt-3 w-[540px] rounded-2xl border border-[#d6e6ed] bg-white p-3 shadow-xl shadow-slate-900/10 dark:border-[#1a3b59] dark:bg-[#0d2740] dark:shadow-black/40"
                    role="menu"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {siteConfig.services.map((service) => (
                        <Link
                          key={service.id}
                          to={service.slug}
                          role="menuitem"
                          className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#f2f8fa] dark:hover:bg-[#143554]"
                        >
                          <div className="text-[13.5px] font-semibold text-[#082036] dark:text-white">
                            {service.title}
                          </div>
                          <div className="mt-0.5 line-clamp-1 text-xs text-[#5a748a] dark:text-[#84a4bc]">
                            {service.shortDescription}
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 border-t border-[#d6e6ed] pt-2 dark:border-[#1a3b59]">
                      <Link
                        to="/services"
                        role="menuitem"
                        className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold text-[#0369a1] transition-colors hover:bg-[#f2f8fa] dark:text-[#22d3ee] dark:hover:bg-[#143554]"
                      >
                        View all water purifier services
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({isActive}) =>
                  `group relative py-1 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#082036] dark:text-white'
                      : 'text-[#3f586e] hover:text-[#082036] dark:text-[#b0c8d9] dark:hover:text-white'
                  }`
                }
              >
                {({isActive}) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left bg-[#0891b2] transition-transform duration-200 dark:bg-[#22d3ee] ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: ThemeToggle + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            <Link
              to="/book-service"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#082036] px-4 py-2.5 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
            >
              Book a Service
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6e6ed] text-[#082036] transition-colors hover:bg-[#f2f8fa] lg:hidden dark:border-[#1a3b59] dark:text-white dark:hover:bg-[#0d2740]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
