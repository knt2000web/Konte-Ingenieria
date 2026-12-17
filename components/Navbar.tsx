import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, Search, Phone, Sun, Moon, Zap, ArrowRight } from 'lucide-react';
import { SERVICES, PROJECTS } from '../constants';
import { STRUCTOPRO_EPISODES } from '../structoproEpisodes';

interface NavbarProps {
  currentPage?: any;
  setPage?: any;
  onLoginClick: () => void;
  isLoggedIn: boolean;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

interface SearchItem {
  title: string;
  subtitle: string;
  category: string;
  path: string;
  keywords: string;
}

const normalizeText = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const Navbar: React.FC<NavbarProps> = ({ onLoginClick, isLoggedIn, isDarkMode, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    } else {
      setSearchQuery('');
    }
  }, [searchOpen]);

  const searchCatalog = useMemo<SearchItem[]>(() => {
    const corePages: SearchItem[] = [
      {
        title: 'Ingeniería Solar Fotovoltaica (Paneles Solares · Ley 1715)',
        subtitle: 'Diseño solar en cubierta c/ litio (5-8 días), terreno hasta 250 kW, estudio 365d dron RTK y RETIE.',
        category: 'Energía Solar',
        path: '/servicios/energia-solar-fotovoltaica',
        keywords: 'energia solar paneles solares fotovoltaica retie ntc 2050 ley 1715 creg 174 cubierta terreno 250 kw baterias litio dron rtk',
      },
      {
        title: 'Programación Python, Bases de Datos SQL, Automatizaciones y Web',
        subtitle: 'Automatización de procesos y reportes en Python, bases de datos SQL, APIs, ETL y sitios web React SEO.',
        category: 'Software · Python · SQL',
        path: '/servicios/programacion-python-sql-web',
        keywords: 'programacion python automatizaciones excel pdf fastapi etl sql postgresql mysql supabase paginas web react seo',
      },
      {
        title: 'Diseño Estructural NSR-10, Metálicas, Guadua y Vulnerabilidad Sísmica',
        subtitle: 'Edificios NSR-10, coliseos atirantados AISC 360, guadua Título G, reforzamientos y memorias COPNIA.',
        category: 'Ingeniería Estructural',
        path: '/servicios/diseno-estructural-nsr-10',
        keywords: 'diseno estructural nsr-10 coliseo metalico guadua bambu vulnerabilidad sismica reforzamiento cimentaciones zapatas pantallas copnia',
      },
      {
        title: 'Licencias de Construcción y Trámite ante Curadurías',
        subtitle: 'Obra nueva, reconocimiento de edificaciones, ampliación, planos y coordinación técnica integral.',
        category: 'Curadurías',
        path: '/servicios/licencias-construccion-curaduria',
        keywords: 'licencia construccion curaduria reconocimiento edificaciones ampliacion planos memorias boyaca duitama',
      },
      {
        title: 'Puentes Bailey CCP-14, Placa Huella INVIAS, Taludes y Cárcamos',
        subtitle: 'Puentes modulares, vías placa huella PH-01, taludes anclados, muros cantilever y cárcamos ACI 350.',
        category: 'Puentes, Vías y Geotecnia',
        path: '/servicios/puentes-bailey-obras-viales',
        keywords: 'puentes bailey ccp-14 placa huella invias taludes anclados muros contencion cantilever carcamo cubierta voladizo vias 4g',
      },
      {
        title: 'Tanques de Almacenamiento Industrial AWWA D103 / NFPA 22',
        subtitle: 'Tanques pernados y vitrificados de 4 a 4.000 m³ con cálculo sísmico de cimentación NSR-10.',
        category: 'Almacenamiento Industrial',
        path: '/servicios/tanques-almacenamiento-industrial',
        keywords: 'tanques almacenamiento awwa d103 nfpa 22 pernados vitrificados agua potable incendio cimentacion',
      },
      {
        title: 'Infraestructura Hospitalaria (Resolución 3100)',
        subtitle: 'Diseño, adecuación de quirófanos, gases medicinales, blindaje RX y reforzamiento Grupo IV.',
        category: 'Salud e Infraestructura',
        path: '/servicios/infraestructura-hospitalaria',
        keywords: 'hospitalaria clinicas quirofanos gases medicinales resolucion 3100 grupo iv habilitacion salud',
      },
      {
        title: 'Consultoría Técnica, Patología Estructural y Topografía',
        subtitle: 'Peritajes estructurales, diagnóstico forense de fisuras, geotecnia y levantamientos.',
        category: 'Diagnóstico Técnico',
        path: '/servicios/consultoria-patologia-topografia',
        keywords: 'patologia estructural peritaje forense topografia levantamientos geotecnia interventoria',
      },
      {
        title: 'Tecnología, OpenBIM e Innovación Digital',
        subtitle: 'Avances creados: 73 módulos StructoPro, OpenSeesPy, IFC4 LOD 400, CAD a BIM, Python, SQL, ERP Civil e IA.',
        category: 'Tecnología y Avances',
        path: '/servicios/tecnologia',
        keywords: 'tecnologia software avances openbim ifc4 lod 400 openseespy python sql paginas web dxf docx pdf apu erp ia gemini etl',
      },
      {
        title: 'StructoPro — Suite de Ingeniería Estructural',
        subtitle: 'Plataforma web con 73 módulos en la nube bajo 14 normas (NSR-10, ACI 318, CCP-14) y control financiero ERP.',
        category: 'Plataforma SaaS',
        path: '/servicios/structopro',
        keywords: 'structopro software calculo estructural vigas columnas zapatas muros puentes bailey canopy cabanas erp bitacora ia',
      },
      {
        title: 'Gestión Normativa ANI e INVIAS',
        subtitle: 'Permisos de ocupación de vía, carriles de aceleración, cruces viales y trámite ante concesiones.',
        category: 'Normativa Vial',
        path: '/servicios/gestion-ani',
        keywords: 'ani invias carriles aceleracion desaceleracion permisos via concesion resolucion 716 1361',
      },
      {
        title: 'Construcción y Diseño de Estaciones de Servicio (EDS)',
        subtitle: 'Ingeniería llave en mano para EDS, canopies metálicos, tanques, pistas y trámites MinMinas.',
        category: 'Estaciones de Servicio',
        path: '/servicios/construccion-estaciones-servicio',
        keywords: 'eds estaciones servicio gasolina diesel canopy surtidores tanques nfpa minminas guamal',
      },
      {
        title: 'Mantenimiento de Propiedad Horizontal',
        subtitle: 'Restauración de fachadas, impermeabilización de cubiertas y obras civiles para conjuntos y edificios.',
        category: 'Propiedad Horizontal',
        path: '/servicios/propiedad-horizontal',
        keywords: 'propiedad horizontal fachadas impermeabilizacion cubiertas conjuntos mantenimiento civil',
      },
      {
        title: 'Nosotros y Cobertura Estratégica',
        subtitle: 'Boyacá, Meta, Santander, Cundinamarca, Tolima, Casanare y operación nacional.',
        category: 'Empresa',
        path: '/nosotros',
        keywords: 'nosotros empresa duitama boyaca meta santander cundinamarca tolima casanare cobertura historia',
      },
      {
        title: 'Contacto y Cotizaciones',
        subtitle: 'Asesoría directa en ingeniería estructural, licencias curaduría y desarrollo tecnológico.',
        category: 'Contacto',
        path: '/contacto',
        keywords: 'contacto cotizar telefono whatsapp direccion duitama curaduria licencia',
      },
    ];

    const serviceItems: SearchItem[] = SERVICES.map((s) => ({
      title: s.title,
      subtitle: s.description,
      category: s.category,
      path: s.route || '/servicios',
      keywords: `${s.title} ${s.category} ${s.description} ${s.features.join(' ')}`,
    }));

    const projectItems: SearchItem[] = PROJECTS.filter((p) => p.slug).map((p) => {
      const cleanSlug = p.slug!.replace(/^proyectos\//, '').replace(/\/$/, '');
      return {
        title: p.title,
        subtitle: `${p.location} · ${p.description || ''}`,
        category: `Proyecto · ${p.type}`,
        path: `/proyectos/${cleanSlug}`,
        keywords: `${p.title} ${p.location} ${p.type} ${p.description || ''} ${p.seoKeywords || ''}`,
      };
    });

    const episodeItems: SearchItem[] = STRUCTOPRO_EPISODES.map((ep) => ({
      title: `${ep.epNumber}: ${ep.shortTitle}`,
      subtitle: ep.shortSummary,
      category: `Video Demo · ${ep.category}`,
      path: '/servicios/structopro#videoteca',
      keywords: `video demo episodio ${ep.epNumber} ${ep.title} ${ep.moduleName} ${ep.normativeScope} ${ep.calculations.join(' ')} ${ep.deliverables.join(' ')}`,
    }));

    // Deduplicate by path + title
    const seen = new Set<string>();
    const combined: SearchItem[] = [];
    for (const item of [...corePages, ...serviceItems, ...projectItems, ...episodeItems]) {
      const key = `${item.path}|${item.title}`;
      if (!seen.has(key)) {
        seen.add(key);
        combined.push(item);
      }
    }
    return combined;
  }, []);

  const searchResults = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    if (!q) {
      return searchCatalog.slice(0, 6);
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return searchCatalog
      .filter((item) => {
        const haystack = normalizeText(`${item.title} ${item.subtitle} ${item.category} ${item.keywords}`);
        return tokens.every((t) => haystack.includes(t));
      })
      .slice(0, 10);
  }, [searchQuery, searchCatalog]);

  const handleSelectResult = (path: string) => {
    setSearchOpen(false);
    setMobileMenuOpen(false);
    navigate(path);
  };

  // Función para saber si un link está activo
  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { label: 'INICIO', path: '/' },
    { label: 'NOSOTROS', path: '/nosotros' },
    { label: 'SERVICIOS', path: '/servicios' },
    { label: 'TECNOLOGÍA', path: '/servicios/tecnologia' },
    { label: 'PROYECTOS', path: '/proyectos' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white dark:bg-gray-900 shadow-lg py-2'
            : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm py-3 border-b border-gray-100 dark:border-gray-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo con Link real */}
            <Link to="/" className="flex flex-col cursor-pointer group">
              <span className="text-3xl font-extrabold text-primary dark:text-blue-400 tracking-tighter leading-none group-hover:text-secondary dark:group-hover:text-blue-300 transition-colors">
                KONTE
              </span>
              <span className="text-[0.6rem] font-bold text-gray-500 dark:text-gray-400 tracking-[0.15em] uppercase -mt-0.5 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                Construcción, Consultoría & Tecnología
              </span>
            </Link>

            {/* Navegación Escritorio */}
            <div className="hidden lg:flex items-center space-x-5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`text-xs xl:text-sm font-bold transition-colors whitespace-nowrap ${
                    isActive(link.path)
                      ? 'text-primary dark:text-blue-400 border-b-2 border-primary dark:border-blue-400'
                      : 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* StructoPro Destacado Navbar */}
              <Link
                to="/servicios/structopro"
                className={`text-xs xl:text-sm font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  isActive('/servicios/structopro')
                    ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                    : 'text-blue-600/80 dark:text-blue-400/80 hover:text-blue-700 dark:hover:text-blue-300'
                }`}
              >
                <Zap size={14} className="fill-current" />
                STRUCTOPRO
              </Link>

              {/* Botón Contacto */}
              <Link
                to="/contacto"
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-xs xl:text-sm font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center gap-1.5 whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
                CONTÁCTENOS
              </Link>

              {/* Action Icons */}
              <div className="flex items-center space-x-2 border-l pl-4 border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
                  title="Buscar en KONTE (Ctrl+K)"
                  aria-label="Buscar en el sitio"
                >
                  <Search className="w-5 h-5" />
                </button>

                <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-300 transition-colors"
                  title="Modo Oscuro"
                  aria-label="Alternar modo oscuro"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {isLoggedIn ? (
                  <Link
                    to="/dashboard"
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-primary dark:text-blue-400 transition-colors"
                    title="Mi Cuenta"
                  >
                    <User className="w-5 h-5" />
                  </Link>
                ) : (
                  <button
                    onClick={onLoginClick}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-300 transition-colors"
                    title="Acceso Clientes"
                    aria-label="Acceso Clientes"
                  >
                    <User className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Botón Menú Móvil */}
            <div className="lg:hidden flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-1.5 rounded-full text-gray-600 dark:text-gray-300"
                aria-label="Buscar"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={toggleDarkMode}
                className="p-1.5 rounded-full text-gray-600 dark:text-gray-300"
                aria-label="Alternar tema"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 dark:text-gray-300">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 absolute w-full shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${
                    isActive(link.path)
                      ? 'bg-primary/10 dark:bg-blue-900/30 text-primary dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* StructoPro Mobile Link */}
              <Link
                to="/servicios/structopro"
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-bold flex items-center gap-2 ${
                  isActive('/servicios/structopro')
                    ? 'bg-primary/10 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'text-blue-600/90 dark:text-blue-400/90 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Zap size={16} className="fill-current" />
                STRUCTOPRO
              </Link>

              <Link
                to="/contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-bold text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/30"
              >
                CONTÁCTENOS
              </Link>
              <div className="border-t border-gray-100 dark:border-gray-800 mt-4 pt-4">
                {isLoggedIn ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full bg-primary dark:bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    IR AL DASHBOARD
                  </Link>
                ) : (
                  <button
                    onClick={() => {
                      onLoginClick();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700"
                  >
                    <User className="w-4 h-4" />
                    Acceso
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Modal de Búsqueda Global Interna */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/75 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4 animate-in fade-in duration-200"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar servicios, avances OpenBIM, StructoPro, proyectos..."
                className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Cerrar búsqueda"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
              <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {searchQuery.trim() ? `Resultados (${searchResults.length})` : 'Accesos Rápidos y Avances Destacados'}
              </div>

              {searchResults.length > 0 ? (
                searchResults.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectResult(item.path)}
                    className="w-full text-left p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800/90 border border-transparent hover:border-blue-200 dark:hover:border-slate-700 transition-all flex items-center justify-between gap-4 group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-400">
                          {item.category}
                        </span>
                      </div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))
              ) : (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No se encontraron coincidencias para "{searchQuery}". Intente con términos como "estructural", "solar", "placa huella", "Python", "SQL", "StructoPro" o "licencias".
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>Presione ESC para cerrar</span>
              <span>Atajo rápido: Ctrl + K</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
