export type EpisodeCategory =
  | 'Infraestructura'
  | 'Hormigón Armado'
  | 'Cimentaciones'
  | 'Contención';

export interface StructoProEpisode {
  epNumber: string;
  title: string;
  shortTitle: string;
  category: EpisodeCategory;
  duration: string;
  thumbnail: string;
  modulePath: string;
  moduleName: string;
  normativeScope: string;
  shortSummary: string;
  calculations: string[];
  detailingLod400: string[];
  deliverables: string[];
  /** Asignar el ID de YouTube (ej: "dQw4w9WgXcQ") o URL MP4 externa (Cloudflare R2 / CDN) cuando se suba el archivo multimedia. */
  youtubeId?: string;
  videoUrl?: string;
}

export const STRUCTOPRO_EPISODES: StructoProEpisode[] = [
  {
    epNumber: 'EP 01',
    title: 'Cubierta en Voladizo de 8.50 m + Cárcamos para Tractomulas',
    shortTitle: 'Cárcamos Estancos y Cubierta Voladizo 8.50 m',
    category: 'Infraestructura',
    duration: '02:44',
    thumbnail: '/images/structopro/episodios/ep01.jpg',
    modulePath: 'Carcamos_y_Cubiertas',
    moduleName: 'Cárcamos y Cubiertas en Voladizo',
    normativeScope: 'NSR-10 (B, C, F, H) · CCP-14 (C3-S3) · ACI 350 · AISC 360',
    shortSummary:
      'Calcula y modela integralmente 2 cárcamos estancos bajo nivel freático alto (-0.50 m) para tractomulas C3-S3 y cubierta metálica en voladizo libre de 8.50 m bajo carga de granizo.',
    calculations: [
      'Empujes laterales en reposo K0 con nivel freático a 0.50 m, verificación de flotación y sobrecarga vehicular C3-S3 (CCP-14 / ACI 350).',
      'Análisis tridimensional en OpenSeesPy para cubierta metálica en voladizo de 8.50 m con carga de granizo de 100 kg/m² (NSR-10 B.4.4.1).',
      'Dimensionamiento geotécnico de zapatas medianeras de contrapeso frente a volcamiento y capacidad portante.'
    ],
    detailingLod400: [
      'Visor 3D WebGL transparente BIM con armaduras ACI 350 de muros estancos, losa de fondo y zapatas medianeras.',
      'Celosía lateral y frontal en doble ángulo ASTM A36, cartelas de unión y 16 pernos de alta resistencia ASTM A325.',
      'Recorrido de uniones críticas U-1 a U-5 listos para fabricación en taller sin textos superpuestos.'
    ],
    deliverables: [
      '5 pliegos vectoriales ICONTEC y planos CAD (.dxf) de uniones y fosas',
      'Modelo OpenBIM IFC4 completo y cartilla de figuración NTC 2289',
      'Presupuesto APU Nivel 4 y memorias técnicas ejecutivas Word/PDF'
    ],
  },
  {
    epNumber: 'EP 02',
    title: 'Columna Sísmica Multinorma P-M y Zapata Real en 3D',
    shortTitle: 'Columnas P-M Biaxiales y Zapata Real',
    category: 'Hormigón Armado',
    duration: '01:31',
    thumbnail: '/images/structopro/episodios/ep02.jpg',
    modulePath: 'Columnas_PM',
    moduleName: 'Columnas PM',
    normativeScope: '14 Códigos · NSR-10 · ACI 318 · Eurocódigo 2 · NEC · E.060 · NTC-EM',
    shortSummary:
      'Evalúa soportes rectangulares de concreto sometidos a carga axial y momentos biaxiales simultáneos con diagramas de interacción 3D (Bresler), conectando el arranque a su zapata.',
    calculations: [
      'Superficie de interacción tridimensional P-M biaxial (Bresler) bajo combinaciones últimas en 14 normas internacionales.',
      'Configuración y chequeo para 3 grados globales de ductilidad sísmica: ordinaria (DMI), moderada (DMO) y especial (DES).',
      'Esbeltez kL/r, magnificación de momentos, optimizador automático de sección en 1 clic y descarga directa a zapata.'
    ],
    detailingLod400: [
      'Despiece continuo con llegada ortogonal a 90° apoyada sobre la parrilla inferior de la zapata hasta el recubrimiento.',
      'Estribos sísmicos cerrados a 135° continuos en zona de arranque, traslapo y zona confinada.',
      'Visor 3D WebGL interactivo con inspección interna de varillas longitudinales y flejes.'
    ],
    deliverables: [
      'Planos CAD (.dxf) con rotulado técnico y cuadro de despiece',
      'Modelo 3D OpenBIM IFC4 compatible con Revit y Archicad',
      'Bultos de cemento, kilos de acero, presupuesto APU y memoria Word/PDF'
    ],
  },
  {
    epNumber: 'EP 03',
    title: 'Vigas Sísmicas DES y Losa Maciza en 3D',
    shortTitle: 'Vigas Sísmicas DES y Losa Maciza',
    category: 'Hormigón Armado',
    duration: '01:52',
    thumbnail: '/images/structopro/episodios/ep03.jpg',
    modulePath: 'Vigas_Losas',
    moduleName: 'Vigas y Losas',
    normativeScope: 'NSR-10 C.21.5 · ACI 318 · Ductilidad DES / DMO / DMI',
    shortSummary:
      'Diseña vigas sísmicas rectangulares o T y losas macizas en pórticos reales, calculando la envolvente de cortante por capacidad probable Ve, deflexiones y despiece codificado por calibre.',
    calculations: [
      'Diseño a flexión positiva y negativa en secciones rectangulares y T con cuantías mínimas y máximas normativas.',
      'Envolvente de cortante por capacidad probable Ve (NSR-10 C.21.5 / ACI 318) desde momentos probables Mpr en apoyos.',
      'Control de deflexiones instantáneas y diferidas (Branson) y verificación de losa maciza unidireccional.'
    ],
    detailingLod400: [
      'Vista transparente BIM codificada por diámetro comercial (#6 superior, #5 positivo/zapatas, #4 malla losa, #3 estribos).',
      'Estribos cerrados a 135° diferenciados entre zona de confinamiento Lo (2h) y zona central de la viga.',
      'Continuidad real dentro del nudo extremo viga-columna sobre pórticos completos.'
    ],
    deliverables: [
      'Planos vectoriales VIG-01 en formato CAD (.dxf) listos para obra',
      'Cartilla de figuración de acero y presupuesto APU Nivel 4',
      'Memoria técnica de cálculo ecuación por ecuación en Word/PDF'
    ],
  },
  {
    epNumber: 'EP 04',
    title: 'Pórtico Sismorresistente y Nudos Viga-Columna en 3D',
    shortTitle: 'Pórticos y Nudos Viga-Columna C.21.7',
    category: 'Hormigón Armado',
    duration: '01:27',
    thumbnail: '/images/structopro/episodios/ep04.jpg',
    modulePath: 'Porticos_Nudos',
    moduleName: 'Pórticos y Nudos C.21',
    normativeScope: 'NSR-10 C.21.7 · OpenSeesPy P-Delta · ACI 318',
    shortSummary:
      'Modela pórticos planos sísmicos en OpenSeesPy de segundo orden y audita en 3D cada nudo viga-columna bajo el criterio Columna Fuerte - Viga Débil y cortante horizontal Vn.',
    calculations: [
      'Generación de espectro sísmico de diseño y análisis no lineal de segundo orden en OpenSeesPy (modos, derivas y reacciones).',
      'Verificación de relación Columna Fuerte - Viga Débil (CFVD >= 1.20) y cortante horizontal Vn dentro del núcleo.',
      'Post-procesado gráfico de deformadas y solicitaciones M-V-P estilo SAP2000.'
    ],
    detailingLod400: [
      'Inspector 3D 1:1 de cada nudo del pórtico con macro detalle interior sin cruces diagonales espurios.',
      'Estribos cerrados a 135° y rombo interior de confinamiento con espaciamiento de alta disipación DES.',
      'Integración de cimentación de zapatas en base de columnas del pórtico.'
    ],
    deliverables: [
      'Planos CAD (.dxf) de despiece de pórticos y detalle de nudos',
      'Modelo OpenBIM IFC4 para Revit y Archicad',
      'Presupuesto APU Nivel 4 con Curva S y memorias Word/PDF'
    ],
  },
  {
    epNumber: 'EP 05',
    title: 'Pilares Circulares con Espiral Continua en 3D',
    shortTitle: 'Columnas Circulares con Espiral Continua',
    category: 'Hormigón Armado',
    duration: '01:13',
    thumbnail: '/images/structopro/episodios/ep05.jpg',
    modulePath: 'Columnas_Circulares',
    moduleName: 'Columnas Circulares',
    normativeScope: '14 Códigos · NSR-10 · ACI 318-25 · E.060 · NTC-EM',
    shortSummary:
      'Calcula columnas circulares para puentes, sótanos y edificios mediante domo biaxial 3D 360°, diseñando el paso y cuantía volumétrica de espiral helicoidal continua bajo ductilidad DES.',
    calculations: [
      'Domo de interacción biaxial 3D de 360 grados con magnificación de momentos P-Delta y verificación de Bresler.',
      'Incremento normativo del factor de reducción phi de 0.65 a 0.75 al confinar el núcleo con espiral continua.',
      'Cálculo exacto de la cuantía volumétrica helicoidal (rho_s) y paso uniforme reglamentario en 14 códigos.'
    ],
    detailingLod400: [
      'Espiral helicoidal continua sin traslapos sueltos abrazando la corona longitudinal simétrica.',
      'Longitud de desarrollo y anclaje inferior ortogonal hacia zapata o dado de cimentación.',
      'Visor 3D WebGL con transparencia regulable para revisar cobertura y paso de espiral.'
    ],
    deliverables: [
      'Planos CAD (.dxf) ICONTEC/ISO de detalle de armadura circular',
      'Paquete OpenBIM IFC4 y memoria técnica Word/PDF',
      'Presupuesto APU Nivel 4 con Curva S en moneda configurable'
    ],
  },
  {
    epNumber: 'EP 06',
    title: 'Ménsulas, Cortante a Distancia X, Columnas Cortas y Losas 2D',
    shortTitle: 'Otras Estructuras (Ménsulas y Elementos Especiales)',
    category: 'Hormigón Armado',
    duration: '01:17',
    thumbnail: '/images/structopro/episodios/ep06.jpg',
    modulePath: 'Otras_Estructuras',
    moduleName: 'Otras Estructuras',
    normativeScope: 'NSR-10 Título C · ACI 318 §16.5 · Fricción-Cortante',
    shortSummary:
      'Resuelve los elementos especiales fuera de pórticos principales donde se originan fallas frágiles: ménsulas cortas, cortante a distancia X en vigas, columnas cortas y losas bidireccionales 2D.',
    calculations: [
      'Ménsulas bajo ACI 318 §16.5: verificación combinada por fricción-cortante, flexión y tracción horizontal Nuc.',
      'Verificación de cortante a distancia crítica X en vigas para optimizar zonas de espaciamiento de estribos.',
      'Capacidad axial de columnas cortas de baja esbeltez y momentos flectores en losas macizas bidireccionales 2D.'
    ],
    detailingLod400: [
      'Armado completo de ménsula: refuerzo principal, barra transversal soldada en extremo, varilla de montaje inferior y estribos horizontales Ah en 2/3d superiores.',
      'Vigas con distribución real de estribos cerrados a 135° según diagrama de cortante.',
      'Malla bidireccional ortogonal en losas 2D dentro de modelo 3D transparente.'
    ],
    deliverables: [
      'Plano CAD multipanel en formato DXF compatible con AutoCAD y BricsCAD',
      'Modelo OpenBIM IFC4 e informes técnicos Word/PDF',
      'APU Nivel 4 con Curva S de inversión en moneda local'
    ],
  },
  {
    epNumber: 'EP 07',
    title: 'Predimensionamiento Estructural Completo + Sismo',
    shortTitle: 'Predimensionamiento Integral y Chequeo Sísmico',
    category: 'Hormigón Armado',
    duration: '01:08',
    thumbnail: '/images/structopro/episodios/ep07.jpg',
    modulePath: 'Predimensionamiento',
    moduleName: 'Predimensionamiento',
    normativeScope: '9 Códigos Sísmicos · NSR-10 · ACI 318 · Cortante Basal',
    shortSummary:
      'Estima e integra secciones de losas, vigas, columnas por área tributaria y zapatas antes del análisis por elementos finitos, evaluando periodo Ta, espectro, cortante basal y deriva real.',
    calculations: [
      'Dimensionamiento automático de losas macizas y nervadas, vigas en ejes X e Y, columnas (central, borde y esquina) y zapatas.',
      'Cálculo sísmico multinorma (9 códigos): espectro de diseño, periodo aproximado Ta, cortante basal y fuerza sísmica por nivel.',
      'Verificación temprana de deriva inelástica de pórtico para anticipar rigidez lateral antes del modelo finito.'
    ],
    detailingLod400: [
      'Maqueta tridimensional completa del edificio predimensionado con grillas de ejes, vigas, columnas y losas.',
      'Representación proporcional de cimentaciones preliminares por descarga tributaria.',
      'Sincronización conceptual de geometría hacia planos preliminares de anteproyecto.'
    ],
    deliverables: [
      'Planos CAD (.dxf) acotados con planta, detalle seccional y alzado',
      'Modelo 3D IFC4 completo del edificio predimensionado',
      'Memorias Word/PDF y presupuesto APU Nivel 4 con Curva S'
    ],
  },
  {
    epNumber: 'EP 08',
    title: 'Zapatas Aisladas, Combinadas y Medianeras en 3D',
    shortTitle: 'Zapatas Aisladas, Combinadas y Medianeras',
    category: 'Cimentaciones',
    duration: '01:14',
    thumbnail: '/images/structopro/episodios/ep08.jpg',
    modulePath: 'Zapatas',
    moduleName: 'Zapatas Aisladas y Especiales',
    normativeScope: 'NSR-10 C.15 / Título H · Terzaghi · Meyerhof · Vesic',
    shortSummary:
      'Diseña zapatas aisladas, combinadas y medianeras excéntricas con viga de amarre, optimizando dimensiones BxL frente a capacidad portante, asentamientos, punzonamiento y flexión biaxial.',
    calculations: [
      'Capacidad portante del terreno por Terzaghi, Meyerhof y Vesic con presiones bajo carga axial y momento biaxial.',
      'Optimizador automático de planta BxL, verificación de asentamientos elásticos/por consolidación y estabilidad global.',
      'Chequeo de punzonamiento biaxial en perímetro crítico d/2, cortante unidireccional y flexión en ambas direcciones.'
    ],
    detailingLod400: [
      'Parrilla ortogonal completa con desarrollo recto o ganchos a 90° según disponibilidad de longitud de desarrollo.',
      'Arranques de columna apoyados ortogonalmente sobre la parrilla inferior con estribos cerrados a 135°.',
      'Viga de amarre y excentricidad real en zapatas medianeras en visor WebGL.'
    ],
    deliverables: [
      'Planos CAD (.dxf) con planta y corte armado de cimentación',
      'Modelo OpenBIM IFC4 (EXPRESS=0) y dosificación exacta de mezcla',
      'Memorias técnicas Word/PDF y presupuesto APU Nivel 4 con Curva S'
    ],
  },
  {
    epNumber: 'EP 09',
    title: 'Pilotes de Cimentación Profunda y Estratigrafía SPT',
    shortTitle: 'Pilotes Profundos, SPT y Carga Lateral Broms',
    category: 'Cimentaciones',
    duration: '01:10',
    thumbnail: '/images/structopro/episodios/ep09.jpg',
    modulePath: 'Pilotes',
    moduleName: 'Pilotes',
    normativeScope: 'NSR-10 Título H · Meyerhof · Vesic · Broms · Converse-Labarre',
    shortSummary:
      'Calcula pilotes individuales y en grupo sobre perfiles estratigráficos SPT multiestrato, integrando fricción lateral, capacidad por punta, eficiencia de grupo, asentamientos y carga lateral.',
    calculations: [
      'Perfil geotécnico multiestrato SPT: resistencia por fricción lateral (métodos alfa/beta) y por punta (Meyerhof, Vesic y SPT).',
      'Grupo de pilotes: factor de eficiencia Converse-Labarre, reparto de cargas bajo momentos biaxiales y asentamientos de grupo.',
      'Capacidad ante fuerzas horizontales por método de Broms y verificación estructural a flexocompresión y cortante.'
    ],
    detailingLod400: [
      'Armado longitudinal reglamentario con cuantía mínima y distribución circular uniforme.',
      'Espiral helicoidal continua de confinamiento y longitud de mechas de anclaje superior al encepado.',
      'Representación 3D en visor WebGL con estratos y jaula de refuerzo interior.'
    ],
    deliverables: [
      'Planos CAD (.dxf) de planta y alzado constructivo de pilote',
      'Modelo OpenBIM IFC4 EXPRESS=0 compatible con software BIM',
      'Cubicaciones de concreto Tremie y acero, memoria Word/PDF y APU Nivel 4'
    ],
  },
  {
    epNumber: 'EP 10',
    title: 'Dados y Encepados sobre Pilotes por Bielas STM 3D',
    shortTitle: 'Dados y Encepados sobre Pilotes (Bielas STM)',
    category: 'Cimentaciones',
    duration: '01:15',
    thumbnail: '/images/structopro/episodios/ep10.jpg',
    modulePath: 'Dados_Encepados',
    moduleName: 'Dados y Cabezales',
    normativeScope: 'ACI 318 Cap. 23 (STM) · §16.3 · NSR-10 C.15',
    shortSummary:
      'Dimensiona cabezales rígidos sobre arreglos de pilotes mediante modelos de bielas y tirantes 3D (ACI 318 Cap. 23), con sincronización directa desde el módulo de Pilotes y enlace a Recalce.',
    calculations: [
      'Reacciones individuales por pilote bajo carga axial y momentos biaxiales en cualquier arreglo de grupo (2 a 5+ pilotes).',
      'Cercha espacial STM 3D con biela en botella y nodos comprimidos CCC / traccionados CCT (separando SLS geotécnico vs ULS 1.2W).',
      'Aplastamiento en columna (ACI §16.3), punzonamiento en columna y pilote crítico (bo recortado + efecto tamaño lambda_s) y cortante unidireccional.'
    ],
    detailingLod400: [
      'Parrilla inferior bidireccional concentrada en bandas sobre pilotes con ganchos estándar a 90°.',
      'Parrilla superior mínima por retracción (ACI 24.4.3), montantes esquineros y anillos perimetrales cerrados a 135°.',
      'Mechas de pilotes y arranques de columna sincronizados en un clic desde Pilotes.'
    ],
    deliverables: [
      'Plano CAD (.dxf) con despiece completo de encepado',
      'Modelo OpenBIM IFC4 EXPRESS=0 y memorias duales Word/PDF',
      'Cantidades detalladas de acero/concreto y APU Nivel 4 con Curva S'
    ],
  },
  {
    epNumber: 'EP 11',
    title: 'Recalce de Zapatas Existentes con Pilotes y Dowels Epóxicos',
    shortTitle: 'Recalce de Zapatas con Pilotes y Epoxi',
    category: 'Cimentaciones',
    duration: '01:16',
    thumbnail: '/images/structopro/episodios/ep11.jpg',
    modulePath: 'Recalce_Zapatas_Pilotes_OpenBIM',
    moduleName: 'Recalce de Zapatas con Pilotes',
    normativeScope: 'ACI 318 §22.5.5 · §22.9 Corte-Fricción · §16.4 Anclaje',
    shortSummary:
      'Diseña el reforzamiento y recalce de zapatas existentes sobrecargadas mediante collar perimetral, sobrelosa superior, pilotes perforados y dowels epóxicos sin demoler la cimentación actual.',
    calculations: [
      'Evaluación individual del nodo activo y procesamiento completo en lote multi-nodo (.CSV/.XLSX) diferenciando SLS vs ULS (1.2W).',
      'Punzonamiento en columna existente y cada pilote nuevo con perímetro recortado bo y efecto tamaño lambda_s (ACI §22.5.5.1.3).',
      'Cortante unidireccional en ala, flexión biaxial en voladizo, transferencia por corte-fricción en interfaz (ACI §22.9) y anclaje en sobrelosa (ACI §16.4).'
    ],
    detailingLod400: [
      'Bandas perimetrales inferiores #6 en alas y malla superior #4 en sobrelosa evitando interferir con el fuste existente.',
      'Dowels epóxicos #5 laterales y verticales trazables, mechas #5 de pilotes perforados, montantes esquineros y anillos 135°.',
      'Conteo automático de perforaciones y cartuchos comerciales de resina epóxica de 300 ml.'
    ],
    deliverables: [
      'Plano CAD (.dxf) constructivo de ampliación y perforación epóxica',
      'Modelo OpenBIM IFC4 EXPRESS=0 diferenciado (existente vs nuevo)',
      'Memorias duales Word/PDF y presupuesto APU Nivel 4 con Curva S'
    ],
  },
  {
    epNumber: 'EP 12',
    title: 'Muros de Contención en Voladizo en 3D',
    shortTitle: 'Muros de Contención en Voladizo',
    category: 'Contención',
    duration: '01:08',
    thumbnail: '/images/structopro/episodios/ep12.jpg',
    modulePath: 'Muros_Contencion',
    moduleName: 'Muros de Contención',
    normativeScope: 'NSR-10 Título H / C · Coulomb & Rankine · Mononobe-Okabe',
    shortSummary:
      'Analiza estabilidad geotécnica estática y sísmica de muros en voladizo con dentellón (volcamiento, deslizamiento y presiones) y detalla pantalla, pie, talón y dentellón bajo esquema SSOT.',
    calculations: [
      'Empujes activos y pasivos por Coulomb y Rankine incorporando sobrecarga superficial y componente sísmico.',
      'Verificación de factores de seguridad al volcamiento y deslizamiento, excentricidad en núcleo central y presiones máximas en pie y talón.',
      'Diseño estructural normativo de pantalla, pie, talón y dentellón a flexión Mu y cortante Vu <= phiVc.'
    ],
    detailingLod400: [
      'Acero principal de tracción codificado en rojo en trasdós de pantalla, cara inferior del pie y cara superior del talón.',
      'Malla de repartición y temperatura frontal y longitudinal en acero azul.',
      'Dentellón inferior armado con horquillas verticales en U y barras horizontales rectas en ambas caras.'
    ],
    deliverables: [
      'Plano CAD (.dxf) con sección transversal, despiece y cartilla comercial',
      'Cantidades unificadas de concreto, formaleta y acero por calibre',
      'Presupuesto APU Nivel 4 en tu moneda, memorias Word/PDF y modelo IFC4'
    ],
  },
];
