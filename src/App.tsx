import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PageRoute, ROUTE_META, SERVICES } from './data/garageData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/gallery',
  '/booking',
  '/contact',
];

function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(cleaned as PageRoute) ? (cleaned as PageRoute) : '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[currentRoute];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const navigate = (route: PageRoute) => {
    if (route === currentRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', route);
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    navigate('/booking');
  };

  const renderPage = () => {
    switch (currentRoute) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} onSelectService={handleSelectService} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} />;
      case '/booking':
        return (
          <BookingPage
            selectedService={selectedService}
            onServiceChange={setSelectedService}
            onNavigate={navigate}
          />
        );
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} onSelectService={handleSelectService} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0C0E] text-white">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        <motion.div
          key={currentRoute}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderPage()}
        </motion.div>
      </main>

      <Footer onNavigate={navigate} onSelectService={handleSelectService} />
      <WhatsAppFloatingButton />
    </div>
  );
}
