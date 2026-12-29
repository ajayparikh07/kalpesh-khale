import { useEffect, useRef, useState } from 'react';
import { HERO_STATS } from '../data/studioData';
import { SoundWaveSvg } from './StitchArtwork';

function CountUpStat({ target, suffix, started }: { target: number; suffix: string; started: boolean }) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target);
      return;
    }
    const duration = 950;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * target));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };
    setDisplay(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
}

export function NumbersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="numbers"
      aria-label="By the Numbers"
      className="relative w-full min-h-[640px] bg-surface border-t border-outline-variant/40 flex flex-col justify-between py-20 md:py-24 overflow-hidden"
    >
      <SoundWaveSvg />

      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-gutter-lg md:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-center gap-gutter-md md:gap-gutter-xl">
          <div className="flex items-center gap-gutter-md shrink-0">
            <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
            <span className="font-label text-label-sm uppercase text-primary whitespace-nowrap">
              BY THE NUMBERS
            </span>
          </div>
          <p className="font-body text-title-md text-on-surface">
            Two decades of work, seen by millions.
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-gutter-lg md:px-page-margin my-16 md:my-20">
        <div className="@container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-primary/20">
          {HERO_STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-8 lg:py-4 flex flex-col justify-between ${
                i === 0
                  ? 'lg:pr-8'
                  : i === HERO_STATS.length - 1
                  ? 'lg:pl-8 border-t border-primary/20 lg:border-t-0'
                  : 'lg:px-8 border-t border-primary/20 ' + (i === 1 ? 'sm:border-t-0' : 'lg:border-t-0')
              }`}
            >
              <div
                className={`neon-numeral ${
                  stat.solid ? 'neon-numeral-solid' : 'neon-numeral-outline'
                } mb-8`}
                aria-label={stat.ariaLabel}
              >
                <CountUpStat target={stat.value} suffix={stat.suffix} started={inView} />
              </div>
              <div>
                <span aria-hidden="true" className="block w-10 h-px bg-primary/60 mb-gutter-md" />
                <p className="font-label text-label-sm uppercase text-on-surface">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-gutter-lg md:px-page-margin flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <p className="font-body text-body-lg text-on-surface-variant">
          Every number is a story. Ask us about one.
        </p>
        <a
          href="#proud-moments"
          className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-primary hover:text-gold-bright transition-colors whitespace-nowrap shrink-0"
        >
          <span>SEE THE WORK</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
