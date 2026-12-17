import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ZoomIn,
  HelpCircle,
} from 'lucide-react';
import { PROJECTS } from '../constants';
import { SpecialtyPageConfig } from '../types';

interface ServiceSpecialtyProps {
  specialty: SpecialtyPageConfig;
  openLightbox: (index: number, images: string[]) => void;
}

const ServiceSpecialty: React.FC<ServiceSpecialtyProps> = ({ specialty, openLightbox }) => {
  const navigate = useNavigate();
  const waLink = `https://wa.me/573227696769?text=${encodeURIComponent(specialty.waMessage)}`;

  const relatedProjects = (specialty.relatedProjectIds || [])
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p && p.slug));

  const heroGallery = [
    specialty.heroImage,
    ...(specialty.galleryImages || []).filter((img) => img !== specialty.heroImage),
    ...relatedProjects.map((p) => p.image).filter((img) => img !== specialty.heroImage),
  ];

  return (
    <main className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white dark:bg-slate-900 min-h-screen transition-colors duration-300">
      {/* Hero Banner */}
      <div
        className="relative min-h-[470px] w-full overflow-hidden group cursor-pointer flex items-center"
        onClick={() => openLightbox(0, heroGallery)}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/55 z-10" />
        <img
          src={specialty.heroImage}
          alt={specialty.heroAlt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="text-white w-8 h-8 drop-shadow-lg" />
        </div>

        <div className="relative z-20 w-full pt-28 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-wrap items-center gap-2 text-blue-300 mb-4 text-xs sm:text-sm font-bold tracking-wider uppercase">
                <Link to="/servicios" className="hover:text-white transition-colors">
                  Servicios
                </Link>
                <ChevronRight className="w-4 h-4" />
                <span>{specialty.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight drop-shadow-lg">
                {specialty.h1}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-200 font-light leading-relaxed max-w-2xl mb-8">
                {specialty.heroSummary}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary hover:bg-secondary text-white font-bold rounded-xl transition-all shadow-lg text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Cotizar por WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => navigate('/contacto')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold rounded-xl transition-all text-sm backdrop-blur-md"
                >
                  <span>Agendar Revisión Técnica</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Overlapping Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-30 pb-20">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-12 border border-slate-200 dark:border-slate-700 border-t-4 border-t-primary dark:border-t-blue-500">
          {/* Intro + KPIs */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 px-3 py-1 rounded-full mb-3">
                {specialty.introBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight">
                {specialty.introTitle}
              </h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
                {specialty.introParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-900/90 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-widest text-primary dark:text-blue-400 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
                Estándares y Alcance Operativo
              </div>
              <div className="grid grid-cols-1 gap-4 mb-6">
                {specialty.kpis.map((kpi, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 bg-white dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {kpi.label}
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {kpi.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                Normativa y Stack Aplicado
              </div>
              <div className="flex flex-wrap gap-2">
                {specialty.normsOrStack.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/50 text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Capabilities Grid */}
          <section className="mb-16 pt-12 border-t border-slate-200 dark:border-slate-700">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-primary dark:text-blue-400">
                Alcance Técnico Detallado
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                ¿Qué Diseñamos y Ejecutamos en Esta Línea?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specialty.capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-900/70 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-blue-400 transition-all shadow-sm flex flex-col"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 dark:bg-blue-500/15 text-primary dark:text-blue-400 flex items-center justify-center mb-4">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Deliverables & Process */}
          <section className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 pt-12 border-t border-slate-200 dark:border-slate-700">
            <div className="bg-slate-50 dark:bg-slate-900/70 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2.5 text-primary dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Entregables Técnicos</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-5">
                Documentación y Resultados que Recibe el Cliente
              </h3>
              <ul className="space-y-3">
                {specialty.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900/70 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold uppercase tracking-widest text-primary dark:text-blue-400 mb-2">
                Metodología de Ejecución
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-5">
                Flujo de Trabajo Paso a Paso
              </h3>
              <ol className="space-y-4">
                {specialty.processSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{step.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Optional Gallery Images Strip */}
          {specialty.galleryImages && specialty.galleryImages.length > 0 && (
            <section className="mb-16 pt-12 border-t border-slate-200 dark:border-slate-700">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary dark:text-blue-400">
                  Visualización BIM LOD 400 y Planos Constructivos
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Galería Técnica de Modelos y Láminas
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {specialty.galleryImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    onClick={() => openLightbox(idx, specialty.galleryImages!)}
                    className="group relative aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 cursor-pointer shadow-sm hover:shadow-xl transition-all"
                  >
                    <img
                      src={imgUrl}
                      alt={`${specialty.h1} - Vista técnica ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <ZoomIn className="w-7 h-7 text-white drop-shadow-md" />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Optional Embedded Presentation Video */}
          {specialty.videoUrl && (
            <section className="mb-16 pt-12 border-t border-slate-200 dark:border-slate-700">
              <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 bg-black">
                  <video
                    src={specialty.videoUrl}
                    poster={specialty.videoPoster || specialty.heroImage}
                    controls
                    preload="metadata"
                    className="w-full aspect-video object-contain"
                  />
                </div>
                <div className="lg:col-span-5 p-6 sm:p-8 text-white">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-sky-400 bg-sky-500/10 border border-sky-500/30 px-3 py-1 rounded-full mb-3">
                    Video Técnico en Producción
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold mb-3 leading-snug">
                    {specialty.videoTitle || specialty.h1}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                    {specialty.videoDescription || specialty.heroSummary}
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-primary hover:bg-secondary text-white font-bold rounded-xl text-xs transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Cotizar Diseño a la Medida</span>
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* Related Real Projects */}
          {relatedProjects.length > 0 && (
            <section className="mb-16 pt-12 border-t border-slate-200 dark:border-slate-700">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary dark:text-blue-400">
                    Evidencia en Obra y Consultoría
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                    Proyectos Relacionados de KONTE
                  </h2>
                </div>
                <Link
                  to="/proyectos"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary dark:text-blue-400 hover:underline"
                >
                  <span>Ver portafolio completo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.slice(0, 3).map((project) => (
                  <Link
                    key={project.id}
                    to={`/proyectos/${project.slug}`}
                    className="group bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-blue-400 shadow-sm hover:shadow-xl transition-all flex flex-col"
                  >
                    <div className="h-44 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                      <img
                        src={project.image}
                        alt={project.seoH1 || project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        <MapPin className="w-3.5 h-3.5 text-primary dark:text-blue-400" />
                        <span>{project.location}</span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-blue-400 transition-colors mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 flex-grow">
                        {project.description}
                      </p>
                      <span className="mt-3 text-xs font-bold text-primary dark:text-blue-400 inline-flex items-center gap-1">
                        <span>Ver ficha técnica</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQ Section */}
          {specialty.faqs.length > 0 && (
            <section className="mb-14 pt-12 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 text-primary dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-2">
                <HelpCircle className="w-4 h-4" />
                <span>Preguntas Frecuentes</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-6">
                Consultas Habituales de Clientes y Constructoras
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {specialty.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 dark:bg-slate-900/70 p-5 rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Final CTA + Cross Navigation */}
          <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 rounded-2xl p-8 md:p-10 text-white text-center border border-slate-800 shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">{specialty.ctaTitle}</h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-7 leading-relaxed">
              {specialty.ctaSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 mb-7">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary hover:bg-secondary text-white font-bold rounded-xl transition-all shadow-lg text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>SOLICITAR COTIZACIÓN DIRECTA</span>
              </a>
              <Link
                to="/servicios"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-xl transition-all text-sm"
              >
                <span>Ver Todas las Especialidades</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-300 pt-5 border-t border-white/10">
              <Link to="/servicios/diseno-estructural-nsr-10" className="hover:text-white underline">
                Diseño Estructural NSR-10
              </Link>
              <span>|</span>
              <Link to="/servicios/energia-solar-fotovoltaica" className="hover:text-white underline">
                Paneles Solares RETIE / Ley 1715
              </Link>
              <span>|</span>
              <Link to="/servicios/licencias-construccion-curaduria" className="hover:text-white underline">
                Licencias Curaduría
              </Link>
              <span>|</span>
              <Link to="/servicios/programacion-python-sql-web" className="hover:text-white underline">
                Python, SQL y Páginas Web
              </Link>
              <span>|</span>
              <Link to="/servicios/structopro" className="hover:text-white underline">
                StructoPro OpenBIM
              </Link>
              <span>|</span>
              <Link to="/contacto" className="hover:text-white underline">
                Contacto Nacional
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default ServiceSpecialty;
