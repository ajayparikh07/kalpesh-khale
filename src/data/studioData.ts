import imageUrls from './imageUrls.json';

export interface CastArtist {
  id: string;
  name: string;
  role: string;
  subtitle?: string;
  description: string;
  image: string;
  category: 'Artists';
  year: string;
  location: string;
  deliverables: string[];
  story: string;
}

export interface BrandClient {
  id: string;
  name: string;
  role: string;
  image: string;
  category: 'Brands & Spatial' | 'Cultural & Education' | 'Film';
  year: string;
  location: string;
  description: string;
  deliverables: string[];
  story: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  forWho: string;
  workedWith: string;
  workTypeOption: string;
  artKey: '01' | '02' | '03' | '04' | '05' | '06' | '07';
}

export interface BackstagePass {
  id: string;
  code: string;
  tag: 'PRESS' | 'PROJECT' | 'MILESTONE';
  title: string;
  summary: string;
  featured?: boolean;
  tiltDeg: number;
  dropPx: number;
  artKey: '01' | '02' | '03' | '04' | '05' | '06' | '07';
  year: string;
  client: string;
  location: string;
  disciplines: string[];
  challenge: string;
  execution: string;
  outcome: string;
}

export interface ScreeningTestimonial {
  id: string;
  speaker: string;
  name: string;
  role: string;
  duration: string;
  durationSeconds: number;
  progress: number;
  quoteBefore: string;
  quoteHighlight: string;
  quoteAfter: string;
  captionLine: string;
  thumbLabel: string;
}

export interface TimelineChapter {
  era: string;
  title: string;
  description: string;
  align: 'left' | 'right';
  iconKey: '01' | '02' | '03' | '04';
}

export interface ShowreelChapter {
  id: string;
  timecode: string;
  title: string;
  subtitle: string;
  client: string;
  discipline: string;
  image: string;
}

export const HERO_STATS = [
  { value: 20, suffix: '+', label: 'YEARS OF CRAFT', solid: true, ariaLabel: '20 plus' },
  { value: 300, suffix: '+', label: 'PROJECTS DELIVERED', solid: false, ariaLabel: '300 plus' },
  { value: 10, suffix: '+', label: 'ARTISTS AND BRANDS', solid: false, ariaLabel: '10 plus' },
  { value: 2, suffix: '', label: 'COUNTRIES, INDIA AND DUBAI', solid: false, ariaLabel: '2' },
];

