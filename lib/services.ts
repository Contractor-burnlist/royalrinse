export type Tier = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  includes: string[];
  variants?: string[]; // service variations within the tier
  addOnNote?: string;
};

export const tiers: Tier[] = [
  {
    slug: "bronze",
    name: "Bronze",
    tagline: "Essential clean to keep your car sharp.",
    intro:
      "Our entry package covers the fundamentals: a thorough clean inside, outside, or both, done right.",
    includes: [
      "Thorough vacuuming of all interior surfaces, including carpets",
      "Complete wipe-down of plastics and leather to remove dust and buildup",
      "Streak-free cleaning of all interior glass",
      "Wheel and tire cleaning to remove brake dust and grime",
      "Gentle hand wash using paint-safe methods",
      "Air dry to prevent water spots, finished with tire shine",
    ],
    variants: ["Interior Only", "Exterior Only", "Full Detail (interior + exterior)"],
  },
  {
    slug: "silver",
    name: "Silver",
    tagline: "A complete interior and exterior refresh with added protection.",
    intro:
      "Our Silver package delivers a full interior and exterior clean, finished with a ceramic spray wax for added gloss and paint protection.",
    includes: [
      "Interior cleaning and conditioning",
      "Crystal-clear glass, inside and out",
      "Hand wash with wheel and tire treatment",
      "Detailed trim and door jambs",
      "Ceramic spray wax for added gloss and paint protection",
    ],
    variants: ["Sedan", "SUV & Truck"],
    addOnNote: "Steam cleaning and shampooing available as add-ons.",
  },
  {
    slug: "gold",
    name: "Gold",
    tagline: "A complete detail with upgraded shine and longer-lasting protection.",
    intro:
      "Our Gold package delivers a full interior and exterior clean with an upgraded ceramic spray wax (up to 4 months) for added shine and protection, keeping your vehicle glossy and well-maintained.",
    includes: [
      "Interior cleaning and conditioning, including leather",
      "Streak-free glass",
      "Hand wash with wheel and tire care",
      "Upgraded ceramic spray wax: up to 4 months of protection",
      "Trim and door jamb detailing",
      "UV protection applied to exterior plastic trim",
    ],
    variants: [
      "Sedan (Interior / Exterior / Full)",
      "SUV & Truck (Interior / Exterior / Full)",
    ],
    addOnNote: "Steam cleaning and shampooing available as add-ons.",
  },
  {
    slug: "platinum",
    name: "Platinum",
    tagline: "Premium detailing with decontamination and lasting protection.",
    intro:
      "Our Platinum line brings professional-grade decontamination and protection. Choose an exterior detail, a deep interior, or the complete full detail.",
    includes: [
      "Deep wash with iron removal and clay treatment",
      "Ceramic sealant: up to 6 months of protection",
      "Wheels, tires, trim, and glass cleaned",
      "Steam cleaning and extraction (interior)",
      "Full vacuum and detailing",
      "Leather and trim conditioning",
    ],
    variants: ["Exterior Detail", "Interior Detail", "Full Detail"],
    addOnNote: "Ozone odor treatment available as an add-on.",
  },
  {
    slug: "diamond",
    name: "Diamond",
    tagline: "Our top-tier detail: a dealership-level reset.",
    intro:
      "The Diamond full detail is our most complete service: deep interior restoration paired with full exterior decontamination and a 1-year ceramic sealant for long-lasting protection.",
    includes: [
      "Deep interior cleaning with steam, shampoo, and extraction",
      "Complete vacuum and detailing",
      "Leather, trim, and mat conditioning",
      "Full exterior wash with iron and clay decontamination",
      "Wheels and tires cleaned and dressed",
      "Exterior glass cleaning",
      "1-year ceramic sealant for long-lasting protection",
    ],
  },
];

export type CeramicLevel = { name: string; desc: string };

