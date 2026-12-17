import { PROJECTS } from './constants';
import { SPECIALTY_PAGES } from './serviceSpecialties';
import { SITE_URL } from './components/SEO';
import { Project, SpecialtyPageConfig } from './types';

export interface RouteSeoMeta {
  path: string;
  canonical: string;
  title: string;
  description: string;
  keywords: string;
  image: string;
  noindex?: boolean;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
  jsonLd?: Record<string, unknown>[];
}

const DEFAULT_OG_IMAGE = `${SITE_URL}/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png`;

const normalizeRoutePath = (path: string): string => {
  if (!path || path === '/') return '/';
  const cleaned = path.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned || '/' : `/${cleaned}`;
};

export const toAbsoluteSiteUrl = (pathOrUrl?: string): string => {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
};

const buildBreadcrumbLd = (items: { name: string; path: string }[]): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

const buildSpecialtyJsonLd = (s: SpecialtyPageConfig): Record<string, unknown>[] => {
  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbLd([
      { name: 'Inicio', path: '/' },
      { name: 'Servicios', path: '/servicios' },
      { name: s.badge, path: s.route },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.h1,
      serviceType: s.badge,
      description: s.seoDescription,
      url: `${SITE_URL}${s.route}`,
      image: toAbsoluteSiteUrl(s.heroImage),
      provider: {
        '@type': 'ProfessionalService',
        name: 'KONTE Ingeniería y Consultoría',
        url: `${SITE_URL}/`,
        telephone: '+573227696769',
      },
      areaServed: [
        { '@type': 'Country', name: 'Colombia' },
        { '@type': 'Place', name: 'Consultoría Internacional Remota' },
        { '@type': 'AdministrativeArea', name: 'Boyacá' },
        { '@type': 'AdministrativeArea', name: 'Meta' },
        { '@type': 'AdministrativeArea', name: 'Santander' },
        { '@type': 'AdministrativeArea', name: 'Cundinamarca' },
        { '@type': 'AdministrativeArea', name: 'Tolima' },
        { '@type': 'AdministrativeArea', name: 'Casanare' },
      ],
    },
  ];

  if (s.faqs && s.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
};

export const getProjectSeoMeta = (project: Project): RouteSeoMeta => {
  const cleanSlug = (project.slug || project.id).replace(/^proyectos\//, '').replace(/\/$/, '');
  const routePath = `/proyectos/${cleanSlug}`;
  const rawDescription = (project.fullDescription || project.description || '').replace(/\s+/g, ' ').trim();
  const shortDesc = rawDescription.length > 160 ? `${rawDescription.slice(0, 157)}...` : rawDescription;
  const title = `${project.title} | Proyectos KONTE Ingeniería`;
  const keywords =
    project.seoKeywords ||
    `${project.type}, ${project.location}, diseño estructural NSR-10, KONTE Ingeniería, proyectos de ingeniería Colombia`;
  const image = toAbsoluteSiteUrl(project.image);

  return {
    path: routePath,
    canonical: `${SITE_URL}${routePath}`,
    title,
    description: shortDesc || `${project.title} en ${project.location} — Portafolio técnico KONTE Ingeniería.`,
    keywords,
    image,
    changefreq: 'monthly',
    priority: '0.85',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Proyectos', path: '/proyectos' },
        { name: project.title, path: routePath },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.seoH1 || project.title,
        headline: project.seoH1 || project.title,
        description: rawDescription,
        image,
        url: `${SITE_URL}${routePath}`,
        datePublished: `${project.year || '2026'}-01-01`,
        locationCreated: {
          '@type': 'Place',
          name: project.location,
        },
        creator: {
          '@type': 'Organization',
          name: 'KONTE Ingeniería y Consultoría',
          url: `${SITE_URL}/`,
        },
      },
    ],
  };
};

