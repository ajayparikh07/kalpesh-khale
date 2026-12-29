import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SERVICES } from '../data/studioData';
import {
  ServiceArt01,
  ServiceArt02,
  ServiceArt03,
  ServiceArt04,
  ServiceArt05,
  ServiceArt06,
  ServiceArt07,
} from './ServiceIcons';

const SERVICE_ART = {
  '01': ServiceArt01,
  '02': ServiceArt02,
  '03': ServiceArt03,
  '04': ServiceArt04,
  '05': ServiceArt05,
  '06': ServiceArt06,
  '07': ServiceArt07,
};

const RAIL_ITEM_HEIGHT_PX = 34;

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

function ServiceSvgDraw({
  artKey,
  isActive,
  reducedMotion,
}: {
  artKey: keyof typeof SERVICE_ART;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ArtComponent = SERVICE_ART[artKey];

  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root || reducedMotion || !isActive) return;

    const shapes = Array.from(root.querySelectorAll<SVGGeometryElement>(
      'path,line,rect,circle,polygon,ellipse,polyline'
    ));
    const animations = shapes.map((shape, i) => {
      const style = getComputedStyle(shape);
      const length = style.stroke !== 'none' && style.strokeDasharray === 'none'
        ? shape.getTotalLength() : 0;
      const delay = 50 + 280 * i / shapes.length;
      const opacity = style.opacity;
      return shape.animate(length ? [
        { strokeDasharray: String(length), strokeDashoffset: length, opacity: 0 },
        { opacity, offset: 0.15 },
        { strokeDasharray: String(length), strokeDashoffset: 0, opacity },
      ] : [{ opacity: 0 }, { opacity }], {
        delay, duration: length ? 850 : 540, fill: 'backwards',
        easing: 'cubic-bezier(.33,0,.15,1)',
      });
    });
    return () => animations.forEach(animation => animation.cancel());
  }, [isActive, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center [&>svg]:max-h-full [&>svg]:w-auto [&>svg]:max-w-full"
    >
      <ArtComponent />
    </div>
  );
}

interface ServicesSectionProps {
  onDiscussService: (workTypeOption: string) => void;
}

