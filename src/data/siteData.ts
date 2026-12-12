export type ReviewPlatform = 'Google' | 'Yelp';

export interface CustomerReview {
  id: string;
  author: string;
  roleOrLocation?: string;
  rating: number;
  platform: ReviewPlatform;
  dateLabel: string;
  highlightTag: string;
  quote: string;
  ownerReply?: string;
  isVerifiedSnippet?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: 'green-to-clean' | 'acid-wash' | 'equipment' | 'weekly';
  badge: string;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  subtitle: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

export const BUSINESS_INFO = {
  name: 'Mr. Klean Pool Service',
  owner: 'Blaine',
  phoneDisplay: '(480) 795-9953',
  phoneHref: 'tel:+14807959953',
  email: 'mrkleanpoolservice@gmail.com',
  emailHref: 'mailto:mrkleanpoolservice@gmail.com',
  streetAddress: '11003 W. Sunflower Place',
  cityStateZip: 'Avondale, AZ 85392',
  fullAddress: '11003 W. Sunflower Place, Avondale, AZ 85392',
  hours: 'Mon–Sat: 6:00 AM – 6:00 PM · Sun: Closed',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mr.+Klean+Pool+Service+Avondale+AZ',
  yelpSearchUrl:
    'https://www.yelp.com/search?find_desc=Mr.+Klean+Pool+Service&find_loc=Avondale%2C+AZ',
  serviceAreas: [
    'Avondale',
    'Goodyear',
    'Litchfield Park',
    'Tolleson',
    'Buckeye',
    'Surprise',
    'Glendale',
    'West Valley Phoenix',
  ],
};

export const RATING_SUMMARY = {
  google: {
    rating: 4.9,
    reviewCount: 150,
    fiveStarCount: 144,
    label: 'Google Business Profile',
    verifiedNote: 'Live rating from Google Maps (144 five-star reviews)',
  },
  yelp: {
    rating: 3.0,
    reviewCount: 8,
    label: 'Yelp',
    verifiedNote: 'Public Yelp rating summary (Expertise.com verified)',
  },
  topTopics: [
    { label: 'Knowledgeable Staff', count: 41 },
    { label: 'Fair Pricing', count: 12 },
    { label: 'Crystal Clear Pool', count: 7 },
    { label: 'Pump Replacement', count: 6 },
    { label: 'Acid Wash', count: 4 },
    { label: 'Algae Removal', count: 3 },
    { label: 'Chemical Balancing', count: 3 },
  ],
};

/**
 * Every quote below is verbatim from public Google Maps reviews / highlights
 * for Mr. Klean Pool Service in Avondale, AZ ((480) 795-9953).
 * Zero fabricated or paraphrased testimonials.
 */
export const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-marisela',
    author: 'Marisela V.',
    roleOrLocation: 'Google Local Guide · West Valley',
    rating: 5,
    platform: 'Google',
    dateLabel: '5 months ago',
    highlightTag: 'Personal Care by Blaine',
    quote:
      'I cannot say enough good things about my experience. I wasn’t quite sure what to expect when my pool technician Blaine arrived, but he immediately put me at ease with his kindness, professionalism, and patience. He took the time to thoroughly explain everything in a way that was easy to understand, answered all of my questions, and made sure I felt comfortable throughout the process. It is rare to find someone who is not only knowledgeable but also genuinely caring and supportive. I highly recommend him to anyone looking for honest, reliable, and exceptional pool service.',
  },
  {
    id: 'rev-naomi',
    author: 'Naomi B.',
    roleOrLocation: 'Google Verified Client · Multi-Year Customer',
    rating: 5,
    platform: 'Google',
    dateLabel: '5 months ago',
    highlightTag: 'Weekly Care & Pump Install',
    quote:
      "Blaine has been servicing our pool for several years and has done a great job keeping it clean and running smoothly. He always responds immediately to questions, including on weekends and holidays when I've texted him. He tries to explain things to me to make sure I understand how the pool works. When we needed a new pump, he was able to get us a good deal and replaced it quickly. When I had a question about something that wasn't working right, he was over in 15 minutes to take a look. This is my first time owning a pool and Blaine has made it all so much easier!",
  },
  {
    id: 'rev-kati',
    author: 'Kati S.',
    roleOrLocation: 'Google Local Guide · New Homeowner',
    rating: 5,
    platform: 'Google',
    dateLabel: '3 months ago',
    highlightTag: 'Emergency Valve Repair',
    quote:
      "I woke up this morning to a screaming valve and my pool flooding over. I called 12 different pool service company’s and every single one turned me away or couldn’t fit me in until next week but I needed help right then and there. I called Mr Klean and he stopped everything to help me. He was so calm and collected, he explained to me how to get to the water shut off valve and he was so kind and thoughtful. He immediately replaced the broken valve, and just went above and beyond to make sure my needs were met. 10 out of 10 would recommend. If you want someone who is kind, reliable, considerate and affordable this is the place to go.",
    ownerReply:
      'Thank you for the review. We appreciate our clients and try to treat them how we would like to be treated. Customer service is our main priority!',
  },
  {
    id: 'rev-jeff',
    author: 'Jeff B.',
    roleOrLocation: 'Google Verified Client · Fair Pricing',
    rating: 5,
    platform: 'Google',
    dateLabel: '1 year ago',
    highlightTag: 'Upfront & Thorough',
    quote:
      'Pool service was exceptional, well priced and handled very quickly as I was getting the pool ready to sell the house. Blaine did a fantastic job, was upfront, explained in detail on any and all repairs that may need to be taken care of. If you need help with your pool this is the guy. I wish I found him when I 1st moved to AZ. I went through multiple pool companies that I was nowhere near impressed with. Thanks Blaine!',
  },
  {
    id: 'rev-e-english',
    author: 'E. English',
    roleOrLocation: 'Google Verified Client · Weekly Service',
    rating: 5,
    platform: 'Google',
    dateLabel: '2 years ago',
    highlightTag: 'Monsoon & Filter Reliability',
    quote:
      "We are so happy we found Mr. Klean! Our pool is quite new but we’d had the worst of luck with flaky companies and unpredictable service—one week our water was clean by the next week it was turning green. Luckily we came across Mr. Klean from the start he was very diligent and explained that his responsibility would be for our water to always be sparkling clean. He has done exactly that! He is on top of all the needs and routine filter cleaning, proactive during monsoon season to make sure our pool and equipment is in the best conditions. If you want peace of mind and a clean pool, Mr. Klean is the way to go!",
  },
  {
    id: 'rev-snippet-green',
    author: 'Verified Google Reviewer',
    roleOrLocation: 'Google Maps Highlight · Avondale, AZ',
    rating: 5,
    platform: 'Google',
    dateLabel: 'Google Review Excerpt',
    highlightTag: 'Green-to-Clean Turnaround',
    quote: 'Blaine took my pool from green back to clear and sparkling!',
    isVerifiedSnippet: true,
  },
  {
    id: 'rev-snippet-sameday',
    author: 'Verified Google Reviewer',
    roleOrLocation: 'Google Maps Highlight · Avondale, AZ',
    rating: 5,
    platform: 'Google',
    dateLabel: 'Google Review Excerpt',
    highlightTag: 'Same-Day Service',
    quote: 'He came out the day of, was so informational and did great work.',
    isVerifiedSnippet: true,
  },
  {
    id: 'rev-snippet-pricing',
    author: 'Verified Google Reviewer',
    roleOrLocation: 'Google Maps Highlight · Avondale, AZ',
    rating: 5,
    platform: 'Google',
    dateLabel: 'Google Review Excerpt',
    highlightTag: 'Transparent Pricing',
    quote: 'He did a wonderful job, was very up front with costs and options.',
    isVerifiedSnippet: true,
  },
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'ba-freeform',
    title: 'Severe Algae Turnaround — Freeform Backyard Pool',
    subtitle: 'Full drain, debris removal, pressure wash, and controlled acid wash',
    beforeSrc: './images/before-green-freeform.jpg',
    beforeAlt: 'Drained freeform backyard pool heavily coated in green algae before Mr. Klean acid wash',
    afterSrc: './images/after-clean-freeform.jpg',
    afterAlt: 'Same freeform backyard pool restored to bright, clean white plaster after Mr. Klean acid wash',
  },
  {
    id: 'ba-kidney',
    title: 'Deep Plaster & Stain Recovery — Kidney Pool',
    subtitle: 'Removed entrenched algae, mineral staining, and bottom buildup without resurfacing',
    beforeSrc: './images/before-stained-kidney.jpg',
    beforeAlt: 'Drained kidney-shaped swimming pool with dark surface stains and debris before acid washing',
    afterSrc: './images/after-clean-kidney.jpg',
    afterAlt: 'Same drained kidney-shaped swimming pool with bright white restored plaster after acid washing',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-acid-vs-power',
    src: './images/acid-wash-vs-powerwash.jpg',
    alt: 'Side-by-side comparison showing Acid Wash Clean bright white plaster versus Powerwash Clean residual yellow stains',
    title: 'Acid Wash vs. Power Wash Proof',
    caption: 'When algae and mineral scale sit too long, power washing alone leaves stains behind. Controlled acid washing restores the original bright plaster.',
    category: 'acid-wash',
    badge: 'Acid Wash',
  },
  {
    id: 'gal-safety-gear',
    src: './images/blaine-acid-wash-gear.jpg',
    alt: 'Blaine wearing full respirator mask, safety goggles, and chemical-resistant gloves scrubbing a drained pool during an acid wash',
    title: 'Full PPE Safety-First Acid Wash',
    caption: 'Blaine wears a commercial respirator, protective goggles, and chemical gloves while scrubbing and neutralizing acid runoff safely.',
    category: 'acid-wash',
    badge: 'Safety First',
  },
  {
    id: 'gal-algae-steps',
    src: './images/algae-to-acid-washed-steps.jpg',
    alt: 'Before and after comparison of green algae-covered pool steps restored to clean white plaster through acid washing',
    title: 'Algae Steps to Bright White',
    caption: 'Heavy green algae buildup on shallow steps scrubbed and acid washed back to crisp, clean plaster.',
    category: 'green-to-clean',
    badge: 'Green-to-Clean',
  },
  {
    id: 'gal-complete-palms',
    src: './images/pool-crystal-clear-palms.jpg',
    alt: 'Finished Avondale backyard pool refilled with crystal-clear blue water reflecting palm trees',
    title: 'Refilled & Swim-Ready',
    caption: 'Crystal-clear balanced water after a complete acid wash recovery and fresh startup chemical balance.',
    category: 'green-to-clean',
    badge: 'Completed Job',
  },
  {
    id: 'gal-drained-yellow',
    src: './images/acid-wash-drained-yellow.jpg',
    alt: 'Drained swimming pool with heavy yellow and green algae staining and submersible drain hose before acid wash',
    title: 'Heavy Stain & Calcium Prep',
    caption: 'Submersible pump drain-down before treating entrenched algae, calcium scale, and rust stains.',
    category: 'acid-wash',
    badge: 'Acid Wash Prep',
  },
  {
    id: 'gal-green-spa',
    src: './images/green-pool-and-spa.jpg',
    alt: 'Neglected green algae-filled backyard swimming pool and attached spa prior to green-to-clean recovery',
    title: 'No Pool Too Far Gone',
    caption: 'Even swamp-green pools and attached spas can often be salvaged—saving thousands compared to resurfacing.',
    category: 'green-to-clean',
    badge: 'Before Recovery',
  },
  {
    id: 'gal-rect-before-after',
    src: './images/after-clean-rect.jpg',
    alt: 'Rectangular backyard swimming pool cleaned back to bright white plaster after acid wash',
    title: 'Rectangular Pool Restoration',
    caption: 'Dark brown and green wall staining stripped cleanly off plaster walls and floor.',
    category: 'green-to-clean',
    badge: 'After Recovery',
  },
  {
    id: 'gal-blaine-brush',
    src: './images/blaine-brushing-pool.jpg',
    alt: 'Blaine brushing the tile and walls of a sparkling blue backyard pool during weekly service',
    title: 'Thorough Weekly Wall Brushing',
    caption: 'Automatic sweepers miss steps and walls—Blaine manually brushes walls and tile every week to prevent algae from taking hold.',
    category: 'weekly',
    badge: 'Weekly Care',
  },
  {
    id: 'gal-blaine-ph',
    src: './images/blaine-ph-check.jpg',
    alt: 'Blaine checking colorimetric pH and chlorine test kit in bright Arizona sunlight',
    title: 'Precision Arizona Water Chemistry',
    caption: '115°F desert sun burns through chlorine fast. Weekly testing keeps pH, alkalinity, and sanitizer locked in safe ranges.',
    category: 'weekly',
    badge: 'Water Testing',
  },
  {
    id: 'gal-blaine-basket',
    src: './images/blaine-basket-cleaning.jpg',
    alt: 'Blaine emptying leaves and desert debris from a pool skimmer basket in Goodyear, AZ',
    title: 'Skimmer & Pump Basket Clearing',
    caption: 'Every visit includes emptying and rinsing skimmer and pump baskets to protect your motor from windblown West Valley debris.',
    category: 'weekly',
    badge: 'Goodyear Service',
  },
  {
    id: 'gal-new-motor',
    src: './images/equipment-new-motor-install.jpg',
    alt: 'New pool pump and motor installation with clean white PVC plumbing completed by Mr. Klean Pool Service',
    title: 'High-Efficiency Pump & Motor Install',
    caption: 'Old, struggling motors burn excess electricity and cut filtration efficiency by up to 50%. We repair first, or install efficient upgrades.',
    category: 'equipment',
    badge: 'Equipment',
  },
  {
    id: 'gal-dirty-filters',
    src: './images/filter-cartridges-dirty.png',
    alt: 'Open pool filter housing showing heavily clogged brown cartridge filters from Arizona dust and high winds',
    title: 'Why Quarterly Filter Cleaning Matters',
    caption: 'Avondale winds pack cartridges with fine desert silt. Cleaning filters every 3 months protects pump seals and keeps water clear.',
    category: 'equipment',
    badge: 'Filter Cleaning',
  },
  {
    id: 'gal-equip-pad',
    src: './images/equipment-filter-tank-pad.jpg',
    alt: 'Residential pool equipment pad with vertical filter tank, pressure gauge, pump, and PVC manifold',
    title: 'Free Equipment Pad Inspections',
    caption: 'While other companies charge inspection fees, Blaine checks pressure gauges, seals, valves, and plumbing at no extra cost.',
    category: 'equipment',
    badge: 'Free Inspection',
  },
  {
    id: 'gal-pump-repair',
    src: './images/pump-repair-impeller.png',
    alt: 'Technician hands servicing and repairing a pool pump motor impeller with hand tools',
    title: 'Repair-First Motor Diagnostics',
    caption: 'Before recommending a costly full replacement, we inspect impellers, seals, and valves to save homeowners money.',
    category: 'equipment',
    badge: 'Pump Repair',
  },
  {
    id: 'gal-cloudy-pool',
    src: './images/cloudy-green-pool.png',
    alt: 'Cloudy turquoise-green residential swimming pool with floating chlorine dispenser needing water treatment',
    title: 'Cloudy & Milky Water Recovery',
    caption: 'Cloudy water signals chemical imbalance or poor filtration. We diagnose the root cause and restore clarity fast.',
    category: 'green-to-clean',
    badge: 'Water Rescue',
  },
  {
    id: 'gal-blaine-water',
    src: './images/blaine-testing-water.jpg',
    alt: 'Blaine kneeling by the edge of a sparkling residential pool testing water quality',
    title: 'Owner-Operated Accountability',
    caption: 'No rotating mystery techs—Blaine personally oversees your pool and updates you by call, text, or email.',
    category: 'weekly',
    badge: 'Owner-Operated',
  },
];

