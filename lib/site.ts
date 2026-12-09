/** Single source of truth for business facts, nav, and shared copy. */

/** Human-readable number. */
export const PHONE_DISPLAY = "(951) 338-9117";
/** E.164 dial link — digits only, no formatting. */
export const PHONE_TEL = "tel:+19513389117";
/** For aria-labels on icon/button call CTAs. */
export const PHONE_ARIA = `Call Royal Rinse at ${PHONE_DISPLAY}`;
/** SMS link, same number as the phone line. */
export const SMS_TEL = "sms:+19513389117";
/** For aria-labels on text/SMS CTAs. */
export const PHONE_SMS_ARIA = `Text Royal Rinse at ${PHONE_DISPLAY}`;

/**
 * Verified Google Business Profile ("Royal Rinse Mobile Detailing", Menifee).
 * Used for the Reviews link, JSON-LD hasMap/sameAs, and the embedded map.
 */
export const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/kDNSHnjyaMqw2bLN7";
export const GOOGLE_MAPS_URL = GOOGLE_REVIEWS_URL;
/**
 * Social and review profiles. Linked from the hero review badge (Google,
 * Facebook, Thumbtack), the footer social row (all four), and JSON-LD sameAs.
 * Reference these constants; never hardcode the URLs.
 */
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61589500466521";
export const INSTAGRAM_URL = "https://www.instagram.com/royalrinsemobileca/";
export const THUMBTACK_URL =
  "https://www.thumbtack.com/ca/san-diego/mobile-auto-detailing-services/royal-rinse/service/572496019509469184";
export const GOOGLE_PLACE_ID = "ChIJxSthpHbyb4ARU2gL9HM7-4Y";
/**
 * Embeddable map (no API key). Uses the ?output=embed form keyed on the
 * business name + home city, which reliably centres on the Google Business
 * Profile pin. Swap for a Maps Embed API URL if a key is ever added.
 */
export const GOOGLE_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Royal+Rinse+Mobile+Detailing,+Menifee,+CA&output=embed";

/** Price band for schema. "$$" = mid/premium — no exact prices published. */
export const PRICE_RANGE = "$$";

/**
 * On-page Google figures only. Do not put these in JSON-LD. The owner kept
 * the cross-platform "300+" badge, and review markup stays off the site so a
 * stale count cannot ship in schema. 5.0 / 42 is the figure already published
 * on the site. Do not change it without a fresh count from the Google profile.
 */
export const AGGREGATE_RATING: {
  ratingValue: number;
  reviewCount: number;
} | null = { ratingValue: 5.0, reviewCount: 42 };

/** On-page display strings. Never copied into JSON-LD. */
export const REVIEW_RATING_DISPLAY = "5.0";
export const REVIEW_COUNT_DISPLAY = "42";

/**
 * Cross-platform social proof, on-page copy only (never schema). Google 42,
 * Facebook 201 (100% recommend), Thumbtack 22 (5.0), plus 50+ on other profiles.
 */
export const TOTAL_REVIEW_COUNT_DISPLAY = "300+";
export const CROSS_PLATFORM_REVIEWS_LINE = `${TOTAL_REVIEW_COUNT_DISPLAY} five-star reviews across Google, Facebook, and Thumbtack`;

/**
 * The three counties we serve. Use this exact phrasing in copy, titles, and
 * meta descriptions so the site, the footer, and schema tell one story.
 * Menifee is the only base city. Hemet is a core service city, not a second base.
 */
export const SERVICE_AREA_LINE =
  "Riverside, San Bernardino, and San Diego counties";
/**
 * Highest-visibility geo line: home base, the Hemet core market, then all
 * three counties.
 */
export const SERVICE_AREA_SHORT =
  "Serving Menifee, Hemet, and Riverside, San Bernardino, and San Diego counties";
export const SERVICE_AREA_PRIORITY =
  "Menifee, Hemet, and Riverside, San Bernardino, and San Diego counties";
/** Counties as separate entities, for JSON-LD areaServed. */
export const SERVICE_AREA_COUNTIES = [
  "Riverside County, CA",
  "San Bernardino County, CA",
  "San Diego County, CA",
];

/** schema.org telephone. Visible copy keeps PHONE_DISPLAY. */
export const PHONE_SCHEMA = "+1-951-338-9117";

export const site = {
  /** Display brand used in visible UI. */
  name: "Royal Rinse",
  /**
   * Exact registered / Google Business Profile name. Use this for NAP and all
   * structured data so the site matches the GBP verbatim.
   */
  legalName: "Royal Rinse Mobile Detailing",
  tagline: "Mobile Auto Detailing: We Come To You",
  phone: PHONE_DISPLAY,
  email: "office@royalrinsemobile.com",
  license: "Licensed, Insured & Bonded: CA DLSE CW-LR-1001298512",
  licenseNumber: "CW-LR-1001298512",
  // Open 7 days. Single entry — every day is the same, so listing each day
  // would just be noise.
  hours: [{ days: "Mon-Sun", time: "8:00 AM - 8:00 PM" }],
} as const;

/** Machine-readable hours for JSON-LD. 24-hour time, all seven days. */
export const OPENING_HOURS = {
  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  opens: "08:00",
  closes: "20:00",
} as const;

export const telHref = PHONE_TEL;
export const smsHref = SMS_TEL;
export const mailHref = `mailto:${site.email}`;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Offers", href: "/offers" },
  { label: "Service Area", href: "/service-area" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  // No "Book" item: the header's Book Now button covers booking, and the
  // inline booking embed at /book is linked from the footer instead.
] as const;

// Services live in lib/services.ts — the pricebook is the source of truth.

// Cities live in lib/serviceAreas.ts — that list is the source of truth.

export const steps = [
  {
    number: "01",
    title: "Book online or call",
    description: "Pick a time that works for you. Tell us the vehicle and the service. We handle the rest.",
  },
  {
    number: "02",
    title: "We come to your home or office",
    description: "Our mobile rig arrives fully self-contained. No dropoff, no waiting room, no lost afternoon.",
  },
  {
    number: "03",
    title: "Showroom finish, no hassle",
    description: "You get back a car that looks like it just rolled off the lot, without ever leaving your driveway.",
  },
] as const;

export const valueProps = [
  {
    title: "Total convenience",
    description: "We come to you. Your car gets detailed while you work, relax, or run the day as usual.",
  },
  {
    title: "Professional products",
    description: "Pro-grade equipment and premium products chosen for real results, not shelf appeal.",
  },
  {
    title: "Obsessive attention to detail",
    description: "Every vent, seam, and panel gets the same care. The finish is in the parts most people skip.",
  },
  {
    title: "Licensed, insured & bonded",
    description: site.license,
  },
] as const;

/** The three credentials, spelled out. Used on /about and the homepage. */
export const credentials = [
  {
    title: "Licensed",
    icon: "shield",
    description: `Registered with the California DLSE under license ${site.licenseNumber}. Not a side hustle: a properly registered business.`,
  },
  {
    title: "Insured",
    icon: "check",
    description:
      "Fully insured, so your vehicle and your property are covered from the moment we arrive until the moment we leave.",
  },
  {
    title: "Bonded",
    icon: "diamond",
    description:
      "Bonded for your protection. If something ever goes wrong, you are financially protected: you are not left carrying the risk.",
  },
] as const;

// Reviews live in lib/reviews.ts — real customer text, verbatim.
