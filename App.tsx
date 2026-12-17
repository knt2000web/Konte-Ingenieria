import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEO from './components/SEO';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceAni from './pages/ServiceAni';
import ServicePH from './pages/ServicePH';
import ServiceDiesel from './pages/ServiceDiesel';
import ServiceTech from './pages/ServiceTech';
import ServiceStructoPro from './pages/ServiceStructoPro';
import ServiceEDS from './pages/ServiceEDS';
import ServiceSpecialty from './pages/ServiceSpecialty';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import Terminos from './pages/Terminos';
import Privacidad from './pages/Privacidad';
import ClientDashboard from './pages/ClientDashboard';
import PortalSPAE from './pages/PortalSPAE';
import LoginModal from './components/LoginModal';
import { SPECIALTY_PAGES_BY_SLUG } from './serviceSpecialties';
import { getSeoMetaForPath } from './seoRegistry';
import { X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';

// SEO Wrapper Component driven from SSOT seoRegistry
const SEOHandler = () => {
  const location = useLocation();
  const path = location.pathname;

  // Individual project SEO + JSON-LD is rendered directly by ProjectDetail
  if (path.startsWith('/proyectos/')) {
    return null;
  }

  const meta = getSeoMetaForPath(path);
  return (
    <SEO
      title={meta.title}
      description={meta.description}
      keywords={meta.keywords}
      image={meta.image}
      url={meta.canonical}
      noindex={meta.noindex}
      jsonLd={meta.jsonLd}
    />
  );
};

const App: React.FC = () => {
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const location = useLocation();

  // Initialize Login State from LocalStorage (SSR-safe)
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      return localStorage.getItem('konte-auth') === 'true';
    }
    return false;
  });

  // Scroll to top whenever page changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // Lightbox State
  const [lightboxState, setLightboxState] = useState<{
    images: string[];
    currentIndex: number;
  } | null>(null);

  // Dark Mode Logic (SSR-safe)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      return localStorage.getItem('konte-theme') === 'dark';
    }
    return false;
  });
  const [cookiesAccepted, setCookiesAccepted] = useState(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      return localStorage.getItem('konte-cookies') === 'true';
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
    localStorage.setItem('konte-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('konte-auth', 'true'); // Persist Login
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('konte-auth'); // Clear Persistence
  };

  const openLightbox = (index: number, images: string[]) => {
    setLightboxState({
      images: images,
      currentIndex: index
    });
  };

  const closeLightbox = () => {
    setLightboxState(null);
  };

  const nextImage = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxState) {
      setLightboxState(prev => prev ? ({
        ...prev,
        currentIndex: (prev.currentIndex + 1) % prev.images.length
      }) : null);
    }
  }, [lightboxState]);

  const prevImage = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxState) {
      setLightboxState(prev => prev ? ({
        ...prev,
        currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
      }) : null);
    }
  }, [lightboxState]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxState) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState, nextImage, prevImage]);

  const generalWaLink = "https://wa.me/573227696769?text=Hola%20KONTE%2C%20deseo%20hablar%20con%20un%20consultor%20sobre%20sus%20servicios%20de%20ingenier%C3%ADa%20y%20construcci%C3%B3n.";

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'} relative`}>
      {/* Inject Dynamic SEO based on current page */}
      <SEOHandler />

      <Navbar 
        onLoginClick={() => setLoginModalOpen(true)}
        isLoggedIn={isLoggedIn}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home openLightbox={openLightbox} />} />
          <Route path="/nosotros" element={<About setPage={() => {}} openLightbox={openLightbox} />} />
          <Route path="/servicios" element={<Services setPage={() => {}} openLightbox={openLightbox} />} />
          <Route path="/servicios/gestion-ani" element={<ServiceAni setPage={() => {}} openLightbox={openLightbox} />} />
          <Route path="/servicios/propiedad-horizontal" element={<ServicePH setPage={() => {}} openLightbox={openLightbox} />} />
          <Route path="/servicios/fuel-shield" element={<ServiceDiesel setPage={() => {}} openLightbox={openLightbox} />} />
          <Route path="/servicios/tecnologia" element={<ServiceTech setPage={() => {}} openLightbox={openLightbox} />} />
          <Route path="/servicios/structopro" element={<ServiceStructoPro openLightbox={openLightbox} />} />
          <Route path="/servicios/construccion-estaciones-servicio" element={<ServiceEDS openLightbox={openLightbox} />} />

          {/* Rutas dedicadas por especialidad de ingeniería, solar y Python/SQL/Web */}
          <Route path="/servicios/diseno-estructural-nsr-10" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['diseno-estructural-nsr-10']} openLightbox={openLightbox} />} />
          <Route path="/servicios/energia-solar-fotovoltaica" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['energia-solar-fotovoltaica']} openLightbox={openLightbox} />} />
          <Route path="/servicios/programacion-python-sql-web" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['programacion-python-sql-web']} openLightbox={openLightbox} />} />
          <Route path="/servicios/licencias-construccion-curaduria" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['licencias-construccion-curaduria']} openLightbox={openLightbox} />} />
          <Route path="/servicios/puentes-bailey-obras-viales" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['puentes-bailey-obras-viales']} openLightbox={openLightbox} />} />
          <Route path="/servicios/tanques-almacenamiento-industrial" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['tanques-almacenamiento-industrial']} openLightbox={openLightbox} />} />
          <Route path="/servicios/infraestructura-hospitalaria" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['infraestructura-hospitalaria']} openLightbox={openLightbox} />} />
          <Route path="/servicios/consultoria-patologia-topografia" element={<ServiceSpecialty specialty={SPECIALTY_PAGES_BY_SLUG['consultoria-patologia-topografia']} openLightbox={openLightbox} />} />

          {/* Redirecciones limpias para URLs antiguas o renombradas */}
          <Route path="/servicios/electronica-python-sql" element={<Navigate to="/servicios/programacion-python-sql-web" replace />} />
          <Route path="/servicios/consultoria-tecnica" element={<Navigate to="/servicios/consultoria-patologia-topografia" replace />} />
          <Route path="/servicios/ingenieria-especializada" element={<Navigate to="/servicios/diseno-estructural-nsr-10" replace />} />
          
          <Route path="/proyectos" element={<Projects openLightbox={openLightbox} />} />
          <Route path="/proyectos/:slug" element={<ProjectDetail openLightbox={openLightbox} />} />
          <Route path="/contacto" element={<Contact openLightbox={openLightbox} />} />
          <Route path="/terminos" element={<Terminos />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/spae" element={<PortalSPAE />} />
          <Route 
             path="/dashboard" 
             element={isLoggedIn ? <ClientDashboard onLogout={handleLogout} /> : <Home openLightbox={openLightbox} />} 
          />
        </Routes>
                    
      </main>

      <Footer />

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setLoginModalOpen(false)}
        onLogin={handleLogin}
      />

      {/* Global Lightbox Modal */}
      {lightboxState && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={closeLightbox}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20 z-50"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
          </button>

          {lightboxState.images.length > 1 && (
            <button
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors bg-white/10 p-3 rounded-full hover:bg-white/20 z-50"
              onClick={prevImage}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}

          {lightboxState.images.length > 1 && (
            <button
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors bg-white/10 p-3 rounded-full hover:bg-white/20 z-50"
              onClick={nextImage}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}

          <img 
            src={lightboxState.images[lightboxState.currentIndex]} 
            alt={`Vista completa ${lightboxState.currentIndex + 1}`} 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300 select-none"
            onClick={(e) => e.stopPropagation()} 
          />

          {lightboxState.images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 px-4 py-2 rounded-full text-white text-sm font-medium backdrop-blur-sm">
              {lightboxState.currentIndex + 1} / {lightboxState.images.length}
            </div>
          )}
        </div>
      )}

      {/* Persistent Floating Contact Button - Direct WhatsApp Strategy */}
      <a
        href={generalWaLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          ¿Desea hablar con un consultor?
        </span>
      </a>

    </div>
  );
};

export default App;