export const CAST_ARTISTS: CastArtist[] = [
  {
    id: 'niladri-kumar',
    name: 'NILADRI KUMAR',
    role: 'ALBUM ARTWORK AND PACKAGE',
    subtitle: 'SPACE BETWEEN THE NOTES',
    description:
      'With the late Ustad Zakir Hussain. Illustrated by Kalpesh Khale. Featured in mid-day, October 2026.',
    image: imageUrls['Niladri Kumar'],
    category: 'Artists',
    year: '2026',
    location: 'Mumbai, India',
    deliverables: ['Collector Vinyl Packaging', 'Hand-Drawn Cover Illustration', 'Booklet Art Direction', 'Press Visuals'],
    story:
      'Created as a visual tribute to the rhythmic dialogue between sitar and tabla, this illustrated album package translates classical improvisation into layered ink, gold leaf motifs, and tactile print stock. Recognized in mid-day for capturing the quiet emotional space between two masters.',
  },
  {
    id: 'arijit-singh',
    name: 'ARIJIT SINGH',
    role: 'LIVE CONCERT PROJECTION',
    description: 'Stage visuals and bespoke atmospheric art direction for arena tours.',
    image: imageUrls['Arijit Singh'],
    category: 'Artists',
    year: '2025',
    location: 'Pan-India Arena Tour',
    deliverables: ['Stage LED Visual Loops', 'Song-Specific Moodscapes', 'Live Opening Sequence', 'Color Scripting'],
    story:
      'Designed to breathe alongside live orchestration rather than overpower it, the tour visuals evolve from charcoal minimalism into expansive warm gold atmospheres across stadiums and amphitheatres.',
  },
  {
    id: 'aditya-gadhavi',
    name: 'ADITYA GADHAVI',
    role: 'MUSIC VIDEO & LYRIC FILM',
    description: 'Illustrated storytelling and animated visual world for folk-contemporary releases.',
    image: imageUrls['Aditya Gadhavi'],
    category: 'Artists',
    year: '2025',
    location: 'Ahmedabad & Mumbai',
    deliverables: ['Full Animated Music Film', 'Character Design', 'Title Typography', 'Social Cutdowns'],
    story:
      'Blending Gujarati folk visual heritage with frame-by-frame contemporary animation, Innvention Studio built an entire hand-illustrated universe around Aditya Gadhavi’s vocal narrative.',
  },
  {
    id: 'bhumik-shah',
    name: 'BHUMIK SHAH',
    role: 'ANIMATED FILM',
    description: 'Full-length animated music film and cover identity.',
    image: imageUrls['Bhumik Shah'],
    category: 'Artists',
    year: '2024',
    location: 'Gujarat, India',
    deliverables: ['Storyboarding', '2D Animated Film', 'Cover Artwork', 'Streaming Canvas Loops'],
    story:
      'Every scene in the animated music film was penciled before entering digital compositing, preserving an unmistakable human brush grain across both cinema screens and mobile releases.',
  },
  {
    id: 'raag-mehta',
    name: 'RAAG MEHTA',
    role: 'ALBUM ART & VISUALIZERS',
    description: 'Single artwork series and motion visualizers crafted for streaming releases.',
    image: imageUrls['Raag Mehta'],
    category: 'Artists',
    year: '2024',
    location: 'Mumbai, India',
    deliverables: ['Single Cover System', 'Lyric Visualizers', 'Spotify Canvas Series', 'Press Kit Portraits'],
    story:
      'A cohesive visual system across multiple releases giving each track its own atmospheric colour temperature while anchoring the series in a unified editorial typographic voice.',
  },
  {
    id: 'rushabh-ahir',
    name: 'RUSHABH AHIR',
    role: 'MUSIC VIDEO',
    description: 'Visual direction and hand-drawn narrative sequences.',
    image: imageUrls['Rushabh Ahir'],
    category: 'Artists',
    year: '2023',
    location: 'Ahmedabad, India',
    deliverables: ['Creative Direction', 'Hand-Drawn Transition Sequences', 'Poster Suite', 'Colour Grade Direction'],
    story:
      'Live-action cinematography intertwined with hand-drawn ink transitions, turning pivotal lyric moments into kinetic painted memories.',
  },
];