export const ceramicCoating = {
  slug: "ceramic-coating",
  name: "Ceramic Coating",
  tagline: "Long-lasting gloss, protection, and a hydrophobic finish.",
  intro:
    "Professional ceramic coating with full exterior prep, wash, iron and clay decontamination, and water spot removal, for a deep, high-gloss, easy-to-maintain finish that protects against UV and the elements.",
  levels: [
    {
      name: "1-Year Ceramic Wax Polish",
      desc: "Machine-applied ceramic wax with full decontamination and trim restoration for up to 12 months of high-gloss, hydrophobic protection.",
    },
    {
      name: "Level 1: Multi-Year Coating (3-5 yr)",
      desc: "Full exterior prep with a durable 3-5 year coating application. Paint correction available as an add-on.",
    },
    {
      name: "Level 2: 5-Year Coating + Paint Correction",
      desc: "Includes expert paint correction to remove imperfections, plus a durable 5-year coating for lasting gloss and protection.",
    },
    {
      name: "Level 3: Coating + 2-Step Paint Correction",
      desc: "Our most thorough finish: a comprehensive 2-step paint correction with long-lasting, high-gloss ceramic protection.",
    },
  ] as CeramicLevel[],
};

export type AddOn = { name: string; desc: string };

export const addOns: AddOn[] = [
  {
    name: "Steam Cleaning",
    desc: "High-temperature steam to deep clean and sanitize interior surfaces.",
  },
  {
    name: "Heated Shampoo Extraction",
    desc: "Removes stubborn stains and allergens from seats and carpets.",
  },
  {
    name: "Steam & Heated Shampoo",
    desc: "Combined deep clean that revitalizes fabrics and sanitizes the interior.",
  },
  {
    name: "Ozone Odor Treatment",
    desc: "Safely eliminates smoke, pet, and food odors from the vehicle.",
  },
  {
    name: "Pet Hair Removal",
    desc: "Thorough removal of stubborn pet hair from seats, carpets, and upholstery.",
  },
  {
    name: "Engine Bay Cleaning",
    desc: "Removes dirt and grease from the engine bay; helps spot leaks early.",
  },
  {
    name: "Headlight Restoration",
    desc: "Restores clarity and brightness for safer night driving.",
  },
  {
    name: "Trim Coating",
    desc: "Restores faded trim with a rich shine and UV protection.",
  },
  {
    name: "Trim Conditioning (4-6 mo)",
    desc: "Revitalizes and protects trim for 4-6 months.",
  },
  {
    name: "Glass Coating",
    desc: "Hydrophobic layer for better rain visibility and easier cleaning.",
  },
  {
    name: "Rim Coating",
    desc: "Durable layer that resists brake dust and road grime.",
  },
  {
    name: "Sap Removal",
    desc: "Safely removes tree sap to protect paint and finish.",
  },
];

export const maintenancePlan = {
  slug: "maintenance-plans",
  name: "Maintenance Plans",
  tagline: "Recurring upkeep to keep your car consistently clean.",
  intro:
    "A routine service to keep your vehicle clean and protected. Available on weekly, bi-weekly, and monthly schedules.",
  includes: [
    "Hand wash with wax protection",
    "Wheels and tires cleaned and dressed",
    "Interior vacuum with light wipe-down and conditioning",
    "Door jamb and glass cleaning",
  ],
};

export const rvDetailing = {
  slug: "rv-detailing",
  name: "RV Detailing",
  tagline: "Professional exterior care for RVs.",
  intro:
    "Safe, high-quality exterior cleaning tailored for RVs, with ceramic protection and interior cleaning available.",
  includes: [
    "Foam wash and roof cleaning",
    "Hand wash with spot-free rinse",
    "Full dry with tire shine",
    "Exterior glass cleaned",
    "6-month ceramic protection available",
    "Interior cleaning available",
  ],
};

export type ServiceFaq = { question: string; answer: string };

/** Everything that has its own /services/[slug] page. */
export type ServiceDetail = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  includes?: string[];
  variants?: string[];
  levels?: CeramicLevel[];
  addOnNote?: string;
  /** Visible H1 when it should say more than the short name. */
  h1?: string;
  seoTitle?: string;
  metaDescription?: string;
  /** 40-60 word direct answer, rendered first on the page. */
  answer?: string;
  process?: { title: string; text: string }[];
  whoFor?: string;
  duration?: string;
  faqs?: ServiceFaq[];
  related?: { href: string; label: string }[];
};

