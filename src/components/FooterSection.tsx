import { ArrowUp } from 'lucide-react';
import { END_CREDITS } from '../data/studioData';
import {
  SocialFacebook,
  SocialInstagram,
  SocialLinkedIn,
  SocialYouTube,
  StudioLogo,
} from './StitchArtwork';

interface FooterSectionProps {
  onOpenPrivacy: () => void;
}

export function FooterSection({ onOpenPrivacy }: FooterSectionProps) {
  return (
    <footer
      id="site-footer"
      className="relative w-full min-h-[820px] bg-surface text-on-surface border-t border-primary/25 pt-16 pb-10 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
        {/* TOP BLOCK: The Credit Roll */}
        <div className="relative h-[420px] flex flex-col items-center justify-center text-center overflow-hidden mb-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-surface to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface to-transparent z-10"
          />

          <div className="flex flex-col gap-7 py-6">
            {END_CREDITS.map((credit) => (
              <div key={credit.role} className="flex flex-col items-center gap-1">
                <span className="font-label text-[11px] uppercase tracking-[0.2em] text-primary">
                  {credit.role}
                </span>
                <span className="font-display text-title-md md:text-title-lg uppercase text-on-surface tracking-wider">
                  {credit.names}
                </span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-1 pt-2">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline">
                A PRODUCTION OF
              </span>
              <span className="font-display text-title-lg uppercase text-primary tracking-widest">
                INNVENTION STUDIO
              </span>
            </div>
          </div>
        </div>

        {/* MIDDLE BLOCK */}
        <div className="text-center pb-16 mb-14 border-b border-outline-variant/35">
          <h2 className="font-display text-headline-lg-mobile lg:text-display-lg uppercase text-on-surface mb-8 text-balance">
            THE END... OR YOUR <span className="text-primary">NEXT PROJECT</span>?
          </h2>
          <a
            href="#contact"
            className="inline-block bg-primary text-on-primary hover:bg-gold-bright px-8 py-4 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap"
          >
            WORK WITH KK
          </a>
        </div>

        {/* BOTTOM BLOCK: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-outline-variant/30">
          {/* Column 1: Logo + Tagline */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a href="#hero" aria-label="Innvention Studio — Home" className="self-start">
              <StudioLogo className="w-[200px] h-auto block" />
            </a>
            <p className="font-body text-body-md text-on-surface-variant max-w-xs">
              Art that is experienced, not just seen.
            </p>
          </div>

          {/* Column 2: EXPLORE */}
          <div className="lg:col-span-2">
            <h3 className="font-label text-label-sm uppercase text-primary mb-4">EXPLORE</h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-on-surface-variant">
              <li>
                <a href="#cast" className="hover:text-primary transition-colors">
                  Clients
                </a>
              </li>
              <li>
                <a href="#proud-moments" className="hover:text-primary transition-colors">
                  Work
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#the-artist" className="hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: GET IN TOUCH */}
          <div className="lg:col-span-4">
            <h3 className="font-label text-label-sm uppercase text-primary mb-4">GET IN TOUCH</h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-on-surface-variant">
              <li>
                <a
                  href="mailto:info@innventionstudio.com"
                  className="hover:text-primary transition-colors"
                >
                  info@innventionstudio.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/910000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  WhatsApp the manager
                </a>
              </li>
              <li className="text-outline leading-relaxed max-w-sm">
                Siddhi Vinayak Business Tower, C 936, Kataria Automobiles Rd, Makarba, Ahmedabad,
                Gujarat 380051
              </li>
            </ul>
          </div>

          {/* Column 4: FOLLOW */}
          <div className="lg:col-span-2">
            <h3 className="font-label text-label-sm uppercase text-primary mb-4">FOLLOW</h3>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-sm border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
              >
                <SocialInstagram />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-sm border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
              >
                <SocialYouTube />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-sm border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
              >
                <SocialLinkedIn />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-sm border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
              >
                <SocialFacebook />
              </a>
            </div>
          </div>
        </div>

        {/* LAST LINE */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-outline font-label text-label-sm">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <span>© 2026 Innvention Studio. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