export const BRAND_CLIENTS: BrandClient[] = [
  {
    id: 'manam-realities',
    name: 'Manam Realities (Dubai)',
    role: 'Branding',
    image: imageUrls['Manam Realities (Dubai)'],
    category: 'Brands & Spatial',
    year: '2025',
    location: 'Dubai, UAE',
    description: 'A visual identity and architectural presentation system for a landmark residential tower.',
    deliverables: ['Brand Identity', 'Tower Crest & Wordmark', 'Launch Film', 'Experience Gallery Art'],
    story:
      'Rooted in precision geometry and restrained warm metallics, the identity positions Manam Realities as an enduring architectural landmark in Dubai’s evolving skyline.',
  },
  {
    id: 'the-bridge-mall',
    name: 'The Bridge Lifestyle Mall (Dubai)',
    role: 'Spatial Art',
    image: imageUrls['The Bridge Lifestyle Mall (Dubai)'],
    category: 'Brands & Spatial',
    year: '2025',
    location: 'Dubai, UAE',
    description: 'Art direction, facade visuals, and experiential design for a lifestyle destination.',
    deliverables: ['Spatial Art Direction', 'Facade Projection Concepts', 'Wayfinding Graphics', 'Launch Identity'],
    story:
      'Turning architectural circulation into a curated gallery journey, integrating light projections and sculptural graphic motifs across indoor and exterior facades.',
  },
  {
    id: 'baps-swaminarayan',
    name: 'BAPS Swaminarayan',
    role: 'Projection',
    image: imageUrls['BAPS Swaminarayan'],
    category: 'Cultural & Education',
    year: '2024',
    location: 'Gujarat & Global',
    description: 'Large-scale architectural projection mapping and visual art for monumental temple gatherings.',
    deliverables: ['3D Projection Mapping', 'Cultural Narrative Scripting', 'Custom Architectural Masks', 'Show Direction'],
    story:
      'Honouring sacred stonework while harnessing precision light projection, transforming monumental temple facades into living chronicles of devotion and craft.',
  },
  {
    id: 'sarangpur-temple',
    name: 'Sarangpur Temple',
    role: 'Sculpture',
    image: imageUrls['Sarangpur Temple'],
    category: 'Cultural & Education',
    year: '2024',
    location: 'Sarangpur, Gujarat',
    description: 'Ephemeral rangoli installations, sculptural works, and ceremonial facade visuals.',
    deliverables: ['Monumental Rangoli Design', 'Sculptural Commissions', 'Festival Projection Show', 'Archival Documentation'],
    story:
      'Crafted at architectural scale for tens of thousands of devotees, balancing geometric mathematical discipline with reverent handcrafted warmth.',
  },
  {
    id: 'jazzoo-pre-school',
    name: 'Jazzoo Pre School',
    role: 'Murals',
    image: imageUrls['Jazzoo Pre School'],
    category: 'Cultural & Education',
    year: '2023',
    location: 'Ahmedabad, India',
    description: 'Immersive hand-painted storytelling corridors and early-learning mural environments.',
    deliverables: ['Full Campus Mural System', 'Character Mascots', 'Classroom Graphics', 'Environmental Storytelling'],
    story:
      'Every hallway unfolds like an illustrated picture book, encouraging curiosity, tactile discovery, and warmth from a child’s first day at school.',
  },
  {
    id: 'apollo-pre-school',
    name: 'Apollo Pre School',
    role: 'Visual Identity',
    image: imageUrls['Apollo Pre School'],
    category: 'Cultural & Education',
    year: '2023',
    location: 'Ahmedabad, India',
    description: 'Brand identity, campus art, and joyful environmental graphics built for young learners.',
    deliverables: ['Brand Identity', 'Illustrated Wallscapes', 'Parent Handbook Design', 'Signage Suite'],
    story:
      'A crisp, welcoming visual system bridging educational credibility for parents with imaginative wonder for children.',
  },
  {
    id: 'coconut-motion-pictures',
    name: 'Coconut Motion Pictures',
    role: 'Film Publicity',
    image: imageUrls['Coconut Motion Pictures'],
    category: 'Film',
    year: '2024',
    location: 'Mumbai & Ahmedabad',
    description: 'Film publicity design, theatrical posters, and key art campaigns across feature releases.',
    deliverables: ['Theatrical Key Art', 'Teaser & Character Posters', 'Title Logo Design', 'Outdoor Billboard Suite'],
    story:
      'From first-look teasers to multiplex standees, crafting unmistakable silhouettes and typographic hooks that make cinema audiences stop.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'BRANDING AND VISUAL IDENTITY',
    description: 'Identities with a point of view, drawn by hand, not pulled from a template.',
    forWho: 'Musicians, brands, institutions.',
    workedWith: 'Manam Realities.',
    workTypeOption: 'Branding',
    artKey: '01',
  },
  {
    number: '02',
    title: 'FILM PUBLICITY AND VISUAL DESIGN',
    description: 'Posters and key art that carry a release.',
    forWho: 'Film studios, producers.',
    workedWith: 'Coconut Motion Pictures.',
    workTypeOption: 'Film publicity',
    artKey: '02',
  },
  {
    number: '03',
    title: 'MOTION GRAPHICS AND ANIMATION',
    description: 'Artwork that moves for screens, stages and social.',
    forWho: 'Artists, labels, brands.',
    workedWith: 'Aditya Gadhavi.',
    workTypeOption: 'Animated film or music video',
    artKey: '03',
  },
  {
    number: '04',
    title: 'FINE ART AND PAINTINGS',
    description: 'Original works and commissioned pieces.',
    forWho: 'Collectors, homes, galleries.',
    workedWith: 'Niladri Kumar.',
    workTypeOption: 'Album art',
    artKey: '04',
  },
  {
    number: '05',
    title: 'PROJECTION MAPPING AND IMMERSIVE SHOWS',
    description: 'Buildings and stages turned into living canvases.',
    forWho: 'Events, venues, launches.',
    workedWith: 'The Bridge Lifestyle Mall.',
    workTypeOption: 'Projection mapping or live show',
    artKey: '05',
  },
  {
    number: '06',
    title: 'RANGOLI AND EPHEMERAL ART',
    description: 'Large-scale temporary art made for a moment.',
    forWho: 'Festivals, weddings, brands.',
    workedWith: 'Sarangpur Temple.',
    workTypeOption: 'Something else',
    artKey: '06',
  },
  {
    number: '07',
    title: 'SCULPTURES AND WALL MURALS',
    description: 'Permanent works for homes, campuses and landmarks.',
    forWho: 'Institutions, developers, schools.',
    workedWith: 'BAPS Swaminarayan.',
    workTypeOption: 'Mural or sculpture',
    artKey: '07',
  },
];

