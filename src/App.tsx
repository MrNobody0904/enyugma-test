import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LayoutShell } from './components/layout/LayoutShell';
import HomePage from './pages/HomePage';

// Lazy-load Intro as its own chunk so initial JS stays well under 180 KB gzipped
const Intro = lazy(() => import('./features/intro/Intro'));

// Route-level code splitting for inner pages
const EventsPage = lazy(() => import('./pages/EventsPage'));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'));
const SchedulePage = lazy(() => import('./pages/SchedulePage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const SponsorsPage = lazy(() => import('./pages/SponsorsPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="min-h-[60vh] bg-red flex flex-col items-center justify-center px-6">
      <div className="w-48 h-[3px] bg-crimson overflow-hidden">
        <div className="h-full w-2/3 bg-cream" />
      </div>
    </div>
  );
}

function isHomeLandingPath(): boolean {
  if (typeof window === 'undefined') return true;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === base || path === '';
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(() => isHomeLandingPath());
  const [introKey, setIntroKey] = useState(0);
  const [forceFullIntro, setForceFullIntro] = useState(false);

  // Lock scroll during intro
  useEffect(() => {
    if (introVisible) {
      document.body.classList.add('intro-locked');
    } else {
      document.body.classList.remove('intro-locked');
    }
    return () => document.body.classList.remove('intro-locked');
  }, [introVisible]);

  const handleIntroFinish = useCallback(() => {
    setIntroVisible(false);
    document.body.classList.remove('intro-locked');
    // Move focus to hero heading after shatter reveal
    window.requestAnimationFrame(() => {
      const heading = document.getElementById('hero-heading');
      heading?.focus({ preventScroll: true });
    });
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem('enyugma_intro_seen');
    } catch {
      // ignore
    }
    window.scrollTo(0, 0);
    setForceFullIntro(true);
    setIntroKey((k) => k + 1);
    setIntroVisible(true);
  }, []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/* Real homepage is always rendered underneath so ENTER shatter reveals without flash or layout jump */}
      <LayoutShell introActive={introVisible} onReplayIntro={handleReplayIntro}>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </LayoutShell>

      {introVisible && (
        <Suspense
          fallback={
            <div
              className="fixed inset-0 z-[110] bg-red flex items-center justify-center"
              aria-hidden="true"
            >
              <div className="h-[3px] w-48 bg-cream" />
            </div>
          }
        >
          <Intro key={introKey} forceFull={forceFullIntro} onFinish={handleIntroFinish} />
        </Suspense>
      )}
    </BrowserRouter>
  );
}
