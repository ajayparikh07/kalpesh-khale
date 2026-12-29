import { useState } from 'react';
import {
  BRAND_CLIENTS,
  CAST_ARTISTS,
  type BrandClient,
  type CastArtist,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface CastSectionProps {
  onSelectProject: (project: CastArtist | BrandClient) => void;
  onOpenAllProjects: () => void;
}

export function CastSection({ onSelectProject, onOpenAllProjects }: CastSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(CAST_ARTISTS[0].id);

  return (
    <section
      id="cast"
      aria-label="The Cast"
      className="relative w-full bg-surface border-t border-outline-variant/40 py-20 md:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-gutter-md mb-gutter-md">
              <span aria-hidden="true" className="w-8 h-px bg-primary shrink-0" />
              <span className="font-label text-label-sm uppercase text-primary">THE CAST</span>
            </div>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface text-balance">
              THE NAMES BEHIND THE WORK.
            </h2>
          </div>
          <p className="font-body text-title-md text-on-surface-variant max-w-md">
            Every great artist needs a visual world. These are the ones KK built.
          </p>
        </div>

        {/* 01 · ARTISTS */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-lg">
            <span className="font-label text-label-sm uppercase text-primary">01 · ARTISTS</span>
            <span className="font-label text-label-sm text-outline">
              Hover or tap a portrait to expand
            </span>
          </div>

          <div className="flex flex-col lg:flex-row gap-2 lg:h-[520px]">
            {CAST_ARTISTS.map((artist) => {
              const isExpanded = expandedId === artist.id;
              return (
                <article
                  key={artist.id}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isExpanded}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) setExpandedId(artist.id);
                  }}
                  onClick={() => setExpandedId(artist.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedId(artist.id);
                    }
                  }}
                  className={`cast-strip group relative overflow-hidden cursor-pointer bg-surface-container-low border ${
                    isExpanded
                      ? 'is-expanded lg:flex-[4.5] min-h-[440px] lg:min-h-0 border-primary/50'
                      : 'lg:flex-[1.1] min-h-[110px] lg:min-h-0 border-outline-variant/40 hover:border-primary/40'
                  } rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-primary`}
                >
                  <SafeImage
                    src={artist.image}
                    alt={artist.name}
                    fallbackLabel={artist.name}
                    className={`cast-photo-tinted absolute inset-0 w-full h-full object-cover ${
                      artist.id === 'raag-mehta' ? 'object-[49%_32%]' : 'object-[50%_25%]'
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isExpanded
                        ? 'bg-gradient-to-t from-black/90 via-black/35 to-black/15'
                        : 'bg-gradient-to-t from-black/85 via-black/50 to-black/35'
                    }`}
                  />

                  {/* Collapsed UI */}
                  {!isExpanded && (
                    <div className="relative z-10 h-full w-full p-5 flex lg:flex-col items-center lg:items-center justify-between lg:justify-between">
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full border border-primary/50 text-primary inline-flex items-center justify-center text-sm shrink-0"
                      >
                        +
                      </span>
                      <span className="lg-vertical-name font-display text-title-md uppercase text-on-surface tracking-wider whitespace-nowrap">
                        {artist.name}
                      </span>
                      <span aria-hidden="true" className="hidden lg:block w-4 h-px bg-primary/40" />
                    </div>
                  )}

                  {/* Expanded UI */}
                  {isExpanded && (
                    <div className="relative z-10 h-full w-full p-6 md:p-8 flex flex-col justify-end">
                      <p className="font-label text-label-sm uppercase text-primary mb-2">
                        {artist.role}
                      </p>
                      <h3 className="font-display text-headline-md md:text-headline-lg uppercase text-on-surface mb-2">
                        {artist.name}
                      </h3>
                      {artist.subtitle && (
                        <p className="font-label text-label-lg uppercase text-secondary mb-2">
                          {artist.subtitle}
                        </p>
                      )}
                      <p className="font-body text-body-md text-on-surface-variant max-w-md mb-5">
                        {artist.description}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(artist);
                        }}
                        className="self-start inline-flex items-center gap-2 font-label text-label-sm uppercase text-primary hover:text-gold-bright transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>VIEW PROJECT</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* 02 · BRANDS AND INSTITUTIONS */}
        <div className="mb-14">
          <div className="flex items-center justify-between gap-gutter-sm mb-gutter-lg">
            <span className="font-label text-label-sm uppercase text-primary">
              02 · BRANDS AND INSTITUTIONS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRAND_CLIENTS.map((client, idx) => (
              <button
                key={client.id}
                type="button"
                onClick={() => onSelectProject(client)}
                className={`brand-card group relative w-full h-[270px] overflow-hidden rounded-sm border border-outline-variant/40 hover:border-primary/60 bg-surface-container-low transition-colors duration-state-change cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                  idx === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative h-full p-4 flex flex-col items-center text-center bg-[radial-gradient(ellipse_at_top,#30271a,transparent_85%)]">
                  <div className="flex-1 min-h-0 w-full flex items-center justify-center pb-3">
                    <img
                      alt=""
                      src={`/brands/${client.id}.${client.id === 'coconut-motion-pictures' ? 'jpeg' : 'svg'}`}
                      className="max-w-[80%] max-h-full h-[112px] object-contain transition-transform group-hover:scale-105"
                    />
                  </div>
                  <span className="font-label text-label-sm uppercase text-primary mb-1">
                    {client.role}
                  </span>
                  <h3 className="font-display text-lg uppercase text-on-surface leading-tight">
                    {client.name}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-6 border-t border-outline-variant/30">
          <button
            type="button"
            onClick={onOpenAllProjects}
            className="self-start border border-primary text-primary hover:bg-primary hover:text-on-primary px-6 py-3.5 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            SEE ALL PROJECTS
          </button>
          <p className="font-body text-body-lg text-on-surface-variant">
            More than 13 names, and growing.
          </p>
        </div>
      </div>
    </section>
  );
}
