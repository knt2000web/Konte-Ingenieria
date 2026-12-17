import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SERVICES, PROJECTS } from '../constants';
import ServiceCard from '../components/ServiceCard';
import StructoProVideoGallery from '../components/StructoProVideoGallery';
import { ArrowRight, CheckCircle, Award, Users, Globe, ZoomIn, Calculator, FileText, Box, Ruler, BarChart3, Layers, TreePine, Zap, CheckCircle2 } from 'lucide-react';

interface HomeProps {
  setPage?: any; // Deprecated
  openLightbox: (index: number, images: string[]) => void;
}

// Images for the infinite scroll marquee
const SCROLL_IMAGES = [
  '/images/projects/puente_bailey_4k.jpg',
  '/images/projects/canopy_guamal_lod400.jpg',
  '/images/projects/structopro_oficinas_lod400.jpg',
  '/images/projects/cabana_tato_frontal_via_4k.jpg',
  '/images/projects/puente_bailey_monograph.jpg',
  '/images/projects/eds_guamal_estacion.jpg',
  '/images/projects/cad_to_bim_clear_composite.jpg',
  '/images/projects/cabana_tato_rayosx_lod400_4k.jpg',
  '/images/projects/tanque_industrial_master.jpg',
  '/images/projects/puente_bailey_blender_rio.jpg',
  '/images/projects/cad_to_bim_carriles_lod400.jpg',
  '/images/services/energia_solar_cubierta_3d.jpg',
  '/images/projects/placa_huella_invias_3d.jpg',
  '/images/projects/coliseo_metalico_atirantado_3d.jpg',
  '/images/projects/geotecnia_talud_anclado_3d.jpg',
  '/images/projects/edificacion_concreto_grua_3d.jpg',
  '/images/services/programacion_python_sql_web_konte.jpg',
  '/images/projects/carcamo_cubierta_duitama_panoramica.jpg',
  '/images/projects/carcamo_cubierta_duitama_rayosx_lod400.jpg'
];

// Sub-services labels for ALT text
const SCROLL_LABELS = [
  'Diseño Estructural Puentes Bailey CCP-14',
  'Canopy Metálico en Voladizo Grandes Luces',
  'Edificaciones Multi-Piso en Concreto LOD 400',
  'Cabaña Alpina A-Frame OpenBIM LOD 400 (Duitama)',
  'Monografía Técnica Puentes OpenBIM LOD 400',
  'EDS Guamal - Infraestructura y Accesos Viales',
  'Conversor CAD a OpenBIM IFC (LOD 400)',
  'Auditoría Rayos X BIM LOD 400 Cabaña A-Frame',
  'Tanques de Almacenamiento AWWA D103',
  'Modelo 3D Puente Bailey Doble-Doble sobre Río (CCP-14)',
  'Pavimentos Multicapa y Accesos Viales 5D',
  'Ingeniería Solar Fotovoltaica RETIE y Ley 1715',
  'Vías Rurales en Placa Huella INVIAS LOD 400',
  'Coliseos y Estructuras Metálicas Atirantadas AISC 360',
  'Estabilidad de Taludes Anclados y Geotecnia NSR-10',
  'Edificaciones Aporticadas NSR-10 OpenBIM LOD 400',
  'Programación Python, Bases de Datos SQL y Desarrollo Web',
  'Cárcamos Estancos y Cubierta Cantilever 8.50 m (Duitama)',
  'Auditoría Estructural OpenBIM LOD 400 Cárcamos Duitama'
];

// Sub-services specific data for animation for Service 3
const SPECIALIZED_SUB_SERVICES = [
  {
    title: "Diseño Estructural y Vulnerabilidad",
    desc: "Análisis y diseño sismo-resistente optimizado según norma NSR-10."
  },
  {
    title: "Diseño de Redes Hidrosanitarias",
    desc: "Redes de suministro, desagües y manejo de aguas lluvias optimizados."
  },
  {
    title: "Diseños Eléctricos y de Gas",
    desc: "Redes de media/baja tensión, cableado estructurado y redes de gas natural/GLP."
  },
  {
    title: "Sistemas Contra Incendio (NFPA)",
    desc: "Diseño hidráulico bajo norma NSR-10 (Títulos J y K) y NFPA. Incluye tanques y redes de rociadores."
  },
  {
    title: "Arquitectura y Urbanismo",
    desc: "Diseño funcional y estético adaptado al entorno."
  },
  {
    title: "Modelado BIM y Visualización 3D",
    desc: "Renders fotorrealistas, recorridos virtuales y coordinación de redes para prever conflictos en obra."
  }
];