export const paintCorrection = {
  slug: "paint-correction",
  name: "Paint Correction",
  tagline: "Machine polishing that reduces swirls and other finish defects.",
  intro:
    "Paint correction is the polishing step that reduces swirls and other defects in the clear coat. It is included with Level 2 and Level 3 ceramic coating, available as an add-on on Level 1, and it can be booked on its own. The work happens in your driveway.",
  includes: [
    "Inspection of the paint so the quote matches the condition",
    "Wash and decontamination before any polishing, when correction is paired with a coating",
    "Paint correction to reduce swirls and other finish defects",
    "A 2-step correction on Level 3 ceramic coating",
    "A quote based on vehicle size and paint condition, with no published price",
  ],
} satisfies ServiceDetail;

export const engineBayCleaning = {
  slug: "engine-bay-cleaning",
  name: "Engine Bay Cleaning",
  tagline: "Dirt and grease removed from the engine bay, at your home or office.",
  intro:
    "Engine bay cleaning removes dirt and grease from the engine bay and makes it easier to spot leaks early. It is booked as an add-on or on its own, and the van brings its own water and power.",
  includes: [
    "Cleaning dirt and grease from the engine bay",
    "A cleaner bay that is easier to look over for leaks",
    "Done at your home or office",
    "No hose or outlet required from you",
  ],
} satisfies ServiceDetail;

export const interiorDetailing = {
  slug: "interior-detailing",
  name: "Interior Detailing",
  tagline: "Vacuum, wipe-down, steam, and extraction, depending on the package.",
  intro:
    "Interior detailing is done at your home or office. Bronze covers a thorough vacuum, a wipe-down of plastics and leather, and streak-free interior glass. Platinum and Diamond add steam cleaning and extraction. Pet hair removal and ozone odor treatment are add-ons.",
  includes: [
    "Thorough vacuuming of carpets and interior surfaces",
    "Wipe-down of plastics and leather",
    "Streak-free interior glass",
    "Steam cleaning and extraction on Platinum and Diamond",
    "Pet hair removal and ozone odor treatment available as add-ons",
  ],
} satisfies ServiceDetail;

export const exteriorDetailing = {
  slug: "exterior-detailing",
  name: "Exterior Detailing",
  tagline: "A paint-safe hand wash, wheels and tires, and a spot-free dry.",
  intro:
    "Exterior detailing is a paint-safe hand wash with wheel and tire cleaning, finished with an air dry so hard water does not spot the paint. We use deionized water. Higher packages add decontamination, sealant, or ceramic protection.",
  includes: [
    "Gentle hand wash using paint-safe methods",
    "Wheel and tire cleaning",
    "Air dry to prevent water spots, with tire shine on Bronze",
    "Deionized water rinse",
    "Iron removal, clay, and sealant or ceramic protection on higher packages",
  ],
} satisfies ServiceDetail;

export const truckSuvDetailing = {
  slug: "truck-suv-detailing",
  name: "Truck and SUV Detailing",
  tagline: "The same packages, quoted for a larger vehicle, at your driveway.",
  intro:
    "Silver and Gold are offered as sedan or SUV and truck. A truck or SUV takes more time than a sedan, and the price is a quote based on size and condition. The van comes to the truck. You do not drive it to a shop.",
  includes: [
    "Interior, exterior, or full detail, depending on the package",
    "Wheel and tire cleaning, including larger truck wheels",
    "Deionized water rinse",
    "A quote based on the vehicle's size and condition",
  ],
} satisfies ServiceDetail;

export const serviceDetails: ServiceDetail[] = [
  ...tiers,
  ceramicCoating,
  paintCorrection,
  engineBayCleaning,
  interiorDetailing,
  exteriorDetailing,
  truckSuvDetailing,
  maintenancePlan,
  rvDetailing,
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  const detail = serviceDetails.find((item) => item.slug === slug);
  if (!detail) return undefined;
  const extra = servicePageContent[slug];
  return extra ? { ...detail, ...extra } : detail;
}

/**
 * Longer, page-specific copy. Kept beside the pricebook so the short service
 * records stay easy to scan. Nothing here adds a price or a claim that is
 * not already on the site.
 */
