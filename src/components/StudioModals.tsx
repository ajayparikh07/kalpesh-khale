import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import {
  BRAND_CLIENTS,
  CAST_ARTISTS,
  SHOWREEL_CHAPTERS,
  type BackstagePass,
  type BrandClient,
  type CastArtist,
} from '../data/studioData';
import { SafeImage } from './SafeImage';
import {
  PassArt01,
  PassArt02,
  PassArt03,
  PassArt04,
  PassArt05,
  PassArt06,
  PassArt07,
} from './StitchArtwork';

const PASS_ART = {
  '01': PassArt01,
  '02': PassArt02,
  '03': PassArt03,
  '04': PassArt04,
  '05': PassArt05,
  '06': PassArt06,
  '07': PassArt07,
};

function useEscapeClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);
}

export function ShowreelModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  useEscapeClose(open, onClose);

  useEffect(() => {
    if (!open) {
      setChapterIdx(0);
      setTick(0);
      setPlaying(true);
    }
  }, [open]);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setTick((prev) => {
        if (prev >= 100) {
          setChapterIdx((c) => (c + 1) % SHOWREEL_CHAPTERS.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [open, playing]);

  if (!open) return null;
  const current = SHOWREEL_CHAPTERS[chapterIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="showreel-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl bg-surface-container-low border border-primary/40 rounded-sm overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-outline-variant/40">
          <h2
            id="showreel-modal-title"
            className="font-label text-label-lg uppercase text-primary whitespace-nowrap truncate"
          >
            INNVENTION STUDIO · SHOWREEL
          </h2>
          <button
            type="button"
            aria-label="Close showreel"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center border border-outline-variant hover:border-primary text-on-surface hover:text-primary rounded-sm transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Visual Reel Stage */}
        <div className="relative aspect-video bg-black overflow-hidden">
          <SafeImage
            src={current.image}
            alt={current.title}
            fallbackLabel={current.client}
            className={`w-full h-full object-cover object-center transition-transform duration-[4500ms] ease-out ${
              playing ? 'scale-105' : 'scale-100'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40"
          />

          <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-xs font-label uppercase text-on-surface-variant">
            <span>{current.discipline}</span>
            <span className="tabular-nums text-primary">{current.timecode}</span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-label text-label-sm uppercase text-primary mb-1">
                {current.client}
              </p>
              <h3 className="font-display text-headline-lg-mobile sm:text-headline-md uppercase text-on-surface mb-1">
                {current.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl">
                {current.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous chapter"
                onClick={() => {
                  setChapterIdx((c) => (c - 1 + SHOWREEL_CHAPTERS.length) % SHOWREEL_CHAPTERS.length);
                  setTick(0);
                }}
                className="w-10 h-10 rounded-sm border border-primary/50 hover:border-primary bg-surface/80 text-primary inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label={playing ? 'Pause reel' : 'Play reel'}
                onClick={() => setPlaying((p) => !p)}
                className="w-11 h-11 rounded-sm bg-primary hover:bg-gold-bright text-on-primary inline-flex items-center justify-center cursor-pointer"
              >
                {playing ? (
                  <Pause size={18} />
                ) : (
                  <Play size={18} fill="currentColor" strokeWidth={0} className="ml-0.5" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next chapter"
                onClick={() => {
                  setChapterIdx((c) => (c + 1) % SHOWREEL_CHAPTERS.length);
                  setTick(0);
                }}
                className="w-10 h-10 rounded-sm border border-primary/50 hover:border-primary bg-surface/80 text-primary inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1 bg-outline-variant/40">
            <div className="h-full bg-primary transition-[width] duration-100" style={{ width: `${tick}%` }} />
          </div>
        </div>

        {/* Chapter Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-outline-variant/40">
          {SHOWREEL_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setChapterIdx(idx);
                setTick(0);
              }}
              className={`text-left px-4 py-3 border-r last:border-r-0 border-outline-variant/30 transition-colors cursor-pointer ${
                idx === chapterIdx
                  ? 'bg-surface-container text-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="font-label text-[10px] uppercase tracking-wider block tabular-nums opacity-80">
                0{idx + 1} · {ch.discipline.split(' ')[0]}
              </span>
              <span className="font-body text-xs block truncate mt-0.5">{ch.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({
  project,
  onClose,
  onInquire,
}: {
  project: CastArtist | BrandClient | null;
  onClose: () => void;
  onInquire: () => void;
}) {
  useEscapeClose(Boolean(project), onClose);
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-surface-container-low border border-primary/40 rounded-sm overflow-hidden shadow-2xl my-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative min-h-[260px] md:min-h-[420px] bg-surface">
            <SafeImage
              src={project.image}
              alt={project.name}
              fallbackLabel={project.name}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="font-label text-label-sm uppercase text-primary">
                  {project.role}
                </span>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={onClose}
                  className="w-8 h-8 inline-flex items-center justify-center border border-outline-variant hover:border-primary text-on-surface hover:text-primary rounded-sm cursor-pointer shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              <h2
                id="project-modal-title"
                className="font-display text-headline-lg-mobile md:text-headline-md uppercase text-on-surface mb-2"
              >
                {project.name}
              </h2>

              <div className="flex items-center gap-2 text-xs font-label text-outline mb-5">
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <p className="font-body text-body-lg text-on-surface-variant mb-6">{project.story}</p>

              <div className="border-t border-outline-variant/35 pt-4">
                <span className="font-label text-[11px] uppercase tracking-wider text-primary block mb-2">
                  DELIVERABLES
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {project.deliverables.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire();
                }}
                className="bg-primary text-on-primary hover:bg-gold-bright px-6 py-3 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer"
              >
                START A SIMILAR PROJECT
              </button>
              <button
                type="button"
                onClick={onClose}
                className="font-label text-label-sm uppercase text-on-surface-variant hover:text-primary px-3 py-2 transition-colors cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PassCaseStudyModal({
  pass,
  onClose,
  onInquire,
}: {
  pass: BackstagePass | null;
  onClose: () => void;
  onInquire: () => void;
}) {
  useEscapeClose(Boolean(pass), onClose);
  if (!pass) return null;

  const ArtComponent = PASS_ART[pass.artKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pass-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-surface-container-low border border-primary/50 rounded-sm overflow-hidden shadow-2xl my-auto p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline-variant/40 mb-6">
          <div>
            <div className="flex items-center gap-2 font-label text-label-sm uppercase text-primary mb-1">
              <span>{pass.code}</span>
              <span aria-hidden="true">·</span>
              <span>{pass.tag}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{pass.year}</span>
            </div>
            <h2
              id="pass-modal-title"
              className="font-display text-headline-lg-mobile md:text-headline-md uppercase text-on-surface"
            >
              {pass.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center border border-outline-variant hover:border-primary text-on-surface hover:text-primary rounded-sm cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 mb-6">
          <div className="sm:col-span-4 aspect-[4/5] rounded-sm border border-primary/25 bg-surface flex items-center justify-center p-4">
            <ArtComponent />
          </div>
          <div className="sm:col-span-8 flex flex-col gap-4">
            <div className="text-sm font-label text-outline">
              {pass.client} · {pass.location}
            </div>
            <div>
              <h3 className="font-label text-[11px] uppercase text-primary mb-1">THE BRIEF</h3>
              <p className="font-body text-body-md text-on-surface-variant">{pass.challenge}</p>
            </div>
            <div>
              <h3 className="font-label text-[11px] uppercase text-primary mb-1">THE CRAFT</h3>
              <p className="font-body text-body-md text-on-surface-variant">{pass.execution}</p>
            </div>
            <div>
              <h3 className="font-label text-[11px] uppercase text-primary mb-1">OUTCOME</h3>
              <p className="font-body text-body-md text-on-surface">{pass.outcome}</p>
            </div>
            <div className="pt-2 text-xs font-body text-outline">
              {pass.disciplines.join(' · ')}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-outline-variant/40">
          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire();
            }}
            className="bg-primary text-on-primary hover:bg-gold-bright px-6 py-3 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer"
          >
            DISCUSS A PROJECT LIKE THIS
          </button>
          <button
            type="button"
            onClick={onClose}
            className="font-label text-label-sm uppercase text-on-surface-variant hover:text-primary px-3 py-2 cursor-pointer"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}

const ARCHIVE_FILTERS = ['All', 'Artists', 'Brands & Spatial', 'Cultural & Education', 'Film'] as const;

export function AllProjectsModal({
  open,
  onClose,
  onSelectProject,
}: {
  open: boolean;
  onClose: () => void;
  onSelectProject: (p: CastArtist | BrandClient) => void;
}) {
  const [filter, setFilter] = useState<(typeof ARCHIVE_FILTERS)[number]>('All');
  useEscapeClose(open, onClose);
  if (!open) return null;

  const combined: Array<CastArtist | BrandClient> = [...CAST_ARTISTS, ...BRAND_CLIENTS];
  const visible =
    filter === 'All' ? combined : combined.filter((item) => item.category === filter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[88vh] flex flex-col bg-surface-container-low border border-primary/40 rounded-sm overflow-hidden shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-outline-variant/40">
          <div>
            <h2
              id="archive-modal-title"
              className="font-display text-title-lg uppercase text-on-surface"
            >
              COMPLETE ARCHIVE ({visible.length})
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close archive"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center border border-outline-variant hover:border-primary text-on-surface hover:text-primary rounded-sm cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Category filter tabs */}
        <div className="px-6 py-3 border-b border-outline-variant/30 flex flex-wrap gap-2">
          {ARCHIVE_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-sm font-label text-label-sm uppercase transition-colors whitespace-nowrap cursor-pointer ${
                filter === cat
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface border border-outline-variant/60 text-on-surface-variant hover:text-primary hover:border-primary/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectProject(item);
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-outline-variant/40 hover:border-primary/70 text-left bg-surface cursor-pointer"
            >
              <SafeImage
                src={item.image}
                alt={item.name}
                fallbackLabel={item.name}
                className="cast-photo-tinted absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
              />
              <div className="relative z-10 h-full p-4 flex flex-col justify-end">
                <span className="font-label text-[10px] uppercase tracking-wider text-primary mb-1">
                  {item.role} · {item.year}
                </span>
                <span className="font-display text-title-md uppercase text-on-surface leading-tight">
                  {item.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PrivacyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEscapeClose(open, onClose);
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-surface-container-low border border-primary/40 rounded-sm p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2
            id="privacy-modal-title"
            className="font-display text-title-lg uppercase text-on-surface"
          >
            Privacy Policy
          </h2>
          <button
            type="button"
            aria-label="Close privacy policy"
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center border border-outline-variant hover:border-primary text-on-surface hover:text-primary rounded-sm cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex flex-col gap-3 font-body text-body-md text-on-surface-variant">
          <p>
            Details shared through the Innvention Studio Call Sheet stay strictly with the studio
            production team to review your project inquiry and reply within 24 hours.
          </p>
          <p>
            We never sell, rent, or distribute client briefs, contact details, or pre-release
            creative concepts to third parties.
          </p>
          <p className="text-outline">
            For questions regarding your data, write to info@innventionstudio.com.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 bg-primary text-on-primary hover:bg-gold-bright px-5 py-2.5 rounded-sm font-label text-label-sm uppercase cursor-pointer"
        >
          CLOSE
        </button>
      </div>
    </div>
  );
}
