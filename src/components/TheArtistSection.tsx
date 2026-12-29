import { PencilTimeline } from './PencilTimeline';
import {
  ArtistSignatureSvg,
  ArtistSilhouetteSvg,
  BadgeIconCanon,
  BadgeIconWacom,
} from './StitchArtwork';

export function TheArtistSection() {
  return (
    <section
      id="the-artist"
      aria-labelledby="the-artist-heading"
      className="relative w-full min-h-[1750px] bg-surface border-t border-primary/25 overflow-hidden"
    >
      {/* PART 1: PORTRAIT AND SIGNATURE */}
      <div className="relative w-full py-20 md:py-28 overflow-hidden">
        {/* Giant Outlined "KK" Behind Portrait */}
        <div
          aria-hidden="true"
          className="artist-kk-backdrop pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-0 whitespace-nowrap opacity-60"
        >
          KK
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Tall Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[480px] aspect-[520/680] rounded-sm border border-primary/30 bg-[#11100f] overflow-hidden flex items-end justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_14%,rgba(201,162,75,0.22)_0%,rgba(201,162,75,0.04)_48%,transparent_76%)]"
              />
              <div className="relative z-10 w-[86%] h-[86%] flex items-end justify-center">
                <ArtistSilhouetteSvg />
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy, 3 Facts & Handwritten Signature */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-gutter-md mb-gutter-md">
              <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
              <span className="font-label text-label-sm uppercase text-primary">ABOUT KK</span>
            </div>

            <h2
              id="the-artist-heading"
              className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface mb-6 text-balance"
            >
              A <span className="text-primary">STORM</span> BREWING FOR TWO DECADES.
            </h2>

            <p className="font-body text-title-md text-on-surface-variant max-w-xl mb-10">
              Kalpesh Khale is a multidisciplinary artist who bridges traditional soul and high
              technology. He merges cinema, technology and spirituality into immersive experiences
              that defy convention.
            </p>

            {/* Three Facts in a Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-outline-variant/40 mb-10">
              <div>
                <div className="font-display text-headline-lg text-primary tabular-nums mb-1">
                  20+
                </div>
                <div className="font-label text-label-sm uppercase text-on-surface-variant">
                  YEARS IN THE INDUSTRY
                </div>
              </div>
              <div>
                <div className="font-display text-headline-lg text-primary tabular-nums mb-1">
                  3,000+
                </div>
                <div className="font-label text-label-sm uppercase text-on-surface-variant">
                  STUDENTS MENTORED
                </div>
              </div>
              <div>
                <div className="font-display text-headline-lg text-primary tabular-nums mb-1">
                  2017
                </div>
                <div className="font-label text-label-sm uppercase text-on-surface-variant">
                  INNVENTION STUDIO FOUNDED
                </div>
              </div>
            </div>

            {/* Handwritten Signature */}
            <div className="flex flex-col items-start">
              <ArtistSignatureSvg />
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: THE PENCIL TIMELINE */}
      <div className="relative max-w-[1200px] mx-auto px-gutter-lg md:px-page-margin py-16 md:py-24">
        <PencilTimeline />

        {/* END OF SECTION: Quote, Two Circular Badges & Solid Gold CTA */}
        <div className="mt-24 pt-16 border-t border-outline-variant/35 flex flex-col items-center text-center">
          <blockquote className="font-display text-display-lg-mobile lg:text-headline-lg uppercase text-on-surface max-w-3xl mb-12 text-balance">
            “DON’T THINK ABOUT <span className="text-primary">MAKING ART</span>, JUST{' '}
            <span className="text-primary">GET IT DONE</span>.”
          </blockquote>

          <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
            <div className="w-40 h-40 rounded-full border border-primary/60 bg-surface-container-low/70 flex flex-col items-center justify-center gap-2 p-4 text-center">
              <BadgeIconCanon />
              <span className="font-label text-[11px] uppercase tracking-wider text-on-surface leading-tight">
                CANON CERTIFIED ARTIST
              </span>
            </div>
            <div className="w-40 h-40 rounded-full border border-primary/60 bg-surface-container-low/70 flex flex-col items-center justify-center gap-2 p-4 text-center">
              <BadgeIconWacom />
              <span className="font-label text-[11px] uppercase tracking-wider text-on-surface leading-tight">
                WACOM SPOTLIGHT ARTIST
              </span>
            </div>
          </div>

          <a
            href="#contact"
            className="bg-primary text-on-primary hover:bg-gold-bright px-8 py-4 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap"
          >
            WORK WITH KK
          </a>
        </div>
      </div>
    </section>
  );
}
