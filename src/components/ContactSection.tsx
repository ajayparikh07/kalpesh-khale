import { type FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, Mail, MessageSquare } from 'lucide-react';
import { BUDGET_OPTIONS, WORK_TYPE_OPTIONS } from '../data/studioData';

interface CallSheetSubmission {
  id: string;
  submittedAt: string;
  projectTitle: string;
  artistOrBrand: string;
  nameRole: string;
  contactPoint: string;
  workType: string;
  targetDate: string;
  budgetRange: string;
  brief: string;
}

interface ContactSectionProps {
  preselectedWorkType?: string;
  onClearPreselectedWorkType?: () => void;
}

const STORAGE_KEY = 'kk_call_sheet_submissions_v1';

export function ContactSection({
  preselectedWorkType,
  onClearPreselectedWorkType,
}: ContactSectionProps) {
  const [projectTitle, setProjectTitle] = useState('');
  const [artistOrBrand, setArtistOrBrand] = useState('');
  const [nameRole, setNameRole] = useState('');
  const [contactPoint, setContactPoint] = useState('');
  const [workType, setWorkType] = useState(WORK_TYPE_OPTIONS[0]);
  const [targetDate, setTargetDate] = useState('');
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[4]);
  const [brief, setBrief] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('Your details stay with the studio.');
  const [lastSubmission, setLastSubmission] = useState<CallSheetSubmission | null>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedWorkType && WORK_TYPE_OPTIONS.includes(preselectedWorkType)) {
      setWorkType(preselectedWorkType);
      setStatusMsg(`Work type pre-selected: ${preselectedWorkType}. Share your brief below.`);
      onClearPreselectedWorkType?.();
    }
  }, [preselectedWorkType, onClearPreselectedWorkType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || !nameRole.trim() || !contactPoint.trim() || !brief.trim()) {
      setErrorMsg('Please complete Project Title, Your Name and Role, Email or WhatsApp, and The Brief.');
      return;
    }

    setErrorMsg('');
    const submission: CallSheetSubmission = {
      id: `2027-${String(Math.floor(100 + Math.random() * 900))}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      projectTitle: projectTitle.trim(),
      artistOrBrand: artistOrBrand.trim() || '—',
      nameRole: nameRole.trim(),
      contactPoint: contactPoint.trim(),
      workType,
      targetDate: targetDate.trim() || 'Flexible',
      budgetRange,
      brief: brief.trim(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: CallSheetSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([submission, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota issues gracefully
    }

    setLastSubmission(submission);
    setStatusMsg('Call sheet received by Innvention Studio. A producer will reply within 24 hours.');
    setProjectTitle('');
    setArtistOrBrand('');
    setNameRole('');
    setContactPoint('');
    setTargetDate('');
    setBrief('');
  };

  const handleDownloadPortfolio = () => {
    const summaryText = [
      'INNVENTION STUDIO — KALPESH KHALE (KK)',
      'Selected Visuals, Film Publicity, Projection Mapping & Spatial Art',
      '==================================================================',
      '',
      'Contact: info@innventionstudio.com',
      'Studio: Siddhi Vinayak Business Tower, C 936, Kataria Automobiles Rd, Makarba, Ahmedabad, Gujarat 380051',
      '',
      'HIGHLIGHTS:',
      '- 20+ Years of Craft | 300+ Projects Delivered | 3,000+ Students Mentored | India & Dubai',
      '- Niladri Kumar & Ustad Zakir Hussain — "Space Between the Notes" (mid-day feature, Oct 2026)',
      '- Arijit Singh — Live Concert Projection Direction',
      '- Aditya Gadhavi — Animated Film & Music Video',
      '- Manam Realities (Dubai) & The Bridge Lifestyle Mall (Dubai)',
      '- BAPS Swaminarayan & Sarangpur Temple — Projection Mapping & Sculptural Art',
      '- Coconut Motion Pictures — Film Publicity (Wrong Side Raju, Made in China, Medal, Bahuroopiyo)',
      '',
      'To request the full high-resolution PDF portfolio deck, reply to info@innventionstudio.com',
      'or submit your email via the Call Sheet on the website.',
    ].join('\n');

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Innvention-Studio-KK-Portfolio-Overview.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setStatusMsg(
      'Portfolio overview downloaded — share your email in the Call Sheet for the full high-res PDF deck.'
    );
    contactInputRef.current?.focus();
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full min-h-[960px] bg-primary text-surface border-t border-surface/20 py-20 md:py-24 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN (~45%) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex items-center gap-gutter-md mb-gutter-md">
            <span aria-hidden="true" className="w-8 h-px bg-surface shrink-0" />
            <span className="font-label text-label-sm uppercase text-surface">WORK WITH KK</span>
          </div>

          <h2
            id="contact-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-surface mb-6 text-balance"
          >
            HAVE A VISION THAT NEEDS A HAND LIKE THIS?
          </h2>

          <p className="font-body text-title-md text-surface/85 mb-10 max-w-md">
            Tell us about your project. A member of the team replies within 24 hours.
          </p>

          {/* Three Stacked Direct-Contact Buttons */}
          <div className="flex flex-col gap-3.5 mb-12">
            <a
              href="mailto:info@innventionstudio.com"
              className="group w-full border border-surface bg-transparent hover:bg-surface hover:text-on-surface text-surface px-5 py-4 rounded-sm flex items-center justify-between gap-4 transition-colors duration-state-change"
            >
              <div className="flex items-center gap-4 min-w-0">
                <Mail size={20} strokeWidth={1.75} className="shrink-0" />
                <div className="min-w-0">
                  <span className="font-label text-label-sm uppercase block">EMAIL US</span>
                  <span className="font-body text-body-md opacity-80 block truncate">
                    info@innventionstudio.com
                  </span>
                </div>
              </div>
              <ArrowRight
                size={18}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full border border-surface bg-transparent hover:bg-surface hover:text-on-surface text-surface px-5 py-4 rounded-sm flex items-center justify-between gap-4 transition-colors duration-state-change"
            >
              <div className="flex items-center gap-4 min-w-0">
                <MessageSquare size={20} strokeWidth={1.75} className="shrink-0" />
                <div className="min-w-0">
                  <span className="font-label text-label-sm uppercase block">
                    WHATSAPP THE MANAGER
                  </span>
                  <span className="font-body text-body-md opacity-80 block truncate">
                    Manager Name · +91 XXXXX XXXXX
                  </span>
                </div>
              </div>
              <ArrowRight
                size={18}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>

            <button
              type="button"
              onClick={handleDownloadPortfolio}
              className="group w-full text-left border border-surface bg-transparent hover:bg-surface hover:text-on-surface text-surface px-5 py-4 rounded-sm flex items-center justify-between gap-4 transition-colors duration-state-change cursor-pointer"
            >
              <div className="flex items-center gap-4 min-w-0">
                <FileText size={20} strokeWidth={1.75} className="shrink-0" />
                <div className="min-w-0">
                  <span className="font-label text-label-sm uppercase block">
                    DOWNLOAD THE PORTFOLIO (PDF)
                  </span>
                  <span className="font-body text-body-md opacity-80 block truncate">
                    Studio overview &amp; selected case studies
                  </span>
                </div>
              </div>
              <ArrowRight
                size={18}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* Small Dark Circular Badge */}
          <div className="w-36 h-36 rounded-full bg-surface text-on-surface flex flex-col items-center justify-center text-center p-4 border border-surface/30">
            <span className="font-label text-[11px] uppercase tracking-wider leading-snug text-primary">
              TAKING PROJECTS
            </span>
            <span className="font-display text-2xl tabular-nums text-on-surface mt-0.5">2027</span>
          </div>
        </div>

        {/* RIGHT COLUMN (~55%): FILM PRODUCTION CALL SHEET */}
        <div className="lg:col-span-7 relative">
          <div className="relative bg-on-surface text-surface rounded-sm border border-surface/30 shadow-2xl overflow-hidden">
            {/* Black Header Band */}
            <div className="bg-surface text-on-surface px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <span className="font-label text-label-sm uppercase tracking-widest">
                INNVENTION STUDIO · CALL SHEET
              </span>
              <span className="font-label text-label-sm text-primary tabular-nums shrink-0">
                No. {lastSubmission ? lastSubmission.id : '2027-001'}
              </span>
            </div>

            {/* Rotated Distressed CONFIDENTIAL Stamp */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none hidden sm:block absolute top-14 right-6 -rotate-12 border-2 border-[#7b241c]/65 text-[#7b241c]/75 px-3 py-1 font-label text-xs uppercase tracking-[0.22em]"
            >
              CONFIDENTIAL
            </div>

            {lastSubmission ? (
              <div className="p-6 sm:p-10 flex flex-col gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={24} className="text-surface shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-headline-md uppercase text-surface mb-1">
                      CALL SHEET LOGGED
                    </h3>
                    <p className="font-body text-body-lg text-surface/80">{statusMsg}</p>
                  </div>
                </div>

                <div className="border-t border-b border-surface/20 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-label text-[11px] uppercase text-surface/60 block">
                      Project
                    </span>
                    <span className="font-body text-surface">{lastSubmission.projectTitle}</span>
                  </div>
                  <div>
                    <span className="font-label text-[11px] uppercase text-surface/60 block">
                      Artist / Brand
                    </span>
                    <span className="font-body text-surface">{lastSubmission.artistOrBrand}</span>
                  </div>
                  <div>
                    <span className="font-label text-[11px] uppercase text-surface/60 block">
                      Type of Work
                    </span>
                    <span className="font-body text-surface">{lastSubmission.workType}</span>
                  </div>
                  <div>
                    <span className="font-label text-[11px] uppercase text-surface/60 block">
                      Budget Range
                    </span>
                    <span className="font-body text-surface">{lastSubmission.budgetRange}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLastSubmission(null);
                    setStatusMsg('Your details stay with the studio.');
                  }}
                  className="self-start bg-surface text-on-surface hover:bg-surface-container-high px-6 py-3 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer"
                >
                  SUBMIT ANOTHER BRIEF
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 flex flex-col gap-5" noValidate>
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                      PROJECT TITLE *
                    </span>
                    <input
                      type="text"
                      name="projectTitle"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      placeholder="e.g. Debut Album Package"
                      className="w-full bg-transparent border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface placeholder:text-surface/40 focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                      ARTIST OR BRAND
                    </span>
                    <input
                      type="text"
                      name="artistOrBrand"
                      value={artistOrBrand}
                      onChange={(e) => setArtistOrBrand(e.target.value)}
                      placeholder="Who is this for?"
                      className="w-full bg-transparent border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface placeholder:text-surface/40 focus:outline-none"
                    />
                  </label>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                      YOUR NAME AND ROLE *
                    </span>
                    <input
                      type="text"
                      name="nameRole"
                      value={nameRole}
                      onChange={(e) => setNameRole(e.target.value)}
                      placeholder="e.g. Riya Patel, Producer"
                      className="w-full bg-transparent border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface placeholder:text-surface/40 focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                      EMAIL OR WHATSAPP *
                    </span>
                    <input
                      ref={contactInputRef}
                      type="text"
                      name="contactPoint"
                      value={contactPoint}
                      onChange={(e) => setContactPoint(e.target.value)}
                      placeholder="you@domain.com or +91 ..."
                      className="w-full bg-transparent border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface placeholder:text-surface/40 focus:outline-none"
                    />
                  </label>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                      TYPE OF WORK
                    </span>
                    <select
                      name="workType"
                      value={workType}
                      onChange={(e) => setWorkType(e.target.value)}
                      className="w-full bg-on-surface border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface focus:outline-none"
                    >
                      {WORK_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                      RELEASE OR EVENT DATE
                    </span>
                    <input
                      type="text"
                      name="targetDate"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      placeholder="e.g. Q3 2027"
                      className="w-full bg-transparent border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface placeholder:text-surface/40 focus:outline-none"
                    />
                  </label>
                </div>

                {/* Row 4 */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                    BUDGET RANGE
                  </span>
                  <select
                    name="budgetRange"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full bg-on-surface border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Row 5 */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] uppercase tracking-wider text-surface/75">
                    THE BRIEF *
                  </span>
                  <textarea
                    name="brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Tell us the vision, mood, venue, or story behind this project..."
                    className="w-full bg-transparent border-b border-surface/35 focus:border-surface py-2 font-body text-body-md text-surface placeholder:text-surface/40 focus:outline-none resize-none"
                  />
                </label>

                {errorMsg && (
                  <p role="alert" className="font-body text-body-md text-[#7b241c]">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="bg-surface text-on-surface hover:bg-surface-container-high px-7 py-3.5 rounded-sm font-label text-label-sm uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    SEND TO KK’S TEAM →
                  </button>
                  <p className="font-body text-body-md text-surface/75">{statusMsg}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
