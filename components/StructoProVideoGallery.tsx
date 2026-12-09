import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  X,
  ExternalLink,
  Layers,
  CheckCircle2,
  FileText,
  Box,
  Calculator,
  ArrowRight,
  Zap,
} from 'lucide-react';
import {
  STRUCTOPRO_EPISODES,
  StructoProEpisode,
  EpisodeCategory,
} from '../structoproEpisodes';

interface StructoProVideoGalleryProps {
  mode?: 'full' | 'showcase';
}

const CATEGORIES: ('Todos' | EpisodeCategory)[] = [
  'Todos',
  'Infraestructura',
  'Hormigón Armado',
  'Cimentaciones',
  'Contención',
];

const EpisodeModal: React.FC<{
  episode: StructoProEpisode;
  onClose: () => void;
}> = ({ episode, onClose }) => {
  const hasVideo = Boolean(episode.youtubeId || episode.videoUrl);

  return (
    <div
      className="fixed inset-0 z-[80] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#07122a] border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden my-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#040814] border-b border-blue-900/40">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2.5 py-1 rounded-md bg-blue-600 text-white text-xs font-extrabold uppercase tracking-wider shrink-0">
              {episode.epNumber}
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                {episode.category} · {episode.duration}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white truncate">
                {episode.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Cerrar detalle de episodio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Zona Multimedia 16:9 */}
        <div className="relative aspect-video bg-black border-b border-blue-900/40">
          {episode.youtubeId ? (
            <iframe
              className="w-full h-full border-0"
              src={`https://www.youtube.com/embed/${episode.youtubeId}?autoplay=1&rel=0`}
              title={episode.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : episode.videoUrl ? (
            <video
              src={episode.videoUrl}
              poster={episode.thumbnail}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={episode.thumbnail}
                alt={episode.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/90 backdrop-blur-md border border-sky-400/30 rounded-xl p-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-400">
                    <Zap className="w-3.5 h-3.5" /> Video Demo Aprobado ({episode.duration})
                  </span>
                  <p className="text-xs text-slate-300 mt-1">
                    Recurso audiovisual aprobado en espera de enlace externo (YouTube / CDN) para reproducción en streaming HD.
                  </p>
                </div>
                <a
                  href={`https://structopro-app.streamlit.app/${episode.modulePath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors shrink-0"
                >
                  <span>Abrir Módulo en Vivo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Explicación Técnica Exacta del Módulo */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[55vh] overflow-y-auto">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-teal-400 mb-1">
              Normativa y Alcance: {episode.normativeScope}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {episode.shortSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#040814] border border-blue-900/40 rounded-xl p-4">
              <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Calculator className="w-4 h-4" />
                <span>Qué Calcula el Módulo</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {episode.calculations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#040814] border border-blue-900/40 rounded-xl p-4">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Box className="w-4 h-4" />
                <span>Detallado OpenBIM LOD 400</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {episode.detailingLod400.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#040814] border border-blue-900/40 rounded-xl p-4">
              <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider mb-3">
                <FileText className="w-4 h-4" />
                <span>Entregables en 1 Clic</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {episode.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-blue-900/40 flex flex-col sm:flex-row gap-3 justify-between items-center">
            <span className="text-xs text-slate-400">
              {hasVideo
                ? `Reproduciendo episodio oficial ${episode.epNumber}`
                : `Módulo: ${episode.moduleName} (${episode.modulePath})`}
            </span>
            <div className="flex gap-3 w-full sm:w-auto">
              <a
                href={`https://structopro-app.streamlit.app/${episode.modulePath}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-colors"
              >
                <span>Abrir {episode.moduleName}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://wa.me/573227696769?text=${encodeURIComponent(
                  `Hola KONTE, vi el episodio ${episode.epNumber} (${episode.shortTitle}) de StructoPro y quiero más información.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-600 transition-colors"
              >
                <span>Consultar Plan</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StructoProVideoGallery: React.FC<StructoProVideoGalleryProps> = ({
  mode = 'full',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | EpisodeCategory>('Todos');
  const [activeEpisode, setActiveEpisode] = useState<StructoProEpisode>(STRUCTOPRO_EPISODES[0]);
  const [modalEpisode, setModalEpisode] = useState<StructoProEpisode | null>(null);

  const filteredEpisodes =
    selectedCategory === 'Todos'
      ? STRUCTOPRO_EPISODES
      : STRUCTOPRO_EPISODES.filter((ep) => ep.category === selectedCategory);

  if (mode === 'showcase') {
    const activeHasVideo = Boolean(activeEpisode.youtubeId || activeEpisode.videoUrl);

    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-gradient-to-br from-[#040814] via-[#07122a] to-[#0b1e45] rounded-3xl p-6 sm:p-10 border border-blue-500/25 shadow-2xl text-white">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 pb-6 border-b border-blue-500/20">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-[11px] font-bold uppercase tracking-widest mb-3">
                <Layers className="w-3.5 h-3.5" /> Serie Técnica StructoPro · Episodios 01 al 12
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                Módulos StructoPro en Acción: Del Cálculo 3D a Planos de Obra
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl">
                Explore cada episodio desde Cárcamos y Voladizos hasta Muros de Contención: vea exactamente qué calcula cada módulo, cómo detalla en BIM LOD 400 y qué entregables genera.
              </p>
            </div>
            <Link
              to="/servicios/structopro#videoteca"
              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shrink-0 shadow-lg"
            >
              <span>Ver los 12 Módulos en Detalle</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Master-Detail Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Selector de los 12 Episodios (5 cols) */}
            <div className="lg:col-span-5 bg-[#040814]/80 border border-blue-900/40 rounded-2xl p-3 max-h-[560px] overflow-y-auto space-y-2">
              {STRUCTOPRO_EPISODES.map((ep) => {
                const isSelected = ep.epNumber === activeEpisode.epNumber;
                return (
                  <button
                    key={ep.epNumber}
                    type="button"
                    onClick={() => setActiveEpisode(ep)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'bg-blue-600/20 border-sky-400/60 shadow-md'
                        : 'bg-slate-900/50 border-transparent hover:bg-slate-900 hover:border-blue-800/60'
                    }`}
                  >
                    <div className="relative w-24 h-14 rounded-lg overflow-hidden shrink-0 border border-white/10">
                      <img
                        src={ep.thumbnail}
                        alt={ep.shortTitle}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 bg-slate-950/90 text-[9px] font-mono font-bold px-1 py-0.5 rounded text-sky-300">
                        {ep.duration}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider ${
                            isSelected ? 'text-sky-300' : 'text-blue-400'
                          }`}
                        >
                          {ep.epNumber}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate">
                          {ep.category}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2">
                        {ep.shortTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Panel Activo (7 cols) */}
            <div className="lg:col-span-7 bg-[#040814]/90 border border-blue-900/40 rounded-2xl overflow-hidden shadow-xl">
              {/* Visor 16:9 */}
              <div
                className="relative aspect-video bg-black group cursor-pointer"
                onClick={() => setModalEpisode(activeEpisode)}
              >
                {activeEpisode.youtubeId ? (
                  <iframe
                    className="w-full h-full border-0"
                    src={`https://www.youtube.com/embed/${activeEpisode.youtubeId}?rel=0`}
                    title={activeEpisode.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : activeEpisode.videoUrl ? (
                  <video
                    src={activeEpisode.videoUrl}
                    poster={activeEpisode.thumbnail}
                    controls
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <>
                    <img
                      src={activeEpisode.thumbnail}
                      alt={activeEpisode.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-blue-600/90 group-hover:bg-sky-500 text-white flex items-center justify-center shadow-2xl border-2 border-white/30 group-hover:scale-110 transition-all">
                        <Play className="w-7 h-7 ml-1 fill-current" />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow">
                        {activeEpisode.epNumber} · {activeEpisode.duration}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-slate-950/80 border border-white/15 text-sky-300 text-[10px] font-bold">
                        {activeEpisode.category}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Explicación Técnica Exacta */}
              <div className="p-5 sm:p-6">
                <div className="text-[11px] font-mono text-teal-400 font-semibold mb-1">
                  {activeEpisode.normativeScope}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                  {activeEpisode.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {activeEpisode.shortSummary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-xs">
                  <div className="bg-slate-900/80 border border-blue-900/40 rounded-xl p-3">
                    <div className="font-bold text-sky-400 uppercase text-[10px] tracking-wider mb-1.5">
                      Qué Calcula y Verifica
                    </div>
                    <p className="text-slate-300 leading-relaxed line-clamp-3">
                      {activeEpisode.calculations[0]}
                    </p>
                  </div>
                  <div className="bg-slate-900/80 border border-blue-900/40 rounded-xl p-3">
                    <div className="font-bold text-teal-400 uppercase text-[10px] tracking-wider mb-1.5">
                      Entregables en 1 Clic
                    </div>
                    <p className="text-slate-300 leading-relaxed line-clamp-3">
                      {activeEpisode.deliverables.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setModalEpisode(activeEpisode)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{activeHasVideo ? 'Reproducir Video' : 'Ver Ficha Completa del Módulo'}</span>
                  </button>
                  <a
                    href={`https://structopro-app.streamlit.app/${activeEpisode.modulePath}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 transition-colors"
                  >
                    <span>Probar Módulo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {modalEpisode && (
          <EpisodeModal
            episode={modalEpisode}
            onClose={() => setModalEpisode(null)}
          />
        )}
      </section>
    );
  }

  // Modo Completo para /servicios/structopro#videoteca
  return (
    <section
      id="videoteca"
      className="py-24 bg-[#040814] border-y border-[rgba(20,88,245,0.2)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Layers className="w-3.5 h-3.5" /> Serie Técnica Oficial · Episodios 01 al 12
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4">
            Qué Hace Cada Módulo en Vivo
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            Recorrido completo por los primeros 12 módulos aprobados de StructoPro (desde Cárcamos y Voladizos hasta Muros de Contención en Voladizo): cálculos normativos, detallado OpenBIM LOD 400 y entregables reales listos para curaduría y obra.
          </p>
        </div>

        {/* Filtros por categoría */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'Todos'
                ? STRUCTOPRO_EPISODES.length
                : STRUCTOPRO_EPISODES.filter((e) => e.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border transition-all ${
                  active
                    ? 'bg-blue-600 text-white border-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.25)]'
                    : 'bg-[#07122a] text-slate-300 border-blue-900/50 hover:border-sky-400/50 hover:text-white'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Grid de los 12 Episodios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEpisodes.map((ep) => {
            const ready = Boolean(ep.youtubeId || ep.videoUrl);
            return (
              <div
                key={ep.epNumber}
                className="bg-[#07122a] rounded-2xl border border-blue-900/40 hover:border-sky-400/60 overflow-hidden flex flex-col transition-all duration-300 shadow-lg hover:shadow-blue-900/30 group"
              >
                {/* Miniatura 16:9 */}
                <div
                  className="relative aspect-video overflow-hidden cursor-pointer bg-slate-950"
                  onClick={() => setModalEpisode(ep)}
                >
                  <img
                    src={ep.thumbnail}
                    alt={ep.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-blue-600/85 group-hover:bg-sky-500 text-white flex items-center justify-center shadow-xl border border-white/30 group-hover:scale-110 transition-all">
                      <Play className="w-5 h-5 ml-0.5 fill-current" />
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow">
                      {ep.epNumber}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/85 text-sky-300 text-[10px] font-bold border border-white/10">
                      {ep.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-slate-950/90 text-white font-mono text-[11px] font-bold">
                    {ep.duration}
                  </div>
                </div>

                {/* Detalle técnico completo de qué hace el módulo */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="text-[10px] font-mono text-teal-400 font-bold mb-1.5">
                    {ep.normativeScope}
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug mb-2 group-hover:text-sky-300 transition-colors">
                    {ep.shortTitle}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {ep.shortSummary}
                  </p>

                  {/* Lo que hace exactamente este módulo */}
                  <div className="space-y-2 mb-5 bg-[#040814]/80 border border-blue-900/40 rounded-xl p-3.5 text-[11px] text-slate-300 flex-grow">
                    <div className="font-bold text-sky-400 uppercase tracking-wider text-[10px]">
                      Alcance Técnico del Módulo:
                    </div>
                    <ul className="space-y-1.5">
                      <li className="flex items-start gap-2">
                        <Calculator className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{ep.calculations[0]}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Box className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{ep.detailingLod400[0]}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <FileText className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                        <span>{ep.deliverables[0]}</span>
                      </li>
                    </ul>
                  </div>

                  {/* Acciones */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setModalEpisode(ep)}
                      className="text-xs font-bold text-sky-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{ready ? 'Ver Video Demo' : 'Ver Ficha y Pasos'}</span>
                    </button>
                    <a
                      href={`https://structopro-app.streamlit.app/${ep.modulePath}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-white bg-blue-600/20 hover:bg-blue-600 border border-blue-500/40 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-all"
                    >
                      <span>Abrir Módulo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {modalEpisode && (
        <EpisodeModal
          episode={modalEpisode}
          onClose={() => setModalEpisode(null)}
        />
      )}
    </section>
  );
};

export default StructoProVideoGallery;