// Sub-services specific data for animation for Service 1
const ANI_SUB_SERVICES = [
  {
    title: "Permisos de Ocupación de Vía",
    desc: "Gestión ante ANI, INVIAS y Concesionarios para accesos, carriles de aceleración y obras en faja de retiro."
  },
  {
    title: "Licenciamiento Urbanístico",
    desc: "Trámite integral de Licencias de Construcción, Reconocimiento, Demolición y Cerramiento."
  },
  {
    title: "Gestión ante Curadurías",
    desc: "Asesoría técnica y legal para destrabar procesos y asegurar la viabilidad normativa."
  }
];

// Sub-services specific data for animation for Service 4 (Health)
const HEALTH_SUB_SERVICES = [
  {
    title: "Normativa y Habilitación (Res. 3100)",
    desc: "Diseño riguroso cumpliendo estándares de habilitación en salud para garantizar la seguridad del paciente."
  },
  {
    title: "Redes Especializadas",
    desc: "Gases medicinales, aire acondicionado hospitalario y redes eléctricas de soporte vital."
  },
  {
    title: "Arquitectura Humanizada",
    desc: "Espacios diseñados para el bienestar del paciente y la eficiencia del personal médico."
  }
];

// Sub-services specific data for animation for Service 5 (Propiedad Horizontal)
const PH_SUB_SERVICES = [
  {
    title: "Mantenimiento de Fachadas",
    desc: "Limpieza técnica, pintura y restauración de acabados para valorizar la edificación."
  },
  {
    title: "Impermeabilización de Cubiertas",
    desc: "Sistemas técnicos garantizados para techos y terrazas, previniendo filtraciones críticas."
  },
  {
    title: "Obras Civiles en Zonas Comunes",
    desc: "Reparación y modernización de áreas de alto tráfico, parqueaderos y muros perimetrales."
  },
  {
    title: "Paisajismo y Porterías",
    desc: "Diseño de jardines sostenibles y adecuación de accesos seguros y modernos."
  }
];

// Sub-services specific data for animation for Service 2 (Technical & Topography)
const TECHNICAL_SUB_SERVICES = [
  {
    title: "Levantamientos Topográficos",
    desc: "Alta precisión con GPS y Estación Total, curvas de nivel y georreferenciación Magna Sirgas."
  },
  {
    title: "Estudios de Suelos y Geotecnia",
    desc: "Caracterización del terreno y análisis de capacidad portante para cimentaciones seguras."
  },
  {
    title: "Peritajes Técnicos",
    desc: "Ingeniería forense para determinar causas de fallas y patologías en edificaciones."
  },
  {
    title: "Avalúos Comerciales",
    desc: "Valoración técnica certificada de inmuebles urbanos y rurales."
  }
];

// Sub-services specific data for animation for Service 6 (Fuel-Shield)
const FUEL_SHIELD_SUB_SERVICES = [
  {
    title: "Diagnóstico Clear & Bright",
    desc: "Pruebas de campo para detección visual inmediata de partículas y agua libre en el diésel."
  },
  {
    title: "Micro-filtración (2 Micras)",
    desc: "Tecnología de diálisis de combustible que elimina contaminantes sólidos microscópicos que dañan inyectores Euro VI."
  },
  {
    title: "Limpieza de Tanques",
    desc: "Remoción de lodos (sludge) y biopelículas del fondo del tanque para prevenir obstrucción de filtros."
  },
  {
    title: "Certificación ISO 4406",
    desc: "Análisis de laboratorio y certificado de limpieza de fluidos para respaldo legal y garantía."
  }
];

// Sub-services specific data for Service 7 (Tecnología)
const TECH_SUB_SERVICES = [
  {
    title: "Desarrollo Web y Aplicaciones",
    desc: "Portales corporativos, aplicaciones web y plataformas digitales a medida para su empresa."
  },
  {
    title: "Automatización de Procesos",
    desc: "Digitalización y automatización de flujos de trabajo para aumentar la eficiencia operacional."
  },
  {
    title: "Inteligencia Artificial",
    desc: "Implementación de soluciones de IA para optimizar operaciones y toma de decisiones empresariales."
  },
  {
    title: "Integración de Sistemas",
    desc: "Conexión e integración de plataformas y sistemas empresariales existentes."
  }
];