export function ServicesSection({ onDiscussService }: ServicesSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasLeftFirst, setHasLeftFirst] = useState(false);

  const [visible, setVisible] = useState(false);

  const scrollToService = (index: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    const step = (el.offsetHeight - window.innerHeight) / (SERVICES.length - 1);
    window.scrollBy({ top: el.getBoundingClientRect().top + index * step, behavior: 'instant' });
  };

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || reducedMotion) return;
    const last = SERVICES.length - 1;
    const position = () => -el.getBoundingClientRect().top * last / (el.offsetHeight - innerHeight);
    const update = () => {
      const pos = position();
      const index = Math.max(0, Math.min(last, Math.round(pos)));
      setVisible(pos > -0.55 && pos < last + 0.55);
      setActiveIndex(index);
      if (index) setHasLeftFirst(true);
    };

    // Leave the page free to scroll past the first and last drawings.
    const destination = (dy: number) => {
      const pos = position();
      if (pos < -0.45 || pos > last + 0.45) return null;
      if (pos < -0.025) return dy > 0 ? 0 : null;
      if (pos > last + 0.025) return dy < 0 ? last : null;
      const next = Math.round(pos) + Math.sign(dy);
      return next >= 0 && next <= last ? next : null;
    };

    let lastWheel = -Infinity;
    let direction = 0;
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const now = performance.now();
      const sign = Math.sign(event.deltaY);
      // A trackpad swipe emits a train of decaying wheel events.
      if (now - lastWheel < 170 && sign === direction) {
        event.preventDefault();
        lastWheel = now;
        return;
      }
      const next = destination(event.deltaY);
      if (next === null || !event.cancelable) return;
      event.preventDefault();
      lastWheel = now;
      direction = sign;
      scrollToService(next);
    };

    let start: Touch | undefined;
    let moved = false;
    const touchStart = (event: TouchEvent) => {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
      moved = false;
    };
    const touchMove = (event: TouchEvent) => {
      if (!start || event.touches.length !== 1 || !event.cancelable) return;
      if (moved) return event.preventDefault();
      const touch = event.touches[0];
      const dy = start.clientY - touch.clientY;
      if (Math.abs(dy) <= Math.abs(start.clientX - touch.clientX)) return;
      const next = destination(dy);
      if (next === null) return;
      event.preventDefault();
      if (Math.abs(dy) >= 24) {
        moved = true;
        scrollToService(next);
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    el.addEventListener('wheel', wheel, { passive: false });
    el.addEventListener('touchstart', touchStart, { passive: true });
    el.addEventListener('touchmove', touchMove, { passive: false });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      el.removeEventListener('wheel', wheel);
      el.removeEventListener('touchstart', touchStart);
      el.removeEventListener('touchmove', touchMove);
    };
  }, [reducedMotion]);

  return (
    <section
      id="services"
      aria-label="The Service Reel"
      className="relative w-full bg-surface border-t border-outline-variant/40"
    >
      {/* Opening Band */}
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin pt-20 md:pt-24 pb-12">
        <div className="flex items-center gap-gutter-md mb-gutter-md">
          <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
          <span className="font-label text-label-sm uppercase text-primary">WHAT KK CREATES</span>
        </div>
        <h2 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface text-balance">
          SEVEN DISCIPLINES. ONE SIGNATURE.
        </h2>
      </div>

      {/* Reduced-motion fallback: normal stacked list with drawings fully drawn */}
      {reducedMotion ? (
        <div>
          {SERVICES.map((service, index) => {
            const isOdd = index % 2 === 0;
            return (
              <div
                key={service.number}
                id={`service-${service.number}`}
                className="border-t border-outline-variant/25"
              >
                <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin py-16 md:py-24 flex items-center gap-8 lg:gap-12">
                  <div
                    aria-label="Jump to discipline"
                    className="hidden md:flex flex-col items-center gap-2 shrink-0 select-none"
                  >
                    {SERVICES.map((s) => (
                      <a
                        key={s.number}
                        href={`#service-${s.number}`}
                        className={`font-label text-[11px] leading-none py-1 ${
                          s.number === service.number
                            ? 'text-primary font-semibold'
                            : 'text-outline/50 hover:text-primary'
                        }`}
                      >
                        {s.number}
                      </a>
                    ))}
                  </div>

                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div
                      className={`md:col-span-7 flex flex-col justify-center ${
                        isOdd ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <div
                        className="service-numeral neon-numeral-outline mb-2 select-none"
                        aria-hidden="true"
                      >
                        {service.number}
                      </div>
                      <h3 className="service-title uppercase text-on-surface mb-6 text-balance">
                        {service.title}
                      </h3>
                      <p className="font-body text-title-md text-on-surface-variant max-w-xl mb-8">
                        {service.description}
                      </p>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 mb-8 pt-6 border-t border-outline-variant/30">
                        <div>
                          <span className="font-label text-label-sm uppercase text-primary block mb-1">
                            FOR:
                          </span>
                          <span className="font-body text-body-lg text-on-surface">
                            {service.forWho}
                          </span>
                        </div>
                        <div>
                          <span className="font-label text-label-sm uppercase text-primary block mb-1">
                            WORKED WITH:
                          </span>
                          <span className="font-body text-body-lg text-on-surface">
                            {service.workedWith}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDiscussService(service.workTypeOption)}
                        className="self-start inline-flex items-center gap-2 font-label text-label-sm uppercase text-primary hover:text-gold-bright transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>DISCUSS THIS SERVICE</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>

                    <div
                      className={`md:col-span-5 flex items-center justify-center ${
                        isOdd ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <div className="w-full max-w-[440px] aspect-square flex items-center justify-center rounded-sm border border-primary/15 bg-surface-container-low/40 p-6">
                        <ServiceSvgDraw
                          artKey={service.artKey}
                          isActive={true}
                          reducedMotion={true}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Pinned Scroll Sequence: 700vh outer wrapper + 100vh sticky viewport */
        <div
          ref={wrapperRef}
          className="relative w-full h-[700dvh]"
        >
          <div className="sticky top-0 h-dvh w-full overflow-hidden bg-surface flex items-center">
            {/* Screen reader live announcement for active discipline changes */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {SERVICES[activeIndex].number}. {SERVICES[activeIndex].title}
            </div>

            {/* Mobile Top-Right Counter (replaces left rail on < 768px) */}
            <div
              aria-hidden="true"
              className="service-counter md:hidden absolute top-24 right-6 z-30 font-label text-label-sm uppercase tracking-widest tabular-nums text-primary"
            >
              <span>{SERVICES[activeIndex].number}</span>
              <span className="text-outline/60 mx-1.5">/</span>
              <span className="text-outline/70">0{SERVICES.length}</span>
            </div>

            {/* Far-Left Desktop Progress Rail with Sliding Gold Indicator */}
            <nav
              aria-label="Jump to discipline"
              className="hidden md:flex absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30 flex-col items-start select-none"
            >
              <div className="relative pl-5">
                {/* Sliding short gold line indicator */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[16px] w-3 h-px bg-primary transition-transform duration-500 ease-out"
                  style={{
                    transform: `translateY(${activeIndex * RAIL_ITEM_HEIGHT_PX}px)`,
                  }}
                />
                {SERVICES.map((s, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => scrollToService(idx)}
                      aria-current={isCurrent ? 'step' : undefined}
                      aria-label={`Jump to ${s.number}: ${s.title}`}
                      className={`h-[34px] flex items-center font-label text-[11px] leading-none tabular-nums transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:text-primary ${
                        isCurrent
                          ? 'text-primary font-semibold'
                          : 'text-outline/45 hover:text-primary'
                      }`}
                    >
                      {s.number}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Stacked Scenes Stage (fixed 100vh viewport, zero layout shift) */}
            <div className="relative w-full h-full max-w-[1360px] mx-auto px-6 md:pl-24 md:pr-8 lg:pl-28 lg:pr-12">
              {SERVICES.map((service, index) => {
                const isActive = index === activeIndex;
                const isPast = index < activeIndex;
                const isOdd = index % 2 === 0;

                // Outgoing scene fades out, moves up ~40px.
                // Incoming scene fades in from 40px below.
                const sceneStateClass = isActive
                  ? 'opacity-100 translate-y-0  pointer-events-auto z-20'
                  : isPast
                  ? 'opacity-0 -translate-y-10  pointer-events-none z-10'
                  : 'opacity-0 translate-y-10  pointer-events-none z-10';

                // Staggered entrance offset for individual elements when active.
                const itemMotion = (delayMs: number, offsetClass = 'translate-y-6') => ({
                  className: `transition-[opacity,translate] duration-[420ms] ease-out ${
                    isActive ? 'opacity-100 translate-y-0' : `opacity-0 ${offsetClass}`
                  }`,
                  style: {
                    transitionDelay: isActive ? `${delayMs}ms` : '0ms',
                  },
                });

                const numeralAnim = itemMotion(0, 'translate-y-8');
                const titleAnim = itemMotion(40, 'translate-y-7');
                const descAnim = itemMotion(80, 'translate-y-5');
                const tagsAnim = itemMotion(120, 'translate-y-5');
                const btnAnim = itemMotion(160, 'translate-y-4');

                return (
                  <div
                    key={service.number}
                    id={`service-${service.number}`}
                    aria-hidden={!isActive}
                    inert={!isActive ? true : undefined}
                    className={`service-scene absolute inset-0 px-6 md:pl-24 md:pr-8 lg:pl-28 lg:pr-12 pt-20 pb-6 md:py-0 flex items-center transition-[opacity,translate] duration-[420ms] ease-out ${sceneStateClass}`}
                  >
                    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:gap-10 lg:gap-12 items-center">
                      {/* Drawing Column (Top ~36-40vh on mobile, alternating on desktop) */}
                      <div
                        className={`order-1 md:col-span-5 flex items-center justify-center ${
                          isOdd ? 'md:order-2' : 'md:order-1'
                        }`}
                      >
                        <div className="service-frame w-full h-[32vh] sm:h-[38vh] max-h-[260px] sm:max-h-[320px] md:h-auto md:max-h-none md:max-w-[440px] md:aspect-square flex items-center justify-center rounded-sm border border-primary/15 bg-surface-container-low/40 p-3 md:p-6">
                          <ServiceSvgDraw
                            artKey={service.artKey}
                            isActive={isActive && visible}
                            reducedMotion={false}
                          />
                        </div>
                      </div>

                      {/* Text Column (Below drawing on mobile, alternating on desktop) */}
                      <div
                        className={`order-2 md:col-span-7 flex flex-col justify-center ${
                          isOdd ? 'md:order-1' : 'md:order-2'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          style={numeralAnim.style}
                          className={`service-numeral neon-numeral-outline !text-[52px] sm:!text-[72px] md:!text-[clamp(108px,13vw,200px)] mb-1 md:mb-2 select-none ${numeralAnim.className}`}
                        >
                          {service.number}
                        </div>

                        <h3
                          style={titleAnim.style}
                          className={`service-title uppercase text-on-surface !text-[22px] sm:!text-[28px] md:!text-[clamp(34px,4.3vw,64px)] mb-2 md:mb-6 text-balance ${titleAnim.className}`}
                        >
                          {service.title}
                        </h3>

                        <p
                          style={descAnim.style}
                          className={`font-body text-body-md md:text-title-md text-on-surface-variant max-w-xl mb-3 md:mb-8 ${descAnim.className}`}
                        >
                          {service.description}
                        </p>

                        <div
                          style={tagsAnim.style}
                          className={`grid grid-cols-2 sm:flex sm:flex-row sm:items-center gap-3 sm:gap-8 md:gap-10 mb-4 md:mb-8 pt-3 md:pt-6 border-t border-outline-variant/30 ${tagsAnim.className}`}
                        >
                          <div>
                            <span className="font-label text-[11px] md:text-label-sm uppercase text-primary block mb-0.5 md:mb-1">
                              FOR:
                            </span>
                            <span className="font-body text-body-md md:text-body-lg text-on-surface">
                              {service.forWho}
                            </span>
                          </div>
                          <div>
                            <span className="font-label text-[11px] md:text-label-sm uppercase text-primary block mb-0.5 md:mb-1">
                              WORKED WITH:
                            </span>
                            <span className="font-body text-body-md md:text-body-lg text-on-surface">
                              {service.workedWith}
                            </span>
                          </div>
                        </div>

                        <div style={btnAnim.style} className={btnAnim.className}>
                          <button
                            type="button"
                            tabIndex={isActive ? undefined : -1}
                            onClick={() => onDiscussService(service.workTypeOption)}
                            className="self-start inline-flex items-center gap-2 font-label text-label-sm uppercase text-primary hover:text-gold-bright transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <span>DISCUSS THIS SERVICE</span>
                            <span aria-hidden="true">→</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom SCROLL cue for the first scene only, fades out after the first change */}
            <div
              aria-hidden="true"
              className={`service-cue pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 transition-opacity duration-500 ease-out ${
                activeIndex === 0 && !hasLeftFirst ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="font-label text-[10px] uppercase tracking-[0.22em] text-primary">
                SCROLL
              </span>
              <span className="relative block w-px h-8 bg-primary/25 overflow-hidden">
                <span className="service-scroll-cue-line block w-full h-full bg-primary" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Closing Band */}
      <div className="border-t border-outline-variant/30 bg-surface-container-low/50">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin py-16 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
          <p className="font-body text-title-md text-on-surface-variant">
            Not sure which one you need? Tell us the idea.
          </p>
          <a
            href="#contact"
            className="self-start sm:self-auto bg-primary text-on-primary hover:bg-gold-bright px-7 py-4 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            START A PROJECT
          </a>
        </div>
      </div>
    </section>
  );
}


