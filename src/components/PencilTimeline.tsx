import { useCallback, useEffect, useRef, useState } from 'react';
import { TIMELINE_CHAPTERS } from '../data/studioData';
import {
  TimelineIcon01,
  TimelineIcon02,
  TimelineIcon03,
  TimelineIcon04,
} from './StitchArtwork';

const TIMELINE_ICONS = {
  '01': TimelineIcon01,
  '02': TimelineIcon02,
  '03': TimelineIcon03,
  '04': TimelineIcon04,
};

// Gentle S-curve matching the original Stitch timeline geometry
const DESKTOP_PATH_D = 'M 60,0 C 98,120 22,260 60,400 C 98,540 22,700 60,920';
const DESKTOP_VIEWBOX = { width: 120, height: 920 };

// Left-edge subtle S-curve for viewports narrower than 768px
const MOBILE_PATH_D = 'M 12,0 C 18,160 6,340 12,500 C 18,660 6,800 12,920';
const MOBILE_VIEWBOX = { width: 24, height: 920 };

// Normalized positions (0..1) where each chapter's dot sits along the curve
const DEFAULT_DOT_FRACTIONS = [0.125, 0.375, 0.625, 0.875];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

function useIsDesktopMd() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

/**
 * Self-drawing wrapper for the existing Timeline SVG icons.
 * Animates stroke-dashoffset over 900ms when its chapter becomes active.
 */