export const BACKSTAGE_PASSES: BackstagePass[] = [
  {
    id: 'pass-01',
    code: 'KK-001',
    tag: 'PRESS',
    title: 'SPACE BETWEEN THE NOTES',
    summary:
      'The final album of Niladri Kumar and the late Ustad Zakir Hussain. Package illustrated by Kalpesh Khale. Featured in mid-day, October 2026.',
    featured: true,
    tiltDeg: -2.2,
    dropPx: 6,
    artKey: '01',
    year: '2026',
    client: 'Niladri Kumar & Ustad Zakir Hussain',
    location: 'Mumbai, India',
    disciplines: ['Album Art', 'Illustration', 'Collector Packaging'],
    challenge:
      'Honouring the final recorded collaboration between sitar maestro Niladri Kumar and the late Ustad Zakir Hussain without relying on clichéd nostalgia.',
    execution:
      'Kalpesh Khale developed hand-drawn acoustic geometry and bespoke portrait brushwork printed onto matte near-black stock with warm gold foil accents.',
    outcome:
      'Featured in mid-day (October 2026) and celebrated by classical music collectors as an heirloom physical edition.',
  },
  {
    id: 'pass-02',
    code: 'KK-002',
    tag: 'PROJECT',
    title: 'MANAM REALITIES, DUBAI',
    summary: 'A visual identity for a landmark residential tower.',
    tiltDeg: 1.8,
    dropPx: 22,
    artKey: '02',
    year: '2025',
    client: 'Manam Realities',
    location: 'Dubai, UAE',
    disciplines: ['Branding', 'Identity System', 'Launch Film'],
    challenge: 'Differentiating a luxury residential tower in Dubai’s highly competitive architectural market.',
    execution: 'Built a tactile, monolithic identity pairing bespoke geometric letterforms with hand-sketched elevation studies.',
    outcome: 'Rolled out across the Dubai sales gallery, print monographs, and international investor launches.',
  },
  {
    id: 'pass-03',
    code: 'KK-003',
    tag: 'PROJECT',
    title: 'THE BRIDGE LIFESTYLE MALL, DUBAI',
    summary: 'Art and visual design for a lifestyle destination.',
    tiltDeg: -1.4,
    dropPx: 30,
    artKey: '03',
    year: '2025',
    client: 'The Bridge Lifestyle Mall',
    location: 'Dubai, UAE',
    disciplines: ['Spatial Art', 'Projection Concepts', 'Visual Design'],
    challenge: 'Creating a cohesive visual pulse across a multi-level destination balancing retail, dining, and public culture.',
    execution: 'Designed illuminated facade concepts and interior art interventions inspired by Dubai’s evening horizon.',
    outcome: 'Established an iconic evening visual signature driving visitor dwell time and press recognition.',
  },
  {
    id: 'pass-04',
    code: 'KK-004',
    tag: 'PROJECT',
    title: 'BAPS SWAMINARAYAN',
    summary: "Large-scale artwork for one of India's most visited temple complexes.",
    tiltDeg: 2.1,
    dropPx: 32,
    artKey: '04',
    year: '2024',
    client: 'BAPS Swaminarayan Sanstha',
    location: 'Gujarat, India',
    disciplines: ['Projection Mapping', 'Cultural Art', 'Live Show'],
    challenge: 'Translating centuries of spiritual heritage into monumental live visuals across intricately carved architecture.',
    execution: 'Precision architectural mapping paired with painterly motion artwork synchronized to live orchestral narration.',
    outcome: 'Witnessed live by massive festival gatherings across Sarangpur, Gondal, Dwarka, and BAPS Samaiyo.',
  },
  {
    id: 'pass-05',
    code: 'KK-005',
    tag: 'PROJECT',
    title: 'ADITYA GADHAVI',
    summary: "An animated film and full song made for one of Gujarat's biggest voices.",
    tiltDeg: -1.9,
    dropPx: 28,
    artKey: '05',
    year: '2025',
    client: 'Aditya Gadhavi',
    location: 'Ahmedabad & Mumbai',
    disciplines: ['Animated Film', 'Music Video', 'Character Design'],
    challenge: 'Visualizing folk lyricism with global animation craft without losing regional authenticity.',
    execution: 'Directed a complete frame-by-frame animated world combining earthy painted textures with dramatic cinematic lighting.',
    outcome: 'Expanded the release into a multi-platform cultural moment spanning music video, stage visuals, and merchandise.',
  },
  {
    id: 'pass-06',
    code: 'KK-006',
    tag: 'PROJECT',
    title: 'COCONUT MOTION PICTURES',
    summary: 'Film publicity and key art for a motion picture studio.',
    tiltDeg: 1.5,
    dropPx: 20,
    artKey: '06',
    year: '2024',
    client: 'Coconut Motion Pictures',
    location: 'Mumbai & Ahmedabad',
    disciplines: ['Film Publicity', 'Key Art', 'Title Design'],
    challenge: 'Delivering theatrical poster campaigns that cut through crowded multiplex lobbies and digital feeds.',
    execution: 'Built bold, story-first compositions across releases including Wrong Side Raju, Made in China, Medal, and Bahuroopiyo.',
    outcome: 'Defined recognizable visual identities for acclaimed Gujarati and Hindi feature films.',
  },
  {
    id: 'pass-07',
    code: 'KK-007',
    tag: 'MILESTONE',
    title: 'FIRST INTERNATIONAL PROJECT',
    summary: 'The work that took Invention Studio from India to Dubai.',
    tiltDeg: -2.0,
    dropPx: 10,
    artKey: '07',
    year: '2024',
    client: 'International Commissions',
    location: 'Ahmedabad → Dubai',
    disciplines: ['Cross-Border Studio', 'Spatial Identity', 'Sculpture'],
    challenge: 'Scaling an artist-led Ahmedabad studio into international real estate, sculpture, and spatial art commissions.',
    execution: 'Established remote production pipelines with on-site creative direction in Dubai.',
    outcome: 'Opened a lasting two-country creative corridor between India and the UAE.',
  },
];

