export interface Treatment {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  durationPlaceholder: string;
  pricePlaceholder: string;
  image: string;
  imageAlt: string;
}

export interface WellnessPackage {
  id: string;
  name: string;
  audience: string;
  description: string;
  inclusions: string[];
  durationPlaceholder: string;
  pricePlaceholder: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Luxury Massage Rooms"
    | "Spa Interiors"
    | "Treatment Experiences"
    | "Relaxation Lounge"
    | "Reception Area";
  image: string;
  alt: string;
  spanClass: string;
}

export interface TestimonialPlaceholder {
  id: string;
  quotePlaceholder: string;
  guestPlaceholder: string;
  treatmentPlaceholder: string;
}

export const SITE_CONFIG = {
  brandName: "Spa Kingdom",
  brandShort: "SPA KINGDOM",
  brandSub: "WELLNESS SANCTUARY",
  copyrightYear: 2026,
  tagline: "Premium Luxury Spa & Wellness Sanctuary",
  description:
    "Experience exceptional spa therapies, personalised wellness treatments and a peaceful sanctuary designed to restore your mind, body and soul.",
  contact: {
    phonePlaceholder: "+91 80707 03000",
    emailPlaceholder: "[Concierge Email Placeholder]",
    addressPlaceholder:
      "Spa Kingdom, 1706, Link Rd, opposite Preet Palace, Model Town, Ludhiana, Punjab 141002",
    hoursPlaceholder: "[Daily Business Hours Placeholder]",
    /**
     * Leave empty to open WhatsApp with a pre-filled message for recipient selection,
     * or set digits-only international number (e.g. "9198XXXXXXXX") once verified.
     */
    whatsappNumber: "918070703000",
  },
  social: {
    instagramHref: "#contact",
    facebookHref: "#contact",
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Treatments", href: "#treatments" },
    { label: "Wellness Packages", href: "#packages" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
};

export const TREATMENTS: Treatment[] = [
  {
    id: "swedish-massage",
    slug: "swedish-massage",
    name: "Swedish Massage",
    subtitle: "Classic Restorative Flow",
    shortDescription:
      "Long, rhythmic strokes and gentle kneading designed to ease everyday tension, encourage circulation, and quiet a busy mind.",
    fullDescription:
      "Our signature Swedish Massage uses calibrated, flowing effleurage and gentle petrissage techniques with warm botanical oils to melt away surface stress. Ideal for guests seeking deeply restorative calm and effortless muscular release.",
    focusAreas: [
      "Full-body rhythmic relaxation",
      "Gentle circulation & tension relief",
      "Warm aromatic botanical oil blend",
    ],
    durationPlaceholder: "Duration: [60 / 90 Mins Placeholder]",
    pricePlaceholder: "Rate: [Pricing Placeholder]",
    image: "/images/treatment-swedish.jpg",
    imageAlt:
      "Serene Swedish massage suite with warm ivory linens, rolled champagne towels, and botanical oil bottle",
  },
  {
    id: "deep-tissue-massage",
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    subtitle: "Targeted Structural Relief",
    shortDescription:
      "Focused, slow-paced pressure targeting deeper muscle layers and fascia to release persistent knots, stiffness, and physical fatigue.",
    fullDescription:
      "Crafted for guests carrying chronic muscular tightness or athletic strain, our Deep Tissue Massage applies deliberate, anatomical pressure across fatigued muscle groups, restoring mobility and lasting structural ease.",
    focusAreas: [
      "Concentrated myofascial & trigger-point work",
      "Neck, shoulder & lower-back tension release",
      "Tailored pressure calibrated to your comfort",
    ],
    durationPlaceholder: "Duration: [60 / 90 Mins Placeholder]",
    pricePlaceholder: "Rate: [Pricing Placeholder]",
    image: "/images/treatment-deep-tissue.jpg",
    imageAlt:
      "Architectural deep tissue treatment suite with dark stone plinth, linen bolsters, and herbal compress",
  },
  {
    id: "aromatherapy",
    slug: "aromatherapy",
    name: "Aromatherapy",
    subtitle: "Botanical Sensory Equilibrium",
    shortDescription:
      "Bespoke essential oil blends paired with soothing therapeutic touch to harmonize emotional balance, breathing, and deep rest.",
    fullDescription:
      "Beginning with an individual scent consultation, your therapist selects pure plant essences tailored to your desired state—whether grounding stillness, uplifting clarity, or tranquil sleep—infused into slow, enveloping bodywork.",
    focusAreas: [
      "Personalised botanical essential oil pairing",
      "Slow nervous-system calming strokes",
      "Olfactory & respiratory relaxation ritual",
    ],
    durationPlaceholder: "Duration: [60 / 90 Mins Placeholder]",
    pricePlaceholder: "Rate: [Pricing Placeholder]",
    image: "/images/treatment-aromatherapy.jpg",
    imageAlt:
      "Luxury spa aromatherapy bottles with brushed rose gold caps, eucalyptus stems, and candlelight",
  },
  {
    id: "hot-stone-therapy",
    slug: "hot-stone-therapy",
    name: "Hot Stone Therapy",
    subtitle: "Thermal Basalt Grounding",
    shortDescription:
      "Smooth, heated volcanic basalt stones glide along energy pathways, radiating gentle warmth deep into stiff muscles.",
    fullDescription:
      "The grounding weight and sustained warmth of hand-shaped basalt stones soften tight muscle fibres before deeper therapeutic strokes begin, inviting profound stillness and thermal comfort from head to toe.",
    focusAreas: [
      "Hand-selected heated smooth basalt stones",
      "Deep thermal muscle softening",
      "Grounding full-body restorative pace",
    ],
    durationPlaceholder: "Duration: [75 / 90 Mins Placeholder]",
    pricePlaceholder: "Rate: [Pricing Placeholder]",
    image: "/images/treatment-hot-stone.jpg",
    imageAlt:
      "Smooth dark basalt hot stones arranged on warm ivory linen beside candlelight and rose gold tray",
  },
  {
    id: "couple-spa-experience",
    slug: "couple-spa-experience",
    name: "Couple Spa Experience",
    subtitle: "Private Dual Sanctuary",
    shortDescription:
      "A shared private suite ritual featuring side-by-side bespoke therapies and quiet unhurried moments in serene privacy.",
    fullDescription:
      "Designed for partners, friends, or loved ones seeking restorative time together, our private Couple Spa Suite pairs synchronised individualised massages with tranquil lounge repose and warm herbal infusions.",
    focusAreas: [
      "Private candlelit dual treatment suite",
      "Synchronised choice of signature massage",
      "Unhurried post-treatment relaxation time",
    ],
    durationPlaceholder: "Duration: [90 / 120 Mins Placeholder]",
    pricePlaceholder: "Rate: [Pricing Placeholder]",
    image: "/images/treatment-couple.jpg",
    imageAlt:
      "Private candlelit couples spa suite with side-by-side massage beds in warm ivory and champagne linens",
  },
  {
    id: "luxury-facial-treatments",
    slug: "luxury-facial-treatments",
    name: "Luxury Facial Treatments",
    subtitle: "Luminous Skin Renewal",
    shortDescription:
      "Customised clinical-botanical facial care combining gentle sculpting massage, deep hydration, and refined skin luminosity.",
    fullDescription:
      "Tailored for both men's and women's skin profiles, our Luxury Facial Treatments blend soothing lymphatic facial sculpting, restorative botanical actives, and warm steamed compresses to leave skin balanced, hydrated, and radiant.",
    focusAreas: [
      "Skin-profile assessment for men & women",
      "Sculpting facial & neck massage",
      "Hydrating botanical mask & warm towel ritual",
    ],
    durationPlaceholder: "Duration: [60 / 75 Mins Placeholder]",
    pricePlaceholder: "Rate: [Pricing Placeholder]",
    image: "/images/treatment-facial.jpg",
    imageAlt:
      "Refined luxury facial suite with sculpting tools, steamed towels, and ceramic bowls on travertine",
  },
];

export const WELLNESS_PACKAGES: WellnessPackage[] = [
  {
    id: "serene-renewal",
    name: "The Serene Renewal Ritual",
    audience: "Individual Half-Day Escape",
    description:
      "A unhurried restorative sequence pairing full-body therapeutic bodywork with skin illumination and quiet lounge tea service.",
    inclusions: [
      "Choice of Swedish or Aromatherapy Massage",
      "Express Luxury Facial Renewal",
      "Relaxation Lounge Herbal Infusion",
    ],
    durationPlaceholder: "Duration: [120 Mins Placeholder]",
    pricePlaceholder: "Package Rate: [Pricing Placeholder]",
  },
  {
    id: "midnight-sanctuary",
    name: "The Midnight Sanctuary Immersion",
    audience: "Deep Recovery & Thermal Ritual",
    description:
      "Formulated for deep physical restoration, combining thermal stone comfort with concentrated structural release.",
    inclusions: [
      "Hot Stone & Deep Tissue Fusion",
      "Scalp & Foot Acupressure Ritual",
      "Private Sanctuary Quiet Time",
    ],
    durationPlaceholder: "Duration: [150 Mins Placeholder]",
    pricePlaceholder: "Package Rate: [Pricing Placeholder]",
  },
  {
    id: "duet-harmony",
    name: "The Duet Harmony Retreat",
    audience: "Private Experience for Two",
    description:
      "An intimate shared sanctuary ritual designed for two guests in our private suites, tailored to each individual preference.",
    inclusions: [
      "Private Couple Suite Access",
      "Synchronised Custom Massages",
      "Refined Facial & Lounge Refreshments",
    ],
    durationPlaceholder: "Duration: [150 Mins Placeholder]",
    pricePlaceholder: "Package Rate: [Pricing Placeholder]",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "therapists",
    title: "Experienced Therapists",
    description:
      "Attentive, trained spa professionals dedicated to thoughtful technique, gentle care, and consistent hospitality.",
    iconName: "therapists" as const,
  },
  {
    id: "ambience",
    title: "Premium Spa Ambience",
    description:
      "Architectural stone textures, hushed acoustics, warm candlelight, and tranquil suites designed for complete sensory calm.",
    iconName: "ambience" as const,
  },
  {
    id: "personalised",
    title: "Personalised Wellness",
    description:
      "Every therapy is adapted around your preferred pressure, aromatic profile, and restorative goals for both men and women.",
    iconName: "personalised" as const,
  },
  {
    id: "hygiene",
    title: "Hygiene & Comfort",
    description:
      "Crisp, fresh linens, sanitised suites between every session, and uncompromising attention to cleanliness and guest comfort.",
    iconName: "hygiene" as const,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-massage-room",
    title: "Private Treatment Suites",
    category: "Luxury Massage Rooms",
    image: "/images/gallery-massage-room.jpg",
    alt: "Private luxury massage room with travertine walls, fluted navy wood, and ivory linens",
    spanClass: "md:col-span-7 md:row-span-2",
  },
  {
    id: "gal-reception",
    title: "The Arrival Sanctuary",
    category: "Reception Area",
    image: "/images/gallery-reception.jpg",
    alt: "Serene luxury spa reception area with fluted midnight blue desk and rose gold trim",
    spanClass: "md:col-span-5 md:row-span-1",
  },
  {
    id: "gal-lounge",
    title: "Quiet Repose Lounge",
    category: "Relaxation Lounge",
    image: "/images/gallery-lounge.jpg",
    alt: "Spa relaxation lounge with plush ivory daybeds, champagne throws, and tea service",
    spanClass: "md:col-span-5 md:row-span-1",
  },
  {
    id: "gal-interiors",
    title: "Reflection & Stillness",
    category: "Spa Interiors",
    image: "/images/about-sanctuary.jpg",
    alt: "Spa interior reflection pool framed by travertine stone and midnight blue walls",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "gal-ritual",
    title: "Thermal Stone Rituals",
    category: "Treatment Experiences",
    image: "/images/signature-thermal.jpg",
    alt: "Candlelit thermal spa sanctuary with dark slate bath and champagne linen towels",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "gal-botanical",
    title: "Botanical Apothecary",
    category: "Treatment Experiences",
    image: "/images/treatment-aromatherapy.jpg",
    alt: "Aromatherapy botanical oils in frosted glass bottles with brushed rose gold accents",
    spanClass: "md:col-span-4 md:row-span-1",
  },
];

export const TESTIMONIALS: TestimonialPlaceholder[] = [
  {
    id: "review-1",
    quotePlaceholder:
      "\"[Verified Guest Testimonial Placeholder — Share an authentic reflection on the tranquil ambience, attentive consultation, and restorative treatment experience at Spa Kingdom.]\"",
    guestPlaceholder: "[Guest Name Placeholder]",
    treatmentPlaceholder: "[Treatment Experienced Placeholder]",
  },
  {
    id: "review-2",
    quotePlaceholder:
      "\"[Verified Guest Testimonial Placeholder — Highlight genuine feedback from a guest regarding therapist professionalism, suite comfort, and sense of calm.]\"",
    guestPlaceholder: "[Guest Name Placeholder]",
    treatmentPlaceholder: "[Wellness Package Placeholder]",
  },
  {
    id: "review-3",
    quotePlaceholder:
      "\"[Verified Guest Testimonial Placeholder — Feature an approved client note describing the atmosphere, hospitality, and post-treatment relaxation lounge.]\"",
    guestPlaceholder: "[Guest Name Placeholder]",
    treatmentPlaceholder: "[Treatment Experienced Placeholder]",
  },
];

export const PREFERRED_TIMES = [
  "10:00 AM",
  "11:30 AM",
  "01:00 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
  "07:00 PM",
  "08:30 PM",
];