const CORE_STATIC_ROUTES: RouteSeoMeta[] = [
  {
    path: '/',
    canonical: `${SITE_URL}/`,
    title: 'KONTE Ingeniería | Diseño Estructural NSR-10, Energía Solar, Python, SQL y Web',
    description:
      'KONTE Ingeniería y Consultoría en Colombia y el exterior: diseño estructural NSR-10, redes contra incendio, licencias, EDS, puentes Bailey, placa huella, energía solar fotovoltaica RETIE/Ley 1715, programación Python, bases de datos SQL, páginas web y OpenBIM StructoPro.',
    keywords:
      'diseño estructural NSR-10 Colombia, consultoría ingeniería civil Colombia, redes contra incendio Colombia, licencias de construcción, estaciones de servicio EDS, gestión normativa ANI INVIAS, puentes Bailey placa huella INVIAS, energía solar fotovoltaica Ley 1715, programación Python SQL, desarrollo páginas web internacional, StructoPro OpenBIM LOD 400',
    image: DEFAULT_OG_IMAGE,
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/nosotros',
    canonical: `${SITE_URL}/nosotros`,
    title: 'Nosotros - Trayectoria +26 Años y Cobertura Nacional e Internacional | KONTE',
    description:
      'Conozca a KONTE: más de 26 años de experiencia en ingeniería civil y estructural en los 32 departamentos de Colombia y consultorías internacionales, redes contra incendio, energía solar fotovoltaica, programación Python, SQL y OpenBIM.',
    keywords:
      'KONTE ingeniería Duitama Boyacá, cobertura nacional ingeniería Colombia, consultoría estructural internacional, firma consultora estructural NSR-10',
    image: `${SITE_URL}/images/home/konte_cafe_clean.jpg`,
    changefreq: 'monthly',
    priority: '0.8',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Nosotros', path: '/nosotros' },
      ]),
    ],
  },
  {
    path: '/servicios',
    canonical: `${SITE_URL}/servicios`,
    title: 'Servicios de Ingeniería Civil, Energía Solar, Python, SQL y Web | KONTE',
    description:
      'Portafolio completo KONTE: diseño estructural NSR-10, licencias ante curadurías, estaciones de servicio EDS, trámites ANI/INVIAS, puentes Bailey, placa huella, paneles solares RETIE/Ley 1715, tanques AWWA, programación Python, SQL y StructoPro.',
    keywords:
      'servicios ingeniería civil Colombia, diseño estructural NSR-10, licencias construcción, estaciones de servicio EDS, puentes Bailey placa huella, energía solar fotovoltaica Ley 1715, programación Python, bases de datos SQL, páginas web React, StructoPro OpenBIM',
    image: DEFAULT_OG_IMAGE,
    changefreq: 'weekly',
    priority: '0.95',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
      ]),
    ],
  },
  {
    path: '/proyectos',
    canonical: `${SITE_URL}/proyectos`,
    title: 'Portafolio de Proyectos Ejecutados y OpenBIM LOD 400 | KONTE Ingeniería',
    description:
      'Proyectos realizados KONTE en Colombia: EDS Guamal, Cárcamos y cubierta Duitama, Cabaña Alpina A-Frame, Puentes Bailey CCP-14, estaciones de servicio 4G, clínicas, hospitales y consultorías estructurales NSR-10.',
    keywords:
      'proyectos ingeniería civil Colombia, EDS Guamal Meta, cárcamos Duitama, puentes Bailey Tolima, cabaña alpina NSR-10, hospitales ESE Boyacá, portafolio KONTE',
    image: `${SITE_URL}/images/projects/canopy_guamal_lod400.jpg`,
    changefreq: 'weekly',
    priority: '0.9',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Proyectos', path: '/proyectos' },
      ]),
    ],
  },
  {
    path: '/contacto',
    canonical: `${SITE_URL}/contacto`,
    title: 'Contáctenos - Cotizaciones Ingeniería, Solar, Python, SQL & Web | KONTE',
    description:
      'Cotice diseño estructural NSR-10, redes contra incendio, licencias de construcción, obras EDS/ANI, puentes, placa huella, energía solar FV o proyectos en Python, bases de datos SQL y páginas web. Atención para toda Colombia y consultoría internacional.',
    keywords:
      'cotizar diseño estructural NSR-10, contacto ingeniero civil Duitama, contacto desarrollo Python SQL páginas web Colombia, cotizar planta solar Ley 1715',
    image: `${SITE_URL}/images/QR_Konte_Oficial_Casco.png`,
    changefreq: 'monthly',
    priority: '0.8',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Contacto', path: '/contacto' },
      ]),
    ],
  },
  {
    path: '/servicios/construccion-estaciones-servicio',
    canonical: `${SITE_URL}/servicios/construccion-estaciones-servicio`,
    title: 'Construcción y Diseño de Estaciones de Servicio (EDS) en Colombia | KONTE',
    description:
      'Expertos en diseño integral, canopies de grandes luces, pistas, tanques, redes NFPA y construcción llave en mano de Estaciones de Servicio (EDS) cumpliendo Resoluciones 1361 y 716 en Colombia.',
    keywords:
      'construcción estaciones de servicio Colombia, diseño EDS gasolina diesel, canopy metálico EDS, Resolución 1361 Resolución 716 MinMinas, carriles aceleración EDS',
    image: `${SITE_URL}/images/projects/06_EDS_Guamal_Panoramica_Vial_4K.png`,
    changefreq: 'monthly',
    priority: '0.9',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
        { name: 'Estaciones de Servicio EDS', path: '/servicios/construccion-estaciones-servicio' },
      ]),
    ],
  },
  {
    path: '/servicios/gestion-ani',
    canonical: `${SITE_URL}/servicios/gestion-ani`,
    title: 'Gestión Normativa ANI e INVIAS - Permisos de Vía y Redes | KONTE',
    description:
      'Estructuración de expedientes técnicos y gestión normativa ante ANI, INVIAS y concesionarios viales para permisos de ocupación de vía, carriles de aceleración y cruce de redes en Colombia.',
    keywords:
      'gestión normativa ANI INVIAS, permisos de ocupación de vía Colombia, Resolución 716 ANI, Resolución 1361 INVIAS, carriles de aceleración concesionarios',
    image: `${SITE_URL}/images/projects/eds_guamal_carriles_rx.png`,
    changefreq: 'monthly',
    priority: '0.9',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
        { name: 'Gestión Normativa ANI / INVIAS', path: '/servicios/gestion-ani' },
      ]),
    ],
  },
  {
    path: '/servicios/propiedad-horizontal',
    canonical: `${SITE_URL}/servicios/propiedad-horizontal`,
    title: 'Mantenimiento de Propiedad Horizontal, Fachadas y Cubiertas | KONTE',
    description:
      'Restauración de fachadas, impermeabilización certificada de cubiertas, redes hidrosanitarias y obras civiles preventivas para edificios y conjuntos residenciales en Colombia.',
    keywords:
      'mantenimiento propiedad horizontal Boyacá Colombia, restauración fachadas edificios, impermeabilización cubiertas conjuntos residenciales, obras civiles zonas comunes',
    image: 'https://i.imgur.com/uWQ2lnV.jpeg',
    changefreq: 'monthly',
    priority: '0.8',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
        { name: 'Propiedad Horizontal', path: '/servicios/propiedad-horizontal' },
      ]),
    ],
  },
  {
    path: '/servicios/tecnologia',
    canonical: `${SITE_URL}/servicios/tecnologia`,
    title: 'Tecnología, Automatización Python, SQL, Páginas Web, OpenBIM e IA | KONTE',
    description:
      'Avances tecnológicos KONTE: programación y automatización Python, bases de datos SQL, páginas web React, 73 módulos StructoPro OpenBIM LOD 400, OpenSeesPy, DXF R2018, IFC4, ETL e IA.',
    keywords:
      'desarrollo Python Colombia, bases de datos SQL PostgreSQL, desarrollo páginas web React, OpenBIM LOD 400, StructoPro OpenSeesPy, automatización DXF IFC4, pipelines ETL IA Gemini',
    image: `${SITE_URL}/images/projects/cad_to_bim_clear_composite.jpg`,
    changefreq: 'weekly',
    priority: '0.95',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
        { name: 'Tecnología, Python, SQL y OpenBIM', path: '/servicios/tecnologia' },
      ]),
    ],
  },
  {
    path: '/servicios/structopro',
    canonical: `${SITE_URL}/servicios/structopro`,
    title: 'StructoPro — Suite de Cálculo Estructural OpenBIM LOD 400 | KONTE',
    description:
      'Plataforma SaaS con 73 módulos en la nube bajo 14 normativas (NSR-10, ACI 318, CCP-14): cálculo sismorresistente, exportación IFC4 LOD 400, planos DXF R2018, memorias DOCX/PDF y ERP civil.',
    keywords:
      'StructoPro software cálculo estructural, OpenBIM IFC4 LOD 400, software NSR-10 Colombia, memorias cálculo automáticas DOCX PDF, planos DXF estructurales, puentes Bailey software',
    image: `${SITE_URL}/images/structopro/banner_structopro_cinematico.png`,
    changefreq: 'weekly',
    priority: '0.95',
    jsonLd: [
      buildBreadcrumbLd([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
        { name: 'StructoPro OpenBIM', path: '/servicios/structopro' },
      ]),
    ],
  },
  {
    path: '/terminos',
    canonical: `${SITE_URL}/terminos`,
    title: 'Términos de Uso | KONTE Ingeniería y StructoPro',
    description: 'Condiciones generales de acceso, alcance técnico y responsabilidad profesional en plataformas y servicios KONTE Ingeniería.',
    keywords: 'términos de uso KONTE ingeniería, condiciones StructoPro',
    image: DEFAULT_OG_IMAGE,
    changefreq: 'monthly',
    priority: '0.3',
  },
  {
    path: '/privacidad',
    canonical: `${SITE_URL}/privacidad`,
    title: 'Política de Privacidad y Protección de Datos | KONTE Ingeniería',
    description: 'Política de tratamiento de información personal y confidencialidad técnica de proyectos en KONTE Ingeniería y StructoPro.',
    keywords: 'política privacidad KONTE ingeniería, protección datos StructoPro',
    image: DEFAULT_OG_IMAGE,
    changefreq: 'monthly',
    priority: '0.3',
  },
];

