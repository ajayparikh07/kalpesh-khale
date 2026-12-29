import type { CSSProperties } from 'react';
import { BACKSTAGE_PASSES, type BackstagePass } from '../data/studioData';
import {
  GoldRopeSvg,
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

interface ProudMomentsSectionProps {
  onSelectPass: (pass: BackstagePass) => void;
  onViewAllCaseStudies: () => void;
}

export function ProudMomentsSection({
  onSelectPass,
  onViewAllCaseStudies,
}: ProudMomentsSectionProps) {
  return (
    <section
      id="proud-moments"
      aria-labelledby="proud-moments-heading"
      className="relative w-full min-h-[1000px] bg-surface border-t border-primary/25 py-20 md:py-24 overflow-hidden"
    >
      {/* Warm Spotlight Cone & Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_18%,rgba(201,162,75,0.11)_0%,rgba(201,162,75,0.03)_42%,rgba(10,10,10,0)_76%)]"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-gutter-md mb-gutter-md">
            <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
            <span className="font-label text-label-sm uppercase text-primary">
              PROUD TO SHOWCASE
            </span>
          </div>
          <h2
            id="proud-moments-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface mb-4 text-balance"
          >
            ALL ACCESS: PROUD MOMENTS.
          </h2>
          <p className="font-body text-title-md text-on-surface-variant max-w-2xl">
            Projects and milestones from the stage, the screen and the street. Each one has a story.
          </p>
        </div>
      </div>

      {/* Sagging Gold Rope + 7 Hanging Backstage Passes */}
      <div className="relative z-10 w-full pb-12">
        <div className="hidden lg:block w-full -mb-14 pointer-events-none">
          <GoldRopeSvg />
        </div>

        <div className="max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6 lg:gap-3 items-start pt-4 lg:pt-0">
          {BACKSTAGE_PASSES.map((pass) => {
            const ArtComponent = PASS_ART[pass.artKey];
            const style = {
              '--pass-tilt': `${pass.tiltDeg}deg`,
              '--pass-drop': `${pass.dropPx}px`,
            } as CSSProperties;

            return (
              <button
                key={pass.id}
                type="button"
                style={style}
                onClick={() => onSelectPass(pass)}
                className={`backstage-pass group relative text-left flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                  pass.featured ? 'lg:scale-[1.06] lg:z-20' : ''
                }`}
              >
                {/* Lanyard & Clip */}
                <div className="flex flex-col items-center mb-0 pointer-events-none" aria-hidden="true">
                  <div className="w-px h-10 bg-primary/70" />
                  <div className="w-5 h-3 border border-primary/80 rounded-[2px] bg-surface-container-high" />
                </div>

                {/* Pass Card */}
                <div
                  className={`w-full rounded-sm border bg-surface-container-low p-3.5 flex flex-col h-full shadow-2xl ${
                    pass.featured ? 'border-primary' : 'border-outline-variant/70'
                  }`}
                >
                  {/* Punched Slot */}
                  <div
                    aria-hidden="true"
                    className="w-10 h-1.5 rounded-full bg-surface border border-primary/40 mx-auto mb-3"
                  />

                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-2 text-[10px] font-label uppercase tracking-wider mb-2.5">
                    <span className="text-on-surface-variant">ALL ACCESS</span>
                    <span className="text-primary">{pass.tag}</span>
                  </div>

                  {/* 4:5 Photo Window */}
                  <div className="w-full aspect-[4/5] rounded-[2px] border border-primary/25 bg-surface flex flex-col items-center justify-center p-2 mb-3 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center">
                      <ArtComponent />
                    </div>
                  </div>

                  {/* Title & Copy */}
                  <h3 className="font-display text-sm uppercase text-on-surface leading-tight mb-1.5">
                    {pass.title}
                  </h3>
                  <p className="font-body text-[12px] leading-snug text-on-surface-variant mb-3 flex-1 line-clamp-4">
                    {pass.summary}
                  </p>

                  <span className="inline-flex items-center gap-1 font-label text-[10px] uppercase tracking-wider text-primary group-hover:text-gold-bright transition-colors mb-3">
                    <span>READ CASE STUDY</span>
                    <span aria-hidden="true">→</span>
                  </span>

                  {/* Barcode Strip */}
                  <div className="pt-2 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                    <div aria-hidden="true" className="h-4 flex-1 pass-barcode" />
                    <span className="font-label text-[10px] text-outline tabular-nums shrink-0">
                      {pass.code}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin pt-10 flex justify-center">
        <button
          type="button"
          onClick={onViewAllCaseStudies}
          className="border border-primary text-primary hover:bg-primary hover:text-on-primary px-7 py-3.5 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap cursor-pointer"
        >
          VIEW ALL CASE STUDIES →
        </button>
      </div>
    </section>
  );
}
