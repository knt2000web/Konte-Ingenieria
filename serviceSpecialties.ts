import { SpecialtyPageConfig } from './types';

export const SPECIALTY_PAGES: SpecialtyPageConfig[] = [
  {
    slug: 'diseno-estructural-nsr-10',
    route: '/servicios/diseno-estructural-nsr-10',
    badge: 'Ingeniería Estructural NSR-10',
    h1: 'Diseño Estructural NSR-10, Metálicas, Guadua y Vulnerabilidad Sísmica',
    seoTitle: 'Diseño Estructural NSR-10 y Vulnerabilidad Sísmica | KONTE Ingeniería',
    seoDescription:
      'Firma de diseño estructural NSR-10 en Colombia: edificios en concreto, estructuras metálicas atirantadas, guadua Título G, albergues Grupo IV, vulnerabilidad sísmica y memorias COPNIA.',
    seoKeywords:
      'diseño estructural NSR-10, firma de ingeniería de diseño estructural, cálculo estructural Colombia, estudios de vulnerabilidad sísmica, estructuras metálicas AISC 360, conexiones guadua bambú NSR-10, planos estructurales curaduría, OpenBIM LOD 400',
    heroImage: '/images/projects/edificacion_concreto_grua_3d.jpg',
    heroAlt: 'Diseño estructural aporticado NSR-10 y pantallas sismo-resistentes KONTE',
    heroSummary:
      'Análisis dinámico modal espectral y no lineal OpenSeesPy en concreto reforzado, estructuras metálicas AISC 360 y guadua/bambú Título G con memorias firmadas COPNIA.',
    galleryImages: [
      '/images/projects/edificacion_concreto_grua_3d.jpg',
      '/images/projects/edificacion_concreto_rayosx_lod400.jpg',
      '/images/projects/coliseo_metalico_atirantado_3d.jpg',
      '/images/projects/estructura_guadua_bambu_3d.jpg',
    ],
    introBadge: 'Carrera Principal · Rigor Normativo',
    introTitle: 'Ingeniería Estructural Calculada Para Aprobación Curatorial y Obra Segura',
    introParagraphs: [
      'En KONTE diseñamos y verificamos edificaciones residenciales, comerciales, coliseos metálicos, albergues comunitarios Grupo IV y estructuras industriales bajo cumplimiento estricto del Reglamento Colombiano de Construcción Sismo Resistente (NSR-10, Títulos A al K). Cada proyecto integra más de 26 años de criterio constructivo con cálculo matricial en OpenSeesPy y despiece OpenBIM LOD 400.',
      'Entregamos expedientes completos listos para curaduría y construcción: modelos tridimensionales IFC4 con cero interferencias, control riguroso de derivas, despiece sísmico con estribos cerrados a 135 grados, planos DXF R2018 ICONTEC, cartilla comercial de acero y memorias de cálculo firmadas con matrícula profesional COPNIA.',
    ],
    kpis: [
      { value: '+26 Años', label: 'Experiencia Estructural' },
      { value: 'NSR-10 · ACI 318', label: 'Concreto, Acero y Guadua' },
      { value: 'IFC4 + DXF', label: 'Entregables OpenBIM LOD 400' },
    ],
    normsOrStack: ['NSR-10 Títulos A–K', 'ACI 318-19', 'AISC 360 / AWS D1.1', 'OpenSeesPy', 'OpenBIM IFC4 LOD 400'],
    capabilities: [
      {
        title: 'Edificaciones Aporticadas y Duales',
        desc: 'Pórticos resistentes a momento y sistemas combinados con pantallas sísmicas C.21 (DES / DMO) para proyectos de vivienda, oficinas y edificios multi-piso.',
      },
      {
        title: 'Estructuras Metálicas Atirantadas y Coliseos',
        desc: 'Cubiertas deportivas de grandes luces, canopies EDS, cerchas tubulares HSS y perfilería laminada bajo succión de viento NSR-10 B.6 y AISC 360.',
      },
      {
        title: 'Estudios de Vulnerabilidad Sísmica y Reforzamiento',
        desc: 'Diagnóstico estructural de edificaciones existentes (Capítulo A.10 NSR-10) y diseño de encamisados, muros adicionados o anclajes epóxicos.',
      },
      {
        title: 'Cimentaciones Superficiales y Profundas',
        desc: 'Zapatas aisladas, combinadas, vigas de amarre, losas macizas y cabezales sobre pilotes integrados con el estudio geotécnico Título H.',
      },
      {
        title: 'Albergues Modulares Grupo IV y Guadua Título G',
        desc: 'Edificaciones indispensables Grupo IV y conexiones metálicas industrializadas en bambú/guadua bajo NSR-10 Título G.12.',
      },
      {
        title: 'Revisión y Contestación Curatorial',
        desc: 'Auditoría normativa de planos y memorias existentes para resolver actas de observaciones ante curadurías y planeación.',
      },
    ],
    deliverables: [
      'Memoria de cálculo estructural detallada en Word (.docx) y PDF conforme a NSR-10 A.1.5.3',
      'Planos estructurales completos de cimentación, entrepisos, columnas, vigas, cubierta y uniones (DWG/DXF y PDF)',
      'Despiece constructivo y cartilla comercial de figuración de acero en kilogramos (NTC 2289)',
      'Modelo tridimensional OpenBIM IFC4 LOD 400 compatible con Revit y Archicad',
      'Memorial de responsabilidad civil estructural, copia de matrícula COPNIA y certificado de vigencia',
    ],
    processSteps: [
      {
        title: 'Recepción de Arquitectura y Geotecnia',
        desc: 'Revisamos planos arquitectónicos, estudio de suelos, zona de amenaza sísmica y requerimientos funcionales.',
      },
      {
        title: 'Pre-dimensionamiento y Análisis Sísmico',
        desc: 'Estructuramos pórticos, muros o cerchas metálicas con combinaciones gravitacionales, viento, granizo y sismo modal espectral.',
      },
      {
        title: 'Diseño de Elementos y Despiece LOD 400',
        desc: 'Verificamos cortante, flexión biaxial P-M, punzonamiento, derivas e integridad del núcleo confinado.',
      },
      {
        title: 'Emisión de Planos y Acompañamiento',
        desc: 'Entregamos el paquete completo firmado y respondemos cualquier requerimiento ante curaduría o revisor.',
      },
    ],
    relatedProjectIds: ['2026-carcamo-duitama', '2026-cabana', '12'],
    faqs: [
      {
        question: '¿Sus diseños estructurales y consultorías sirven para proyectos fuera de Boyacá o en el exterior?',
        answer:
          'Sí. Diseñamos y firmamos con matrícula profesional nacional COPNIA para proyectos en los 32 departamentos de Colombia (desde Boyacá, Meta, Santander, Cundinamarca, Tolima y Casanare hasta Nariño, Norte de Santander, Antioquia, Valle o Costa Caribe), y prestamos consultoría técnica remota y modelado bajo códigos internacionales (ACI 318, AISC, ASCE 7, NFPA) para clientes en el exterior.',
      },
      {
        question: '¿Incluyen el modelo BIM o solo planos 2D?',
        answer:
          'Además de los planos tradicionales en DWG/DXF y la memoria firmada en PDF, entregamos modelado OpenBIM IFC4 LOD 400 para evitar interferencias y facilitar la cubicación exacta en obra.',
      },
      {
        question: '¿Qué necesito para cotizar un diseño estructural?',
        answer:
          'Solo requerimos los planos arquitectónicos (en CAD o PDF), la ubicación del proyecto para determinar el espectro sísmico y el estudio de suelos si ya se encuentra elaborado.',
      },
      {
        question: '¿También responden observaciones si otra curaduría devolvió un proyecto?',
        answer:
          'Sí. Realizamos peritaje y actualización de cálculos o despieces para resolver actas de observaciones y lograr la viabilidad técnica definitiva.',
      },
    ],
    waMessage: 'Hola KONTE, requiero cotizar un Diseño Estructural o Estudio de Vulnerabilidad Sísmica NSR-10.',
    ctaTitle: '¿Necesita Diseño Estructural o Reforzamiento Bajo NSR-10?',
    ctaSubtitle:
      'Envíenos su proyecto arquitectónico o requerimientos de obra y reciba una propuesta técnica clara con tiempos y entregables exactos.',
  },
  {
    slug: 'energia-solar-fotovoltaica',
    route: '/servicios/energia-solar-fotovoltaica',
    badge: 'Energía Solar RETIE · NSR-10 · Ley 1715',
    h1: 'Diseño Integral de Paneles Solares y Plantas Fotovoltaicas (Cubierta y Terreno)',
    seoTitle: 'Diseño de Paneles Solares y Plantas Fotovoltaicas RETIE Ley 1715 | KONTE',
    seoDescription:
      'Ingeniería eléctrica, estructural y financiera de sistemas solares fotovoltaicos en cubierta con baterías de litio, plantas en terreno hasta 250 kW, estudio solar 365 días con dron RTK y beneficios Ley 1715.',
    seoKeywords:
      'diseño paneles solares Colombia, ingeniería fotovoltaica RETIE NTC 2050, plantas solares hasta 250 kW, estudio solar 365 días dron RTK, estructura antiviento paneles solares NSR-10, proyectos energía solar Ley 1715 CREG 174',
    heroImage: '/images/services/energia_solar_cubierta_3d.jpg',
    heroAlt: 'Diseño 3D de sistema solar fotovoltaico en cubierta industrial con respaldo KONTE',
    heroSummary:
      'No empieces comprando equipos sin cálculo. Diseñamos plantas solares a la medida en cubierta con baterías de litio (5 a 8 días) y terreno hasta 250 kW bajo RETIE, NTC 2050, NSR-10 y Ley 1715.',
    galleryImages: [
      '/images/services/energia_solar_cubierta_3d.jpg',
      '/images/services/energia_solar_rayosx_3d.jpg',
      '/images/services/energia_solar_plano_cubierta.jpg',
      '/images/services/energia_solar_plano_terreno.jpg',
    ],
    videoUrl: '/videos/konte_energia_solar_fv.mp4',
    videoPoster: '/images/services/energia_solar_cubierta_3d.jpg',
    videoTitle: 'Ingeniería Solar KONTE: Cubierta con Respaldo + Terreno hasta 250 kW',
    videoDescription:
      'Protección completa desde paneles hasta tablero general y SPT, cálculo estructural antiviento sobre cubierta NSR-10, análisis de sombras 365 días y evaluación financiera bajo Ley 1715.',
    introBadge: 'Electricidad + Estructura + Ley 1715',
    introTitle: 'Ingeniería Fotovoltaica Completa: Desde el Anclaje Antiviento Hasta la Conexión a Red',
    introParagraphs: [
      'Instalar energía solar sin ingeniería eléctrica y estructural previa expone las cubiertas a filtraciones, fallas por succión de viento, protecciones insuficientes o retornos económicos inflados. En KONTE calculamos integralmente la planta fotovoltaica adaptada a su recibo de energía, cubierta o terreno en Colombia.',
      'Ofrecemos dos servicios claros y modulares: el diseño de plantas solares en cubierta o terreno en baja tensión hasta 250 kW (entregado en 5 a 8 días hábiles), y el estudio solar en campo durante 365 días opcional mediante dron RTK, carta estereográfica 360 grados y análisis de horizonte topográfico real.',
    ],
    kpis: [
      { value: '5 a 8 Días', label: 'Diseño Solar en Cubierta' },
      { value: 'Hasta 250 kW', label: 'Plantas en Terreno Baja Tensión' },
      { value: 'RETIE · Ley 1715', label: 'Planos + Flujo de Caja' },
    ],
    normsOrStack: ['RETIE / NTC 2050 Sec. 690', 'NSR-10 Título B.6 Viento', 'Ley 1715 / CREG 174', 'Carta Solar 360° + Dron RTK', 'OpenBIM IFC4 + DXF'],
    capabilities: [
      {
        title: 'Diseño Solar en Cubierta con Respaldo en Litio',
        desc: 'Dimensionamiento completo de arreglos PV, inversor híbrido u on-grid, banco de baterías de litio, transferencia ATS, protecciones DC/AC y puesta a tierra.',
      },
      {
        title: 'Cálculo Estructural Antiviento y Anclajes NSR-10',
        desc: 'Verificación de correas y cubierta existente por succión de viento NSR-10 Título B.6, selección de rieles 6063-T6 y anclajes L-Foot impermeabilizados con EPDM.',
      },
      {
        title: 'Plantas Solares en Terreno Hasta 250 kW',
        desc: 'Implantación georreferenciada CTM12, estructuras de soporte hincadas o con zapatas en concreto, cerramiento y caseta de inversores y transformador.',
      },
      {
        title: 'Estudio Solar 365 Días con Dron RTK (Opcional)',
        desc: 'Medición de terreno en 20 días en campo con levantamiento fotogramétrico, perfil topográfico de horizonte 360°, mapa horario de irradiación y sombras reales.',
      },
      {
        title: 'Diagrama Unifilar y Matriz de Protecciones RETIE',
        desc: 'Planos listos para radicación ante operador de red y dictamen RETIE: fusibles gPV, descargadores SPD DC/AC, seccionamiento bajo carga y RCD Tipo B.',
      },
      {
        title: 'Evaluación Financiera y Beneficios Tributarios',
        desc: 'Análisis horario 24h generación vs consumo, presupuesto APU en pesos colombianos, TIR, tiempo de recuperación y beneficios Ley 1715 (renta e IVA).',
      },
    ],
    deliverables: [
      'Planos constructivos ICONTEC (Lámina FV-01 / SOL-01): implantación CTM12, diagrama unifilar completo y corte de anclaje',
      'Memoria de cálculo eléctrico RETIE / NTC 2050 Sec. 690 (caída de tensión, cortocircuito, conductores y puesta a tierra)',
      'Verificación estructural de cubierta, succión de viento y cimentaciones bajo NSR-10',
      'Lista comercial exacta de equipos, presupuesto APU detallado y flujo de caja proyectado bajo Ley 1715 y CREG 174',
    ],
    processSteps: [
      {
        title: 'Análisis de Factura y Geometría del Predio',
        desc: 'Evaluamos perfil de consumo energético, área de cubierta o terreno y ubicación para obtener radiación satelital oficial.',
      },
      {
        title: 'Diseño Eléctrico y Verificación Estructural',
        desc: 'Calculamos strings, inversor, banco de litio, protecciones RETIE y esfuerzos de viento sobre estructura de montaje.',
      },
      {
        title: 'Estudio Solar en Campo (Si Aplica en Terreno)',
        desc: 'Ejecutamos campaña topográfica con dron RTK (20 días) para mapear horizonte 360 grados y pérdidas reales por sombreado.',
      },
      {
        title: 'Entrega de Expediente Técnico Firmado',
        desc: 'Recibe planos DXF/PDF, unifilar, APU y memoria lista para compra controlada de equipos, conexión a red o licitación.',
      },
    ],
    relatedProjectIds: ['2026-eds-guamal', '2026-cabana'],
    faqs: [
      {
        question: '¿Por qué hacer el diseño antes de comprar los paneles e inversores?',
        answer:
          'Porque evita sobredimensionar equipos, asegura compatibilidad de voltaje en strings, protege su techo contra levantamiento por viento o goteras y garantiza cumplimiento previo ante el operador de red y RETIE.',
      },
      {
        question: '¿Cuánto demora el diseño solar en cubierta vs el estudio de terreno?',
        answer:
          'Los plazos son claros y separados: el diseño integral en cubierta se entrega en 5 a 8 días hábiles; si su proyecto es en terreno y requiere campaña opcional de medición solar en campo con dron RTK, toma 20 días en campo.',
      },
      {
        question: '¿Entregan análisis de rentabilidad bajo Ley 1715?',
        answer:
          'Sí. Incluimos balance horario, cálculo de ahorro estimado en factura, análisis APU de inversión y proyección financiera considerando deducciones y exclusiones de Ley 1715 y CREG 174.',
      },
    ],
    waMessage: 'Hola KONTE, me interesa cotizar el diseño de un sistema o planta de Energía Solar Fotovoltaica.',
    ctaTitle: 'Diseñe su Planta Solar Con Respaldo Eléctrico, Estructural y Financiero',
    ctaSubtitle:
      'Envíenos su última factura de energía y ubicación del predio para presentar una propuesta técnica a la medida.',
  },
  {
    slug: 'programacion-python-sql-web',
    route: '/servicios/programacion-python-sql-web',
    badge: 'Python · SQL · Páginas Web · Automatización',
    h1: 'Programación en Python, Bases de Datos SQL, Automatizaciones y Páginas Web',
    seoTitle: 'Desarrollo Python, Bases de Datos SQL y Páginas Web en Colombia | KONTE',
    seoDescription:
      'Servicios profesionales en Colombia de programación Python, automatización de procesos y reportes, arquitectura y consultas en bases de datos SQL, APIs, desarrollo web React y soluciones empresariales.',
    seoKeywords:
      'programación Python Colombia, automatización procesos Python, bases de datos SQL PostgreSQL SQL Server MySQL, desarrollo web React TypeScript Colombia, APIs FastAPI Python, pipelines ETL Excel PDF a SQL, optimización consultas SQL, KONTE software',
    heroImage: '/images/services/programacion_python_sql_web_konte.jpg',
    heroAlt: 'Estación de desarrollo de software en Python, arquitectura SQL y aplicaciones web KONTE',
    heroSummary:
      'Automatizamos procesos empresariales en Python, diseñamos y optimizamos bases de datos SQL y construimos páginas web corporativas y plataformas en la nube listas para producir resultados.',
    introBadge: 'Software Empresarial, Datos y Automatización',
    introTitle: 'Código Limpio, Automatización Real y Bases de Datos Confiables Para Su Negocio',
    introParagraphs: [
      'Muchas empresas pierden horas valiosas consolidando hojas de Excel a mano, cruzando facturas o PDFs repetitivos y sufriendo consultas lentas o páginas web que nadie encuentra en Google. En KONTE combinamos ingeniería de software práctica con rigor analítico para resolver esos cuellos de botella con soluciones limpias, rápidas y escalables.',
      'Trabajamos proyectos independientes de programación Python, arquitectura y optimización SQL, desarrollo de sitios web corporativos con SEO técnico pre-renderizado, portales administrativos y sistemas integrados con Inteligencia Artificial.',
    ],
    kpis: [
      { value: 'Python / FastAPI', label: 'Automatización, ETL y APIs' },
      { value: 'SQL / PostgreSQL', label: 'Bases de Datos Optimizadas' },
      { value: 'React + SEO SSG', label: 'Webs y Portales Corporativos' },
    ],
    normsOrStack: ['Python 3 · FastAPI · Pandas', 'PostgreSQL · SQL Server · MySQL · Supabase', 'React · TypeScript · Tailwind', 'ETL · PDF / Excel Automation', 'SEO Técnico & Pre-renderizado'],
    capabilities: [
      {
        title: 'Programación y Automatización en Python',
        desc: 'Scripts robustos, motores matemáticos, lectura/extracción masiva desde PDFs y Excel, generación automática de documentos Word/PDF/DXF y automatización de tareas diarias.',
      },
      {
        title: 'Bases de Datos Relacionales SQL',
        desc: 'Diseño limpio de tablas y relaciones, optimización de consultas lentas, migración de hojas sueltas hacia PostgreSQL, SQL Server, MySQL o Supabase con seguridad JWT.',
      },
      {
        title: 'Desarrollo de Páginas Web y SEO Técnico',
        desc: 'Sitios web corporativos ultra rápidos, arquitectura multipágina indexable en Google (SSG + Sitemap + Schema.org), diseño responsive y conversión directa por WhatsApp.',
      },
      {
        title: 'APIs REST, Backend y Microservicios',
        desc: 'Integración entre sistemas contables, inventarios, formularios web y plataformas internas mediante APIs documentadas en FastAPI / Node.',
      },
      {
        title: 'Pipelines ETL y Analítica de Negocio',
        desc: 'Limpieza automática de datos crudos para alimentar tableros de indicadores ejecutivos, auditorías financieras y reportes gerenciales sin trabajo manual.',
      },
      {
        title: 'Aplicaciones Web a Medida e IA Aplicada',
        desc: 'Portales para clientes, ERP livianos, buscadores internos y flujos inteligentes asistidos por modelos de lenguaje (Gemini / LLM) sobre documentos propios.',
      },
    ],
    deliverables: [
      'Código fuente modular, documentado y versionado en GitHub bajo buenas prácticas',
      'Modelo entidad-relación SQL, diccionario de datos, scripts reproducibles y respaldo automático',
      'Página web o aplicación desplegada en la nube (Vercel / Streamlit / servidor propio) lista para producción',
      'Capacitación práctica y transferencia completa del proyecto al equipo de su empresa',
    ],
    processSteps: [
      {
        title: 'Diagnóstico del Proceso Manual o Sistema Actual',
        desc: 'Identificamos cuellos de botella en Excel, SQL, reportes o visibilidad web y definimos la arquitectura más simple y efectiva.',
      },
      {
        title: 'Prototipo Funcional y Esquema de Datos',
        desc: 'Validamos scripts Python, estructura de base de datos SQL o bocetos web interactivos desde los primeros días.',
      },
      {
        title: 'Desarrollo, Pruebas y Optimización',
        desc: 'Implementamos pruebas automatizadas, afinamos rendimiento de consultas SQL y aseguramos indexación SEO.',
      },
      {
        title: 'Puesta en Producción y Soporte',
        desc: 'Publicamos en la nube con seguimiento inicial y documentación clara para operar sin fricciones.',
      },
    ],
    relatedProjectIds: ['2026-eds-guamal', '2026-carcamo-duitama'],
    faqs: [
      {
        question: '¿Realizan proyectos de Python, SQL o páginas web para empresas fuera del sector construcción o en el exterior?',
        answer:
          'Sí. Desarrollamos automatizaciones en Python, bases de datos SQL, APIs y sitios web profesionales para empresas de cualquier sector —comercios, firmas contables, seguridad, clínicas, logística e industria— en cualquier ciudad de Colombia o de forma remota internacional (por ejemplo en Estados Unidos).',
      },
      {
        question: '¿Pueden automatizar reportes repetitivos en Excel o cruce de cientos de PDFs?',
        answer:
          'Sí. Es uno de los servicios más solicitados: reemplazamos horas de digitación manual por un flujo en Python que lee los archivos, valida reglas, guarda en SQL y entrega el reporte final en segundos.',
      },
      {
        question: '¿Las páginas web que desarrollan quedan listas para posicionarse en Google?',
        answer:
          'Sí. Entregamos sitios con pre-renderizado estático multi-ruta, etiquetas canónicas correctas, datos estructurados Schema.org, sitemap XML automático y alta velocidad de carga.',
      },
    ],
    waMessage: 'Hola KONTE, me interesa cotizar un desarrollo en Python, base de datos SQL, automatización o página web.',
    ctaTitle: '¿Quiere Automatizar con Python, Ordenar su SQL o Lanzar su Web?',
    ctaSubtitle:
      'Cuéntenos qué proceso quiere automatizar o qué plataforma necesita construir y le entregamos propuesta técnica y alcance claro.',
  },
  {
    slug: 'licencias-construccion-curaduria',
    route: '/servicios/licencias-construccion-curaduria',
    badge: 'Curadurías y Planeación',
    h1: 'Licencias de Construcción, Curadurías y Reconocimiento de Edificaciones',
    seoTitle: 'Licencias de Construcción y Reconocimiento en Colombia | KONTE',
    seoDescription:
      'Trámite integral de licencias de construcción, reconocimiento de edificaciones, ampliación, modificación y reforzamiento estructural ante curadurías urbanas en Colombia.',
    seoKeywords:
      'licencias de construcción Boyacá, licencia de construcción Duitama, reconocimiento de edificaciones existentes, trámite ante curaduría urbana, planos y memorias NSR-10, licencia ampliación comercial',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600',
    heroAlt: 'Gestión técnica y radicación de licencias de construcción ante curaduría - KONTE',
    heroSummary:
      'Aseguramos la viabilidad normativa y técnica de su proyecto: obra nueva, ampliación, modificación, reforzamiento estructural y reconocimiento ante curadurías y secretarías de planeación.',
    introBadge: 'Expedientes Completos sin Devoluciones',
    introTitle: 'Coordinación Técnica y Jurídica Desde el Anteproyecto Hasta la Resolución',
    introParagraphs: [
      'Un alto porcentaje de retrasos en curadurías urbanas ocurre por inconsistencias entre los planos arquitectónicos, estructurales, hidrosanitarios y geotécnicos, o por omisiones en las normas urbanísticas del POT municipal. En KONTE estructuramos e integramos todo el expediente técnico bajo un único control de calidad.',
      'Atendemos tanto proyectos nuevos como legalización mediante reconocimiento de edificaciones existentes, respondiendo cada observación técnica con solvencia profesional hasta la obtención de la resolución aprobatoria.',
    ],
    kpis: [
      { value: '+100', label: 'Expedientes y Obras Acompañadas' },
      { value: 'Decreto 1077', label: 'Alineación Normativa Nacional' },
      { value: '100% Técnico', label: 'Respaldo COPNIA & Arquitectura' },
    ],
    normsOrStack: ['Decreto 1077 de 2015', 'NSR-10 Títulos A–K', 'RETIE / RCI Título J-K', 'POT Municipal', 'OpenBIM IFC4'],
    capabilities: [
      {
        title: 'Licencia de Obra Nueva y Ampliación',
        desc: 'Vivienda urbana y campestre, edificios multifamiliares, locales comerciales, bodegas, consultorios y estaciones de servicio.',
      },
      {
        title: 'Reconocimiento de Edificaciones',
        desc: 'Levantamiento arquitectónico y peritaje técnico-estructural para legalizar construcciones existentes ejecutadas sin licencia previa.',
      },
      {
        title: 'Modificación, Adecuación y Reforzamiento',
        desc: 'Trámites por cambio de uso, redistribución espacial, remodelaciones estructurales o cumplimiento de norma sísmica.',
      },
      {
        title: 'Estudios de Suelos y Diseño Estructural',
        desc: 'Coordinación directa de geotecnia Título H y diseño sismorresistente NSR-10 listo para radicación.',
      },
      {
        title: 'Redes Hidrosanitarias, Eléctricas y RCI',
        desc: 'Integración de diseños hidráulicos, sanitarios, eléctricos RETIE y protección contra incendios según categoría del edificio.',
      },
      {
        title: 'Contestación de Actas de Observaciones',
        desc: 'Atendemos expedientes ya radicados que recibieron requerimientos técnicos o jurídicos por parte de la curaduría.',
      },
    ],
    deliverables: [
      'Expediente técnico digital e impreso completo para radicación ante curaduría o planeación',
      'Juego de planos arquitectónicos, estructurales y redes técnicas debidamente rotulados',
      'Memorias de cálculo estructural NSR-10 y reporte técnico de elementos no estructurales',
      'Peritaje técnico y registro fotográfico (en modalidades de reconocimiento)',
      'Seguimiento administrativo y técnico hasta obtención de la resolución ejecutoriada',
    ],
    processSteps: [
      {
        title: 'Estudio Normativo del Predio',
        desc: 'Validamos normas del POT, afectaciones viales, aislamientos, índices de ocupación/construcción y requisitos.',
      },
      {
        title: 'Diseño Multidisciplinario Integrado',
        desc: 'Desarrollamos y coordinamos arquitectura, estructura NSR-10, estudio de suelos y redes complementarias.',
      },
      {
        title: 'Radicación en Curaduría o Planeación',
        desc: 'Verificamos lista de chequeo jurídica y radicación de planimetría física y digital.',
      },
      {
        title: 'Cierre de Observaciones y Resolución',
        desc: 'Subsanamos requerimientos técnicos oportunamente para agilizar el acto administrativo de aprobación.',
      },
    ],
    relatedProjectIds: ['2026-cabana', '1', '14'],
    faqs: [
      {
        question: '¿Pueden encargarse solo de la parte estructural o de todo el paquete de licencia?',
        answer:
          'Trabajamos en ambas modalidades: podemos integrar el paquete completo (arquitectura, suelos, estructura y trámite) o asumir exclusivamente el diseño estructural NSR-10 y memorias para complementar el equipo de su arquitecto.',
      },
      {
        question: '¿Es posible legalizar una casa o bodega ya construida sin licencia?',
        answer:
          'Sí, a través de la modalidad de Reconocimiento de Edificaciones Existentes y el peritaje técnico de cumplimiento sismo-resistente o propuesta de reforzamiento, siempre que cumpla la norma urbanística y de antigüedad.',
      },
      {
        question: '¿Trabajan en municipios que no tienen curaduría urbana?',
        answer:
          'Sí. En municipios sin curaduría radicamos y defendemos el expediente directamente ante la Secretaría de Planeación o entidad territorial competente.',
      },
    ],
    waMessage: 'Hola KONTE, necesito asesoría para tramitar una Licencia de Construcción o Reconocimiento.',
    ctaTitle: 'Tramite su Licencia de Construcción con Respaldo Técnico Real',
    ctaSubtitle:
      'Evite pérdidas de tiempo y sanciones de control urbano. Evaluamos su predio y definimos la ruta exacta de aprobación.',
  },
  {
    slug: 'puentes-bailey-obras-viales',
    route: '/servicios/puentes-bailey-obras-viales',
    badge: 'Puentes · Placa Huella · Taludes · Cárcamos',
    h1: 'Puentes Bailey (CCP-14), Placa Huella INVIAS, Taludes y Obras Viales',
    seoTitle: 'Puentes Bailey CCP-14, Placa Huella, Taludes Anclados y Cárcamos | KONTE',
    seoDescription:
      'Ingeniería vial y geotécnica en Colombia: puentes vehiculares Bailey CCP-14, diseño de placa huella INVIAS, estabilidad de taludes anclados, muros cantilever y cárcamos ACI 350.',
    seoKeywords:
      'puentes Bailey Colombia, diseño puentes CCP-14, diseño placa huella INVIAS, estabilidad de taludes anclados geotecnia, muros de contención cantilever, carriles de aceleración INVIAS ANI, cárcamos tráfico pesado ACI 350',
    heroImage: '/images/projects/puente_bailey_4k.jpg',
    heroAlt: 'Diseño estructural de puente vehicular modular Bailey bajo norma CCP-14 KONTE',
    heroSummary:
      'Diseño de puentes Bailey con carga HL-93, vías en placa huella INVIAS, estabilización de taludes con anclajes, muros de contención en voladizo y cárcamos pesados.',
    galleryImages: [
      '/images/projects/puente_bailey_4k.jpg',
      '/images/projects/placa_huella_invias_3d.jpg',
      '/images/projects/geotecnia_talud_anclado_3d.jpg',
      '/images/projects/corredor_vial_obra_drenaje_3d.jpg',
    ],
    introBadge: 'Infraestructura Vial, Placa Huella y Contención',
    introTitle: 'Estructuras Viales y Geotécnicas Calculadas Para Corredores Rurales y Tráfico Pesado',
    introParagraphs: [
      'Los cruces fluviales, vías terciarias en placa huella, taludes de corte y corredores logísticos exigen diseño estructural y geotécnico integrado bajo Norma Colombiana de Diseño de Puentes (CCP-14), Manuales INVIAS y criterios ACI 350.',
      'Con metodología OpenBIM LOD 400 elaboramos los planos vectoriales completos, despieces de acero NTC 2289 (incluyendo estribos sísmicos a 135 grados y sillas S-01), programación de obra CPM y presupuestos APU oficiales para alcaldías, gobernaciones, consorcios e industria.',
    ],
    kpis: [
      { value: 'CCP-14 · INVIAS', label: 'Normativa Vial y de Puentes' },
      { value: 'C3-S3 / ACI 350', label: 'Tráfico Pesado y Drenaje' },
      { value: '5 a 8 Días', label: 'Entrega Expediente Técnico' },
    ],
    normsOrStack: ['CCP-14 (AASHTO LRFD)', 'Cartilla Placa Huella INVIAS', 'ACI 350 Estructuras Estancas', 'NSR-10 Título H Taludes', 'OpenBIM IFC4 + DXF'],
    capabilities: [
      {
        title: 'Puentes Vehiculares Modulares Bailey',
        desc: 'Cálculo de cerchas, apoyos elastoméricos y estribos cimentados en concreto reforzado bajo carga viva HL-93 y análisis sísmico CCP-14.',
      },
      {
        title: 'Diseño de Placa Huella INVIAS a la Medida',
        desc: 'Corredores tipo con riostras transversales, viguetas, huellas, concreto ciclópeo, cuneta en V, alcantarilla D=36", cartilla NTC 2289 y plano PH-01.',
      },
      {
        title: 'Estabilidad de Taludes, Anclajes y Geotecnia',
        desc: 'Análisis de equilibrio límite (Bishop / Fellenius), pantallas con anclajes activos/pasivos, mallas lanzadas y subdrenajes horizontales.',
      },
      {
        title: 'Muros de Contención en Voladizo (Cantilever)',
        desc: 'Cálculo contra volcamiento, deslizamiento, capacidad portante y presiones sísmicas de tierra (Mononobe-Okabe) con dentellón.',
      },
      {
        title: 'Carriles de Aceleración y Accesos 4G',
        desc: 'Diseño geométrico, estructura de pavimento, señalización y obras de arte para permisos ante ANI e INVIAS.',
      },
      {
        title: 'Cárcamos Estancos y Patios Pesados',
        desc: 'Fosas impermeables ACI 350 para mantenimiento de tractomulas con trampa de grasas y cubierta metálica en voladizo.',
      },
    ],
    deliverables: [
      'Memorias de cálculo bajo CCP-14 / INVIAS / NSR-10 Título H con factores de seguridad verificados',
      'Pliegos vectoriales DXF R2018 ICONTEC de estribos, placa huella, taludes, muros cantilever y alcantarillas',
      'Cartilla comercial de figuración de acero en kilogramos, ítems APU oficiales y cronograma Gantt CPM',
      'Modelo tridimensional OpenBIM IFC4 LOD 400 georreferenciado para replanteo en obra',
    ],
    processSteps: [
      {
        title: 'Levantamiento Topográfico y Suelos',
        desc: 'Analizamos eje geométrico, pendientes longitudinales, estratigrafía geotécnica y caudal de drenaje.',
      },
      {
        title: 'Modelación Vial, Estructural y Geotécnica',
        desc: 'Evaluamos carga HL-93, estabilidad sísmica de taludes, capacidad portante y secciones hidráulicas.',
      },
      {
        title: 'Detallado LOD 400 y Presupuesto INVIAS',
        desc: 'Generamos despieces constructivos libres de interferencias y análisis unitarios oficiales.',
      },
      {
        title: 'Expediente Listo Para Obra o Licitación',
        desc: 'Entregamos planos, memorias firmadas COPNIA y archivos editables listos para interventoría.',
      },
    ],
    relatedProjectIds: ['2026-bailey', '2026-eds-guamal', '2026-carcamo-duitama'],
    faqs: [
      {
        question: '¿Realizan diseños de placa huella para municipios, veredas o condominios privados?',
        answer:
          'Sí. Entregamos el diseño adaptado a su longitud y pendiente real conforme a norma INVIAS: láminas PH-01, cartilla de varillas, cantidades exactas y APU listo para radicación o construcción.',
      },
      {
        question: '¿Incluyen el análisis de taludes y muros cuando la vía tiene media ladera?',
        answer:
          'Sí. Integramos el estudio de estabilidad del talud, muros cantilever o muros anclados directamente con el paquete vial para garantizar estabilidad integral.',
      },
    ],
    waMessage: 'Hola KONTE, solicito información sobre diseño de Puente Bailey, Placa Huella INVIAS, taludes o muros viales.',
    ctaTitle: 'Ingeniería Vial, Puentes y Geotecnia Con Criterio de Campo',
    ctaSubtitle:
      'Diseñamos puentes Bailey, placa huella INVIAS, muros cantilever y estabilización de taludes listos para interventoría.',
  },
  {
    slug: 'tanques-almacenamiento-industrial',
    route: '/servicios/tanques-almacenamiento-industrial',
    badge: 'Almacenamiento y Fluidos',
    h1: 'Diseño y Suministro de Tanques de Almacenamiento Industrial (AWWA D103 / NFPA 22)',
    seoTitle: 'Tanques de Almacenamiento Industrial Pernados y Vitrificados | KONTE',
    seoDescription:
      'Cálculo estructural de cimentaciones NSR-10 y suministro integral de tanques pernados AWWA D103, vitrificados y redes contra incendio NFPA 22 de 4 a 4.000 m³ en Colombia.',
    seoKeywords:
      'tanques almacenamiento industrial Colombia, tanques pernados AWWA D103, tanques vitrificados vidrio fusionado al acero, tanques contra incendio NFPA 22, losas cimentación tanques NSR-10, tanques agua potable RAS 2000',
    heroImage: '/images/projects/tanque_industrial_master.jpg',
    heroAlt: 'Tanques modulares industriales pernados y vitrificados de gran capacidad KONTE',
    heroSummary:
      'Ingeniería estructural de cimentaciones NSR-10 y suministro integral de tanques modulares pernados en acero galvanizado y tanques vitrificados desde 4 hasta 4.000 m³.',
    introBadge: 'Agua Potable · Red Contra Incendio · Industria',
    introTitle: 'Solución Completa: Cimentación Sismo-Resistente + Suministro e Instalación de Tanques',
    introParagraphs: [
      'Un tanque de gran volumen falla o se encarece cuando el proveedor de estructura metálica y el diseñador civil trabajan desconectados. En KONTE ofrecemos la solución integrada: diseñamos la cimentación en concreto reforzado bajo criterios hidrodinámicos sísmicos (impulsivo y convectivo) y suministramos tanques modulares certificados.',
      'Atendemos proyectos municipales, agroindustriales, estaciones de servicio, edificios comerciales y sistemas de reserva contra incendio NFPA 22 con montaje rápido y mínima huella constructiva.',
    ],
    kpis: [
      { value: '4 a 4.000 m³', label: 'Rango de Capacidades' },
      { value: 'AWWA D103 · NFPA 22', label: 'Estándares Internacionales' },
      { value: 'NSR-10 Título C', label: 'Cimentaciones Calculadas' },
    ],
    normsOrStack: ['AWWA D103 / D100', 'NFPA 22 Reserva RCI', 'RAS 2000 / Res. 0330', 'NSR-10 Hidrodinámica', 'Acero Galvanizado & Vitrificado'],
    capabilities: [
      {
        title: 'Tanques Pernados Galvanizados (AWWA D103)',
        desc: 'Láminas modulares en acero galvanizado en caliente con geomembrana interna de alta durabilidad para agua potable, procesos e incendios.',
      },
      {
        title: 'Tanques Vitrificados (Acero Fusionado al Vidrio)',
        desc: 'Revestimiento inerte fusionado a alta temperatura para resistencia química extrema en PTAR, biodigestores, aguas residuales y fluidos agresivos.',
      },
      {
        title: 'Cálculo Sísmico de Cimentaciones y Anillos',
        desc: 'Diseño de losa de fondo, anillo perimetral, pernos de anclaje contra volcamiento sísmico y verificación de asentamientos.',
      },
      {
        title: 'Accesorios y Equipos de Seguridad',
        desc: 'Domo geodésico o cubierta cónica, escalera tipo gato con línea de vida, bridas de succión con placa antivórtice, rebose e instrumentación de nivel.',
      },
    ],
    deliverables: [
      'Dimensionamiento de capacidad hidráulica y selección de geometría óptima según espacio disponible',
      'Memorias de cálculo y planos constructivos de losa/anillo de cimentación NSR-10',
      'Fichas técnicas de láminas, pernería estructural, liner y certificados de materiales',
      'Acompañamiento de pruebas de estanqueidad y entrega de proyecto llave en mano',
    ],
    processSteps: [
      {
        title: 'Definición de Fluido y Volumen',
        desc: 'Evaluamos uso (potable, NFPA 22 o industrial), capacidad en m³, área disponible y estudio de suelos.',
      },
      {
        title: 'Diseño Civil de Cimentación',
        desc: 'Calculamos losa de fondo, anillo de apoyo, cárcamo de succión y pases hidráulicos.',
      },
      {
        title: 'Suministro y Logística Modular',
        desc: 'Importación/despacho de paneles empacados listos para transportar incluso a zonas rurales remotas.',
      },
      {
        title: 'Montaje, Sellado y Prueba Hidrostática',
        desc: 'Ensamble rápido en sitio con verificación de torque, hermeticidad y puesta en servicio.',
      },
    ],
    relatedProjectIds: ['2026-eds-guamal', '13'],
    faqs: [
      {
        question: '¿Qué ventaja tiene un tanque pernado frente a un tanque tradicional en concreto?',
        answer:
          'Reduce hasta en un 60% el tiempo total de obra, evita fisuraciones por retracción, requiere menor excavación masiva, se transporta modularmente y puede desmontarse o ampliarse en el futuro.',
      },
      {
        question: '¿Entregan también el diseño de la losa y zapata circular?',
        answer:
          'Sí. Como firma de ingeniería estructural calculamos y entregamos los planos de cimentación firmados con base en la geotécnica de su lote.',
      },
    ],
    waMessage: 'Hola KONTE, requiero cotización para diseño y/o suministro de tanque industrial de almacenamiento.',
    ctaTitle: 'Cotice su Tanque Industrial con Ingeniería Incluida',
    ctaSubtitle:
      'Indíquenos el volumen requerido (m³), uso del agua o fluido y ciudad del proyecto para presentarle opción pernada o vitrificada.',
  },
  {
    slug: 'infraestructura-hospitalaria',
    route: '/servicios/infraestructura-hospitalaria',
    badge: 'Habilitación Res. 3100 y Grupo IV',
    h1: 'Diseño y Construcción Hospitalaria y Albergues Grupo IV (Res. 3100)',
    seoTitle: 'Diseño Hospitalario Res. 3100 y Albergues Grupo IV | KONTE Ingeniería',
    seoDescription:
      'Especialistas en consultoría, reforzamiento estructural Grupo IV NSR-10, albergues comunitarios Esfera/UNGRD y adecuación de clínicas, quirófanos y gases medicinales bajo Resolución 3100 en Colombia.',
    seoKeywords:
      'construcción hospitalaria Colombia, habilitación Resolución 3100 infraestructura, diseño quirófanos y UCI, redes de gases medicinales, reforzamiento sísmico hospitales Grupo IV NSR-10, diseño albergues comunitarios NSR-10',
    heroImage: 'https://i.imgur.com/2MSg8r8.jpeg',
    heroAlt: 'Infraestructura clínica, hospitalaria y edificaciones indispensables Grupo IV KONTE',
    heroSummary:
      'Infraestructura de salud y atención comunitaria bajo estándares Resolución 3100 y la máxima seguridad sísmica en Colombia (Grupo de Uso IV NSR-10, coeficiente I=1.50).',
    galleryImages: [
      'https://i.imgur.com/2MSg8r8.jpeg',
      '/images/projects/albergue_grupo_iv_openbim_3d.jpg',
      '/images/projects/albergue_grupo_iv_rayosx_lod400.jpg',
      'https://i.imgur.com/QdUq7DJ.jpeg',
    ],
    introBadge: 'Clínicas · ESE · Albergues Grupo IV',
    introTitle: 'Edificaciones Indispensables Calculadas Para Operar Incluso Tras Sismos Severos',
    introParagraphs: [
      'La infraestructura asistencial y de atención a emergencias combina exigencias sanitarias estrictas de flujos limpios/sucios, acabados asépticos, climatización especializada y la máxima categoría de seguridad sísmica en Colombia (Grupo de Uso IV, coeficiente de importancia 1.50 en la NSR-10).',
      'En KONTE hemos intervenido hospitales regionales, ESE municipales, unidades privadas y albergues modulares institucionales en Boyacá y a nivel nacional, ejecutando adecuaciones de quirófanos, UCI, lavanderías clínicas y diseño OpenBIM LOD 400 completo.',
    ],
    kpis: [
      { value: 'Res. 3100', label: 'Habilitación Ministerial' },
      { value: 'Grupo IV (I=1.50)', label: 'Edificaciones Indispensables' },
      { value: 'Esfera / UNGRD', label: 'Albergues & Atención Clínica' },
    ],
    normsOrStack: ['Resolución 3100 de 2019', 'NSR-10 Grupo Uso IV', 'NTC 2050 Hospitalario', 'Norma Esfera / ACNUR', 'OpenBIM IFC4 LOD 400'],
    capabilities: [
      {
        title: 'Adecuación de Quirófanos, UCI y Urgencias',
        desc: 'Pisos conductivos y vinílicos termofusionados, medias cañas sanitarias, muros asépticos y flujos hospitalarios diferenciados.',
      },
      {
        title: 'Albergues Modulares y Centros Comunitarios Grupo IV',
        desc: 'Diseño integral sísmico I=1.50, cerchas metálicas, reserva hídrica, planos ICONTEC A2 y presupuestos oficiales para entidades territoriales.',
      },
      {
        title: 'Redes de Gases Medicinales y Climatización',
        desc: 'Oxígeno, vacío médico, aire medicinal y presiones positivas/negativas con filtrado HEPA para áreas críticas.',
      },
      {
        title: 'Reforzamiento Sísmico y Blindaje Radiológico',
        desc: 'Actualización estructural de clínicas existentes Grupo IV y protección plomada para rayos X y tomografía.',
      },
    ],
    deliverables: [
      'Diagnóstico de brechas arquitectónicas y estructurales frente a Resolución 3100 / NSR-10 Grupo IV',
      'Planos de adecuación asistencial, redes eléctricas grado médico y gases medicinales',
      'Estudios de vulnerabilidad sísmica, despiece OpenBIM LOD 400 y presupuestos APU',
      'Ejecución civil, remodelación aséptica y dossier documental para visita de habilitación',
    ],
    processSteps: [
      {
        title: 'Auditoría de Normativa Sanitaria y Sísmica',
        desc: 'Levantamos estado actual de la sede frente a estándares de habilitación y capacidad sísmica Grupo IV.',
      },
      {
        title: 'Diseño Multidisciplinario Asistencial',
        desc: 'Coordinamos flujos médicos, estructura, climatización, redes eléctricas y gases medicinales.',
      },
      {
        title: 'Ejecución Con Control de Asepsia',
        desc: 'Aislamiento por fases para ejecutar obra civil sin afectar áreas clínicas en funcionamiento.',
      },
      {
        title: 'Pruebas y Soporte de Habilitación',
        desc: 'Entrega de dossier técnico, actas, planos as-built y pruebas de sistemas críticos.',
      },
    ],
    relatedProjectIds: ['4', '3', '16'],
    faqs: [
      {
        question: '¿Pueden trabajar por fases dentro de un hospital que sigue atendiendo pacientes?',
        answer:
          'Sí. Contamos con experiencia ejecutando adecuaciones e instalaciones hospitalarias mediante cerramientos sanitarios temporales y programación por fases sin detener la operación clínica.',
      },
      {
        question: '¿Incluyen el análisis estructural para edificaciones indispensables Grupo IV?',
        answer:
          'Sí. Realizamos tanto el estudio de vulnerabilidad sísmica como los diseños de reforzamiento u obra nueva Grupo IV bajo NSR-10.',
      },
    ],
    waMessage: 'Hola KONTE, solicito asesoría para diseño, reforzamiento o adecuación de infraestructura hospitalaria o albergue Grupo IV.',
    ctaTitle: 'Asegure la Habilitación y Seguridad de su Institución de Salud',
    ctaSubtitle:
      'Integramos ingeniería estructural Grupo IV y estándares hospitalarios Resolución 3100 en un solo equipo técnico.',
  },
  {
    slug: 'consultoria-patologia-topografia',
    route: '/servicios/consultoria-patologia-topografia',
    badge: 'Inspección, Geotecnia y Patología',
    h1: 'Consultoría Técnica, Patología Estructural, Taludes y Estudios de Campo',
    seoTitle: 'Patología Estructural, Peritajes y Geotecnia de Campo | KONTE Ingeniería',
    seoDescription:
      'Peritajes estructurales, diagnóstico forense de grietas y asentamientos, geotecnia de suelos y estabilidad de taludes, inspección de obra y topografía en Colombia.',
    seoKeywords:
      'patología estructural Colombia, peritaje estructural grietas fisuras, evaluación patológica concreto AIS 410, estabilidad de taludes geotecnia Colombia, interventoría técnica obra civil, topografía ingeniería',
    heroImage: '/images/projects/geotecnia_talud_anclado_3d.jpg',
    heroAlt: 'Diagnóstico técnico, patología estructural y estabilización geotécnica de taludes KONTE',
    heroSummary:
      'Ingeniería forense para diagnosticar fisuras, corrosión o asentamientos diferenciales, peritajes técnicos legales, análisis geotécnico de taludes e inspección de obra.',
    galleryImages: [
      '/images/projects/geotecnia_talud_anclado_3d.jpg',
      '/images/projects/geotecnia_talud_rayosx_lod400.jpg',
      'https://i.imgur.com/AoBxnOX.jpeg',
      'https://i.imgur.com/lgTMxUw.jpeg',
    ],
    introBadge: 'Diagnóstico Forense & Geotecnia de Campo',
    introTitle: 'Conceptos Técnicos Con Evidencia de Campo Antes de Comprar, Reforzar o Construir',
    introParagraphs: [
      'Tomar decisiones sobre una edificación con fisuras, un talud inestable o deficiencias constructivas sin un estudio técnico riguroso suele derivar en reparaciones cosméticas que fallan de nuevo. En KONTE inspeccionamos la estructura real desde la cimentación y el suelo hasta la cubierta bajo lineamientos NSR-10 y metodologías patológicas AIS-410.',
      'Realizamos peritajes independientes, inspección de avance en obra, levantamientos planimétricos y estudios geotécnicos de estabilidad para inversionistas, copropiedades, bancos, aseguradoras y constructoras.',
    ],
    kpis: [
      { value: 'AIS-410 / NSR-10', label: 'Metodología de Auscultación' },
      { value: 'Campo + Modelo', label: 'Diagnóstico Geotécnico y Estructural' },
      { value: 'Informe Firmado', label: 'Validez Técnica y Legal' },
    ],
    normsOrStack: ['NSR-10 Título H', 'Guía Patológica AIS-410', 'Bishop / Fellenius Taludes', 'Esclerometría & Núcleos', 'Levantamiento Topográfico'],
    capabilities: [
      {
        title: 'Patología Estructural Forense',
        desc: 'Evaluación de causas raíz de grietas en losas, vigas o muros, deflexiones excesivas, corrosión de armaduras y asentamientos diferenciales.',
      },
      {
        title: 'Geotecnia de Cimentaciones y Taludes',
        desc: 'Evaluación de capacidad portante, estabilidad sísmica de taludes, anclajes activos/pasivos y mitigación de socavación.',
      },
      {
        title: 'Peritajes Para Compraventa o Litigios',
        desc: 'Concepto técnico imparcial sobre el estado constructivo y estructural de inmuebles comerciales, bodegas o edificios antes de inversión.',
      },
      {
        title: 'Inspección e Interventoría Técnica',
        desc: 'Verificación de figuración de acero, concretos, soldaduras, pernería y cumplimiento de planos en ejecución de obra.',
      },
    ],
    deliverables: [
      'Informe técnico de inspección patológica con registro fotográfico geolocalizado y mapeo de lesiones',
      'Diagnóstico estructural y geotécnico sobre seguridad, habitabilidad y urgencia de intervención',
      'Plan de reparación constructiva o anteproyecto de reforzamiento / contención presupuestado',
      'Concepto firmado por ingeniero civil especialista con matrícula COPNIA vigente',
    ],
    processSteps: [
      {
        title: 'Visita Técnica y Levantamiento',
        desc: 'Inspección visual instrumental en sitio, mapeo de fisuras, verificación de armaduras, suelo y geometría.',
      },
      {
        title: 'Ensayos y Correlación Geotécnica',
        desc: 'Coordinación de pruebas destructivas/no destructivas (núcleos, esclerometría) y apiques de cimentación.',
      },
      {
        title: 'Modelación y Análisis de Causas',
        desc: 'Verificación analítica para determinar si las lesiones provienen de carga, sismo, suelo o materiales.',
      },
      {
        title: 'Entrega de Dictamen y Solución',
        desc: 'Documento conclusivo con especificaciones precisas de rehabilitación y control de costos.',
      },
    ],
    relatedProjectIds: ['12', '5', '10'],
    faqs: [
      {
        question: '¿Cómo sé si una grieta en mi edificio es superficial o estructural?',
        answer:
          'Solo mediante inspección en campo revisando dirección, espesor, patrón de propagación y elemento afectado (muro divisorio vs viga/columna/pantalla). Entregamos dictamen claro con fotos y recomendaciones concretas.',
      },
      {
        question: '¿El estudio patológico incluye la solución de reparación o estabilización?',
        answer:
          'Sí. Cada informe concluye con especificaciones concretas de reparación o alcance de reforzamiento estructural y contención.',
      },
    ],
    waMessage: 'Hola KONTE, solicito un diagnóstico técnico, estudio geotécnico o peritaje de patología estructural.',
    ctaTitle: 'Diagnóstico Técnico Preciso Antes de Intervenir su Obra',
    ctaSubtitle:
      'Agende una visita de inspección técnica con nuestros ingenieros especialistas en patología, geotecnia y estructuras.',
  },
];

export const SPECIALTY_PAGES_BY_SLUG: Record<string, SpecialtyPageConfig> = Object.fromEntries(
  SPECIALTY_PAGES.map((item) => [item.slug, item])
);