function TimelineIconDraw({
  iconKey,
  isActive,
  reducedMotion,
}: {
  iconKey: keyof typeof TIMELINE_ICONS;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<Array<{ el: SVGGeometryElement; length: number }> | null>(null);
  const Icon = TIMELINE_ICONS[iconKey];

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    if (!shapesRef.current) {
      const els = Array.from(
        root.querySelectorAll<SVGGeometryElement>('path, line, rect, circle, polygon')
      );
      shapesRef.current = els.map((el) => {
        let length = 0;
        try {
          length = el.getTotalLength();
        } catch {
          length = 0;
        }
        return { el, length };
      });
    }

    const shapes = shapesRef.current;

    if (reducedMotion) {
      shapes.forEach(({ el }) => {
        el.style.transition = 'none';
        el.style.strokeDasharray = '';
        el.style.strokeDashoffset = '';
      });
      return;
    }

    let raf1 = 0;
    let raf2 = 0;

    if (isActive) {
      shapes.forEach(({ el, length }) => {
        if (length <= 0) return;
        el.style.transition = 'none';
        el.style.strokeDasharray = `${length}`;
        el.style.strokeDashoffset = `${length}`;
      });
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          shapes.forEach(({ el, length }, i) => {
            if (length <= 0) return;
            const delay = i * 65;
            el.style.transition = `stroke-dashoffset 900ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
            el.style.strokeDashoffset = '0';
          });
        });
      });
    } else {
      shapes.forEach(({ el, length }) => {
        if (length <= 0) return;
        el.style.transition = 'stroke-dashoffset 300ms ease-out';
        el.style.strokeDashoffset = `${length}`;
      });
    }

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isActive, reducedMotion]);

  return (
    <div ref={ref} className="inline-flex items-center justify-center">
      <Icon />
    </div>
  );
}

export function PencilTimeline() {
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktopMd();

  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const chapterRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tipRef = useRef<HTMLSpanElement>(null);

  const [progress, setProgress] = useState(0);
  const [dotFractions, setDotFractions] = useState<number[]>(DEFAULT_DOT_FRACTIONS);
  const [dotCoords, setDotCoords] = useState<Array<{ xPct: number; yPct: number }>>([]);

  const activeViewBox = isDesktop ? DESKTOP_VIEWBOX : MOBILE_VIEWBOX;
  const activePathD = isDesktop ? DESKTOP_PATH_D : MOBILE_PATH_D;

  // Measure each chapter's vertical center relative to the timeline container so dots align tightly.
  const measureGeometry = useCallback(() => {
    const container = containerRef.current;
    const pathEl = pathRef.current;
    if (!container || !pathEl) return;

    const cRect = container.getBoundingClientRect();
    const cHeight = Math.max(1, cRect.height);

    const fractions = TIMELINE_CHAPTERS.map((_, idx) => {
      const ch = chapterRefs.current[idx];
      if (!ch) return DEFAULT_DOT_FRACTIONS[idx] ?? 0.5;
      const chRect = ch.getBoundingClientRect();
      const centerY = chRect.top - cRect.top + chRect.height * 0.42;
      return Math.max(0.03, Math.min(0.97, centerY / cHeight));
    });

    setDotFractions(fractions);

    let totalLen = 0;
    try {
      totalLen = pathEl.getTotalLength();
    } catch {
      totalLen = 0;
    }

    if (totalLen > 0) {
      const dotLenFractions: number[] = [];
      const coords = fractions.map((frac) => {
        // Binary search the arc-length where the S-curve crosses this chapter's vertical center
        let lo = 0;
        let hi = totalLen;
        const targetY = frac * activeViewBox.height;
        for (let step = 0; step < 14; step++) {
          const mid = (lo + hi) * 0.5;
          if (pathEl.getPointAtLength(mid).y < targetY) lo = mid;
          else hi = mid;
        }
        const matchedLen = (lo + hi) * 0.5;
        dotLenFractions.push(matchedLen / totalLen);
        const pt = pathEl.getPointAtLength(matchedLen);
        return {
          xPct: (pt.x / activeViewBox.width) * 100,
          yPct: (pt.y / activeViewBox.height) * 100,
        };
      });
      setDotFractions(dotLenFractions);
      setDotCoords(coords);
    }
  }, [activeViewBox.height, activeViewBox.width]);

  // Update scroll progress and pencil tip leading-edge position via native passive scroll listener.
  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      measureGeometry();
      return;
    }

    let rafId = 0;
    let ticking = false;

    const updateProgress = () => {
      ticking = false;
      const container = containerRef.current;
      const pathEl = pathRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const containerHeight = Math.max(1, rect.height);
      const raw = (viewportHeight * 0.6 - rect.top) / containerHeight;
      const clamped = Math.max(0, Math.min(1, raw));

      setProgress(clamped);

      // Update glowing pencil tip directly via SVG getPointAtLength for smooth 60fps tracking.
      if (pathEl && tipRef.current) {
        try {
          const totalLength = pathEl.getTotalLength();
          const pt = pathEl.getPointAtLength(clamped * totalLength);
          const xPct = (pt.x / activeViewBox.width) * 100;
          const yPct = (pt.y / activeViewBox.height) * 100;
          tipRef.current.style.left = `${xPct}%`;
          tipRef.current.style.top = `${yPct}%`;
        } catch {
          // Ignore SVG measurement errors during unmount
        }
      }
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    const onResize = () => {
      measureGeometry();
      onScrollOrResize();
    };

    measureGeometry();
    updateProgress();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion, activeViewBox.height, activeViewBox.width, measureGeometry]);

  const effectiveProgress = reducedMotion ? 1 : progress;

  return (
    <div ref={containerRef} className="relative">
      {/* SVG S-Curve Track + Crisp HTML Chapter Dots + Glowing Pencil Tip */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 bottom-0 z-0 ${
          isDesktop
            ? 'left-1/2 -translate-x-1/2 w-[120px]'
            : 'left-1 w-[24px]'
        }`}
      >
        <svg
          viewBox={`0 0 ${activeViewBox.width} ${activeViewBox.height}`}
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
        >
          <path
            ref={pathRef}
            d={activePathD}
            pathLength={1}
            fill="none"
            stroke="#C9A24B"
            strokeWidth={2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: 1 - effectiveProgress,
            }}
          />
        </svg>

        {/* Four Chapter Dots aligned to the exact S-curve */}
        {TIMELINE_CHAPTERS.map((chapter, idx) => {
          const coord = dotCoords[idx];
          if (!coord) return null;
          const isReached = reducedMotion || effectiveProgress >= dotFractions[idx];

          return (
            <span
              key={chapter.era}
              style={{ left: `${coord.xPct}%`, top: `${coord.yPct}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-colors duration-300 ${
                isReached
                  ? 'bg-primary border-primary timeline-dot-active'
                  : 'bg-surface border-primary/40'
              }`}
            />
          );
        })}

        {/* Glowing Gold Pencil Tip following the drawn line's leading edge */}
        {!reducedMotion && (
          <span
            ref={tipRef}
            style={{
              left: '50%',
              top: '0%',
              opacity: effectiveProgress > 0.005 ? 1 : 0,
              boxShadow:
                '0 0 10px 3px rgba(201, 162, 75, 0.78), 0 0 22px 6px rgba(201, 162, 75, 0.32)',
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full bg-primary transition-opacity duration-150"
          />
        )}
      </div>

      {/* Chapters Stack (space reserved from the start — zero layout shift) */}
      <div className="relative z-10 flex flex-col gap-14 md:gap-20">
        {TIMELINE_CHAPTERS.map((chapter, idx) => {
          const isLeft = chapter.align === 'left';
          const isActive = reducedMotion || effectiveProgress >= dotFractions[idx];

          // Desktop: left chapters slide from left (-40px), right chapters from right (+40px).
          // Mobile (< 768px): all chapters sit right of the line and slide from the right (+40px).
          const hiddenTransform =
            isDesktop && isLeft ? '-translate-x-10' : 'translate-x-10';

          return (
            <div
              key={chapter.era}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              className="grid grid-cols-1 md:grid-cols-12 items-center gap-6"
            >
              <div
                className={`pl-11 md:pl-0 md:col-span-5 ${
                  isLeft
                    ? 'md:col-start-1 md:text-right'
                    : 'md:col-start-8 md:text-left'
                } ${
                  reducedMotion
                    ? 'opacity-100 translate-x-0'
                    : `transition-[opacity,transform] duration-[500ms] ease-out ${
                        isActive ? 'opacity-100 translate-x-0' : `opacity-0 ${hiddenTransform}`
                      }`
                }`}
              >
                <div className="timeline-era-label neon-numeral-outline uppercase mb-3">
                  {chapter.era}
                </div>
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-sm border border-primary/35 bg-surface-container-low mb-4 ${
                    isLeft ? 'md:ml-auto' : ''
                  }`}
                >
                  <TimelineIconDraw
                    iconKey={chapter.iconKey}
                    isActive={isActive}
                    reducedMotion={reducedMotion}
                  />
                </div>
                <h3 className="font-display text-title-lg text-on-surface mb-2">
                  {chapter.title}
                </h3>
                <p
                  className={`font-body text-body-lg text-on-surface-variant max-w-md ${
                    isLeft ? 'md:ml-auto' : ''
                  }`}
                >
                  {chapter.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
