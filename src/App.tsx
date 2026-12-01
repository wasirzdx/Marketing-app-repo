import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AmbientHiveCanvas } from './components/AmbientHiveCanvas';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortalPage } from './pages/PortalPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import type { PageRoute } from './types/agency';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/services',
  '/work',
  '/about',
  '/contact',
  '/portal',
];

function parseRoute(pathname: string): PageRoute {
  if (VALID_ROUTES.includes(pathname as PageRoute)) {
    return pathname as PageRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : '/'
  );
  const [prefillSpend, setPrefillSpend] = useState<number | undefined>(undefined);
  const [prefillTier, setPrefillTier] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    if (typeof window !== 'undefined' && window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchWithConfig = (spend: number, tier: string) => {
    setPrefillSpend(spend);
    setPrefillTier(tier);
    navigate('/contact');
  };

  const handleSelectTier = (tierName: string) => {
    setPrefillTier(tierName);
    navigate('/contact');
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#09090B] text-zinc-100">
      {/* Subtle Global Ambient Honeycomb Layer */}
      {route !== '/' && (
        <div className="pointer-events-none fixed inset-0 z-0 opacity-40">
          <AmbientHiveCanvas intensity="subtle" />
        </div>
      )}

      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {route === '/' && (
              <HomePage
                onNavigate={navigate}
                onLaunchWithConfig={handleLaunchWithConfig}
              />
            )}
            {route === '/services' && (
              <ServicesPage onSelectTier={handleSelectTier} />
            )}
            {route === '/work' && <WorkPage onNavigate={navigate} />}
            {route === '/about' && <AboutPage onNavigate={navigate} />}
            {route === '/contact' && (
              <ContactPage
                prefillSpend={prefillSpend}
                prefillTier={prefillTier}
                onNavigate={navigate}
              />
            )}
            {route === '/portal' && <PortalPage onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
