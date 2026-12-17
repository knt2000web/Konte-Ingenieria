import { SpecialtyPageConfig } from './types';

export const SPECIALTY_PAGES: SpecialtyPageConfig[] = [
  {
    slug: 'diseno-estructural-nsr-10',
    route: '/servicios/diseno-estructural-nsr-10',
    badge: 'Ingeniería Estructural NSR-10',
    h1: 'Diseño Estructural NSR-10 y Vulnerabilidad Sísmica en Colombia',
    seoTitle: 'Diseño Estructural NSR-10 y Vulnerabilidad Sísmica | KONTE Ingeniería',
    seoDescription:
      'Firma de diseño estructural NSR-10 en Colombia: cálculo sismorresistente, estudios de vulnerabilidad sísmica, reforzamientos, cimentaciones y memorias firmadas COPNIA para curaduría.',
    seoKeywords:
      'diseño estructural NSR-10, firma de ingeniería de diseño estructural, cálculo estructural Colombia, estudios de vulnerabilidad sísmica, reforzamiento estructural, planos estructurales curaduría, OpenBIM LOD 400',
    heroImage: '/images/projects/structopro_oficinas_lod400.jpg',
    heroAlt: 'Diseño estructural aporticado y pantallas sismo-resistentes NSR-10 KONTE',
    heroSummary:
      'Análisis dinámico modal espectral, diseño en concreto reforzado y acero estructural AISC 360, cimentaciones y memorias legales NSR-10 listas para aprobación en curaduría.',
    introBadge: 'Carrera Principal · Rigor Normativo',
    introTitle: 'Ingeniería Estructural Calculada Para Aprobación Curatorial y Obra Segura',
    introParagraphs: [
      'En KONTE diseñamos y verificamos estructuras residenciales, comerciales, industriales e institucionales bajo cumplimiento estricto del Reglamento Colombiano de Construcción Sismo Resistente (NSR-10, Títulos A, B, C, D, E, F, H, J y K). Cada proyecto combina más de 26 años de criterio constructivo con modelado computacional matricial avanzado y verificación en OpenSeesPy.',
      'Entregamos expedientes completos sin reprocesos: modelos geométricos 3D OpenBIM IFC4 LOD 400, control estricto de derivas inelásticas, despiece detallado de acero con longitudes de anclaje y ganchos sísmicos a 135 grados, planos DXF R2018 con rótulo técnico y memorias de cálculo firmadas por ingeniero civil matriculado COPNIA.',
    ],
    kpis: [
      { value: '+26 Años', label: 'Experiencia Estructural' },
      { value: 'NSR-10 · ACI 318', label: 'Cálculo Sismo-Resistente' },
      { value: 'IFC4 + DXF', label: 'Entregables OpenBIM LOD 400' },
    ],
    normsOrStack: ['NSR-10 Títulos A–K', 'ACI 318-19', 'AISC 360 / 341', 'OpenSeesPy', 'OpenBIM IFC4 LOD 400'],
    capabilities: [
      {
        title: 'Edificaciones Aporticadas y Duales',
        desc: 'Pórticos resistentes a momento y sistemas combinados con muros estructurales C.21 (DES / DMO) para proyectos de vivienda, oficinas y comercio.',
      },
      {
        title: 'Estudios de Vulnerabilidad Sísmica',
        desc: 'Diagnóstico estructural de edificaciones existentes (Capítulo A.10 NSR-10) con índices de sobreesfuerzo, flexibilidad y plan de intervención.',
      },
      {
        title: 'Estructuras Metálicas y Cerchas Especiales',
        desc: 'Naves industriales, canopies de grandes luces, cubiertas en voladizo y cabañas alpinas mixtas en perfiles tubulares HSS y perfilería IPE/HEA.',
      },
      {
        title: 'Cimentaciones Superficiales y Profundas',
        desc: 'Zapatas aisladas, combinadas, vigas de amarre, losas macizas/aligeradas y cabezales sobre pilotes articulados con el estudio geotécnico.',
      },
      {
        title: 'Reforzamientos Estructurales',
        desc: 'Ingeniería de intervención mediante encamisados, muros adicionados, anclajes epóxicos y fibras de carbono para ampliaciones o cambios de uso.',
      },
      {
        title: 'Revisión Independiente de Diseños',
        desc: 'Auditoría normativa de planos y memorias existentes para destrabar observaciones técnicas en curadurías urbanas y planeación municipal.',
      },
    ],
    deliverables: [
      'Memoria de cálculo estructural detallada en Word (.docx) y PDF conforme a NSR-10 A.1.5.3',
      'Planos estructurales completos de cimentación, entrepisos, columnas, vigas, muros y cubierta (DWG/DXF y PDF)',
      'Despiece constructivo y cartilla comercial de figuración de acero en kilogramos (#2 a #10)',
      'Modelo tridimensional OpenBIM IFC4 LOD 400 compatible con Revit, Archicad y visores estándar',
      'Memorial de responsabilidad civil estructural, copia de matrícula COPNIA y certificado de vigencia',
    ],
    processSteps: [
      {
        title: 'Recepción de Arquitectura y Geotecnia',
        desc: 'Revisamos planos arquitectónicos, estudio de suelos, zona de amenaza sísmica y requerimientos funcionales.',
      },
      {
        title: 'Pre-dimensionamiento y Análisis Sísmico',
        desc: 'Estructuramos pórticos/muros, combinaciones de carga gravitacionales, viento, nieve y sismo modal espectral.',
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
        question: '¿Sus diseños estructurales sirven para curadurías fuera de Boyacá?',
        answer:
          'Sí. Diseñamos y firmamos con matrícula profesional nacional COPNIA para proyectos en Boyacá, Meta, Santander, Cundinamarca, Bogotá D.C., Tolima, Casanare y todo el territorio colombiano.',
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
    slug: 'licencias-construccion-curaduria',
    route: '/servicios/licencias-construccion-curaduria',
    badge: 'Curadurías y Planeación',
    h1: 'Licencias de Construcción, Curadurías y Reconocimiento de Edificaciones',
    seoTitle: 'Licencias de Construcción y Reconocimiento en Colombia | KONTE',
    seoDescription:
      'Trámite integral de licencias de construcción, reconocimiento de edificaciones, ampliación, modificación y reforzamiento estructural ante curadurías urbanas en Colombia.',
    seoKeywords:
      'licencias de construcción Boyacá, licencia de construcción Duitama, reconocimiento de edificaciones existentes, trámite ante curaduría urbana, planes y memorias NSR-10, licencia ampliación comercial',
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
    badge: 'Puentes CCP-14 y Obras Viales',
    h1: 'Diseño Estructural de Puentes Bailey (CCP-14) y Obras Viales Pesadas',
    seoTitle: 'Diseño de Puentes Bailey CCP-14, Muros Cantilever y Cárcamos | KONTE',
    seoDescription:
      'Ingeniería estructural para puentes vehiculares modulares Bailey bajo norma CCP-14, estribos en concreto, muros de contención en voladizo, carriles de aceleración y cárcamos ACI 350 en Colombia.',
    seoKeywords:
      'puentes Bailey Colombia, diseño puentes CCP-14, estribos concreto puentes, muros de contención cantilever, carriles de aceleración INVIAS ANI, cárcamos tráfico pesado ACI 350, obras viales Meta Boyacá',
    heroImage: '/images/projects/puente_bailey_4k.jpg',
    heroAlt: 'Diseño estructural de puente vehicular modular Bailey bajo norma CCP-14 KONTE',
    heroSummary:
      'Diseño integral de puentes vehiculares tipo Bailey con carga viva HL-93, estribos cimentados, muros de contención en voladizo, accesos viales 4G y cárcamos industriales.',
    introBadge: 'Infraestructura Vial & Carga Pesada',
    introTitle: 'Estructuras Viales de Gran Luz Calculadas Para Tráfico Pesado C3-S3 y Carga HL-93',
    introParagraphs: [
      'Los cruces viales, accesos industriales sobre corredores concesionados y zonas de patio para transporte de carga exigen ingeniería especializada distinta a la edificación convencional. En KONTE aplicamos la Norma Colombiana de Diseño de Puentes (CCP-14) y criterios ACI 350 para obras civiles sometidas a impacto, presiones de tierra y sobrecargas vehiculares severas.',
      'Nuestro motor OpenBIM LOD 400 permite validar desde el modelado de las cerchas metálicas de puentes Bailey (configuraciones simple, doble-doble o triple reforzada) hasta el despiece detallado de estribos en concreto, aletas, pilas y muros cantilever de contención.',
    ],
    kpis: [
      { value: 'CCP-14 / HL-93', label: 'Norma Oficial de Puentes' },
      { value: 'C3-S3 / ACI 350', label: 'Tráfico Pesado y Cárcamos' },
      { value: 'Hasta 42+ m', label: 'Luces Libres Modulares' },
    ],
    normsOrStack: ['CCP-14 (AASHTO LRFD)', 'Manual INVIAS', 'ACI 350 Estructuras Estancas', 'NSR-10 Título H', 'OpenBIM IFC4'],
    capabilities: [
      {
        title: 'Puentes Vehiculares Modulares Bailey',
        desc: 'Verificación de paneles, cordones de refuerzo, vigas transversales, apoyos elastoméricos de neopreno y estribos en concreto reforzado.',
      },
      {
        title: 'Muros de Contención en Voladizo (Cantilever)',
        desc: 'Cálculo contra volcamiento, deslizamiento, capacidad portante y presiones sísmicas de tierra (Mononobe-Okabe) con dentellón y subdrenajes.',
      },
      {
        title: 'Carriles de Aceleración y Desaceleración',
        desc: 'Diseño geométrico, estructura de pavimento, señalización vertical/horizontal y alcantarillas de drenaje para permisos ANI / INVIAS.',
      },
      {
        title: 'Cárcamos Estancos y Patios Pesados',
        desc: 'Fosas de mantenimiento e inspección vehicular (ACI 350) impermeables para tractomulas y maquinaria amarilla con cubierta en voladizo.',
      },
      {
        title: 'Box Culverts y Obras de Drenaje Vial',
        desc: 'Estructuras hidráulicas enterradas bajo terraplén diseñadas para cargas de tránsito pesado, socavación y crecientes máximas.',
      },
      {
        title: 'Cubiertas Cantilever de Gran Luz',
        desc: 'Estructuras metálicas AISC 360 en voladizo de 8.5 m a 37 m para zonas logísticas, bahías de mantenimiento y estaciones de servicio.',
      },
    ],
    deliverables: [
      'Memorias de cálculo bajo CCP-14 / INVIAS con envolventes de momento, cortante y fatiga',
      'Planos detallados de estribos, aletas, pilas, muros de contención y drenajes en DXF/PDF',
      'Cartilla de aceros de refuerzo y cuantificación de volúmenes en presupuesto APU Nivel 4',
      'Modelo OpenBIM IFC4 LOD 400 georreferenciado para coordinación de obra y trazado topográfico',
    ],
    processSteps: [
      {
        title: 'Levantamiento Topográfico e Hidráulico',
        desc: 'Analizamos ancho de cauce o banca, nivel de aguas máximas, eje geométrico y capacidad portante del suelo.',
      },
      {
        title: 'Selección de Tipología y Luz Libre',
        desc: 'Definimos configuración Bailey, geometría de muros cantilever o sección hidráulica óptima.',
      },
      {
        title: 'Modelado Sísmico CCP-14 y Despiece',
        desc: 'Ejecutamos simulaciones de carga HL-93, sismo, empuje lateral y detallado sísmico completo.',
      },
      {
        title: 'Entrega Técnica Para Obra y Entidades',
        desc: 'Generamos planos constructivos, especificaciones y expediente para interventoría o concesionaria.',
      },
    ],
    relatedProjectIds: ['2026-bailey', '2026-eds-guamal', '2026-carcamo-duitama'],
    faqs: [
      {
        question: '¿Calculan únicamente los estribos o también verifican la superestructura Bailey?',
        answer:
          'Ambos. Modelamos y verificamos la configuración del tablero y cerchas metálicas tipo Bailey junto con el diseño integral de estribos, aletas y cimentación en concreto reforzado.',
      },
      {
        question: '¿Pueden convertir planos viales 2D existentes a un modelo BIM 3D?',
        answer:
          'Sí. Contamos con herramientas propias de conversión CAD a OpenBIM IFC4 para transformar planimetría vial y muros de contención en gemelos digitales cuantificados.',
      },
    ],
    waMessage: 'Hola KONTE, solicito información sobre diseño de Puente Bailey, muros de contención u obras viales.',
    ctaTitle: 'Ingeniería Vial y Puentes Con Criterio de Campo',
    ctaSubtitle:
      'Diseñamos accesos viales, muros cantilever y puentes Bailey listos para aprobación de concesiones e interventorías.',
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
    badge: 'Habilitación Res. 3100',
    h1: 'Diseño y Construcción de Infraestructura Hospitalaria (Resolución 3100)',
    seoTitle: 'Diseño y Construcción Hospitalaria Res. 3100 | KONTE Ingeniería',
    seoDescription:
      'Especialistas en consultoría, reforzamiento estructural Grupo IV NSR-10 y adecuación de clínicas, ESE, quirófanos, gases medicinales y blindaje RX bajo Resolución 3100 en Colombia.',
    seoKeywords:
      'construcción hospitalaria Colombia, habilitación Resolución 3100 infraestructura, diseño quirófanos y UCI, redes de gases medicinales, reforzamiento sísmico hospitales Grupo IV NSR-10, blindaje salas RX',
    heroImage: 'https://i.imgur.com/2MSg8r8.jpeg',
    heroAlt: 'Infraestructura clínica y hospitalaria bajo norma Resolución 3100 KONTE',
    heroSummary:
      'Infraestructura de salud diseñada para cumplir estándares de habilitación Resolución 3100 y seguridad estructural de Edificaciones Indispensables (Grupo de Uso IV NSR-10).',
    introBadge: 'Clínicas · ESE · Salas Especiales',
    introTitle: 'Obras Hospitalarias Sin Contratiempos en Visitas de Habilitación',
    introParagraphs: [
      'La infraestructura asistencial combina exigencias sanitarias estrictas de flujos limpios/sucios, acabados asépticos, climatización especializada y la máxima categoría de seguridad sísmica en Colombia (Grupo IV, coeficiente de importancia 1.50 en la NSR-10).',
      'En KONTE hemos intervenido hospitales regionales, ESE municipales y unidades privadas en Boyacá y a nivel nacional, ejecutando adecuaciones de quirófanos, unidades de cuidado intensivo, lavanderías clínicas y sistemas de soporte vital.',
    ],
    kpis: [
      { value: 'Res. 3100', label: 'Habilitación Ministerial' },
      { value: 'Grupo IV NSR-10', label: 'Edificaciones Indispensables' },
      { value: 'Experiencia Real', label: 'Hospitales Regionales y ESE' },
    ],
    normsOrStack: ['Resolución 3100 de 2019', 'NSR-10 Grupo Uso IV', 'NTC 2050 Hospitalario', 'NFPA 99 Gases Medicinales', 'Acabados Asépticos'],
    capabilities: [
      {
        title: 'Adecuación de Quirófanos, UCI y Urgencias',
        desc: 'Pisos conductivos y vinílicos termofusionados, medias cañas sanitarias, muros asépticos y flujos hospitalarios diferenciados.',
      },
      {
        title: 'Redes de Gases Medicinales y Climatización',
        desc: 'Oxígeno, vacío médico, aire medicinal y presiones positivas/negativas con filtrado HEPA para áreas críticas.',
      },
      {
        title: 'Blindaje Radiológico y Salas de Imágenes',
        desc: 'Protección en plomo / barita y cálculos de espesor para tomógrafos, rayos X convencionales y salas de procedimientos.',
      },
      {
        title: 'Reforzamiento Sísmico Hospitalario',
        desc: 'Actualización estructural de clínicas existentes para cumplir NSR-10 Grupo IV manteniendo la continuidad operativa del servicio.',
      },
    ],
    deliverables: [
      'Diagnóstico de brechas arquitectónicas y estructurales frente a Resolución 3100',
      'Planos de adecuación asistencial, redes eléctricas grado médico y gases medicinales',
      'Estudios de vulnerabilidad sísmica y reforzamiento estructural Grupo IV',
      'Ejecución civil, remodelación aséptica y entrega documentada para visita de habilitación',
    ],
    processSteps: [
      {
        title: 'Auditoría de Normativa Sanitaria',
        desc: 'Levantamos estado actual de la sede frente a estándares de habilitación y capacidad sísmica.',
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
        question: '¿Incluyen el análisis estructural para edificaciones indispensables?',
        answer:
          'Sí. Realizamos tanto el estudio de vulnerabilidad sísmica como los diseños de reforzamiento exigidos para instituciones de salud bajo NSR-10.',
      },
    ],
    waMessage: 'Hola KONTE, solicito asesoría para diseño, reforzamiento o adecuación de infraestructura hospitalaria.',
    ctaTitle: 'Asegure la Habilitación y Seguridad de su Institución de Salud',
    ctaSubtitle:
      'Integramos ingeniería estructural Grupo IV y estándares hospitalarios Resolución 3100 en un solo equipo técnico.',
  },
  {
    slug: 'consultoria-patologia-topografia',
    route: '/servicios/consultoria-patologia-topografia',
    badge: 'Inspección y Diagnóstico',
    h1: 'Consultoría Técnica, Patología Estructural y Estudios de Campo',
    seoTitle: 'Patología Estructural, Peritajes y Consultoría Civil | KONTE Ingeniería',
    seoDescription:
      'Peritajes estructurales, diagnóstico forense de grietas y asentamientos, inspección técnica de obra, coordinación geotécnica y levantamientos topográficos en Boyacá y Colombia.',
    seoKeywords:
      'patología estructural Colombia, peritaje estructural grietas fisuras, evaluación patológica concreto AIS 410, interventoría técnica obra civil, estudios preliminares construcción, topografía ingeniería',
    heroImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1600',
    heroAlt: 'Consultoría técnica, peritaje e inspección patológica de estructuras - KONTE',
    heroSummary:
      'Ingeniería forense para diagnosticar fisuras, corrosión o asentamientos diferenciales, peritajes técnicos legales, inspección de obra y estudios de viabilidad predial.',
    introBadge: 'Diagnóstico Forense & Control de Calidad',
    introTitle: 'Conceptos Técnicos Con Evidencia de Campo Antes de Comprar, Reforzar o Construir',
    introParagraphs: [
      'Tomar decisiones sobre una edificación con fisuras, humedad crónica o deficiencias constructivas sin un estudio técnico riguroso suele derivar en reparaciones cosméticas que fallan de nuevo. En KONTE inspeccionamos la estructura real desde la cimentación hasta la cubierta bajo lineamientos NSR-10 y metodologías patológicas AIS-410.',
      'Realizamos peritajes independientes, inspección de avance en obra, levantamientos planimétricos y coordinación geotécnica para inversionistas, copropiedades, bancos, aseguradoras y constructoras.',
    ],
    kpis: [
      { value: 'AIS-410 / NSR-10', label: 'Metodología de Auscultación' },
      { value: 'Campo + Modelo', label: 'Diagnóstico Verificado' },
      { value: 'Informe Firmado', label: 'Validez Técnica y Legal' },
    ],
    normsOrStack: ['NSR-10 / Título H', 'Guía Patológica AIS', 'Esclerometría & Núcleos', 'Levantamiento Topográfico', 'Memorias Forenses'],
    capabilities: [
      {
        title: 'Patología Estructural Forense',
        desc: 'Evaluación de causas raíz de grietas en losas, vigas o muros, deflexiones excesivas, corrosión de armaduras y asentamientos diferenciales.',
      },
      {
        title: 'Peritajes Para Compraventa o Litigios',
        desc: 'Concepto técnico imparcial sobre el estado constructivo y estructural de inmuebles comerciales, bodegas o edificios antes de inversión.',
      },
      {
        title: 'Levantamiento Estructural y Topográfico',
        desc: 'Medición geométrica exacta en campo cuando no existen planos originales de la construcción.',
      },
      {
        title: 'Inspección e Interventoría Técnica',
        desc: 'Verificación de figuración de acero, concretos, soldaduras, pernería y cumplimiento de planos en ejecución de obra.',
      },
    ],
    deliverables: [
      'Informe técnico de inspección patológica con registro fotográfico geolocalizado y mapeo de lesiones',
      'Diagnóstico estructural sobre seguridad, habitabilidad y urgencia de intervención',
      'Plan de reparación constructiva o anteproyecto de reforzamiento estructural presupuestado',
      'Concepto firmado por ingeniero civil especialista con matrícula COPNIA vigente',
    ],
    processSteps: [
      {
        title: 'Visita Técnica y Levantamiento',
        desc: 'Inspección visual instrumental en sitio, mapeo de fisuras, verificación de armaduras y geometría.',
      },
      {
        title: 'Ensayos y Correlación de Suelos',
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
        question: '¿El estudio patológico incluye la solución de reparación?',
        answer:
          'Sí. Cada informe concluye con especificaciones concretas de reparación, materiales recomendados o alcance de reforzamiento estructural si es requerido.',
      },
    ],
    waMessage: 'Hola KONTE, solicito un diagnóstico técnico, estudio de suelos o peritaje de patología estructural.',
    ctaTitle: 'Diagnóstico Técnico Preciso Antes de Intervenir su Obra',
    ctaSubtitle:
      'Agende una visita de inspección técnica con nuestros ingenieros especialistas en patología y estructuras.',
  },
  {
    slug: 'electronica-python-sql',
    route: '/servicios/electronica-python-sql',
    badge: 'Electrónica · Python · SQL',
    h1: 'Ingeniería Electrónica, Automatización, Python y Bases de Datos SQL',
    seoTitle: 'Servicios de Electrónica, Programación Python y SQL | KONTE Colombia',
    seoDescription:
      'Servicios profesionales en Colombia de ingeniería electrónica, automatización e IoT, programación en Python, APIs, bases de datos SQL (PostgreSQL/SQL Server/MySQL) y analítica aplicada.',
    seoKeywords:
      'ingeniería electrónica Colombia, servicios electrónicos automatización IoT, telemetría y sensores industriales, programación en Python Colombia, desarrollo APIs Python FastAPI, bases de datos SQL PostgreSQL SQL Server, automatización ETL Python, KONTE tecnología',
    heroImage: '/images/services/electronica_python_sql_konte.jpg',
    heroAlt: 'Estación de ingeniería electrónica, telemetría de sensores, programación Python y bases de datos SQL KONTE',
    heroSummary:
      'Integramos diseño e instrumentación electrónica, telemetría IoT y automatización con software en Python y bases de datos SQL optimizadas para empresas, industria y proyectos de ingeniería.',
    introBadge: 'Electrónica + Software + Datos en Producción',
    introTitle: 'De los Sensores en Campo Hasta la Base de Datos SQL y Tableros Web en Tiempo Real',
    introParagraphs: [
      'Hoy las empresas e industrias no necesitan soluciones fragmentadas donde quien instala la parte electrónica no entiende el software, ni quien programa desconoce la física de los procesos reales. En KONTE combinamos formación técnica en electrónica y programación científica con nuestra base sólida de ingeniería de proyectos para construir sistemas completos y confiables.',
      'Desarrollamos tanto proyectos independientes de electrónica, automatización en Python, migraciones y consultas SQL corporativas, como soluciones híbridas que conectan sensores, equipos de medición o infraestructura física directamente con APIs, bases de datos relacionales y paneles web en la nube.',
    ],
    kpis: [
      { value: 'Electrónica + IoT', label: 'Sensores, Control y Telemetría' },
      { value: 'Python / FastAPI', label: 'Automatización, ETL y Motores' },
      { value: 'SQL / PostgreSQL', label: 'Bases de Datos y Dashboards' },
    ],
    normsOrStack: ['Electrónica Embebida & IoT', 'Python 3 / FastAPI / Asyncio', 'PostgreSQL · SQL Server · MySQL', 'Pandas / ETL / Reportes', 'React & TypeScript'],
    capabilities: [
      {
        title: 'Servicios Electrónicos, Sensores y Telemetría IoT',
        desc: 'Integración de microcontroladores, instrumentación industrial, lectura de sensores (nivel, caudal, temperatura, vibración/deformación) y enlaces de monitoreo remoto.',
      },
      {
        title: 'Automatización y Desarrollo en Python',
        desc: 'Desarrollo de scripts de alto rendimiento, APIs web REST (FastAPI/Flask), extracción masiva de PDFs/Excel, cálculos científicos y emisión automática de reportes.',
      },
      {
        title: 'Arquitectura y Bases de Datos SQL',
        desc: 'Modelado relacional normalizado, optimización de consultas lentas, procedimientos almacenados, migraciones y administración en PostgreSQL, SQL Server, MySQL y Supabase.',
      },
      {
        title: 'Pipelines ETL y Procesamiento de Datos',
        desc: 'Conexión automática entre fuentes heterogéneas (archivos locales, APIs, hojas de cálculo y sensores) para consolidar datos limpios listos para auditoría.',
      },
      {
        title: 'Control de Equipos y Monitoreo para Industria',
        desc: 'Soluciones de instrumentación y registro digital aplicadas a estaciones de servicio, tanques de almacenamiento, bombas, inventarios y control operativo.',
      },
      {
        title: 'Portales Web, Dashboards e Integración IA',
        desc: 'Interfaces en React/TypeScript conectadas a backend Python + SQL con gráficos ejecutivos en vivo, alertas automáticas y asistentes basados en IA.',
      },
    ],
    deliverables: [
      'Código fuente documentado y modular en repositorio privado o institucional con control de versiones',
      'Esquema relacional SQL limpio, diccionario de datos, scripts de migración y respaldo automatizado',
      'Documentación técnica de conexiones electrónicas, protocolos de comunicación y puesta en marcha',
      'Tableros web o reportes automáticos listos para operación diaria y toma de decisiones gerenciales',
    ],
    processSteps: [
      {
        title: 'Levantamiento Técnico y Arquitectura',
        desc: 'Definimos variables a medir, volumen de datos, reglas de negocio y tecnología óptima (electrónica, Python y SQL).',
      },
      {
        title: 'Prototipo Funcional en Laboratorio',
        desc: 'Validamos lectura electrónica o flujo de datos Python + esquema SQL con casos reales antes de desplegar.',
      },
      {
        title: 'Integración, Pruebas y Optimización',
        desc: 'Ejecutamos pruebas automatizadas, afinación de consultas SQL y validación de estabilidad en operación continua.',
      },
      {
        title: 'Despliegue y Capacitación Técnica',
        desc: 'Dejamos la solución funcionando en sitio o en la nube con transferencia de conocimiento para su equipo.',
      },
    ],
    relatedProjectIds: ['2026-eds-guamal', '2026-carcamo-duitama'],
    faqs: [
      {
        question: '¿Contratan proyectos de Python o SQL sin necesidad de ser de obra civil?',
        answer:
          'Sí. Desarrollamos automatización en Python, APIs, pipelines ETL, bases de datos SQL y sistemas electrónicos para cualquier sector empresarial, comercial, financiero, logístico o industrial.',
      },
      {
        question: '¿También optimizan bases de datos SQL existentes o scripts en Python que ya tienen?',
        answer:
          'Sí. Auditamos esquemas SQL con consultas lentas, reestructuramos procesos manuales en Excel hacia scripts automatizados en Python y conectamos reportes directos con SQL.',
      },
      {
        question: '¿Pueden integrar electrónica/sensores con monitoreo web y alertas al celular?',
        answer:
          'Sí. Integramos adquisición de señales desde campo o laboratorio con envío hacia APIs en Python, almacenamiento histórico en SQL y visualización en tableros web responsive.',
      },
    ],
    waMessage: 'Hola KONTE, me interesa cotizar un proyecto de electrónica, automatización, programación en Python o bases de datos SQL.',
    ctaTitle: '¿Necesita Automatizar con Python, Estructurar SQL o Integrar Electrónica?',
    ctaSubtitle:
      'Cuéntenos qué sistema, equipo o base de datos quiere construir u optimizar y diseñamos una solución técnica a la medida.',
  },
];

export const SPECIALTY_PAGES_BY_SLUG: Record<string, SpecialtyPageConfig> = Object.fromEntries(
  SPECIALTY_PAGES.map((item) => [item.slug, item])
);
