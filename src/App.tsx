import {MotionConfig} from 'framer-motion';
import {lazy, Suspense, useEffect} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {FloatingActions} from './components/FloatingActions';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {ThemeProvider} from './components/ThemeProvider';
import {HomePage} from './pages/HomePage';

// Lazy-load secondary routes to minimize initial client-side JavaScript on "/"
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({default: m.AboutPage})));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage').then((m) => ({default: m.BlogDetailPage})));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({default: m.BlogPage})));
const BookServicePage = lazy(() => import('./pages/BookServicePage').then((m) => ({default: m.BookServicePage})));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({default: m.ContactPage})));
const FilterReplacementPage = lazy(() =>
  import('./pages/FilterReplacementPage').then((m) => ({default: m.FilterReplacementPage}))
);
const MaintenancePlansPage = lazy(() =>
  import('./pages/MaintenancePlansPage').then((m) => ({default: m.MaintenancePlansPage}))
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({default: m.NotFoundPage})));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({default: m.PrivacyPolicyPage}))
);
const RoInstallationPage = lazy(() =>
  import('./pages/RoInstallationPage').then((m) => ({default: m.RoInstallationPage}))
);
const RoMembranePage = lazy(() => import('./pages/RoMembranePage').then((m) => ({default: m.RoMembranePage})));
const RoPumpRepairPage = lazy(() =>
  import('./pages/RoPumpRepairPage').then((m) => ({default: m.RoPumpRepairPage}))
);
const RoRepairPage = lazy(() => import('./pages/RoRepairPage').then((m) => ({default: m.RoRepairPage})));
const RoServicingPage = lazy(() => import('./pages/RoServicingPage').then((m) => ({default: m.RoServicingPage})));
const ServiceAreaDetailPage = lazy(() =>
  import('./pages/ServiceAreaDetailPage').then((m) => ({default: m.ServiceAreaDetailPage}))
);
const ServiceAreasPage = lazy(() =>
  import('./pages/ServiceAreasPage').then((m) => ({default: m.ServiceAreasPage}))
);
const ServicesIndexPage = lazy(() =>
  import('./pages/ServicesIndexPage').then((m) => ({default: m.ServicesIndexPage}))
);
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({default: m.TermsPage})));
const WaterLeakagePage = lazy(() =>
  import('./pages/WaterLeakagePage').then((m) => ({default: m.WaterLeakagePage}))
);

function RouteFallback() {
  return <div className="surface-canvas min-h-[60vh]" aria-busy="true" aria-label="Loading page" />;
}

function ScrollToTop() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col surface-canvas">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#082036] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/services" element={<ServicesIndexPage />} />
                  <Route path="/services/ro-repair" element={<RoRepairPage />} />
                  <Route path="/services/ro-servicing" element={<RoServicingPage />} />
                  <Route path="/services/filter-replacement" element={<FilterReplacementPage />} />
                  <Route path="/services/ro-membrane" element={<RoMembranePage />} />
                  <Route path="/services/ro-installation" element={<RoInstallationPage />} />
                  <Route path="/services/water-leakage" element={<WaterLeakagePage />} />
                  <Route path="/services/ro-pump-repair" element={<RoPumpRepairPage />} />
                  <Route path="/services/maintenance-plans" element={<MaintenancePlansPage />} />
                  <Route path="/service-areas" element={<ServiceAreasPage />} />
                  <Route path="/service-areas/:slug" element={<ServiceAreaDetailPage />} />
                  <Route path="/book-service" element={<BookServicePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogDetailPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms-and-conditions" element={<TermsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <FloatingActions />
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