export const SCREENING_TESTIMONIALS: ScreeningTestimonial[] = [
  {
    id: 'rec-artist',
    speaker: 'RECORDING ARTIST · MUSIC INDUSTRY',
    name: 'RECORDING ARTIST',
    role: 'Music industry',
    duration: '0:42',
    durationSeconds: 42,
    progress: 36,
    quoteBefore: '“He doesn’t just design for us. He ',
    quoteHighlight: 'understands the story',
    quoteAfter: ' we are trying to tell.”',
    captionLine: 'When a song becomes a visual world, audiences remember how it made them feel.',
    thumbLabel: 'Recording Artist',
  },
  {
    id: 'film-prod',
    speaker: 'FILM PRODUCER · MOTION PICTURES',
    name: 'FILM PRODUCER',
    role: 'Motion pictures',
    duration: '0:58',
    durationSeconds: 58,
    progress: 48,
    quoteBefore: '“Every poster and frame had ',
    quoteHighlight: 'an unmistakable hand-drawn soul',
    quoteAfter: ' that made audiences stop.”',
    captionLine: 'Long before the trailer plays, the key art carries the emotional weight of the film.',
    thumbLabel: 'Film Producer',
  },
  {
    id: 'dubai-dev',
    speaker: 'REAL ESTATE DEVELOPER IN DUBAI · ARCHITECTURE',
    name: 'REAL ESTATE DEVELOPER IN DUBAI',
    role: 'Landmark residential development',
    duration: '1:14',
    durationSeconds: 74,
    progress: 62,
    quoteBefore: '“KK gave our tower ',
    quoteHighlight: 'a visual identity',
    quoteAfter: ' that felt rooted, monumental and timeless.”',
    captionLine: 'From architectural crests to launch cinema, every detail held together with conviction.',
    thumbLabel: 'Real Estate Developer in Dubai',
  },
  {
    id: 'temple-trust',
    speaker: 'TEMPLE TRUST REPRESENTATIVE · CULTURAL HERITAGE',
    name: 'TEMPLE TRUST REPRESENTATIVE',
    role: 'Cultural & temple architecture',
    duration: '0:49',
    durationSeconds: 49,
    progress: 41,
    quoteBefore: '“The scale and devotion in his murals ',
    quoteHighlight: 'moved thousands of visitors',
    quoteAfter: ' from day one.”',
    captionLine: 'Sacred architecture demands respect first, and technology second. KK always understood that.',
    thumbLabel: 'Temple Trust Representative',
  },
  {
    id: 'school-founder',
    speaker: 'SCHOOL FOUNDER · EDUCATION',
    name: 'SCHOOL FOUNDER',
    role: 'Early learning & campus design',
    duration: '1:05',
    durationSeconds: 65,
    progress: 55,
    quoteBefore: '“He turned our corridors into ',
    quoteHighlight: 'living storybooks',
    quoteAfter: ' children never want to leave.”',
    captionLine: 'Every wall became an invitation for curiosity rather than empty painted concrete.',
    thumbLabel: 'School Founder',
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    era: 'AGE 12',
    title: 'The film industry at twelve.',
    description:
      "He charged into the heart of Mumbai's film industry as a boy, learning to build dream worlds as an art director's assistant.",
    align: 'left',
    iconKey: '01',
  },
  {
    era: 'AHMEDABAD',
    title: 'Teaching an army of artists.',
    description:
      'A decade of mentorship in pre-production and teaching. Over 3,000 students now carry his artistic DNA.',
    align: 'right',
    iconKey: '02',
  },
  {
    era: '2017',
    title: 'Innvention Studio is born.',
    description:
      'After two decades of wearing every hat, from assistant to Creative Head, he founded a studio where the owners are the creators.',
    align: 'left',
    iconKey: '03',
  },
  {
    era: 'TODAY',
    title: 'Temples, stages and international sculpture.',
    description:
      'Film publicity, projection mapping on sacred monuments, concert visuals for the biggest names in music, and metal sculptures in Dubai.',
    align: 'right',
    iconKey: '04',
  },
];