const servicePageContent: Record<string, Partial<ServiceDetail>> = {
  bronze: {
    answer:
      "Bronze is the entry Royal Rinse package. It is a thorough clean inside, outside, or both, done at your home or office. You can book interior only, exterior only, or a full detail. Call or text (951) 338-9117 for a quote based on your vehicle.",
    faqs: [
      {
        question: "What does the Bronze package include?",
        answer:
          "Bronze includes a thorough vacuum, a wipe-down of plastics and leather, streak-free interior glass, wheel and tire cleaning, a paint-safe hand wash, and an air dry with tire shine.",
      },
      {
        question: "Can I book only the interior or only the exterior?",
        answer:
          "Yes. Bronze is available as interior only, exterior only, or a full detail that covers both.",
      },
    ],
  },
  silver: {
    answer:
      "Silver is a full interior and exterior refresh finished with a ceramic spray wax. It is offered for sedans and for SUVs and trucks. Steam cleaning and shampooing can be added. The price is a quote, not a posted rate.",
    faqs: [
      {
        question: "How is Silver different from Bronze?",
        answer:
          "Silver is a complete interior and exterior service and it finishes with a ceramic spray wax for gloss and paint protection. Bronze is the essential clean and can be booked as interior only or exterior only.",
      },
      {
        question: "Do you detail SUVs and trucks at the Silver level?",
        answer:
          "Yes. Silver is available for sedans and for SUVs and trucks. The quote depends on the vehicle's size and condition.",
      },
    ],
  },
  gold: {
    answer:
      "Gold is a full interior and exterior detail with an upgraded ceramic spray wax rated for up to 4 months, plus UV protection on exterior plastic trim. It is offered for sedans and for SUVs and trucks, as interior, exterior, or full.",
    faqs: [
      {
        question: "How long does the Gold ceramic spray wax last?",
        answer:
          "The Gold package uses an upgraded ceramic spray wax rated for up to 4 months of protection. That is shorter than the sealant on Platinum and the 1-year sealant on Diamond.",
      },
      {
        question: "Does Gold include trim protection?",
        answer:
          "Yes. Gold includes UV protection on exterior plastic trim, along with trim and door jamb detailing.",
      },
    ],
  },
  platinum: {
    answer:
      "Platinum adds professional decontamination and protection. The exterior includes a deep wash with iron removal and clay, plus a ceramic sealant rated for up to 6 months. The interior adds steam cleaning and extraction. Ozone odor treatment is an add-on.",
    faqs: [
      {
        question: "What is included in a Platinum exterior?",
        answer:
          "A Platinum exterior is a deep wash with iron removal and clay treatment, a ceramic sealant rated for up to 6 months, and cleaning for wheels, tires, trim, and glass.",
      },
      {
        question: "Does Platinum include steam cleaning?",
        answer:
          "Yes. The Platinum interior includes steam cleaning and extraction, a full vacuum, and leather and trim conditioning.",
      },
    ],
  },
  diamond: {
    answer:
      "Diamond is the top Royal Rinse package: a deep interior with steam, shampoo, and extraction, plus a full exterior decontamination and a 1-year ceramic sealant. It is a dealership-level reset, done in your driveway. Pricing is quote-based.",
    faqs: [
      {
        question: "What makes Diamond the top package?",
        answer:
          "Diamond pairs the deepest interior work, including steam, shampoo, and extraction, with full exterior iron and clay decontamination and a 1-year ceramic sealant.",
      },
      {
        question: "Is Diamond the same as a multi-year ceramic coating?",
        answer:
          "No. Diamond includes a 1-year ceramic sealant. Multi-year coatings are a separate ceramic coating service, with levels from 3 to 5 years and a 5-year coating.",
      },
    ],
  },
  "ceramic-coating": {
    h1: "Mobile ceramic coating, applied in your driveway",
    seoTitle: "Mobile Ceramic Coating in Riverside, San Bernardino, and San Diego Counties | Royal Rinse",
    metaDescription:
      "Ceramic coating at your home or office. Wash, iron and clay decontamination, and water spot removal first. Levels from a 1-year ceramic wax polish to a 2-step paint correction and coating.",
    answer:
      "Royal Rinse applies ceramic coating at your home or office after a wash, iron and clay decontamination, and water spot removal. Levels run from a 1-year ceramic wax polish to multi-year coatings. Level 2 and Level 3 include paint correction. Coatings carry the manufacturer's limited lifetime product warranty and our 1-year workmanship guarantee.",
    duration:
      "A ceramic coating is a multi-stage job. Decontamination, correction when the level includes it, application, and cure can take most of a day. We give you a time estimate with the quote.",
    whoFor:
      "Ceramic coating is for owners who want gloss and protection that lasts years rather than weeks, including daily drivers in inland heat and vehicles kept near the coast. It does not stop rock chips or deep scratches.",
    related: [
      { href: "/services/paint-correction", label: "Paint correction" },
      { href: "/ceramic-warranty", label: "Ceramic warranty" },
    ],
    faqs: [
      {
        question: "How long does ceramic coating last?",
        answer:
          "Our levels run from a 1-year ceramic wax polish to multi-year coatings rated for 3 to 5 years and for 5 years. Real-world life depends on the level and how the car is maintained.",
      },
      {
        question: "Does ceramic coating include paint correction?",
        answer:
          "Level 1 offers paint correction as an add-on. Level 2 includes paint correction with a 5-year coating. Level 3 includes a 2-step paint correction. The 1-year ceramic wax polish is a machine-applied wax, not a correction.",
      },
      {
        question: "What warranty comes with a coating?",
        answer:
          "Coatings carry the manufacturer's limited lifetime product warranty, plus a 1-year workmanship guarantee from Royal Rinse. The product warranty is the manufacturer's, not ours.",
      },
    ],
  },
  "paint-correction": {
    h1: "Mobile paint correction at your home or office",
    seoTitle:
      "Mobile Paint Correction in Riverside, San Bernardino, and San Diego Counties | Royal Rinse",
    metaDescription:
      "Paint correction in your driveway across Riverside, San Bernardino, and San Diego counties. Reduces swirls before a coating or on its own. Quoted to the paint, not a posted price.",
    answer:
      "Yes. Royal Rinse corrects paint at your home or office. Correction is the polishing step that reduces swirls and other clear-coat defects. It is included with Level 2 and Level 3 ceramic coating, available as an add-on on Level 1, and it can be booked on its own. Call or text (951) 338-9117 for a quote.",
    duration:
      "Time depends on the paint and on whether correction is one step or the 2-step correction included with Level 3. We estimate the time when we quote the vehicle. Paired with a coating, the visit can take most of a day.",
    whoFor:
      "Paint correction is for finishes that look dull or swirled under the sun, and for anyone coating the car and wanting the defects reduced first. It is not a promise to make damaged paint new, and we do not publish a price for it.",
    process: [
      {
        title: "Look at the paint",
        text: "The quote depends on the vehicle's size and the condition of the finish. We do not guess a price from the model name alone.",
      },
      {
        title: "Wash before polish",
        text: "When correction is paired with a coating, the paint is washed and decontaminated, including iron removal, clay, and water spot removal, before anything is polished.",
      },
      {
        title: "Correct, then protect if you want it",
        text: "Level 2 includes correction with a 5-year coating. Level 3 is a 2-step correction with coating. Correction can also be booked without a coating.",
      },
    ],
    related: [
      { href: "/services/ceramic-coating", label: "Ceramic coating levels" },
      { href: "/services/exterior-detailing", label: "Exterior detailing" },
    ],
    faqs: [
      {
        question: "Is paint correction the same as a wax?",
        answer:
          "No. A wax or sealant sits on the paint. Paint correction polishes the clear coat to reduce swirls and other defects. The 1-year ceramic wax polish is a wax service, not a correction.",
      },
      {
        question: "Can I book paint correction without a ceramic coating?",
        answer:
          "Yes. Paint correction is available on its own, as an add-on to Level 1 ceramic coating, and it is included with Level 2 and Level 3.",
      },
      {
        question: "Will correction remove every scratch?",
        answer:
          "Correction reduces defects in the clear coat. It does not fill rock chips or repair paint that has failed. We will tell you what the finish can and cannot take when we see it.",
      },
    ],
  },
  "engine-bay-cleaning": {
    h1: "Engine bay cleaning at your home or office",
    seoTitle: "Engine Bay Cleaning at Your Home or Office | Royal Rinse",
    metaDescription:
      "Engine bay cleaning in your driveway. Royal Rinse removes dirt and grease so the bay is easier to inspect for leaks. The van brings its own water and power.",
    answer:
      "Yes. Royal Rinse cleans engine bays at your home or office. The service removes dirt and grease from the bay so it is easier to spot leaks early. You do not need a hose or an outlet. Call or text (951) 338-9117 or book online for a quote.",
    duration:
      "Engine bay cleaning is shorter than a full detail or a ceramic coating. We tell you how long to plan for when we quote the vehicle. It can be added to another service or booked on its own.",
    whoFor:
      "It is for owners who want the bay cleaned of dirt and grease, including trucks and daily drivers that collect dust on inland roads. It is a cleaning, not a mechanical repair.",
    process: [
      {
        title: "We come to the vehicle",
        text: "The van is self-contained. The bay is cleaned where the vehicle is parked, at home or at work.",
      },
      {
        title: "Dirt and grease come off",
        text: "The job removes dirt and grease from the engine bay. That is the whole service, as listed with our add-ons.",
      },
      {
        title: "You can look for leaks",
        text: "A cleaner bay makes leaks easier to see. We do not diagnose or repair them.",
      },
    ],
    related: [
      { href: "/services#add-ons", label: "All add-ons" },
      { href: "/services/exterior-detailing", label: "Exterior detailing" },
    ],
    faqs: [
      {
        question: "Do I need to bring water or power for an engine bay cleaning?",
        answer:
          "No. Royal Rinse vans carry their own water and power. You do not need a hose or an outlet.",
      },
      {
        question: "Will engine bay cleaning fix a leak?",
        answer:
          "No. Cleaning removes dirt and grease so leaks are easier to spot. Finding a leak is not the same as repairing it.",
      },
      {
        question: "Can engine bay cleaning be added to a detail?",
        answer:
          "Yes. Engine bay cleaning is one of our add-ons, and it can also be booked on its own. The price is quoted for your vehicle.",
      },
    ],
  },
  "interior-detailing": {
    h1: "Mobile interior car detailing",
    seoTitle:
      "Mobile Interior Car Detailing in Riverside, San Bernardino, and San Diego Counties | Royal Rinse",
    metaDescription:
      "Interior car detailing at your home or office. Vacuum and wipe-down on Bronze. Steam and extraction on Platinum and Diamond. Pet hair and ozone are add-ons.",
    answer:
      "Yes. Royal Rinse details interiors at your home or office. Bronze covers vacuuming, a wipe-down, and interior glass. Platinum and Diamond add steam cleaning and extraction. Pet hair removal and ozone odor treatment are add-ons. Call or text (951) 338-9117 for a quote.",
    duration:
      "A full interior and exterior detail takes several hours, depending on size and condition. An interior-only visit is part of that range. We estimate the time with the quote.",
    whoFor:
      "Interior detailing is for family vehicles, commuter cars, and anyone dealing with dust, pet hair, or odors. Pet hair and ozone are separate add-ons, not part of every package.",
    related: [
      { href: "/packages", label: "Compare packages" },
      { href: "/services#add-ons", label: "Pet hair and ozone add-ons" },
    ],
    faqs: [
      {
        question: "Do you remove pet hair?",
        answer:
          "Pet hair removal is an add-on. It is a thorough removal of pet hair from seats, carpets, and upholstery. It is not automatically included in every interior package.",
      },
      {
        question: "Which package includes steam and shampoo?",
        answer:
          "Platinum interiors include steam cleaning and extraction. Diamond adds steam, shampoo, and extraction. Steam and heated shampoo can also be added to Silver or Gold.",
      },
      {
        question: "Can you treat smoke or pet odor?",
        answer:
          "Ozone odor treatment is an add-on. It is meant to eliminate smoke, pet, and food odors. Ask for it when you book.",
      },
    ],
  },
  "exterior-detailing": {
    h1: "Mobile exterior car detailing and hand wash",
    seoTitle:
      "Mobile Exterior Detailing and Hand Wash in Riverside, San Bernardino, and San Diego Counties | Royal Rinse",
    metaDescription:
      "Mobile hand wash and exterior detailing at your driveway. Paint-safe wash, wheels, deionized water, and an air dry. Sealant and ceramic protection on higher packages.",
    answer:
      "Yes. Royal Rinse washes and details exteriors at your home or office. The wash is done by hand, wheels and tires are cleaned, and the car is air dried so minerals do not spot the paint. We use deionized water. You do not provide a hose or an outlet.",
    whoFor:
      "Exterior detailing is for daily drivers that collect dust and road film, and for owners who want a hand wash without driving to a tunnel. Protection beyond the wash starts at Silver.",
    related: [
      { href: "/services/paint-correction", label: "Paint correction" },
      { href: "/services/ceramic-coating", label: "Ceramic coating" },
    ],
    faqs: [
      {
        question: "Do you use deionized water?",
        answer:
          "Yes. Royal Rinse uses deionized water in its detailing process so the finish dries without mineral spots. That matters with hard water and hot sun.",
      },
      {
        question: "Is a hand wash the same as a ceramic coating?",
        answer:
          "No. A hand wash cleans the paint. Silver and Gold add a ceramic spray wax. Platinum and Diamond add a longer sealant. Multi-year ceramic coating is its own service.",
      },
    ],
  },
  "truck-suv-detailing": {
    h1: "Truck and SUV detailing that comes to you",
    seoTitle: "Truck and SUV Detailing That Comes to You | Royal Rinse",
    metaDescription:
      "Mobile truck and SUV detailing in your driveway. Silver and Gold are quoted for SUVs and trucks as well as sedans. The van brings water and power.",
    answer:
      "Yes. Royal Rinse details trucks and SUVs at your home or office. Silver and Gold are offered as sedan or SUV and truck, interior, exterior, or full. A larger vehicle takes more time, and the price is quoted from size and condition. Call or text (951) 338-9117.",
    whoFor:
      "This is for pickups, family SUVs, and other vehicles that are a step up in size from a sedan. RV exterior care is a separate service.",
    related: [
      { href: "/services/rv-detailing", label: "RV detailing" },
      { href: "/packages", label: "Compare packages" },
    ],
    faqs: [
      {
        question: "Do trucks cost the same as sedans?",
        answer:
          "No posted price covers both. Pricing is quote-based because it depends on the vehicle's size and condition. Silver and Gold list SUV and truck as their own option for that reason.",
      },
      {
        question: "Do you detail RVs on this page?",
        answer:
          "RV exterior care is a separate service, with a foam wash, roof cleaning, and a spot-free rinse. See the RV detailing page.",
      },
    ],
  },
  "maintenance-plans": {
    answer:
      "Maintenance plans keep a vehicle on a schedule: weekly, bi-weekly, or monthly. Each visit is a hand wash with wax protection, wheels and tires, a light interior vacuum and wipe-down, and door jamb and glass cleaning. The price is quoted for the vehicle and the schedule.",
    faqs: [
      {
        question: "How often can a maintenance plan run?",
        answer:
          "Maintenance plans are available weekly, bi-weekly, and monthly.",
      },
      {
        question: "What happens on a maintenance visit?",
        answer:
          "A visit includes a hand wash with wax protection, wheels and tires cleaned and dressed, an interior vacuum with a light wipe-down and conditioning, and door jamb and glass cleaning.",
      },
    ],
  },
  "rv-detailing": {
    answer:
      "RV detailing is exterior care for RVs, done where the RV is parked. It includes a foam wash, roof cleaning, a hand wash with a spot-free rinse, a full dry with tire shine, and exterior glass. A 6-month ceramic protection and interior cleaning are available.",
    faqs: [
      {
        question: "Do you clean RV roofs?",
        answer:
          "Yes. RV detailing includes a foam wash and roof cleaning, then a hand wash with a spot-free rinse.",
      },
      {
        question: "Can an RV interior be cleaned too?",
        answer:
          "Interior cleaning is available. It is listed separately from the exterior RV service, so ask for it when you book.",
      },
    ],
  },
};

/** Shown on every service page instead of a price. */
export const quoteNote =
  "Contact us for a custom quote. Pricing depends on your vehicle's size and condition.";

/**
 * One warranty trust line, used verbatim on every ceramic surface (service
 * page, packages, blog) so the attribution reads the same everywhere. It links
 * to the full breakdown at CERAMIC_WARRANTY_PATH.
 *
 * The limited lifetime warranty is the coating MANUFACTURER'S product warranty,
 * not a Royal Rinse warranty; the 1-year workmanship guarantee is ours.
 */
export const CERAMIC_WARRANTY_PATH = "/ceramic-warranty";
export const CERAMIC_WARRANTY_TRUST =
  "Manufacturer-backed limited lifetime product warranty. 1-year workmanship guarantee from us.";