// Sub-services specific data for Service 8 (StructoPro)
const STRUCTOPRO_SUB_SERVICES = [
  {
    title: "Cimentaciones y Contención",
    desc: "Zapatas aisladas, pilotes, encepados y muros de contención en ladera (KonteWall)."
  },
  {
    title: "Hormigón Armado y Multi-Piso",
    desc: "Edificaciones aporticadas y duales con pantallas C.21, columnas P-M biaxiales y vigas."
  },
  {
    title: "Puentes e Infraestructura Vial",
    desc: "Puentes metálicos modulares Bailey CCP-14, canopies EDS y accesos viales Invías."
  },
  {
    title: "Diseño Sísmico y Viento",
    desc: "Espectros elásticos NSR-10, control de derivas al 1%, irregularidades y presiones de viento B.6."
  },
  {
    title: "Estructuras Especiales y Madera",
    desc: "Cubiertas de coliseos, cerchas espaciales, estructuras metálicas AISC y madera Título G."
  },
  {
    title: "Gestión ERP & Control de Obra",
    desc: "Bitácora inteligente con IA, control presupuestal, valor ganado EVM y cortes de obra."
  }
];

const Home: React.FC<HomeProps> = ({ openLightbox }) => {
  const navigate = useNavigate();
  const [heroTab, setHeroTab] = useState<'guamo' | 'guamal'>('guamal');
  
  // State for Specialized Engineering (ID 3)
  const [featureIndex, setFeatureIndex] = useState(0);
  const [bgImageIndex, setBgImageIndex] = useState(0);

  // State for ANI Projects (ID 1)
  const [aniFeatureIndex, setAniFeatureIndex] = useState(0);
  const [aniBgImageIndex, setAniBgImageIndex] = useState(0);

  // State for Health Infrastructure (ID 4)
  const [healthFeatureIndex, setHealthFeatureIndex] = useState(0);
  const [healthBgImageIndex, setHealthBgImageIndex] = useState(0);

  // State for Propiedad Horizontal (ID 5)
  const [phFeatureIndex, setPhFeatureIndex] = useState(0);
  const [phBgImageIndex, setPhBgImageIndex] = useState(0);

  // State for Technical Studies (ID 2)
  const [techFeatureIndex, setTechFeatureIndex] = useState(0);
  const [techBgImageIndex, setTechBgImageIndex] = useState(0);

  // State for Fuel Shield (ID 6)
  const [fuelFeatureIndex, setFuelFeatureIndex] = useState(0);
  const [fuelBgImageIndex, setFuelBgImageIndex] = useState(0);
  
  // State for Tecnología Digital (ID 7)
  const [techDigFeatureIndex, setTechDigFeatureIndex] = useState(0);
  const [techDigBgImageIndex, setTechDigBgImageIndex] = useState(0);

  // State for StructoPro (ID 8)
  const [structoFeatureIndex, setStructoFeatureIndex] = useState(0);
  const [structoBgImageIndex, setStructoBgImageIndex] = useState(0);

  // Find the services to get their image counts
  const specializedService = SERVICES.find(s => s.id === '3');
  const specializedImagesCount = specializedService?.images?.length || 0;

  const aniService = SERVICES.find(s => s.id === '1');
  const aniImagesCount = aniService?.images?.length || 0;

  const healthService = SERVICES.find(s => s.id === '4');
  const healthImagesCount = healthService?.images?.length || 0;

  const phService = SERVICES.find(s => s.id === '5');
  const phImagesCount = phService?.images?.length || 0;

  const techService = SERVICES.find(s => s.id === '2');
  const techImagesCount = techService?.images?.length || 0;

  const fuelService = SERVICES.find(s => s.id === '6');
  const fuelImagesCount = fuelService?.images?.length || 0;

  const techDigService = SERVICES.find(s => s.id === '7');
  const techDigImagesCount = techDigService?.images?.length || 0;

  const structoService = SERVICES.find(s => s.id === '8');
  const structoImagesCount = structoService?.images?.length || 0;

  useEffect(() => {
    // --- Service 3 Intervals ---
    const textInterval = setInterval(() => {
      setFeatureIndex((prev) => (prev + 1) % SPECIALIZED_SUB_SERVICES.length);
      
    }, 4500);

    let imageInterval: ReturnType<typeof setInterval>;
    if (specializedImagesCount > 0) {
      imageInterval = setInterval(() => {
        setBgImageIndex((prev) => (prev + 1) % specializedImagesCount);
      }, 3500);
    }

    // --- Service 1 Intervals ---
    const aniTextInterval = setInterval(() => {
      setAniFeatureIndex((prev) => (prev + 1) % ANI_SUB_SERVICES.length);
    }, 4500);

    let aniImageInterval: ReturnType<typeof setInterval>;
    if (aniImagesCount > 0) {
      aniImageInterval = setInterval(() => {
        setAniBgImageIndex((prev) => (prev + 1) % aniImagesCount);
      }, 3500);
    }

    // --- Service 4 Intervals ---
    const healthTextInterval = setInterval(() => {
      setHealthFeatureIndex((prev) => (prev + 1) % HEALTH_SUB_SERVICES.length);
    }, 4500);

    let healthImageInterval: ReturnType<typeof setInterval>;
    if (healthImagesCount > 0) {
      healthImageInterval = setInterval(() => {
        setHealthBgImageIndex((prev) => (prev + 1) % healthImagesCount);
      }, 3500);
    }

    // --- Service 5 (PH) Intervals ---
    const phTextInterval = setInterval(() => {
      setPhFeatureIndex((prev) => (prev + 1) % PH_SUB_SERVICES.length);
    }, 4500);

    let phImageInterval: ReturnType<typeof setInterval>;
    if (phImagesCount > 0) {
      phImageInterval = setInterval(() => {
        setPhBgImageIndex((prev) => (prev + 1) % phImagesCount);
      }, 3500);
    }

    // --- Service 2 Intervals ---
    const techTextInterval = setInterval(() => {
      setTechFeatureIndex((prev) => (prev + 1) % TECHNICAL_SUB_SERVICES.length);
    }, 4500);

    let techImageInterval: ReturnType<typeof setInterval>;
    if (techImagesCount > 0) {
      techImageInterval = setInterval(() => {
        setTechBgImageIndex((prev) => (prev + 1) % techImagesCount);
      }, 3500);
    }

    // --- Service 6 (Fuel) Intervals ---
    const fuelTextInterval = setInterval(() => {
      setFuelFeatureIndex((prev) => (prev + 1) % FUEL_SHIELD_SUB_SERVICES.length);
    }, 4500);

    let fuelImageInterval: ReturnType<typeof setInterval>;
    if (fuelImagesCount > 0) {
      fuelImageInterval = setInterval(() => {
        setFuelBgImageIndex((prev) => (prev + 1) % fuelImagesCount);
      }, 3500);
    }
    
    // --- Service 7 (Tecnología Digital) Intervals ---
    const techDigTextInterval = setInterval(() => {
      setTechDigFeatureIndex((prev) => (prev + 1) % TECH_SUB_SERVICES.length);
    }, 4500);

    let techDigImageInterval: ReturnType<typeof setInterval>;
    if (techDigImagesCount > 0) {
      techDigImageInterval = setInterval(() => {
        setTechDigBgImageIndex((prev) => (prev + 1) % techDigImagesCount);
      }, 3500);
    }

    // --- Service 8 (StructoPro) Intervals ---
    const structoTextInterval = setInterval(() => {
      setStructoFeatureIndex((prev) => (prev + 1) % STRUCTOPRO_SUB_SERVICES.length);
    }, 4500);

    let structoImageInterval: ReturnType<typeof setInterval>;
    if (structoImagesCount > 0) {
      structoImageInterval = setInterval(() => {
        setStructoBgImageIndex((prev) => (prev + 1) % structoImagesCount);
      }, 3500);
    }

    return () => {
      clearInterval(textInterval);
      if (imageInterval) clearInterval(imageInterval);
      
      clearInterval(aniTextInterval);
      if (aniImageInterval) clearInterval(aniImageInterval);
      clearInterval(healthTextInterval);
      if (healthImageInterval) clearInterval(healthImageInterval);
      clearInterval(phTextInterval);
      if (phImageInterval) clearInterval(phImageInterval);
      clearInterval(techTextInterval);
      if (techImageInterval) clearInterval(techImageInterval);
      clearInterval(fuelTextInterval);
      if (fuelImageInterval) clearInterval(fuelImageInterval);
      clearInterval(techDigTextInterval);
      if (techDigImageInterval) clearInterval(techDigImageInterval);
      clearInterval(structoTextInterval);
      if (structoImageInterval) clearInterval(structoImageInterval);
    };
  }, [specializedImagesCount, aniImagesCount, healthImagesCount, phImagesCount, techImagesCount, fuelImagesCount, techDigImagesCount, structoImagesCount]);

  return (
    
    <div className="animate-in fade-in duration-500 bg-white dark:bg-gray-900 transition-colors duration-300">
            {/* Hero Section */}
      <div className="relative w-full overflow-hidden group cursor-pointer" onClick={() => openLightbox(0, ["/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png", "/images/projects/canopy_guamal_lod400.jpg"])}>
        {/* Gradiente balanceado: protege la legibilidad a la izquierda y deja ver la ingenieria iluminada al centro y derecha */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-slate-900/10 z-10 transition-colors" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/15 z-10 pointer-events-none" />
        <img
          src="/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png"
          alt="Ingeniería estructural, estaciones de servicio y tecnología - KONTE"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="text-white w-8 h-8 drop-shadow-md" />
        </div>
        <div className="relative z-20 flex flex-col justify-center pt-28 md:pt-36 lg:pt-40 pb-16 md:pb-24 min-h-[90vh]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Columna Izquierda: Mensaje y Conversión */}
              <div className="lg:col-span-7 animate-in slide-in-from-bottom-10 duration-700 text-left">
                <span className="bg-primary text-white px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase mb-5 inline-block shadow-md">
                  Ingeniería estructural &bull; Estaciones de servicio &bull; Tecnología
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-5 leading-tight drop-shadow-lg">
                  Ingeniería estructural, estaciones de servicio y tecnología para obras de alto impacto
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 font-light leading-relaxed">
                  KONTE es una firma híbrida. Evolucionamos la ingeniería tradicional combinando ejecución en campo, consultoría normativa y desarrollo de software para el sector técnico industrial.
                </p>
                
                {/* Pilares técnicos destacados */}
                <div className="flex flex-wrap gap-2.5 mb-8 text-xs text-gray-300" onClick={(e) => e.stopPropagation()}>
                  <Link to="/servicios/diseno-estructural-nsr-10" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-primary/80 backdrop-blur-md border border-white/15 font-medium transition-colors">
                    Norma NSR-10 & Licencias
                  </Link>
                  <Link to="/servicios/energia-solar-fotovoltaica" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-primary/80 backdrop-blur-md border border-white/15 font-medium transition-colors">
                    Paneles Solares RETIE / Ley 1715
                  </Link>
                  <Link to="/servicios/puentes-bailey-obras-viales" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-primary/80 backdrop-blur-md border border-white/15 font-medium transition-colors">
                    Puentes, Placa Huella & Taludes
                  </Link>
                  <Link to="/servicios/programacion-python-sql-web" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-primary/80 backdrop-blur-md border border-white/15 font-medium transition-colors">
                    Python, SQL & Páginas Web
                  </Link>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-4" onClick={(e) => e.stopPropagation()}>
                  <a
                    href="https://wa.me/573227696769"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 bg-primary hover:bg-secondary text-white rounded-lg font-bold transition-all shadow-xl hover:shadow-primary/50 flex items-center justify-center gap-2"
                  >
                    <ArrowRight className="w-5 h-5 hidden sm:block" />
                    COTIZAR PROYECTO O LICENCIA
                  </a>
                  <a
                    href="#servicios"
                    onClick={(e) => { e.preventDefault(); document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="px-7 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-lg font-bold transition-all flex items-center justify-center"
                  >
                    VER SERVICIOS
                  </a>
                </div>
              </div>

              {/* Columna Derecha: Tarjeta Técnica Flotante HUD (El Guamo ejecutado vs Guamal Innovación) */}
              <div className="lg:col-span-5 animate-in slide-in-from-right-10 duration-700" onClick={(e) => e.stopPropagation()}>
                <div className="bg-slate-900/85 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl text-white hover:border-blue-400/40 transition-all">
                  
                  {/* Pestañas selectoras HUD */}
                  <div className="flex rounded-lg bg-black/40 p-1 mb-4 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setHeroTab('guamo')}
                      className={`flex-1 py-1.5 px-3 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                        heroTab === 'guamo'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      Obra Concluida
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroTab('guamal')}
                      className={`flex-1 py-1.5 px-3 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                        heroTab === 'guamal'
                          ? 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white shadow-md border border-blue-400/30'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                      Innovación LOD 400
                    </button>
                  </div>

                  {heroTab === 'guamo' ? (
                    <>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <span className="text-[11px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
                          Proyecto Terminado · 20.000 m²
                        </span>
                        <span className="text-xs text-gray-400 font-mono">Guamo, Tolima</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                        EDS La Llanerita: Corredor 4G
                      </h3>
                      <p className="text-xs text-gray-300 leading-relaxed mb-4">
                        Infraestructura de gran escala ejecutada sobre corredor vial nacional 4G: consultoría técnica integral, PTAR propia, zonas de parqueo pesado y sistemas contra incendio NFPA.
                      </p>

                      <div className="space-y-2 mb-5 text-xs font-mono">
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Área del Predio</span>
                          <span className="font-semibold text-white">20.000 m² Corredor 4G</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Transporte Pesado</span>
                          <span className="font-semibold text-white">Parqueo Tractomulas & Pista</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Saneamiento y Redes</span>
                          <span className="font-semibold text-blue-400">PTAR Propia + NFPA</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Estado Técnico</span>
                          <span className="font-semibold text-emerald-400">Proyecto Terminado</span>
                        </div>
                      </div>

                      <Link
                        to="/proyectos/eds-la-llanerita-guamo"
                        className="w-full py-3 px-4 bg-primary hover:bg-secondary text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
                      >
                        <span>Ver Ficha Técnica EDS El Guamo</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <span className="text-[11px] font-bold tracking-wider uppercase text-cyan-400 bg-cyan-500/15 border border-cyan-500/30 px-3 py-1 rounded-full">
                          Innovación OpenBIM · SSOT
                        </span>
                        <span className="text-xs text-gray-400 font-mono">Guamal, Meta</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                        EDS Guamal: Gemelo Digital LOD 400
                      </h3>
                      <p className="text-xs text-gray-300 leading-relaxed mb-4">
                        Ingeniería de vanguardia con Single Source of Truth (SSOT): modelado algorítmico OpenBIM IFC4, canopy en V de 37 m, accesos viales RN6509 y muros cantilever.
                      </p>

                      <div className="space-y-2 mb-5 text-xs font-mono">
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Predio El Challet</span>
                          <span className="font-semibold text-white">5.624 m² Área Total</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Cubierta Metálica</span>
                          <span className="font-semibold text-white">Canopy en V 37.00 m (322 m²)</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Interoperabilidad</span>
                          <span className="font-semibold text-cyan-400">OpenBIM IFC4 · LOD 400</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-gray-400">Metodología</span>
                          <span className="font-semibold text-white">Gemelo Digital & SSOT</span>
                        </div>
                      </div>

                      <Link
                        to="/proyectos/eds-guamal-infraestructura-vial"
                        className="w-full py-3 px-4 bg-primary hover:bg-secondary text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
                      >
                        <span>Ver Ficha Técnica y Renders Guamal</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </>
                  )}

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      {/* Intro Stats */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-12 mb-16">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-b-4 border-primary dark:border-blue-500 transition-colors duration-300">
          {[
            { icon: Award, label: 'Experiencia', value: '+26 Años' },
            { icon: Users, label: 'Profesionales', value: 'Personal Certificado' },
            { icon: Globe, label: 'Cobertura', value: 'Colombia e Internacional' },
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-full text-primary dark:text-blue-400">
                <stat.icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wide">{stat.label}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROYECTOS INSIGNIA 2026 ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-gray-100 dark:border-gray-800">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 dark:bg-blue-900/30 text-primary dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-3">
              Portafolio Técnico 2026
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Proyectos Insignia y Casos de Estudio
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base mt-2 max-w-2xl">
              Evidencia de nuestra capacidad técnica en infraestructura vial, cálculo sismorresistente y consultoría de gran escala.
            </p>
          </div>
          <button
            onClick={() => navigate('/proyectos')}
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-primary dark:text-blue-400 font-bold hover:gap-3 transition-all"
          >
            Ver todos los proyectos <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Proyecto 1: EDS Guamal */}
          <div 
            onClick={() => navigate('/proyectos/eds-guamal-infraestructura-vial')}
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col cursor-pointer"
          >
            <div className="relative h-52 overflow-hidden">
              <img 
                src="/images/projects/canopy_guamal_lod400.jpg" 
                alt="EDS Guamal Infraestructura" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                En Ejecución
              </div>
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                Guamal, Meta
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">
                Estación de Servicio 4G
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                EDS Guamal: Carriles y Muros
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed flex-grow">
                Diseño vial de aceleración LOD 400, muros en voladizo (cantilever) de contención, cruces de drenaje en 36" y canopy de grandes luces.
              </p>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs font-bold text-primary dark:text-blue-400">
                <span>Ver Detalles</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Proyecto 2: Cárcamos Estancos y Cubierta 8.50 m Duitama */}
          <div 
            onClick={() => navigate('/proyectos/carcamo-cubierta-voladizo-duitama')}
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col cursor-pointer"
          >
            <div className="relative h-52 overflow-hidden">
              <img 
                src="/images/projects/carcamo_cubierta_duitama_panoramica.jpg" 
                alt="Cárcamos Estancos y Cubierta en Voladizo 8.50 m Duitama" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                ACI 350 · P-Delta
              </div>
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                Duitama, Boyacá
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-1">
                Infraestructura Industrial
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                Cárcamos y Cubierta Voladizo 8.50 m
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed flex-grow">
                2 cárcamos estancos ACI 350 para tractomulas C3-S3, cubierta cantilever de 8.50 x 12.00 m en celosía ASTM A36 y gemelo OpenBIM IFC4 LOD 400.
              </p>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs font-bold text-primary dark:text-blue-400">
                <span>Ver Detalles</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Proyecto 3: Cabaña Tato */}
          <div 
            onClick={() => navigate('/proyectos/cabana-campestre-estilo-suizo')}
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col cursor-pointer"
          >
            <div className="relative h-52 overflow-hidden">
              <img 
                src="/images/projects/cabana_tato_frontal_via_4k.jpg" 
                alt="Cabaña Alpina A-Frame 3 Niveles OpenBIM LOD 400" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                Arquitectura BIM
              </div>
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                Duitama, Boyacá
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-1">
                Estructuras Especiales
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                Cabaña Alpina A-Frame en 3 Niveles
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed flex-grow">
                Cálculo no lineal OpenSeesPy NSR-10 DES y gemelo digital OpenBIM IFC4 LOD 400: pórticos HSS, cerchas Warren y ménsulas C.11.8 en Duitama.
              </p>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs font-bold text-primary dark:text-blue-400">
                <span>Ver Detalles</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Proyecto 4: Puentes Bailey */}
          <div 
            onClick={() => navigate('/proyectos/diseno-estructural-puentes-bailey')}
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col cursor-pointer"
          >
            <div className="relative h-52 overflow-hidden">
              <img 
                src="/images/projects/puente_bailey_4k.jpg" 
                alt="Diseño Estructural de Puentes Bailey" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                Norma CCP-14
              </div>
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                Tolima
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-[10px] font-bold text-primary dark:text-blue-400 uppercase tracking-widest mb-1">
                Infraestructura Vial
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                Diseño Estructural de Puentes Bailey
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed flex-grow">
                Modelado OpenBIM LOD 400, cálculo sismorresistente bajo norma CCP-14, estribos de concreto y despiece de armaduras para puente de 42 m de luz.
              </p>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs font-bold text-primary dark:text-blue-400">
                <span>Ver Detalles</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Proyecto 5: Tanques de Almacenamiento */}
          <div 
            onClick={() => navigate('/servicios/tanques-almacenamiento-industrial')}
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col cursor-pointer"
          >
            <div className="relative h-52 overflow-hidden">
              <img 
                src="/images/projects/tanque_industrial_master.jpg" 
                alt="Tanques de Almacenamiento Industrial" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                AWWA D103 / NFPA 22
              </div>
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                Industrial
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-[10px] font-bold text-primary dark:text-blue-400 uppercase tracking-widest mb-1">
                Almacenamiento y Fluidos
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                Tanques de Almacenamiento Industrial
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed flex-grow">
                Diseño estructural de losas de fondo NSR-10 y suministro de tanques pernados y vitrificados de 4 a 4.000 m³ para agua potable y redes contra incendio.
              </p>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs font-bold text-primary dark:text-blue-400">
                <span>Ver Servicios</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Proyecto 6: Edificaciones Multi-Piso Curadurías */}
          <div 
            onClick={() => navigate('/servicios/structopro')}
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col cursor-pointer"
          >
            <div className="relative h-52 overflow-hidden">
              <img 
                src="/images/projects/structopro_oficinas_lod400.jpg" 
                alt="Edificaciones Multi-Piso OpenBIM NSR-10" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 bg-cyan-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                NSR-10 · +10 Curadurías
              </div>
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                StructoPro
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-1">
                Software & Consultoría
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                Edificaciones Multi-Piso OpenBIM
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed flex-grow">
                Sistemas aporticados y duales con pantallas C.21.9, control de derivas, geotecnia y planos DXF/IFC aprobados en más de 10 proyectos de curaduría.
              </p>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs font-bold text-primary dark:text-blue-400">
                <span>Explorar StructoPro</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

{/* Services Preview */}
      <section id="servicios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-0 pb-16">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Servicios profesionales de ingeniería y licenciamiento</h2>
            <div className="h-1 w-20 bg-primary dark:bg-blue-500 rounded-full"></div>
          </div>
          <button
            onClick={() => navigate('/servicios')}
            className="hidden md:flex items-center text-primary dark:text-blue-400 font-bold hover:text-secondary dark:hover:text-blue-300 transition-colors"
          >
            VER TODOS <ArrowRight className="w-5 h-5 ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} openLightbox={openLightbox} />
          ))}
        </div>
      </section>

      {/* ── SERIE TÉCNICA STRUCTOPRO (EP. 01 AL 12) EN PORTADA ────── */}
      <StructoProVideoGallery mode="showcase" />

      {/* ========== EXPERIENCIA EN LICENCIAS ========== */}
      {/* Licencias de Construcción & Consultoría Técnica NSR-10 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-gray-100 dark:border-gray-800">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 overflow-hidden relative">
          
          {/* Luz de acento sutil de fondo */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            
            {/* Columna Izquierda: Mensaje, Autoridad y KPIs */}
            <div className="lg:col-span-7">
              <span className="px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase bg-blue-500/15 border border-blue-500/30 text-blue-400 inline-flex items-center gap-2 mb-4">
                <CheckCircle2 size={14} className="text-blue-400" />
                Viabilidad Técnica ante Curadurías & Planeación
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                Gestión de Licencias de Construcción, Memorias y Peritajes NSR-10
              </h2>
              
              <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed">
                Aseguramos la viabilidad jurídica y técnica de tu proyecto. Elaboramos y radicamos el expediente completo ante curadurías urbanas y secretarías de planeación en todo el país: estudios de suelos certificados, cálculo sismorresistente NSR-10, planos hidrosanitarios, eléctricos, redes contra incendio y coordinación técnica integral.
              </p>

              {/* Mini KPIs de Confianza */}
              <div className="grid grid-cols-3 gap-3 mb-6 py-4 px-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <div className="text-2xl font-black text-white">+100</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Trámites Exitosos</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-blue-400">100%</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Alineación NSR-10</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">LOD 400</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Planos ICONTEC</div>
                </div>
              </div>

              {/* Tipologías */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Vivienda unifamiliar, bifamiliar y multifamiliar",
                  "Locales comerciales, centros logísticos y bodegas",
                  "Estaciones de servicio (EDS) y obras viales",
                  "Reforzamientos estructurales y peritajes forenses"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/573227696769?text=Hola%20KONTE%2C%20requiero%20asesor%C3%ADa%20y%20gesti%C3%B3n%20para%20un%20tr%C3%A1mite%20de%20Licencia%20de%20Construcci%C3%B3n."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-secondary text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-primary/50 text-sm"
                >
                  Consultar Trámite de Licencia
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta Visual de Proyecto Aprobado */}
            <div className="lg:col-span-5">
              <div 
                className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl group cursor-pointer bg-slate-950"
                onClick={() => openLightbox(0, ["/images/projects/structopro_oficinas_lod400.jpg"])}
              >
                <div className="h-80 sm:h-96 relative overflow-hidden">
                  <img
                    src="/images/projects/structopro_oficinas_lod400.jpg"
                    alt="Edificio corporativo con pantallas C.21 aprobado en curaduría - KONTE"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  {/* Badge superior */}
                  <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                    Expediente Curaduría Aprobado
                  </div>

                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 p-2 rounded-lg">
                    <ZoomIn className="text-white w-5 h-5 drop-shadow-md" />
                  </div>

                  {/* Ficha técnica flotante al pie */}
                  <div className="absolute bottom-3 left-3 right-3 p-4 bg-slate-950/90 backdrop-blur-md rounded-xl border border-white/10 text-xs">
                    <div className="font-bold text-white text-sm mb-1">
                      Edificación Aporticada & Pantallas C.21
                    </div>
                    <p className="text-gray-300 text-[11px] leading-relaxed">
                      Despiece estructural completo, memorias de cálculo modal espectral, control de derivas y radicación exitosa en curaduría urbana.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
\n{/* Moving Image Gallery Strip - Interactive */}
      <section className="w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-10 mb-20 overflow-hidden transition-colors duration-300">
        <div className="relative w-full">
          <div className="flex animate-scroll hover:pause">
            {/* Image Set 1 */}
            <div className="flex gap-8 px-4 items-center min-w-max">
              {SCROLL_IMAGES.map((img, idx) => (
                <div
                  key={`s1-${idx}`}
                  className="relative group/img h-40 w-64 overflow-hidden rounded-xl shadow-md border border-gray-200 dark:border-gray-700 cursor-pointer"
                  onClick={() => openLightbox(idx, SCROLL_IMAGES)}
                >
                  <img
                    src={img}
                    alt={SCROLL_LABELS[idx] || "Galería de Proyectos KONTE Ingeniería"}
                    className="h-full w-full object-cover opacity-90 group-hover/img:opacity-100 group-hover/img:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover/img:opacity-100 transform scale-50 group-hover/img:scale-100 transition-all duration-300 w-8 h-8 drop-shadow-lg" />
                  </div>
                </div>
              ))}
            </div>
            {/* Image Set 2 (Duplicate for infinity) */}
            <div className="flex gap-8 px-4 items-center min-w-max">
              {SCROLL_IMAGES.map((img, idx) => (
                <div
                  key={`s2-${idx}`}
                  className="relative group/img h-40 w-64 overflow-hidden rounded-xl shadow-md border border-gray-200 dark:border-gray-700 cursor-pointer"
                  onClick={() => openLightbox(idx, SCROLL_IMAGES)}
                >
                  <img
                    src={img}
                    alt={SCROLL_LABELS[idx] || "Proyectos de Construcción en Boyacá"}
                    className="h-full w-full object-cover opacity-90 group-hover/img:opacity-100 group-hover/img:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover/img:opacity-100 transform scale-50 group-hover/img:scale-100 transition-all duration-300 w-8 h-8 drop-shadow-lg" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            display: flex;
            width: max-content;
            animation: scroll 80s linear infinite; /* Slower animation for photos */
          }
          .hover\\:pause:hover {
            animation-play-state: paused;
          }
        `}</style>
      </section>

      
    </div>
  );
};

export default Home;