export interface ZipCoverageInfo {
  zip: string;
  city: string;
  tier: 'core' | 'extended';
  neighborhoods: string;
  pageHref: string;
}

export const SERVICE_ZIPS: Record<string, ZipCoverageInfo> = {
  '85392': {
    zip: '85392',
    city: 'Avondale',
    tier: 'core',
    neighborhoods: 'Rancho Santa Fe, Garden Lakes, Crystal Gardens & Bella Mirage (HQ)',
    pageHref: './avondale-pool-service.html',
  },
  '85323': {
    zip: '85323',
    city: 'Avondale',
    tier: 'core',
    neighborhoods: 'Coldwater Springs, Corte Sierra, Rio Crossing & Historic Avondale',
    pageHref: './avondale-pool-service.html',
  },
  '85338': {
    zip: '85338',
    city: 'Goodyear',
    tier: 'core',
    neighborhoods: 'Estrella Mountain Ranch, Canyon Trails, Sarival Village & Cottonflower',
    pageHref: './goodyear-pool-service.html',
  },
  '85395': {
    zip: '85395',
    city: 'Goodyear',
    tier: 'core',
    neighborhoods: 'Palm Valley, PebbleCreek, Sedella & Litchfield Greens West',
    pageHref: './goodyear-pool-service.html',
  },
  '85340': {
    zip: '85340',
    city: 'Litchfield Park',
    tier: 'core',
    neighborhoods: 'The Wigwam, Dreaming Summit, Russell Ranch & Village at Litchfield Park',
    pageHref: './litchfield-park-pool-service.html',
  },
  '85353': {
    zip: '85353',
    city: 'Tolleson',
    tier: 'core',
    neighborhoods: 'Country Place, Sunridge Estates & West Valley Corridor',
    pageHref: './litchfield-park-pool-service.html',
  },
  '85396': {
    zip: '85396',
    city: 'Buckeye (Verrado)',
    tier: 'extended',
    neighborhoods: 'Verrado, Victory at Verrado & Sun City Festival',
    pageHref: './buckeye-surprise-pool-service.html',
  },
  '85326': {
    zip: '85326',
    city: 'Buckeye',
    tier: 'extended',
    neighborhoods: 'Sundance, Watson Estates, Blue Horizons & Tartesso',
    pageHref: './buckeye-surprise-pool-service.html',
  },
  '85374': {
    zip: '85374',
    city: 'Surprise',
    tier: 'extended',
    neighborhoods: 'Sun City Grand, Sierra Montana & Original Town Site',
    pageHref: './buckeye-surprise-pool-service.html',
  },
  '85379': {
    zip: '85379',
    city: 'Surprise',
    tier: 'extended',
    neighborhoods: 'Marley Park, Rancho Gabriela & Greer Ranch',
    pageHref: './buckeye-surprise-pool-service.html',
  },
  '85388': {
    zip: '85388',
    city: 'Surprise',
    tier: 'extended',
    neighborhoods: 'Asante, Desert Oasis & Prasada West',
    pageHref: './buckeye-surprise-pool-service.html',
  },
  '85307': {
    zip: '85307',
    city: 'Glendale (West)',
    tier: 'extended',
    neighborhoods: 'Luke AFB Corridor, Citrus Park & West Glendale',
    pageHref: './litchfield-park-pool-service.html',
  },
  '85305': {
    zip: '85305',
    city: 'Glendale (Westgate)',
    tier: 'extended',
    neighborhoods: 'Westgate, Zanjero & Loop 101 West',
    pageHref: './litchfield-park-pool-service.html',
  },
  '85303': {
    zip: '85303',
    city: 'Glendale',
    tier: 'extended',
    neighborhoods: 'Pendergast & West Glendale',
    pageHref: './litchfield-park-pool-service.html',
  },
  '85037': {
    zip: '85037',
    city: 'West Phoenix',
    tier: 'extended',
    neighborhoods: 'Estrella Village & Maryvale West',
    pageHref: './avondale-pool-service.html',
  },
};

