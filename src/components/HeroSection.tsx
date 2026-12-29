import { Pause, Play } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  onOpenShowreel: () => void;
}

export function HeroSection({ onOpenShowreel }: HeroSectionProps) {
  const [paused, setPaused] = useState(false);

  return (
    <main
      id="hero"
      className="relative min-h-screen w-full bg-surface flex flex-col justify-between overflow-hidden"
    >
      {/* Reserved Full-Screen Background Video Stage (Solid #0A0A0A + Vignette + Warm Glow) */}
      <div
        id="hero-stage-bg"
        aria-hidden="true"
        className={`hero-warm-glow pointer-events-none absolute inset-0 z-0 ${paused ? 'is-paused' : ''}`}
      >
        <div
          className={`hero-ambient-orb pointer-events-none absolute right-[8%] top-[22%] w-[46vw] h-[46vw] max-w-[680px] max-h-[680px] rounded-full bg-primary/[0.06] blur-[120px] ${
            paused ? 'is-paused' : ''
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(201,162,75,0.06)_0%,transparent_55%)]"
        />
      </div>

      {/* Main Left-Aligned Editorial Content */}
      <section
        aria-label="Introduction"
        className="relative z-10 max-w-[1360px] mx-auto w-full px-gutter-lg md:px-page-margin pt-32 md:pt-40 pb-12 my-auto"
      >
        <div className="max-w-4xl">
          <div className="flex items-center gap-gutter-md mb-gutter-lg">
            <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
            <p className="font-label text-label-sm uppercase text-primary">
              ARTIST · FOUNDER, INVENTION STUDIO
            </p>
          </div>

          <h1 className="font-display text-display-xl-mobile sm:text-display-lg lg:text-display-xl uppercase text-on-surface mb-gutter-lg text-balance">
            <span className="block">THE ARTIST BEHIND</span>
            <span className="block">THE VISUALS OF INDIA’S</span>
            <span className="block">
              <span className="text-primary">BIGGEST NAMES</span>.
            </span>
          </h1>

          <p className="font-body text-title-md text-on-surface-variant max-w-xl mb-10">
            Album art, animated films, songs and live shows for the artists and brands the country knows.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#contact"
              className="bg-primary text-on-primary hover:bg-gold-bright px-7 py-4 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              START A PROJECT
            </a>

            <button
              type="button"
              onClick={onOpenShowreel}
              className="border border-primary text-primary hover:bg-primary/10 px-6 py-3.5 rounded-sm inline-flex items-center gap-3 font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="w-6 h-6 rounded-full border border-primary inline-flex items-center justify-center shrink-0">
                <Play size={12} fill="currentColor" strokeWidth={0} />
              </span>
              <span>WATCH THE SHOWREEL</span>
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Hero Metadata & Controls */}
      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-gutter-lg md:px-page-margin pb-8 pt-6 flex flex-wrap items-end justify-between gap-gutter-md">
        <p className="font-label text-label-sm text-outline">
          As seen in mid-day · October 2026
        </p>

        <div className="flex items-center gap-gutter-lg">
          <button
            type="button"
            aria-pressed={paused}
            aria-label={paused ? 'Play background reel' : 'Pause background reel'}
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            {paused ? <Play size={14} strokeWidth={2} /> : <Pause size={14} strokeWidth={2} />}
            <span>{paused ? 'PLAY' : 'PAUSE'}</span>
          </button>

          <a
            href="#numbers"
            className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="font-label text-label-sm uppercase whitespace-nowrap">SCROLL</span>
            <span aria-hidden="true" className="w-8 h-px bg-primary/70" />
          </a>
        </div>
      </div>
    </main>
  );
}