const SPECIALTY_ROUTE_METAS: RouteSeoMeta[] = SPECIALTY_PAGES.map((s) => ({
  path: s.route,
  canonical: `${SITE_URL}${s.route}`,
  title: s.seoTitle,
  description: s.seoDescription,
  keywords: s.seoKeywords,
  image: toAbsoluteSiteUrl(s.heroImage),
  changefreq: 'weekly',
  priority: '0.92',
  jsonLd: buildSpecialtyJsonLd(s),
}));

const PRIVATE_OR_LEGACY_METAS: Record<string, RouteSeoMeta> = {
  '/servicios/fuel-shield': {
    path: '/servicios/fuel-shield',
    canonical: `${SITE_URL}/servicios/fuel-shield`,
    title: 'KONTE Fuel-Shield - Filtración Diésel ISO 4406 | KONTE',
    description: 'Diagnóstico y microfiltración de diésel para tanques y flotas pesadas bajo estándar ISO 4406.',
    keywords: 'filtración diésel ISO 4406, limpieza tanques combustible Colombia',
    image: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/dashboard': {
    path: '/dashboard',
    canonical: `${SITE_URL}/dashboard`,
    title: 'Panel de Cliente | KONTE Ingeniería',
    description: 'Área privada de seguimiento documental para clientes KONTE.',
    keywords: 'panel clientes KONTE',
    image: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/spae': {
    path: '/spae',
    canonical: `${SITE_URL}/spae`,
    title: 'Portal SPAE | KONTE Ingeniería',
    description: 'Portal de seguimiento y control de proyectos SPAE KONTE.',
    keywords: 'portal spae KONTE',
    image: DEFAULT_OG_IMAGE,
    noindex: true,
  },
};

