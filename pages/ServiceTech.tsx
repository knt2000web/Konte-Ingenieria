import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Page } from '../types';
import {
  CheckCircle2,
  Code,
  Database,
  Cpu,
  Globe,
  BarChart3,
  Zap,
  ArrowRight,
  ChevronRight,
  ArrowDown,
  ZoomIn,
  Terminal,
  Layers,
  Bot,
  Box,
  FileText,
  ShieldCheck,
  BrainCircuit,
  Activity,
  Building2,
} from 'lucide-react';

interface ServiceTechProps {
  setPage?: (page: Page) => void;
  openLightbox: (index: number, images: string[]) => void;
}

const ServiceTech: React.FC<ServiceTechProps> = ({ openLightbox }) => {
  const navigate = useNavigate();
  const waLink =
    'https://wa.me/573227696769?text=Hola%20KONTE%2C%20me%20interesa%20conocer%20los%20avances%20tecnol%C3%B3gicos%2C%20automatizaci%C3%B3n%20OpenBIM%20y%20desarrollo%20a%20medida.';

  const advances = [
    {
      badge: 'Arquitectura SSOT',
      title: 'Ecosistema StructoPro OpenBIM (73 Módulos)',
      desc: 'Plataforma modular en la nube con 28 paquetes desacoplados bajo esquema Única Fuente de la Verdad (contracts, cálculo analítico, despiece LOD 400, IFC4, APU Nivel 4, memorias y visor 3D).',
      metric: '+820 pruebas pytest',
      icon: Layers,
      accent: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
    },
    {
      badge: 'Cálculo Avanzado',
      title: 'Motor OpenSeesPy y Post-Procesado estilo SAP2000',
      desc: 'Análisis estructural lineal, modal espectral y por etapas constructivas en Python puro. Mapas de calor de desplazamientos |u|, diagramas M-V-P y animaciones de modos de vibración.',
      metric: 'NSR-10 · ACI 318 · CCP-14',
      icon: Activity,
      accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    },
    {
      badge: 'OpenBIM Nativo',
      title: 'Exportación IFC4 y Despiece Físico LOD 400',
      desc: 'Generación directa con ifcopenshell georreferenciada (MAGNA-SIRGAS / WGS84), armaduras reales IfcReinforcingBar con ganchos a 135°, pernos AISC y visor WebGL 3D con concreto Rayos X.',
      metric: 'IFC4 + WebGL Plotly',
      icon: Box,
      accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    },
    {
      badge: 'Curadurías y Taller',
      title: 'Memorias Duales DOCX/PDF, DXF R2018 y APU Nivel 4',
      desc: 'Emisión automática de memorias técnicas legales en Word y PDF (ReportLab sin LibreOffice), planos DXF R2018 con rótulo ICONTEC, cartilla comercial de acero y presupuestos APU desagregados.',
      metric: 'NSR-10 A.1.5.3 / Ley 400',
      icon: FileText,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      badge: 'Infraestructura & Vías',
      title: 'Motor CAD a OpenBIM e Ingeniería Especializada',
      desc: 'Conversión algorítmica de planimetría 2D (DWG/DXF) en gemelos digitales de vías INVIAS/ANI, muros de contención, puentes Bailey CCP-14, canopies EDS, tanques NFPA 30 y energía solar.',
      metric: 'DWG/DXF a IFC4',
      icon: Building2,
      accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20',
    },
    {
      badge: 'Gestión & IA Aplicada',
      title: 'Suite ERP Civil, Bitácora IA y Portales Corporativos',
      desc: 'Control de obra en tiempo real con Valor Ganado (EVM / Curva S), Kardex PPP, actas de subcontratos, inspección patológica AIS-410, conversor predial, ortofotos y portales React/TypeScript.',
      metric: 'Trazabilidad 4D / 5D',
      icon: BrainCircuit,
      accent: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20',
    },
  ];

  const solutions = [
    {
      title: 'Desarrollo Web y SEO Técnico',
      icon: Globe,
      desc: 'Diseño y desarrollo de sitios web corporativos, portales de seguimiento (SPAE / clientes) y plataformas web completas con React, TypeScript y pre-renderizado estático para posicionar en Google.',
      items: ['Sitios web corporativos', 'Pre-renderizado SSG + Schema.org', 'Portales web React + TypeScript', 'Diseño responsive y rápido'],
      color: 'from-blue-600 to-blue-700',
    },
    {
      title: 'APIs REST y Automatización Empresarial',
      icon: Cpu,
      desc: 'Integración automática entre formularios, Excel, facturación, PDFs e inventarios mediante servicios backend en Python (FastAPI) para eliminar digitación manual.',
      items: ['APIs FastAPI y microservicios', 'Lectura masiva de PDFs y planos', 'Automatización de reportes y actas', 'Conector de sistemas y formularios'],
      color: 'from-sky-600 to-blue-700',
    },
    {
      title: 'Ingeniería de Datos y ETL en Python',
      icon: Database,
      desc: 'Pipelines automatizados en Python para extraer, limpiar y transformar información técnica desde archivos locales, tablas Excel, consultas web y APIs.',
      items: ['Pipelines ETL en Python', 'Procesamiento con Pandas y JSON', 'Validación automática de calidad', 'Reportes ejecutivos automatizados'],
      color: 'from-emerald-600 to-teal-600',
    },
    {
      title: 'Bases de Datos Relacionales SQL',
      icon: Layers,
      desc: 'Diseño, optimización y administración de bases de datos PostgreSQL, SQL Server, MySQL y Supabase para inventarios, catálogos APU, clientes y trazabilidad.',
      items: ['Modelado relacional SQL', 'Consultas y rendimiento optimizado', 'Migración de Excel a SQL con JWT', 'Control de integridad y respaldos'],
      color: 'from-indigo-600 to-blue-600',
    },
    {
      title: 'Automatización Científica con Python',
      icon: Terminal,
      desc: 'Motores paramétricos personalizados para cálculos normativos NSR-10/RETIE/CCP-14, generación automática de planos DXF R2018, archivos IFC4 y memorias PDF/Word.',
      items: ['Cálculos normativos en Python', 'Generación DXF R2018 e IFC4', 'Compilación automática DOCX / PDF', 'Motores de ingeniería reutilizables'],
      color: 'from-cyan-600 to-blue-600',
    },
    {
      title: 'Integración de IA y Dashboards',
      icon: Bot,
      desc: 'Inteligencia artificial aplicada, visores 3D WebGL LOD 400 y tableros financieros EVM con Curva S conectados directamente a bases de datos SQL.',
      items: ['Asistentes IA con modelos Gemini', 'Tableros KPI, EVM y Curva S', 'Visores 3D WebGL interactivos', 'Análisis documental inteligente'],
      color: 'from-purple-600 to-indigo-600',
    },
  ];

  const techStack = [
    { name: 'Python & FastAPI', desc: 'APIs · OpenSeesPy · ETL', icon: Terminal },
    { name: 'SQL & PostgreSQL', desc: 'SQL Server · MySQL · Supabase', icon: Database },
    { name: 'React & TypeScript', desc: 'Páginas Web & Portales', icon: Code },
    { name: 'Automatización Cloud', desc: 'Scripts · PDF · Excel · APIs', icon: Cpu },
    { name: 'OpenBIM / ifcopenshell', desc: 'IFC4 · LOD 400', icon: Box },
    { name: 'ezdxf & ReportLab', desc: 'DXF R2018 · PDF / DOCX', icon: FileText },
    { name: 'Plotly WebGL 3D', desc: 'Rayos X y Modos SAP', icon: BarChart3 },
    { name: 'IA / Modelos Gemini', desc: 'Bitácora y Análisis', icon: BrainCircuit },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 bg-white dark:bg-slate-900 min-h-screen transition-colors duration-300">
      {/* Hero Section */}
      <div
        className="relative h-[500px] w-full overflow-hidden group cursor-pointer"
        onClick={() =>
          openLightbox(0, [
            '/images/projects/cad_to_bim_clear_composite.jpg',
            '/images/projects/structopro_oficinas_lod400.jpg',
          ])
        }
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-indigo-950/85 to-slate-900/65 z-10 group-hover:from-slate-950/90 transition-all" />
        <img
          src="/images/projects/cad_to_bim_clear_composite.jpg"
          alt="Tecnología, OpenBIM y Transformación Digital KONTE"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-8 right-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="text-white w-8 h-8 drop-shadow-lg" />
        </div>

        <div className="absolute inset-0 z-20 flex items-center pointer-events-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl pointer-events-auto">
              <div className="flex items-center gap-2 text-blue-300 mb-4 text-sm font-bold tracking-wider uppercase">
                <span onClick={() => navigate('/servicios')} className="cursor-pointer hover:text-white transition-colors">
                  Servicios
                </span>
                <ChevronRight className="w-4 h-4" />
                <span>Tecnología e Innovación OpenBIM</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                Tecnología, Software e Innovación OpenBIM
              </h1>
              <p className="text-lg md:text-xl text-slate-200 font-light leading-relaxed max-w-2xl">
                Motores propios de cálculo estructural, automatización CAD a OpenBIM IFC4, ERP civil en tiempo real y desarrollo de software empresarial a medida.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contenedor Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-30 mb-20">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-12 border border-slate-200 dark:border-slate-700 border-t-4 border-t-indigo-600 dark:border-t-blue-500 transition-colors duration-300">
          {/* 1. INTRODUCCIÓN Y MÉTRICAS REALES (CONTRASTE CORREGIDO) */}
          <div className="mb-16">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
              <div className="w-full lg:w-7/12">
                <span className="text-indigo-600 dark:text-blue-400 font-bold tracking-widest text-xs uppercase mb-2 inline-block bg-indigo-50 dark:bg-blue-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-blue-500/20">
                  1. Ingeniería + Software Propio
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight">
                  Soluciones Digitales Creadas Desde la Obra Real
                </h2>
                <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
                  En KONTE combinamos más de <strong>26 años</strong> de trayectoria en ingeniería civil con capacidades propias de programación científica, modelado OpenBIM LOD 400, análisis OpenSeesPy e inteligencia artificial aplicada.
                </p>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  Todo el desarrollo tecnológico que implementamos para nuestros clientes nace de herramientas probadas en proyectos reales: desde el ecosistema <strong>StructoPro</strong> con 73 módulos en operación, hasta motores automáticos que reducen hasta en un <strong>90%</strong> los tiempos de cálculo, dibujo de planos DXF y estructuración de memorias técnicas.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate('/servicios/programacion-python-sql-web')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-bold rounded-xl transition-all shadow-md"
                  >
                    <span>Servicios Python, SQL y Páginas Web</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigate('/servicios/structopro')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-secondary dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md"
                  >
                    <span>Explorar Suite StructoPro (73 Módulos)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white text-sm font-bold rounded-xl transition-all border border-slate-200 dark:border-slate-600"
                  >
                    <span>Cotizar Desarrollo a Medida</span>
                  </a>
                </div>
              </div>

              {/* Panel de Métricas de Alto Contraste */}
              <div className="w-full lg:w-5/12 bg-slate-50 dark:bg-slate-900/90 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-700 shadow-lg">
                <div className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-blue-400 mb-5 pb-3 border-b border-slate-200 dark:border-slate-800">
                  Capacidades Tecnológicas Verificadas
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-600/10 dark:bg-blue-500/15 border border-indigo-500/20 dark:border-blue-500/30 p-3 rounded-xl shrink-0">
                      <Layers className="w-7 h-7 text-indigo-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-none mb-1">
                        73 Módulos
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 uppercase font-bold tracking-wide">
                        28 Paquetes SSOT OpenBIM LOD 400
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="bg-cyan-600/10 dark:bg-cyan-500/15 border border-cyan-500/20 dark:border-cyan-500/30 p-3 rounded-xl shrink-0">
                      <Zap className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-none mb-1">
                        Hasta 90%
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 uppercase font-bold tracking-wide">
                        Reducción de Tiempo en Diseño y Planos
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-600/10 dark:bg-emerald-500/15 border border-emerald-500/20 dark:border-emerald-500/30 p-3 rounded-xl shrink-0">
                      <ShieldCheck className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-none mb-1">
                        Full-Stack + BIM
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 uppercase font-bold tracking-wide">
                        +820 Pruebas Automatizadas Pytest
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. RESUMEN DE AVANCES TECNOLÓGICOS CONSTRUIDOS */}
          <div className="mb-20 pt-10 border-t border-slate-200 dark:border-slate-700">
            <div className="text-center mb-12">
              <span className="text-indigo-600 dark:text-blue-400 font-bold tracking-widest text-xs uppercase bg-indigo-50 dark:bg-blue-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-blue-500/20">
                2. Avances Reales Desarrollados
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
                Resumen Ejecutivo de Desarrollos e Innovación
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mt-3 text-sm md:text-base">
                Síntesis de la arquitectura de software, automatización normativa e interoperabilidad OpenBIM construida e integrada en los proyectos actuales de KONTE.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advances.map((adv, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-900/70 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className={`p-2.5 rounded-xl border ${adv.accent}`}>
                      <adv.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
                      {adv.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                    {adv.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-grow mb-4">
                    {adv.desc}
                  </p>
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700/80 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500 dark:text-slate-400">Estándar:</span>
                    <span className="font-bold text-indigo-600 dark:text-blue-400">{adv.metric}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. PORTAFOLIO DE SOLUCIONES PARA EMPRESAS */}
          <div className="mb-20 pt-10 border-t border-slate-200 dark:border-slate-700">
            <div className="text-center mb-12">
              <span className="text-indigo-600 dark:text-blue-400 font-bold tracking-widest text-xs uppercase bg-indigo-50 dark:bg-blue-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-blue-500/20">
                3. Portafolio Digital a Medida
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
                Servicios Tecnológicos para Constructoras y Empresas
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-3 text-sm md:text-base">
                Adaptamos nuestro stack tecnológico para automatizar cálculos, procesos documentales y presencia digital en su organización.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutions.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900/70 p-6 rounded-xl transition-all duration-300 hover:shadow-xl border border-slate-200 dark:border-slate-700 group hover:border-blue-500 dark:hover:border-blue-400 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`bg-gradient-to-r ${card.color} p-3 rounded-lg inline-flex w-fit mb-4 shadow-sm`}>
                    <card.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{card.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                    {card.desc}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    {card.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <div className="w-1.5 h-1.5 bg-indigo-500 dark:bg-blue-400 rounded-full shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 3B. NUEVAS LÍNEAS DE SERVICIO CON RENDERS 3D OPENBIM (ENTREGABLES_FINALES) */}
          <div className="mb-20 pt-10 border-t border-slate-200 dark:border-slate-700">
            <div className="text-center mb-10">
              <span className="text-indigo-600 dark:text-blue-400 font-bold tracking-widest text-xs uppercase bg-indigo-50 dark:bg-blue-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-blue-500/20">
                Catálogo Audiovisual y Renders OpenBIM 2026
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
                9 Especialidades Modeladas en Blender 3D y Rayos X LOD 400
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mt-3 text-sm md:text-base">
                Muestra visual de las líneas de servicio desarrolladas con cálculo paramétrico Python, planos DXF ICONTEC, memorias DOCX/PDF y gemelo OpenBIM IFC4.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: '01 · Puentes Bailey CCP-14',
                  norm: 'CCP-14 · HL-93 · 5–8 Días',
                  img: '/images/projects/puente_bailey_4k.jpg',
                  alt: 'Puente Bailey CCP-14 KONTE',
                  route: '/servicios/puentes-bailey-obras-viales',
                },
                {
                  title: '02 · Placa Huella INVIAS',
                  norm: 'Cartilla INVIAS · PH-01 · D=36"',
                  img: '/images/projects/placa_huella_invias_3d.jpg',
                  alt: 'Diseño Placa Huella INVIAS 3D',
                  route: '/servicios/puentes-bailey-obras-viales',
                },
                {
                  title: '03 · Edificaciones Concreto NSR-10',
                  norm: 'NSR-10 · Pantallas C.21 · LOD 400',
                  img: '/images/projects/edificacion_concreto_grua_3d.jpg',
                  alt: 'Edificación en Concreto NSR-10 con Grúa 3D',
                  route: '/servicios/diseno-estructural-nsr-10',
                },
                {
                  title: '04 · Albergues Modulares Grupo IV',
                  norm: 'NSR-10 I=1.50 · Esfera / UNGRD',
                  img: '/images/projects/albergue_grupo_iv_openbim_3d.jpg',
                  alt: 'Albergue Comunitario Grupo IV OpenBIM',
                  route: '/servicios/infraestructura-hospitalaria',
                },
                {
                  title: '05 · Coliseos y Estructuras Metálicas',
                  norm: 'NSR-10 Tít. F · AISC 360 · AWS D1.1',
                  img: '/images/projects/coliseo_metalico_atirantado_3d.jpg',
                  alt: 'Coliseo Metálico Atirantado 3D',
                  route: '/servicios/diseno-estructural-nsr-10',
                },
                {
                  title: '06 · Corredores Viales y Drenajes',
                  norm: 'ANI / INVIAS · Res. 1361 / 716',
                  img: '/images/projects/corredor_vial_obra_drenaje_3d.jpg',
                  alt: 'Corredor Vial y Drenajes 3D',
                  route: '/servicios/gestion-ani',
                },
                {
                  title: '07 · Geotecnia y Taludes Anclados',
                  norm: 'Bishop / Fellenius · NSR-10 Tít. H',
                  img: '/images/projects/geotecnia_talud_anclado_3d.jpg',
                  alt: 'Estabilidad de Taludes Anclados 3D',
                  route: '/servicios/consultoria-patologia-topografia',
                },
                {
                  title: '08 · Energía Solar FV (Con Video)',
                  norm: 'RETIE · Ley 1715 · Hasta 250 kW',
                  img: '/images/services/energia_solar_cubierta_3d.jpg',
                  alt: 'Ingeniería Solar Fotovoltaica 3D',
                  route: '/servicios/energia-solar-fotovoltaica',
                },
                {
                  title: '09 · Conexiones en Guadua y Bambú',
                  norm: 'NSR-10 Título G.12 · Acero Inox.',
                  img: '/images/projects/estructura_guadua_bambu_3d.jpg',
                  alt: 'Estructuras en Guadua y Bambú 3D',
                  route: '/servicios/diseno-estructural-nsr-10',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all shadow-sm hover:shadow-xl flex flex-col group"
                >
                  <div
                    className="relative h-44 overflow-hidden cursor-pointer bg-slate-900"
                    onClick={() => openLightbox(0, [item.img])}
                  >
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 p-1.5 rounded-lg">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-grow justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-blue-400 uppercase tracking-wider block mb-1">
                        {item.norm}
                      </span>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                        {item.title}
                      </h4>
                    </div>
                    <button
                      onClick={() => navigate(item.route)}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-blue-400 hover:underline w-fit"
                    >
                      <span>Ver especialidad y ficha técnica</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. STACK TECNOLÓGICO (SIN EMOJIS, CON ICONOS VECTORIALES) */}
          <div className="mb-20 pt-10 border-t border-slate-200 dark:border-slate-700">
            <div className="text-center mb-10">
              <span className="text-indigo-600 dark:text-blue-400 font-bold tracking-widest text-xs uppercase bg-indigo-50 dark:bg-blue-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-blue-500/20">
                4. Stack Tecnológico
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
                Tecnologías en Producción
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {techStack.map((tech, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 p-5 rounded-xl text-center transition-all hover:shadow-md border border-slate-200 dark:border-slate-700 group"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600/10 dark:bg-blue-500/15 text-indigo-600 dark:text-blue-400 border border-indigo-500/20 dark:border-blue-500/30 mb-3 group-hover:scale-110 transition-transform">
                    <tech.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{tech.name}</h4>
                  <p className="text-xs text-indigo-600 dark:text-blue-400 font-semibold uppercase mt-1">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. METODOLOGÍA */}
          <div className="mb-20 pt-10 border-t border-slate-200 dark:border-slate-700">
            <div className="text-center mb-10">
              <span className="text-indigo-600 dark:text-blue-400 font-bold tracking-widest text-xs uppercase bg-indigo-50 dark:bg-blue-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-blue-500/20">
                5. Metodología
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
                Proceso de Implementación Técnica
              </h2>
            </div>

            <div className="relative border-l-4 border-indigo-200 dark:border-blue-800 ml-4 md:ml-0 md:border-l-0">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-indigo-200 dark:bg-blue-800 -translate-x-1/2"></div>

              {[
                {
                  fase: 'Fase 1: Diagnóstico y Reglas Normativas',
                  time: 'Semana 1',
                  items: ['Levantamiento de flujos de cálculo o gestión', 'Análisis de normativas vigentes (NSR-10 / INVIAS / ANI)', 'Definición de contratos de datos SSOT', 'Arquitectura técnica de solución'],
                },
                {
                  fase: 'Fase 2: Prototipo y Motor Analítico',
                  time: 'Semana 2-3',
                  items: ['Diseño de esquemas y contratos inmutables', 'Programación del núcleo de cálculo o pipeline ETL', 'Integración de visores 3D o interfaz React', 'Revisión funcional con el equipo técnico'],
                },
                {
                  fase: 'Fase 3: Exportadores y Pruebas Automatizadas',
                  time: 'Semana 3-5',
                  items: ['Generación automática de IFC4, DXF y DOCX/PDF', 'Batería de pruebas unitarias pytest y validación', 'Ajustes de rendimiento y contraste dual', 'Control de versiones en GitHub'],
                },
                {
                  fase: 'Fase 4: Despliegue y Soporte',
                  time: 'Continuo',
                  items: ['Publicación en la nube (Streamlit / Vercel)', 'Capacitación al personal técnico y administrativo', 'Documentación de uso y mantenimiento', 'Evolución continua ante cambios normativos'],
                },
              ].map((phase, idx) => (
                <div
                  key={idx}
                  className={`mb-10 relative md:flex items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="absolute left-[-22px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 bg-white dark:bg-slate-900 border-4 border-indigo-600 dark:border-blue-500 rounded-full flex items-center justify-center z-10 shadow-sm">
                    <span className="text-indigo-600 dark:text-blue-400 font-bold text-sm">{idx + 1}</span>
                  </div>

                  <div className="ml-8 md:ml-0 md:w-[45%] bg-slate-50 dark:bg-slate-900/80 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center gap-2 mb-3">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">{phase.fase}</h4>
                      <span className="bg-indigo-100 dark:bg-blue-500/20 text-indigo-700 dark:text-blue-300 px-2.5 py-1 rounded text-xs font-bold shrink-0">
                        {phase.time}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {phase.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-blue-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="hidden md:block md:w-[45%]"></div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. CASOS DE USO Y DIFERENCIALES */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 rounded-2xl p-8 md:p-12 text-white mb-16 relative overflow-hidden border border-slate-800 shadow-xl">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <span className="text-blue-400 font-bold tracking-widest text-xs uppercase mb-2 block">
                  6. Proyectos En Producción
                </span>
                <h3 className="text-2xl font-bold mb-6">Implementaciones Reales KONTE</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: 'Suite StructoPro OpenBIM (73 Módulos)',
                      desc: 'Plataforma web para diseño sismorresistente bajo 14 normas con motores OpenSeesPy, visores WebGL 3D, planos DXF R2018 y memorias ejecutivas DOCX/PDF.',
                    },
                    {
                      title: 'Motor CAD a OpenBIM — EDS Guamal (Meta)',
                      desc: 'Conversión automatizada de planimetría vial 2D a gemelo digital IFC4 LOD 400 (carriles de aceleración RN6509, muros cantilever, canopy y redes MEP).',
                    },
                    {
                      title: 'Plataforma Corporativa KONTE y Portal SPAE',
                      desc: 'Sitio web institucional React + TypeScript con catálogo de servicios, fichas técnicas SEO y módulo de trazabilidad documental para clientes.',
                    },
                    {
                      title: 'Automatización Orfeo, APUs y Bitácora IA',
                      desc: 'Herramientas internas para gestión de presupuestos Nivel 4, control de desviaciones EVM con Curva S y generación automática de informes PDF.',
                    },
                  ].map((item, i) => (
                    <li key={i} className="border-l-2 border-blue-400 pl-4">
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-slate-300 text-xs mt-1 leading-relaxed">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-blue-400 font-bold tracking-widest text-xs uppercase mb-2 block">
                  7. Diferenciales KONTE Tech
                </span>
                <h3 className="text-2xl font-bold mb-6">Ingeniería Real, No Solo Código</h3>
                <ul className="space-y-4">
                  {[
                    'Software diseñado directamente por ingenieros estructurales con +26 años de obra',
                    'Arquitectura SSOT certificada con más de 820 pruebas unitarias',
                    'Interoperabilidad abierta OpenBIM IFC4 para Archicad y Revit',
                    'Reducción de hasta 90% en horas-ingeniero para memorias y planos',
                    'Cumplimiento verificable con NSR-10, CCP-14, ACI 318, INVIAS y NFPA',
                    'Acompañamiento técnico y evolución continua en producción',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="bg-blue-600 rounded-full p-1 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium text-slate-200 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white/5 rounded-xl p-4 mt-6 backdrop-blur-sm border border-white/10">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-xl font-bold text-white">73</div>
                      <div className="text-[11px] text-slate-300">Módulos Activos</div>
                    </div>
                    <div className="border-x border-white/10">
                      <div className="text-xl font-bold text-blue-400">28</div>
                      <div className="text-[11px] text-slate-300">Paquetes SSOT</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-emerald-400">IFC4</div>
                      <div className="text-[11px] text-slate-300">LOD 400 Nativo</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          </div>

          {/* 8. PRÓXIMOS PASOS */}
          <div className="mb-16">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8 text-center">
              ¿Cómo Implementamos su Solución Digital?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { step: 1, title: 'Contactar', desc: 'Cuéntenos su necesidad técnica' },
                { step: 2, title: 'Diagnóstico', desc: 'Evaluación normativa y de datos' },
                { step: 3, title: 'Propuesta', desc: 'Alcance técnico y cronograma' },
                { step: 4, title: 'Desarrollo', desc: 'Iteración rápida con pruebas' },
                { step: 5, title: 'Entrega', desc: 'Sistema operando en la nube' },
              ].map((item, i) => (
                <div key={i} className="relative flex flex-col items-center text-center group">
                  <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-900 border-2 border-indigo-600 dark:border-blue-500 text-indigo-600 dark:text-blue-400 font-bold flex items-center justify-center text-lg mb-3 shadow-md group-hover:bg-indigo-600 dark:group-hover:bg-blue-600 group-hover:text-white transition-colors z-10">
                    {item.step}
                  </div>
                  {i < 4 && (
                    <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-slate-200 dark:bg-slate-700 -z-0"></div>
                  )}
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{item.desc}</p>
                  {i < 4 && (
                    <div className="md:hidden my-2">
                      <ArrowDown className="w-4 h-4 text-slate-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 9. CTA FINAL (CONTRASTE CORREGIDO) */}
          <div className="text-center bg-slate-50 dark:bg-slate-900/90 rounded-2xl p-8 md:p-10 border border-slate-200 dark:border-slate-700">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
              ¿Listo para Automatizar su Ingeniería o Empresa?
            </h2>
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8">
              Cuéntenos su requerimiento de software, automatización OpenBIM o integración empresarial y reciba una evaluación técnica inicial sin costo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-secondary dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-base font-bold rounded-xl transition-all shadow-xl hover:-translate-y-0.5 flex items-center gap-3 justify-center"
              >
                <span>SOLICITAR COTIZACIÓN</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <button
                onClick={() => navigate('/servicios/structopro')}
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-600 text-base font-bold rounded-xl transition-all flex items-center gap-2 justify-center"
              >
                <span>VER MÓDULOS STRUCTOPRO</span>
              </button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">
              Respuesta directa con el equipo de ingeniería en menos de 24 horas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceTech;
