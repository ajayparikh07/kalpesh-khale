import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SCREENING_TESTIMONIALS } from '../data/studioData';
import { CurtainLeftSvg, CurtainRightSvg } from './StitchArtwork';

function formatTime(totalSec: number) {
  const m = Math.floor(totalSec / 60);
  const s = Math.floor(totalSec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function PrivateScreeningSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [ccEnabled, setCcEnabled] = useState(true);
  const [expandedScreen, setExpandedScreen] = useState(false);

  const active = SCREENING_TESTIMONIALS[activeIndex];

  useEffect(() => {
    setElapsedSec(Math.round((active.progress / 100) * active.durationSeconds));
  }, [activeIndex, active.progress, active.durationSeconds]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= active.durationSeconds) {
          setIsPlaying(false);
          return active.durationSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, active.durationSeconds]);

  const progressPct = Math.min(100, (elapsedSec / active.durationSeconds) * 100);

  const switchTo = (idx: number) => {
    const next = (idx + SCREENING_TESTIMONIALS.length) % SCREENING_TESTIMONIALS.length;
    setActiveIndex(next);
    setIsPlaying(false);
  };

  return (
    <section
      id="private-screening"
      aria-labelledby="private-screening-heading"
      className="relative w-full min-h-[960px] bg-surface border-t border-primary/25 py-20 md:py-24 overflow-hidden"
    >
      {/* Warm Overhead Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_12%,rgba(201,162,75,0.1)_0%,rgba(10,10,10,0)_70%)]"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-gutter-md mb-gutter-md">
            <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
            <span className="font-label text-label-sm uppercase text-primary">
              IN THEIR OWN WORDS
            </span>
            <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
          </div>
          <h2
            id="private-screening-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface mb-4 text-balance"
          >
            DON’T TAKE OUR WORD FOR IT.
          </h2>
          <p className="font-body text-title-md text-on-surface-variant">
            The artists and brands who trusted KK, on camera.
          </p>
        </div>

        {/* Main Visual: The Screening Room */}
        <div
          className={`flex items-stretch justify-center gap-0 mb-10 ${
            expandedScreen ? 'max-w-[1160px] mx-auto' : 'max-w-[1220px] mx-auto'
          }`}
        >
          {!expandedScreen && (
            <div className="hidden lg:block w-28 xl:w-36 shrink-0 relative overflow-hidden">
              <CurtainLeftSvg />
            </div>
          )}

          {/* Center Cinema Screen */}
          <div className="cinema-glow relative flex-1 max-w-[960px] aspect-video bg-[#0e0d0c] border border-primary/35 rounded-sm overflow-hidden flex flex-col justify-between">
            {/* Ambient Stage Background */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(201,162,75,0.14)_0%,rgba(20,19,18,0.85)_60%,#0a0a0a_100%)] transition-opacity duration-500 ${
                isPlaying ? 'opacity-100' : 'opacity-75'
              }`}
            />

            {/* Top Screening Row */}
            <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-4">
              <span className="font-label text-label-sm uppercase text-primary/90">
                PRIVATE SCREENING ROOM
              </span>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                {isPlaying ? `${formatTime(elapsedSec)} / ${active.duration}` : active.duration}
              </span>
            </div>

            {/* Center Play Button + Optional CC Caption */}
            <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center gap-6 my-auto">
              <button
                type="button"
                aria-label={isPlaying ? 'Pause testimonial video' : 'Play testimonial video'}
                onClick={() => {
                  if (elapsedSec >= active.durationSeconds) setElapsedSec(0);
                  setIsPlaying((p) => !p);
                }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-primary bg-surface/85 hover:bg-primary text-primary hover:text-on-primary inline-flex items-center justify-center transition-colors duration-state-change cursor-pointer"
              >
                {isPlaying ? (
                  <Pause size={30} strokeWidth={1.75} />
                ) : (
                  <Play size={30} fill="currentColor" strokeWidth={0} className="ml-1" />
                )}
              </button>

              {ccEnabled && (
                <p className="max-w-lg bg-black/70 px-4 py-2 rounded-sm font-body text-body-md text-on-surface">
                  {active.captionLine}
                </p>
              )}
            </div>

            {/* Bottom Controls & Progress Bar */}
            <div className="relative z-10 flex flex-col">
              <div className="flex items-center justify-between gap-4 px-5 py-3 bg-gradient-to-t from-black/90 to-transparent">
                <span className="font-label text-label-sm uppercase text-on-surface truncate">
                  {active.speaker}
                </span>

                <div className="flex items-center gap-3 shrink-0 text-on-surface">
                  <button
                    type="button"
                    aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                    onClick={() => setMuted((m) => !m)}
                    className="p-1.5 hover:text-primary transition-colors cursor-pointer"
                  >
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <button
                    type="button"
                    aria-label={ccEnabled ? 'Hide captions' : 'Show captions'}
                    aria-pressed={ccEnabled}
                    onClick={() => setCcEnabled((c) => !c)}
                    className={`p-1.5 transition-colors cursor-pointer ${
                      ccEnabled ? 'text-primary' : 'text-on-surface/60 hover:text-on-surface'
                    }`}
                  >
                    <Subtitles size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label={expandedScreen ? 'Exit wide screen' : 'Expand screen'}
                    onClick={() => setExpandedScreen((e) => !e)}
                    className="p-1.5 hover:text-primary transition-colors cursor-pointer"
                  >
                    {expandedScreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                  </button>
                </div>
              </div>

              <div className="w-full h-1 bg-outline-variant/40">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {!expandedScreen && (
            <div className="hidden lg:block w-28 xl:w-36 shrink-0 relative overflow-hidden">
              <CurtainRightSvg />
            </div>
          )}
        </div>

        {/* Giant Ivory Pull-Quote Beneath the Screen */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <blockquote className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-6 text-balance">
            {active.quoteBefore}
            <span className="text-primary">{active.quoteHighlight}</span>
            {active.quoteAfter}
          </blockquote>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="font-label text-label-lg uppercase text-primary">{active.name}</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="font-body text-body-md text-on-surface-variant">{active.role}</span>
          </div>
        </div>

        {/* Horizontal Film Strip with Perforated Gold Edges */}
        <div className="flex items-center gap-3 mb-12">
          <button
            type="button"
            aria-label="Previous testimonial frame"
            onClick={() => switchTo(activeIndex - 1)}
            className="w-10 h-10 shrink-0 rounded-sm border border-primary/40 hover:border-primary text-primary inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex-1 bg-surface-container-low border border-outline-variant/50 rounded-sm overflow-hidden">
            <div aria-hidden="true" className="w-full h-3 film-perforations bg-surface border-b border-outline-variant/40" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-3">
              {SCREENING_TESTIMONIALS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => switchTo(idx)}
                    className={`text-left p-2.5 rounded-sm border transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                      isSelected
                        ? 'border-primary bg-surface-container'
                        : 'border-outline-variant/50 bg-surface hover:border-primary/50'
                    }`}
                  >
                    <div
                      className={`aspect-video rounded-[2px] border mb-2.5 flex flex-col justify-between p-2 bg-gradient-to-br from-surface-container-high to-surface ${
                        isSelected ? 'border-primary/40' : 'border-outline-variant/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-label text-[9px] uppercase tracking-wider text-primary ${
                            isSelected ? '' : 'opacity-0'
                          }`}
                        >
                          NOW PLAYING
                        </span>
                        <span className="font-label text-[10px] text-on-surface-variant tabular-nums">
                          {item.duration}
                        </span>
                      </div>
                      <Play
                        size={14}
                        className={isSelected ? 'text-primary' : 'text-on-surface-variant'}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    </div>
                    <span className="font-body text-[12px] text-on-surface block truncate">
                      {item.thumbLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div aria-hidden="true" className="w-full h-3 film-perforations bg-surface border-t border-outline-variant/40" />
          </div>

          <button
            type="button"
            aria-label="Next testimonial frame"
            onClick={() => switchTo(activeIndex + 1)}
            className="w-10 h-10 shrink-0 rounded-sm border border-primary/40 hover:border-primary text-primary inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-lg pt-4">
          <p className="font-body text-body-lg text-on-surface-variant">
            Have a story of your own to tell?
          </p>
          <a
            href="#contact"
            className="bg-primary text-on-primary hover:bg-gold-bright px-7 py-3.5 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            WORK WITH KK
          </a>
        </div>
      </div>
    </section>
  );
}