export const getAllSeoRoutes = (): RouteSeoMeta[] => {
  const projectMetas = PROJECTS.filter((p) => Boolean(p.slug)).map(getProjectSeoMeta);
  return [...CORE_STATIC_ROUTES, ...SPECIALTY_ROUTE_METAS, ...projectMetas];
};

const ALL_ROUTE_MAP = new Map<string, RouteSeoMeta>();
for (const entry of [...CORE_STATIC_ROUTES, ...SPECIALTY_ROUTE_METAS]) {
  ALL_ROUTE_MAP.set(entry.path, entry);
}
for (const [k, v] of Object.entries(PRIVATE_OR_LEGACY_METAS)) {
  ALL_ROUTE_MAP.set(k, v);
}

export const getSeoMetaForPath = (rawPath: string): RouteSeoMeta => {
  const path = normalizeRoutePath(rawPath);

  if (path.startsWith('/proyectos/')) {
    const slug = path.slice('/proyectos/'.length);
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) {
      return getProjectSeoMeta(project);
    }
  }

  return (
    ALL_ROUTE_MAP.get(path) || {
      path,
      canonical: `${SITE_URL}${path}`,
      title: 'Consultoría, Ingeniería Estructural y Tecnología | KONTE Ingeniería',
      description:
        'Soluciones de ingeniería estructural NSR-10, licencias, obras viales, energía solar fotovoltaica, programación en Python, bases de datos SQL, páginas web y software OpenBIM StructoPro en Colombia.',
      keywords:
        'KONTE ingeniería, diseño estructural NSR-10, energía solar fotovoltaica, OpenBIM LOD 400, programación Python, bases de datos SQL, desarrollo web, StructoPro',
      image: DEFAULT_OG_IMAGE,
    }
  );
};