export const END_CREDITS = [
  { role: 'ART DIRECTION AND VISUAL DESIGN', names: 'KALPESH KHALE' },
  { role: 'PROJECTION MAPPING', names: 'SARANGPUR · GONDAL · DWARKA · BAPS SAMAIYO' },
  { role: 'FILM PUBLICITY', names: 'WRONG SIDE RAJU · MADE IN CHINA · MEDAL · BAHUROOPIYO' },
  { role: 'CONCERT AND MUSIC VISUALS', names: 'ADITYA GADHAVI · BHUMIK SHAH · ARIJIT SINGH · RAAG MEHTA' },
  { role: 'SCULPTURE AND MURALS', names: 'DUBAI · AHMEDABAD' },
];

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'reel-1',
    timecode: '00:00 – 00:24',
    title: 'Space Between The Notes',
    subtitle: 'Hand-illustrated collector album packaging & editorial art direction',
    client: 'Niladri Kumar & Ustad Zakir Hussain',
    discipline: 'Album Art & Illustration',
    image: imageUrls['Niladri Kumar'],
  },
  {
    id: 'reel-2',
    timecode: '00:24 – 00:52',
    title: 'Arena Live Atmospheres',
    subtitle: 'Bespoke stage LED projection visuals designed to breathe with live music',
    client: 'Arijit Singh',
    discipline: 'Live Concert Projection',
    image: imageUrls['Arijit Singh'],
  },
  {
    id: 'reel-3',
    timecode: '00:52 – 01:18',
    title: 'Sacred Architecture in Light',
    subtitle: 'Monumental 3D projection mapping across historic temple facades',
    client: 'BAPS Swaminarayan & Sarangpur Temple',
    discipline: 'Projection Mapping',
    image: imageUrls['BAPS Swaminarayan'],
  },
  {
    id: 'reel-4',
    timecode: '01:18 – 01:44',
    title: 'India to Dubai',
    subtitle: 'Landmark tower identities, spatial graphics, and metal sculpture',
    client: 'Manam Realities & The Bridge Mall',
    discipline: 'Branding & Spatial Art',
    image: imageUrls['Manam Realities (Dubai)'],
  },
  {
    id: 'reel-5',
    timecode: '01:44 – 02:10',
    title: 'Cinema Key Art & Publicity',
    subtitle: 'Theatrical poster campaigns and distinctive title design',
    client: 'Coconut Motion Pictures',
    discipline: 'Film Publicity',
    image: imageUrls['Coconut Motion Pictures'],
  },
];

export const WORK_TYPE_OPTIONS = [
  'Album art',
  'Film publicity',
  'Branding',
  'Projection mapping or live show',
  'Mural or sculpture',
  'Animated film or music video',
  'Something else',
];

export const BUDGET_OPTIONS = [
  'Under INR 5L / $6,000',
  'INR 5L – 15L / $6,000 – $18,000',
  'INR 15L – 35L / $18,000 – $42,000',
  'INR 35L+ / $42,000+',
  'Let’s discuss scope first',
];
