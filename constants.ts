
import { Service, Project } from './types';

export const SERVICES: Service[] = [
  {
    id: '3',
    category: 'INGENIERÍA ESTRUCTURAL NSR-10',
    title: 'Diseño Estructural NSR-10 y Vulnerabilidad Sísmica',
    description: 'Análisis dinámico modal espectral y diseño sismo-resistente de edificaciones nuevas y existentes bajo NSR-10, cimentaciones, estudios de vulnerabilidad sísmica (Cap. A.10), reforzamientos, peritajes técnicos y memorias firmadas con matrícula COPNIA.',
    image: 'https://i.imgur.com/gy1Wtmv.jpeg',
    images: [
      'https://i.imgur.com/gy1Wtmv.jpeg',
      '/images/projects/structopro_oficinas_lod400.jpg',
      '/images/projects/cabana_tato_rayosx_lod400_4k.jpg',
      'https://i.imgur.com/kWPgJzL.jpeg',
      'https://i.imgur.com/lWor1n4.jpeg'
    ],
    route: '/servicios/diseno-estructural-nsr-10',
    features: [
      'Análisis y Diseño Sismo-resistente NSR-10',
      'Estudios de Vulnerabilidad Sísmica',
      'Diseño de Cimentaciones y Pantallas',
      'Reforzamientos Estructurales y Memorias'
    ],
    detailedFeatures: [
      { title: "Diseño Estructural NSR-10", desc: "Análisis modal espectral, no lineal OpenSeesPy y despiece LOD 400 para viviendas, edificios y naves industriales." },
      { title: "Vulnerabilidad Sísmica", desc: "Evaluación patológica y diagnóstico estructural de edificaciones existentes según Capítulo A.10 NSR-10." },
      { title: "Reforzamientos y Cimentaciones", desc: "Zapatas aisladas, losas de cimentación, pilotes y encamisados para incrementar capacidad portante." },
      { title: "Memorias y Planos Curaduría", desc: "Entregables técnicos en DXF, IFC4 y memorias DOCX/PDF listas para radicación ante curaduría." }
    ],
    icon: 'layers'
  },
  {
    id: '1',
    category: 'GESTIÓN NORMATIVA Y CURADURÍAS',
    title: 'Licencias de Construcción y Reconocimiento',
    description: 'Trámite integral de licencias de construcción, reconocimiento, ampliación, modificación y demolición en cualquier ciudad de Colombia. Coordinación con arquitectura, planos estructurales firmados COPNIA, memorias NSR-10 y defensa técnica ante curaduría urbana.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    images: [
      '/images/projects/structopro_oficinas_lod400.jpg',
      'https://i.imgur.com/0cakZKT.jpeg',
      'https://i.imgur.com/ZUrsq3i.jpeg',
      'https://i.imgur.com/SKOTGe5.jpeg',
      'https://i.imgur.com/DH3xrOm.jpeg'
    ],
    route: '/servicios/licencias-construccion-curaduria',
    features: ['Obra Nueva y Ampliación', 'Reconocimiento de Edificaciones', 'Acompañamiento ante Curadurías', 'Planos y Memorias NSR-10'],
    detailedFeatures: [
      { title: "Licenciamiento Urbanístico", desc: "Trámite integral de Licencias de Construcción, Reconocimiento, Modificación y Demolición." },
      { title: "Gestión ante Curadurías", desc: "Respuesta técnica a actas de observaciones para aprobar expedientes sin devoluciones." },
      { title: "Coordinación Multidisciplinaria", desc: "Integración de arquitectura, cálculo estructural NSR-10, geotecnia, hidrosanitario y RCI." }
    ],
    icon: 'verified_user'
  },
  {
    id: '10',
    category: 'ESTACIONES DE SERVICIO EDS',
    title: 'Construcción y Diseño de Estaciones de Servicio (EDS)',
    description: 'Ingeniería, consultoría y ejecución llave en mano de Estaciones de Servicio sobre corredores viales 4G y zonas urbanas. Canopies metálicos de grandes luces, pistas rígidas, tanques subterráneos, redes contra incendio NFPA, PTAR y cumplimiento Resoluciones 1361 y 716.',
    image: '/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png',
    images: [
      '/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png',
      '/images/projects/eds_guamal_estacion.jpg',
      '/images/projects/canopy_guamal_lod400.jpg',
      'https://i.imgur.com/pXQd2kW.jpeg'
    ],
    route: '/servicios/construccion-estaciones-servicio',
    features: [
      'Diseño Integral EDS y Canopies',
      'Cumplimiento Res. 1361 y 716',
      'Pistas, Tanques y Redes Contra Incendio',
      'Carriles de Aceleración y Accesos 4G'
    ],
    detailedFeatures: [
      { title: "Estaciones de Servicio Llave en Mano", desc: "Diseño arquitectónico, estructural, eléctrico, hidrosanitario y PTAR para estaciones nuevas o remodeladas." },
      { title: "Canopies y Cubiertas Metálicas", desc: "Cálculo e ingeniería LOD 400 de canopies de grandes luces (hasta 37 m) y cimentaciones especiales." },
      { title: "Normativa MME / NTC", desc: "Cumplimiento estricto de reglamentación técnica de combustibles y redes de seguridad NFPA." }
    ],
    icon: 'local_gas_station'
  },
  {
    id: '9',
    category: 'INFRAESTRUCTURA VIAL Y CONCESIONES',
    title: 'Gestión Normativa ANI e INVIAS (Permisos de Vía)',
    description: 'Acompañamiento técnico-legal y elaboración de expedientes para permisos de ocupación, uso de derecho de vía, carriles de aceleración y desaceleración, cruces de redes y pasos especiales ante ANI, INVIAS y concesionarios viales.',
    image: '/images/projects/eds_guamal_carriles_rx.png',
    images: [
      '/images/projects/eds_guamal_carriles_rx.png',
      'https://i.imgur.com/pXQd2kW.jpeg',
      'https://i.imgur.com/JtVDBtW.jpeg',
      'https://i.imgur.com/pKKUadd.jpeg'
    ],
    route: '/servicios/gestion-ani',
    features: [
      'Tramitología ANI e INVIAS',
      'Permisos de Ocupación de Vía',
      'Carriles de Aceleración y Accesos',
      'Resoluciones 716 y 1361'
    ],
    detailedFeatures: [
      { title: "Permisos ante ANI e INVIAS", desc: "Estructuración técnica y radicación formal de accesos para EDS, parques industriales y comercios." },
      { title: "Cruce y Paralelismo de Redes", desc: "Aprobación para tendido de acueducto, gas, energía y fibra sobre fajas de retiro vial." },
      { title: "Estudios Geométricos y Tránsito", desc: "Diseño en perfil, señalización vial, obras de drenaje en 36\" y muros de contención asociados." },
      { title: "Defensa Técnica de Expedientes", desc: "Seguimiento directo ante interventorías y concesionarias hasta obtener resolución favorable." }
    ],
    icon: 'add_road'
  },
  {
    id: '11',
    category: 'PUENTES Y OBRAS CIVILES PESADAS',
    title: 'Diseño de Puentes Bailey CCP-14 y Muros de Contención',
    description: 'Cálculo estructural de puentes vehiculares modulares tipo Bailey bajo norma colombiana CCP-14, estribos en concreto reforzado, muros cantilever de gran altura, cárcamos estancos ACI 350 para tráfico pesado C3-S3 y cubiertas industriales en voladizo.',
    image: '/images/projects/puente_bailey_4k.jpg',
    images: [
      '/images/projects/puente_bailey_4k.jpg',
      '/images/projects/puente_bailey_blender_rio.jpg',
      '/images/projects/carcamo_cubierta_duitama_panoramica.jpg',
      '/images/projects/eds_guamal_muro_rx.png'
    ],
    route: '/servicios/puentes-bailey-obras-viales',
    features: [
      'Puentes Bailey Norma CCP-14 (HL-93)',
      'Estribos y Pilas en Concreto',
      'Muros en Voladizo (Cantilever)',
      'Cárcamos Tráfico Pesado ACI 350'
    ],
    detailedFeatures: [
      { title: "Puentes Modulares Bailey", desc: "Análisis sísmico, modelado OpenBIM LOD 400 y despiece de armaduras metálicas y estribos hasta 42+ m." },
      { title: "Muros de Contención Cantilever", desc: "Diseño geotécnico y estructural contra volcamiento, deslizamiento y presiones sísmicas de tierra." },
      { title: "Cárcamos y Cubiertas Industriales", desc: "Obras subterráneas estancas ACI 350 y cerchas metálicas en voladizo de gran luz." }
    ],
    icon: 'foundation'
  },
  {
    id: '6',
    category: 'INGENIERÍA INDUSTRIAL Y FLUIDOS',
    title: 'Diseño y Suministro de Tanques de Almacenamiento Industrial',
    description: 'Ingeniería estructural de cimentaciones, cálculo sismorresistente bajo NSR-10 y suministro integral de tanques modulares pernados en acero galvanizado con liner y tanques vitrificados de gran capacidad (de 4 a 4.000 m³). Cumplimiento AWWA D103, NFPA 22 y RAS 2000.',
    image: '/images/projects/tanque_industrial_master.jpg',
    images: [
      '/images/projects/tanque_industrial_master.jpg',
      '/images/projects/tanque_industrial_vitrificado.jpg',
      '/images/projects/tanque_industrial_montaje.jpg'
    ],
    route: '/servicios/tanques-almacenamiento-industrial',
    features: [
      'Tanques Pernados y Vitrificados',
      'Normativa AWWA D103 y NFPA 22',
      'Capacidades de 4 a 4.000 m³',
      'Cálculo Estructural de Cimentación'
    ],
    detailedFeatures: [
      { title: "Tanques Pernados (AWWA D103)", desc: "Sistemas modulares en acero galvanizado en caliente con geomembrana interna para agua potable y RCI." },
      { title: "Tanques Vitrificados", desc: "Acero fusionado con vidrio a 750°C para resistencia química extrema y máxima vida útil." },
      { title: "Cimentación y Anclaje NSR-10", desc: "Diseño de losa de fondo, anillo perimetral y verificación sísmica hidrodinámica." },
      { title: "Suministro y Montaje Integral", desc: "Componentes certificados, escaleras con línea de vida, domo geodésico y pruebas de estanqueidad." }
    ],
    icon: 'water_drop'
  },
  {
    id: '4',
    category: 'INFRAESTRUCTURA DE SALUD',
    title: 'Diseño y Construcción Hospitalario (Res. 3100)',
    description: 'Especialistas en diseño, adecuación y reforzamiento sísmico de clínicas, ESE y hospitales bajo estándares de habilitación Resolución 3100 y Grupo de Uso IV NSR-10, incluyendo quirófanos, gases medicinales y blindaje radiológico.',
    image: 'https://i.imgur.com/2MSg8r8.jpeg',
    images: [
      'https://i.imgur.com/ufW0oT0.jpeg',
      'https://i.imgur.com/2MSg8r8.jpeg',
      'https://i.imgur.com/QdUq7DJ.jpeg',
      'https://i.imgur.com/NMAw6HO.jpeg'
    ],
    route: '/servicios/infraestructura-hospitalaria',
    features: [
      'Adecuación de Quirófanos y UCI',
      'Redes de Gases Medicinales',
      'Habilitación Res. 3100',
      'Blindaje de Salas RX y Sísmica IV'
    ],
    detailedFeatures: [
      { title: "Habilitación Res. 3100", desc: "Cumplimiento técnico integral ante secretarías de salud para apertura o remodelación de IPS." },
      { title: "Redes Especializadas", desc: "Gases medicinales, climatización con presión positiva/negativa y redes eléctricas hospitalarias." },
      { title: "Edificaciones Indispensables", desc: "Reforzamiento estructural para hospitales Grupo de Uso IV sin interrumpir operación." }
    ],
    icon: 'local_hospital'
  },
  {
    id: '2',
    category: 'INSPECCIÓN Y DIAGNÓSTICO',
    title: 'Consultoría Técnica, Patología y Estudios de Campo',
    description: 'Peritajes forenses de estructuras, evaluación de patologías en concreto y acero (AIS-410), levantamientos topográficos, coordinación de estudios geotécnicos e interventoría técnica para proyectos civiles e industriales.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://i.imgur.com/AoBxnOX.jpeg',
      'https://i.imgur.com/Y4aW5ud.jpeg',
      'https://i.imgur.com/yF6bs24.jpeg',
      'https://i.imgur.com/taxhIth.jpeg'
    ],
    route: '/servicios/consultoria-patologia-topografia',
    features: [
      'Patología Estructural Forense',
      'Inspección e Interventoría Técnica',
      'Levantamientos Topográficos',
      'Estudios de Viabilidad Predial'
    ],
    detailedFeatures: [
      { title: "Patología y Diagnóstico", desc: "Inspección de fisuras, asentamientos diferenciales, carbonatación y capacidad residual de carga." },
      { title: "Coordinación Geotécnica", desc: "Sondeos, capacidad portante del suelo y recomendaciones para cimentación segura." },
      { title: "Soporte de Legalización", desc: "Levantamientos arquitectónicos/estructurales y conceptos técnicos para reconocimiento de obra." }
    ],
    icon: 'architecture'
  },
  {
    id: '5',
    category: 'MANTENIMIENTO INSTITUCIONAL',
    title: 'Mantenimiento y Gestión de Propiedad Horizontal',
    description: 'Soluciones integrales de mantenimiento preventivo y correctivo para conjuntos residenciales, edificios comerciales e institucionales: restauración de fachadas, impermeabilización de cubiertas, redes hidrosanitarias y adecuaciones.',
    image: 'https://i.imgur.com/uWQ2lnV.jpeg',
    images: [
      'https://i.imgur.com/uWQ2lnV.jpeg',
      'https://i.imgur.com/VQds1N0.jpeg',
      'https://i.imgur.com/sv5JNpt.jpeg',
      'https://i.imgur.com/VzAhdFh.jpeg'
    ],
    route: '/servicios/propiedad-horizontal',
    features: [
      'Mantenimiento de Fachadas',
      'Impermeabilización Certificada',
      'Mantenimiento Hidrosanitario',
      'Obras Civiles en Zonas Comunes'
    ],
    detailedFeatures: [
      { title: "Restauración de Fachadas", desc: "Lavado técnico, sellado de juntas, pintura exterior y trabajo seguro en alturas." },
      { title: "Impermeabilización de Cubiertas", desc: "Sistemas líquidos, mantos y drenajes garantizados para terrazas y losas expuestas." },
      { title: "Zonas Comunes y Porterías", desc: "Remodelación de accesos, pavimentos peatonales, paisajismo y sistemas hidráulicos." }
    ],
    icon: 'apartment'
  },
  {
    id: '12',
    category: 'ELECTRÓNICA, PYTHON & SQL',
    title: 'Ingeniería Electrónica, Automatización, Python y SQL',
    description: 'Soluciones integradas de electrónica, instrumentación industrial, telemetría IoT y desarrollo de software con Python y bases de datos SQL. Unimos hardware de monitoreo y control con backend robusto, APIs, automatización de datos e interfaces web.',
    image: '/images/services/electronica_python_sql_konte.jpg',
    images: [
      '/images/services/electronica_python_sql_konte.jpg',
      '/images/projects/cad_to_bim_clear_composite.jpg'
    ],
    route: '/servicios/electronica-python-sql',
    features: [
      'Ingeniería Electrónica, Sensores e IoT',
      'Desarrollo de Aplicaciones en Python',
      'Bases de Datos SQL y Pipelines ETL',
      'Telemetría, Control y Tableros en Tiempo Real'
    ],
    detailedFeatures: [
      { title: "Electrónica, Telemetría e IoT", desc: "Integración de sensores, microcontroladores, instrumentación de campo, control automático y monitoreo remoto." },
      { title: "Programación Python Profesional", desc: "Motores de cálculo, APIs REST (FastAPI/Streamlit), scraping técnico, ETL y automatización documental PDF/Excel." },
      { title: "Bases de Datos SQL", desc: "Arquitectura relacional en PostgreSQL, SQL Server, MySQL y Supabase con consultas optimizadas y trazabilidad." },
      { title: "Hardware + Software + Ingeniería", desc: "Sistemas a medida para monitoreo de tanques, estaciones EDS, inventarios técnicos e industria." }
    ],
    icon: 'memory'
  },
  {
    id: '7',
    category: 'TRANSFORMACIÓN DIGITAL & IA',
    title: 'Software Python, SQL, OpenBIM e Inteligencia Artificial',
    description: 'Avances tecnológicos e ingeniería de software empresarial: ecosistema StructoPro (73 módulos y 28 motores SSOT LOD 400), conversión CAD a IFC4, análisis OpenSeesPy, bases de datos SQL, automatización Python, desarrollo web React e IA aplicada.',
    image: '/images/projects/cad_to_bim_clear_composite.jpg',
    images: [
      '/images/projects/cad_to_bim_clear_composite.jpg',
      '/images/services/electronica_python_sql_konte.jpg',
      '/images/projects/structopro_oficinas_lod400.jpg'
    ],
    route: '/servicios/tecnologia',
    features: [
      'Automatización Python y SQL / ETL',
      'CAD 2D a OpenBIM IFC4 LOD 400',
      'Integración de IA Gemini y ERP Civil',
      'Desarrollo Web Full-Stack React + TS'
    ],
    detailedFeatures: [
      { title: "Python, ETL & Bases de Datos SQL", desc: "Pipelines automatizados para procesar PDFs, planos DXF, SQL relacional y reportes corporativos." },
      { title: "Ecosistema StructoPro OpenBIM", desc: "73 módulos y 28 paquetes desacoplados con OpenSeesPy, despiece LOD 400 y exportación nativa IFC4." },
      { title: "CAD a OpenBIM (IFC4)", desc: "Conversión algorítmica de planimetría DWG/DXF en modelos 3D georreferenciados MAGNA-SIRGAS." },
      { title: "Web Full-Stack e IA Aplicada", desc: "Plataformas React + TypeScript, bitácoras asistidas por IA y tableros ejecutivos EVM." }
    ],
    icon: 'terminal'
  },
  {
    id: '8',
    category: 'SOFTWARE SAAS OPENBIM',
    title: 'StructoPro — Suite de Cálculo Estructural LOD 400',
    description: 'Plataforma web SaaS de cálculo y diseño sismorresistente bajo 14 normativas internacionales (NSR-10, ACI 318, CCP-14, Eurocódigo). Genera planos DXF R2018, modelos IFC4 nativos, memorias DOCX/PDF y presupuestos APU Nivel 4 desde el navegador.',
    image: '/images/structopro/banner_structopro_cinematico.png',
    images: [
      '/images/structopro/banner_structopro_cinematico.png',
      '/images/structopro/aac42829-9bfb-4e5c-8b15-397f5c2ad8ac.jpg',
      '/images/structopro/card_vigas_1779200176486.png',
      '/images/structopro/card_zapatas_1779200406483.png',
      '/images/structopro/card_columnas_completo_1779201147159.png',
      '/images/structopro/card_presupuestos_1779200418044.png'
    ],
    route: '/servicios/structopro',
    features: [
      '73 Módulos Especializados en la Nube',
      'Exportación OpenBIM IFC4 y DXF R2018',
      'Memorias de Cálculo DOCX y PDF',
      'Control ERP Civil y Presupuesto APU Nivel 4'
    ],
    detailedFeatures: [
      { title: "StructoPro Engineering Suite", desc: "Plataforma SaaS en Python/Streamlit para cálculo estructural de edificios, cimentaciones, muros, puentes y canopies." },
      { title: "Modelado OpenBIM LOD 400", desc: "Exportación nativa IFC4 con despiece real de varillas, ganchos 135 grados y pernos AISC." },
      { title: "Suite ERP Civil", desc: "Control financiero, bitácora IA, inventarios SQL en Supabase y actas de obra en tiempo real." },
      { title: "Documentación Automática", desc: "Memorias legales listas para curaduría con fórmulas, verificaciones D/C y cartilla de acero." }
    ],
    icon: 'laptop_chromebook'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '2026-bailey',
    title: 'Diseño Estructural de Puentes Bailey',
    location: 'Tolima, Colombia',
    type: 'Infraestructura Vial y Puentes',
    year: '2026',
    image: '/images/projects/puente_bailey_4k.jpg',
    images: [
      '/images/projects/puente_bailey_4k.jpg',
      '/images/projects/puente_bailey_monograph.jpg',
      '/images/projects/puente_bailey_blender_rio.jpg'
    ],
    status: 'Completed',
    area: '42 m Luz',
    description: 'Analisis y diseño estructural de puente vehicular metalico modular tipo Bailey bajo la norma colombiana CCP-14, estribos en concreto y modelado OpenBIM LOD 400.',
    slug: 'diseno-estructural-puentes-bailey',
    seoH1: 'Diseño Estructural de Puentes Bailey bajo Norma CCP-14 en Colombia',
    fullDescription: 'KONTE desarrollo la ingenieria estructural de detalle y modelado OpenBIM LOD 400 para puente vehicular metalico de configuracion modular tipo Bailey con una luz de 42 metros en el departamento del Tolima. El proyecto integro el analisis sismo-resistente y de cargas vivas vehiculares bajo la Norma Colombiana de Diseño de Puentes CCP-14, verificacion de deflexiones dinamicas, conexiones apernadas de alta resistencia y diseño geotecnico-estructural de los estribos en concreto reforzado. Se elaboraron memorias de calculo de alta precision, despiece de armaduras y planos de taller listos para fabricacion y montaje en sitio.',
    seoKeywords: 'Diseño Puentes Bailey Colombia, Estructuras Metalicas Viales, Norma CCP-14, Puentes Vehiculares Tolima, OpenBIM LOD 400, Calculo Estructural Puentes'
  },
  {
    id: '2026-guamal',
    title: 'EDS Guamal - Infraestructura y Accesos Viales',
    location: 'Guamal, Meta',
    type: 'Estacion de Servicio e Infraestructura Vial',
    year: '2026',
    image: '/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png',
    images: [
      '/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png',
      '/images/projects/canopy_guamal_lod400.jpg'
    ],
    status: 'In Progress',
    area: '5.624 m²',
    description: 'Diseño geometrico de carriles de aceleracion LOD 400, muros cantilever y ciclopeos de contencion, cruces de via 36 pulgadas, ingenieria hidrosanitaria, electrica y canopy.',
    slug: 'eds-guamal-infraestructura-vial',
    seoH1: 'Ingenieria Integral y Accesos Viales EDS Guamal, Meta',
    fullDescription: 'Desarrollo de ingenieria multidisciplinaria para la Estacion de Servicio La Llanerita en Guamal, Meta, sobre corredor vial nacional. KONTE lidero el diseño geometrico y estructural de los carriles de aceleracion y desaceleracion bajo lineamientos INVIAS/ANI con modelado OpenBIM en nivel de detalle LOD 400. Se proyectaron muros de contencion en voladizo (cantilever) de concreto reforzado y tipologias ciclopeas con filtros franceses para estabilizacion de taludes, asi como obras de drenaje mayor con cruces de calzada en tuberia de 36 pulgadas. El alcance comprendio adicionalmente la ingenieria hidrosanitaria con trampas de grasas y manejo de vertimientos, el diseño de redes electricas de media/baja tension y el calculo estructural del canopy de grandes luces.',
    seoKeywords: 'EDS Guamal Meta, Carriles Aceleracion INVIAS, Muros Contencion Cantilever, Drenaje Vial 36 pulgadas, Canopy EDS, OpenBIM LOD 400'
  },
  {
    id: '2026-cabana',
    title: 'Cabaña Campestre Estilo Suizo (A-Frame 3 Niveles)',
    location: 'Duitama, Boyacá',
    type: 'Arquitectura y Estructuras Especiales',
    year: '2026',
    image: '/images/projects/cabana_tato_frontal_via_4k.jpg',
    images: [
      '/images/projects/cabana_tato_frontal_via_4k.jpg',
      '/images/projects/cabana_tato_frontal_alzado_4k.jpg',
      '/images/projects/cabana_tato_garaje_detalle_4k.jpg',
      '/images/projects/cabana_tato_rayosx_lod400_4k.jpg',
      '/images/projects/cabana_tato_planta_nivel2_4k.jpg',
      '/images/projects/cabana_tato_planta_nivel3_4k.jpg',
      '/images/projects/cabana_tato_posterior_4k.jpg',
      '/images/projects/cabana_tato_valle_duitama_4k.jpg',
      '/images/projects/cabana_tato_detalle_mensula_rx_4k.jpg'
    ],
    status: 'Completed',
    area: '240 m²',
    description: 'Diseño arquitectónico, análisis no lineal OpenSeesPy (NSR-10 DES) y gemelo digital OpenBIM IFC4 LOD 400 para cabaña alpina A-Frame en 3 niveles con luz libre de 8.60 m en parqueadero y cerchas Warren.',
    slug: 'cabana-campestre-estilo-suizo',
    seoH1: 'Diseño Arquitectónico, Estructural OpenSeesPy y OpenBIM de Cabaña A-Frame',
    fullDescription: 'Proyecto residencial campestre en Duitama, Boyacá, concebido bajo arquitectura alpina A-Frame (9.00 x 10.00 m en planta y 12.15 m de altura a cumbrera) e ingeniería estructural sismorresistente NSR-10 (Grado DES) y AISC 360-16. El Nivel 1 libera un parqueadero cubierto de 90.0 m² (8.60 m libres entre ejes) soportado por 8 pedestales de concreto de 40x40 cm (f\'c=28 MPa) con ménsulas monolíticas NSR-10 C.11.8 y zapatas aisladas. El Nivel 2 (108.0 m² con voladizo frontal de 2.00 m en Steel Deck Cal. 22) se estructura sobre 4 cerchas Warren segmentadas HSS 120x120x4.0 / 80x60x3.0 con uniones end-plate A325 y 7 viguetas HSS 200x150x5.0. El Nivel 3 alberga la Master Suite sobre 4 pórticos A-Frame HSS 200x100x4.5 a 60°. Modelado integral OpenBIM IFC4 LOD 400 con despiece completo, cálculo hidrosanitario NTC 1500, presupuesto BIM 5D Nivel 4 y renders fotorrealistas en Blender Cycles 4K.',
    seoKeywords: 'Cabaña Alpina Duitama, Chalet A-Frame Boyacá, Estructuras Mixtas NSR-10 DES, OpenSeesPy AISC 360-16, OpenBIM IFC4 LOD 400, Renders Blender Cycles 4K'
  },
  {
    id: '2026-carcamo-duitama',
    title: 'Cárcamos Estancos y Cubierta en Voladizo 8.50 m',
    location: 'Duitama, Boyacá',
    type: 'Infraestructura Industrial y Estructuras',
    year: '2026',
    image: '/images/projects/carcamo_cubierta_duitama_panoramica.jpg',
    images: [
      '/images/projects/carcamo_cubierta_duitama_panoramica.jpg',
      '/images/projects/carcamo_cubierta_duitama_bahias_fosa.jpg',
      '/images/projects/carcamo_cubierta_duitama_cantilever.jpg',
      '/images/projects/carcamo_cubierta_duitama_rayosx_lod400.jpg',
      '/images/projects/carcamo_cubierta_duitama_bim_inferior_lod400.jpg'
    ],
    status: 'Completed',
    area: '8.50 m Voladizo · 2 Bahías',
    description: 'Diseño estructural, geotécnico y OpenBIM IFC4 LOD 400 de 2 cárcamos estancos ACI 350 para tractomulas C3-S3, piso industrial MR=4.2 MPa y cubierta metálica cantilever de 8.50 x 12.00 m en Duitama.',
    slug: 'carcamo-cubierta-voladizo-duitama',
    seoH1: 'Cárcamos de Lubricación Pesada y Cubierta en Voladizo 8.50 m en Duitama',
    fullDescription: 'Consultoría estructural, geotécnica y modelado OpenBIM IFC4 LOD 400 desarrollada en Duitama, Boyacá, para centro de lubricación de carga pesada (tractomulas CCP-14 C3-S3). El proyecto integró el cálculo en OpenSeesPy con efectos P-Delta de una cubierta metálica cantilever de 8.50 x 12.00 m (115.80 m²) apoyada exclusivamente sobre 3 columnas en celosía de doble ángulo ASTM A36 cimentadas sobre zapatas medianeras de contrapeso (FS volcamiento 2.11). En infraestructura subterránea se diseñaron 2 cárcamos estancos en concreto reforzado ACI 350 (6.00 x 1.00 x 1.50 m) verificados frente a empujes de suelo K0, flotación (FS = 1.94) y carga vehicular pesada, acompañados de losa rígida industrial e=200 mm (MR = 4.2 MPa), red eléctrica RETIE IP66/IK10 de 21 luminarias, drenaje pluvial, cartilla de despiece NTC 2289, planos ICONTEC, presupuesto APU Nivel 4 y renders Blender Cycles.',
    seoKeywords: 'Cárcamo Lubricación Pesada Duitama, Cubierta Voladizo 8.50 m, Concreto Estanco ACI 350, OpenSeesPy AISC 360, OpenBIM LOD 400 Boyacá, Cimentación Contrapeso NSR-10'
  },
  {
    id: '8',
    title: 'EDS El Triángulo',
    location: 'Duitama, Boyacá',
    type: 'Estación de Servicio',
    year: '2021',
    image: 'https://i.imgur.com/JtVDBtW.jpeg',
    images: ['https://i.imgur.com/JtVDBtW.jpeg'],
    status: 'Completed',
    area: '6.013 m²',
    description: 'Prefactibilidad, diseño arquitectónico, estructural e hidráulico completo hasta licencia.',
    slug: 'eds-el-triangulo-duitama',
    seoH1: 'Construcción EDS El Triángulo en Duitama, Boyacá',
    fullDescription: 'Este proyecto representó un desafío integral de ingeniería para la materialización de una Estación de Servicio de 6.013 m² en Duitama. KONTE ejecutó la fase completa de prefactibilidad y diseño, abarcando desde la topografía inicial hasta la ingeniería de detalle de redes hidráulicas y sistemas de contención de hidrocarburos. Se diseñaron estructuras metálicas de grandes luces para el canopy, optimizando el área de maniobra para vehículos pesados. El cumplimiento de la Resolución 1361 de 2012 del Ministerio de Minas y Energía fue el eje central, garantizando distanciamientos de seguridad y especificaciones técnicas en tanques y tuberías. La gestión incluyó la obtención de la Licencia de Construcción y permisos de vertimientos, entregando al cliente un proyecto llave en mano a nivel de consultoría, listo para operar bajo los más altos estándares de seguridad y eficiencia comercial.',
    seoKeywords: 'Estación de Servicio Duitama, Construcción EDS Boyacá, Normativa 1361, Ingeniería Hidráulica EDS, Diseño Estructural Canopy'
  },
  {
    id: '7',
    title: 'EDS Balcones de la Ceiba',
    location: 'Honda, Tolima',
    type: 'Estación de Servicio',
    year: '2023',
    image: 'https://i.imgur.com/pKKUadd.jpeg',
    images: [
      'https://i.imgur.com/pKKUadd.jpeg',
      'https://i.imgur.com/BFPmSmz.jpeg'
    ],
    status: 'Completed',
    area: '10.000 m²',
    description: 'Consultoría de diseño hidráulico, pavimentos, carriles de aceleración y licencia ambiental.',
    slug: 'eds-balcones-ceiba-honda',
    seoH1: 'Diseño y Construcción EDS Balcones de la Ceiba en Honda, Tolima',
    fullDescription: 'Ubicada estratégicamente en el corredor vial nacional en Honda, Tolima, la EDS Balcones de la Ceiba es un complejo de 10.000 m² diseñado para soportar alto tráfico de carga. KONTE lideró la consultoría técnica especializada, enfocándose en el diseño geométrico de carriles de aceleración y desaceleración, cumpliendo rigurosamente con los manuales de la ANI e INVIAS para garantizar la seguridad vial en el acceso. La ingeniería de pavimentos rígidos se calculó para cargas extremas, asegurando durabilidad y bajo mantenimiento. Adicionalmente, se gestionó la Licencia Ambiental integral, diseñando sistemas de tratamiento de aguas aceitosas y manejo de vertimientos que protegen el ecosistema local. Este proyecto es un referente de cómo la ingeniería civil y ambiental convergen para crear infraestructura de servicios sostenible y funcional.',
    seoKeywords: 'EDS Honda Tolima, Carriles de Aceleración ANI, Licencia Ambiental EDS, Pavimentos Rígidos, Diseño Geométrico Vías, Estación de Servicio Tolima'
  },
  {
    id: '10',
    title: 'EDS Guaimaral',
    location: 'Cúcuta, Norte de Santander',
    type: 'Estación de Servicio',
    year: '2019',
    image: 'https://i.imgur.com/oqjq3w2.jpeg',
    images: [
      'https://i.imgur.com/oqjq3w2.jpeg',
      'https://i.imgur.com/LqKO52L.jpeg',
      'https://i.imgur.com/HllvG0L.jpeg',
      'https://i.imgur.com/mYd5Ly0.jpeg'
    ],
    status: 'Completed',
    area: '12.000 m²',
    description: 'Consultoría y construcción de infraestructura de servicio a gran escala.',
    slug: 'eds-guaimaral-cucuta',
    seoH1: 'Estación de Servicio Guaimaral en Cúcuta, Norte de Santander',
    fullDescription: 'La EDS Guaimaral en Cúcuta se erige como una de las infraestructuras de servicio más grandes de la región, con una extensión de 12.000 m². KONTE desarrolló una ingeniería de detalle exhaustiva, priorizando la eficiencia operativa y la seguridad industrial. Se realizó la coordinación BIM de redes complejas de combustible, eléctricas y de datos, eliminando interferencias constructivas. El diseño de drenajes pluviales fue crítico debido a la extensión del área impermeable, implementando sistemas de retención y manejo de escorrentía. La gestión ante planeación municipal fue un éxito rotundo, logrando la aprobación de licencias para un proyecto de alto impacto urbano. La construcción incluyó edificaciones administrativas modernas y zonas de servicios complementarios, consolidando a Guaimaral como un hub de servicios integral en Norte de Santander.',
    seoKeywords: 'EDS Cúcuta, Infraestructura Vial Norte de Santander, Redes Industriales Combustible, Construcción EDS, Coordinación BIM, Drenaje Pluvial'
  },
  {
    id: '11',
    title: 'EDS La Llanerita',
    location: 'Guamo, Tolima',
    type: 'Estación de Servicio',
    year: '2024',
    image: 'https://i.imgur.com/pXQd2kW.jpeg',
    images: [
      'https://i.imgur.com/pXQd2kW.jpeg',
      'https://i.imgur.com/qe9ByLs.jpeg',
      'https://i.imgur.com/Gc84dEi.jpeg',
      'https://i.imgur.com/lWor1n4.jpeg',
      'https://i.imgur.com/MmB2T7E.jpeg',
      'https://i.imgur.com/ZVY54xM.jpeg',
      'https://i.imgur.com/3N0GclR.jpeg',
      'https://i.imgur.com/oESbOUj.jpeg'
    ],
    status: 'In Progress',
    area: '20.000 m²',
    description: 'Prefactibilidad, diseño integral y construcción de estación de servicio.',
    slug: 'eds-la-llanerita-guamo',
    seoH1: 'Proyecto EDS La Llanerita 4G en Guamo, Tolima',
    fullDescription: 'La EDS La Llanerita es un proyecto de infraestructura de 20.000 m² en Guamo, Tolima, diseñado para atender la demanda del corredor vial de cuarta generación (4G). KONTE está a cargo de la consultoría técnica integral, desplegando un equipo multidisciplinario para abarcar todas las fases del proyecto. Desde levantamientos topográficos de alta precisión hasta el diseño de una Planta de Tratamiento de Aguas Residuales (PTAR) propia. El diseño contempla amplias zonas de parqueo para tractomulas, calculadas para resistir cargas dinámicas severas. Se integraron sistemas de protección contra incendios bajo norma NFPA, con red de hidrantes y monitores. La ingeniería hidrológica fue fundamental para garantizar la seguridad del predio ante eventos climáticos. Este proyecto en ejecución representa la vanguardia en diseño de estaciones de servicio en Colombia.',
    seoKeywords: 'Estación de Servicio Guamo, Proyecto 4G Tolima, Parqueaderos Carga Pesada, PTAR EDS, Ingeniería Hidrológica, Sistema Contra Incendios NFPA'
  },
  {
    id: 'hosp-sogamoso',
    title: 'Hospital Regional de Sogamoso',
    location: 'Sogamoso, Boyacá',
    type: 'Infraestructura Hospitalaria',
    year: '2023',
    image: 'https://i.imgur.com/sUx531d.jpeg',
    images: [
      'https://i.imgur.com/sUx531d.jpeg', 'https://i.imgur.com/GewT0iT.jpeg', 'https://i.imgur.com/H2i7p30.jpeg', 'https://i.imgur.com/YOUwhVK.jpeg',
      'https://i.imgur.com/IiFeSS6.jpeg', 'https://i.imgur.com/hpZ854Q.jpeg', 'https://i.imgur.com/sDSMnbi.jpeg', 'https://i.imgur.com/ax6qsg5.jpeg',
      'https://i.imgur.com/T1DUIJU.jpeg', 'https://i.imgur.com/iCLcaji.jpeg', 'https://i.imgur.com/YUryW75.jpeg', 'https://i.imgur.com/PuCXns4.jpeg',
      'https://i.imgur.com/VAB5pSu.jpeg', 'https://i.imgur.com/b5Vqy6O.jpeg', 'https://i.imgur.com/XC1KNH3.jpeg', 'https://i.imgur.com/UeThtyU.jpeg',
      'https://i.imgur.com/EA78jsm.jpeg', 'https://i.imgur.com/d8NExZt.jpeg', 'https://i.imgur.com/IPuwtzr.jpeg', 'https://i.imgur.com/OsQj91z.jpeg',
      'https://i.imgur.com/bD5CeLD.jpeg', 'https://i.imgur.com/V2ldBEc.jpeg', 'https://i.imgur.com/UqyISDP.jpeg', 'https://i.imgur.com/HTM6N17.jpeg',
      'https://i.imgur.com/7eHZ7QY.jpeg', 'https://i.imgur.com/Fw8QeIk.jpeg', 'https://i.imgur.com/tliv7KW.jpeg', 'https://i.imgur.com/HQf1FFx.jpeg',
      'https://i.imgur.com/7xHFIHi.jpeg', 'https://i.imgur.com/58lUwEn.jpeg', 'https://i.imgur.com/CXj12rj.jpeg', 'https://i.imgur.com/G2LbwXe.jpeg',
      'https://i.imgur.com/FQDUs7N.jpeg', 'https://i.imgur.com/bdo0GRV.jpeg', 'https://i.imgur.com/7Iq78j1.jpeg', 'https://i.imgur.com/z6t2Hlx.jpeg',
      'https://i.imgur.com/gih0yMm.jpeg', 'https://i.imgur.com/y6rZ2jm.jpeg', 'https://i.imgur.com/03n7Yyq.jpeg', 'https://i.imgur.com/IFpyVDt.jpeg',
      'https://i.imgur.com/oyFN2CO.jpeg', 'https://i.imgur.com/z6AsHdS.jpeg', 'https://i.imgur.com/jJjAhk4.jpeg', 'https://i.imgur.com/SBIjcnN.jpeg',
      'https://i.imgur.com/ts2M3kZ.jpeg', 'https://i.imgur.com/fgLJcdu.jpeg', 'https://i.imgur.com/B4TNq2R.jpeg', 'https://i.imgur.com/ZVMU7cv.jpeg',
      'https://i.imgur.com/Fvn1CSc.jpeg', 'https://i.imgur.com/ncGmXsp.jpeg', 'https://i.imgur.com/W2JgKSw.jpeg', 'https://i.imgur.com/9SHJB64.jpeg',
      'https://i.imgur.com/ghz3kUX.jpeg', 'https://i.imgur.com/0aG7rr9.jpeg', 'https://i.imgur.com/Dno1Gii.jpeg',
      'https://i.imgur.com/dqOQcTE.jpeg', 'https://i.imgur.com/H7aPnQx.jpeg', 'https://i.imgur.com/WY6QaTP.jpeg', 'https://i.imgur.com/8qdwhY6.jpeg',
      'https://i.imgur.com/knvEgct.jpeg'
    ],
    status: 'Completed',
    description: 'Mejoramiento integral de infraestructura en áreas críticas: UCI Neonatal, Urgencias y Diseño Especializado de Central de Mezclas.',
    slug: 'hospital-regional-sogamoso',
    seoH1: 'Adecuación UCI Neonatal y Urgencias Hospital Regional de Sogamoso',
    fullDescription: 'Este proyecto de alta complejidad en el Hospital Regional de Sogamoso abarcó la intervención integral de áreas críticas bajo estrictos estándares de la Resolución 3100 de 2019. Se realizó el diseño y adecuación de la UCI Neonatal, garantizando condiciones de asepsia, control de aire y redes de gases medicinales certificadas. Adicionalmente, se ejecutó la modernización del servicio de Urgencias y el diseño especializado de la Central de Mezclas, un espacio vital que requiere condiciones de presión diferencial y acabados sanitarios de grado farmacéutico. La obra incluyó reforzamiento de redes eléctricas de respaldo y sistemas de climatización con filtración HEPA, asegurando la operatividad continua y la seguridad del paciente. La intervención de KONTE garantizó que la infraestructura cumpliera con los más altos estándares de habilitación en salud.',
    seoKeywords: 'Infraestructura Hospitalaria Boyacá, Resolución 3100 Salud, Gases Medicinales, Ingeniería Clínica, UCI Neonatal Diseño, Aire Acondicionado Hospitalario'
  },
  {
    id: '14',
    title: 'ESE Hospital Soata',
    location: 'Soata, Boyacá',
    type: 'Seguridad Hospitalaria',
    year: '2023',
    image: 'https://i.imgur.com/VAxJcpF.jpeg',
    images: [
      'https://i.imgur.com/VAxJcpF.jpeg',
      'https://i.imgur.com/3WJfPUd.jpeg',
      'https://i.imgur.com/sw4lujd.jpeg'
    ],
    status: 'Completed',
    description: 'Diseño de red contra incendios pasiva para infraestructura hospitalaria.',
    slug: 'ese-hospital-soata',
    seoH1: 'Red Contra Incendios y Seguridad Humana ESE Hospital San Antonio de Soatá',
    fullDescription: 'Intervención técnica especializada en la ESE Hospital San Antonio de Soatá, Boyacá, enfocada prioritariamente en la seguridad humana y la protección contra incendios. KONTE ejecutó el diseño e implementación de sistemas de protección pasiva, un componente crítico que incluye la compartimentación de áreas con muros resistentes al fuego y la instalación de sellos cortafuego certificados en pasos de instalaciones eléctricas e hidrosanitarias. Se realizó un diagnóstico hidráulico de la red existente y se diseñó la actualización de la red contra incendios activa, asegurando caudal y presión normativa en gabinetes y rociadores. Este proyecto es vital para el proceso de acreditación hospitalaria, cumpliendo a cabalidad con los Títulos J y K de la NSR-10 y estándares NFPA aplicables a instituciones de salud de mediana y alta complejidad.',
    seoKeywords: 'Red Contra Incendios Hospitalaria, Seguridad Humana NSR-10, Hospital Soatá, Protección Pasiva, Sellos Cortafuego, Ingeniería Hospitalaria Boyacá'
  },
  {
    id: '4',
    title: 'Vulnerabilidad Sísmica Edificio Salome',
    location: 'Duitama, Boyacá',
    type: 'Consultoría Sísmica NSR-10',
    year: '2022',
    image: 'https://i.imgur.com/UQ9LLM9.jpeg',
    images: ['https://i.imgur.com/UQ9LLM9.jpeg'],
    status: 'Completed',
    area: '411 m²',
    description: 'Estudio patológico y de vulnerabilidad sísmica según norma NSR-10.',
    slug: 'vulnerabilidad-sismica-edificio-salome',
    seoH1: 'Estudio de Vulnerabilidad Sísmica Edificio Salome en Duitama',
    fullDescription: 'Ejecución de un estudio detallado de vulnerabilidad sísmica para el Edificio Salome en Duitama, Boyacá, con un área construida de 411 m². El proyecto se desarrolló en estricto cumplimiento del Reglamento Colombiano de Construcción Sismo Resistente (NSR-10), títulos A (Requisitos Generales de Diseño y Construcción Sismo Resistente) y B (Cargas). Se realizaron exploraciones de campo destructivas y no destructivas para determinar la calidad de los materiales existentes (concreto y acero), junto con un levantamiento geométrico estructural y análisis patológico de la edificación. Mediante modelación computacional avanzada, se evaluó el desempeño de la estructura ante solicitaciones sísmicas, determinando el índice de sobreesfuerzo y flexibilidad. El entregable final incluyó un diseño de reforzamiento estructural optimizado para garantizar la seguridad de los ocupantes y la estabilidad de la edificación, permitiendo su reconocimiento legal y titulación.',
    seoKeywords: 'Vulnerabilidad Sísmica Duitama, Reforzamiento Estructural NSR-10, Patología Estructural, Ingeniería Sismorresistente, Modelación Estructural, Edificio Salome'
  },
  {
    id: '1',
    title: 'Lavanderías Institucionales y Hospitalarias',
    location: 'Duitama y Tunja, Boyacá',
    type: 'Diseño y Construcción',
    year: '2023',
    image: 'https://i.imgur.com/dcaFJac.jpeg',
    images: [
      'https://i.imgur.com/dcaFJac.jpeg',
      'https://i.imgur.com/pcfy5Zg.jpeg',
      'https://i.imgur.com/FlMGCtq.jpeg',
      'https://i.imgur.com/BnHC9Vr.jpeg'
    ],
    status: 'Completed',
    area: '750 m²',
    description: 'Proyecto integral de diseño y construcción para infraestructura de servicios hospitalarios.',
    slug: 'lavanderias-institucionales-boyaca'
  },
  {
    id: '2',
    title: 'Casa Campestre Conjunto Jischana',
    location: 'Tibasosa, Boyacá',
    type: 'Residencial',
    year: '2023',
    image: 'https://i.imgur.com/QAX4ELC.jpeg',
    images: [
      'https://i.imgur.com/QAX4ELC.jpeg',
      'https://i.imgur.com/xN6jFWk.jpeg',
      'https://i.imgur.com/h8iXy5P.jpeg',
      'https://i.imgur.com/ih3AnHi.jpeg',
      'https://i.imgur.com/iHcADyk.jpeg',
      'https://i.imgur.com/tOr3Tzr.jpeg',
      'https://i.imgur.com/IRHvk8o.jpeg'
    ],
    status: 'Completed',
    area: '250 m²',
    description: 'Diseño arquitectónico y estructural para vivienda campestre de alto perfil.',
    slug: 'casa-campestre-jischana-tibasosa'
  },
  {
    id: '3',
    title: 'Ampliación Comercial Superservicios',
    location: 'Duitama, Boyacá',
    type: 'Comercial',
    year: '2022',
    image: 'https://i.imgur.com/uLK4Y4S.jpeg',
    images: [
      'https://i.imgur.com/uLK4Y4S.jpeg',
      'https://i.imgur.com/D2KoVvl.jpeg',
      'https://i.imgur.com/8XJn5qg.jpeg',
      'https://i.imgur.com/kkauaER.jpeg',
      'https://i.imgur.com/hykH8kS.jpeg',
      'https://i.imgur.com/T5WHinX.jpeg',
      'https://i.imgur.com/12xckUq.jpeg',
      'https://i.imgur.com/oWkEmot.jpeg',
      'https://i.imgur.com/XpCk4GS.jpeg',
      'https://i.imgur.com/kcWZ86D.jpeg',
      'https://i.imgur.com/CCpe0iZ.jpeg',
      'https://i.imgur.com/NKmuVwH.jpeg'
    ],
    status: 'Completed',
    area: '350 m²',
    description: 'Ampliación de infraestructura comercial y reforzamiento estructural.',
    slug: 'ampliacion-comercial-superservicios-duitama'
  },
  {
    id: '16',
    title: 'Infraestructura Clínica y Hospitalaria',
    location: 'Nivel Nacional',
    type: 'Diseño Hospitalario',
    year: '2024',
    image: 'https://i.imgur.com/2MSg8r8.jpeg',
    images: [
      'https://i.imgur.com/ufW0oT0.jpeg',
      'https://i.imgur.com/2MSg8r8.jpeg',
      'https://i.imgur.com/QdUq7DJ.jpeg',
      'https://i.imgur.com/NMAw6HO.jpeg',
      'https://i.imgur.com/vlqPgoZ.jpeg',
      'https://i.imgur.com/mqpjTwy.jpeg',
      'https://i.imgur.com/wz088yV.jpeg',
      'https://i.imgur.com/cJ2scgB.jpeg'
    ],
    status: 'Completed',
    description: 'Diseño, construcción y adecuación de espacios hospitalarios de alta especificación.',
    slug: 'infraestructura-clinica-nacional'
  },
  {
    id: '5',
    title: 'Vulnerabilidad Sísmica Lavandería MULTILAV',
    location: 'Duitama, Boyacá',
    type: 'Consultoría Sísmica NSR-10',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=800',
    status: 'Completed',
    area: '325 m²',
    description: 'Evaluación estructural y diseño de reforzamiento para instalaciones industriales.',
    slug: 'vulnerabilidad-multilav-duitama'
  },
  {
    id: '6',
    title: 'Planta MULTILAV Tunja',
    location: 'Tunja, Boyacá',
    type: 'Consultoría Sísmica NSR-10',
    year: '2023',
    image: 'https://i.imgur.com/dcaFJac.jpeg',
    images: [
      'https://i.imgur.com/dcaFJac.jpeg',
      'https://i.imgur.com/pcfy5Zg.jpeg',
      'https://i.imgur.com/FlMGCtq.jpeg',
      'https://i.imgur.com/w8uxuc0.jpeg'
    ],
    status: 'Completed',
    area: '275 m²',
    description: 'Estudio de vulnerabilidad sísmica para planta industrial.',
    slug: 'planta-multilav-tunja'
  },
  {
    id: '9',
    title: 'EDS Pueblito Pepsi',
    location: 'Cúcuta, Norte de Santander',
    type: 'Estación de Servicio',
    year: '2020',
    image: 'https://i.imgur.com/tF7ldJm.jpeg',
    images: [
      'https://i.imgur.com/tF7ldJm.jpeg',
      'https://i.imgur.com/CGbCIaH.jpeg',
      'https://i.imgur.com/h2HwzRx.jpeg',
      'https://i.imgur.com/TW3FG2h.jpeg'
    ],
    status: 'Completed',
    area: '1.550 m²',
    description: 'Gestión integral de licencias y diseño para estación de servicio.',
    slug: 'eds-pueblito-pepsi-cucuta'
  },
  {
    id: '12',
    title: 'Reforzamiento EDS Peña Blanca',
    location: 'Carmen de Apicalá, Tolima',
    type: 'Consultoría Estructural',
    year: '2024',
    image: 'https://i.imgur.com/lgTMxUw.jpeg',
    images: [
      'https://i.imgur.com/lgTMxUw.jpeg',
      'https://i.imgur.com/wCfz0pq.jpeg',
      'https://i.imgur.com/ZjP3RJ9.jpeg',
      'https://i.imgur.com/bGuF8HF.jpeg',
      'https://i.imgur.com/jz8fDRR.jpeg'
    ],
    status: 'Completed',
    description: 'Consultoría para el reforzamiento estructural de estación existente.',
    slug: 'reforzamiento-eds-pena-blanca'
  },
  {
    id: '13',
    title: 'Red Contra Incendios Superservicios',
    location: 'Boyacá',
    type: 'Seguridad Industrial',
    year: '2025',
    image: 'https://i.imgur.com/LesCiy7.jpeg',
    images: [
      'https://i.imgur.com/LesCiy7.jpeg',
      'https://i.imgur.com/4cWbRVH.jpeg',
      'https://i.imgur.com/EDlxA0j.jpeg',
      'https://i.imgur.com/uweBWCP.jpeg'
    ],
    status: 'Planning',
    description: 'Diseño de red contra incendios activa para instalaciones comerciales.',
    slug: 'red-contra-incendios-superservicios'
  },
  {
    id: '15',
    title: 'Cabaña Campestre Villavicencio',
    location: 'Villavicencio, Meta',
    type: 'Diseño Estructural',
    year: '2024',
    image: 'https://i.imgur.com/5dhwfqQ.jpeg',
    images: [
      'https://i.imgur.com/5dhwfqQ.jpeg',
      'https://i.imgur.com/toiE2QU.jpeg',
      'https://i.imgur.com/eYRhkRE.jpeg',
      'https://i.imgur.com/shPqQQw.jpeg',
      'https://i.imgur.com/sk5gWw8.jpeg'
    ],
    status: 'Completed',
    description: 'Diseño estructural para vivienda recreacional.',
    slug: 'cabana-campestre-villavicencio'
  }
];
