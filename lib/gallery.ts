/**
 * Gallery data.
 *
 * Alt text is deliberately generic — no make or model. It exists for screen
 * readers and SEO, and is never rendered on screen. Intrinsic width/height are
 * the real file dimensions; they drive the masonry layout and prevent layout
 * shift.
 *
 * RESOLUTION: the original set is all phone shots, 900x1600 or 576x1024 (one
 * landscape 1024x683) — nothing over 1600px on its long edge. On a retina
 * display a full-width surface needs ~2880px of source width, so those upscale
 * 3-5x full-bleed and look soft. Layouts are sized to stay at or under the
 * source resolution.
 *
 * The 2024 additions are the exception and are genuinely large:
 *   ferrari-hero-2 / ferrari-hero-3 / tesla-1 .... 3840x5120
 *   tesla-2 ...................................... 2921x2958
 *   royal-truck-1 / royal-truck-tire-1 ........... 2268x4032
 * Any of those can carry a full-bleed background without upscaling.
 *
 * ferrari-hero is NOT one of them — it is 1024x768, a compressed landscape
 * copy roughly a twentieth the file size of its siblings. It is used as the
 * lead carousel TILE (~312px wide, 624px retina) which it covers comfortably.
 * Do not promote it to a full-width background; it would upscale ~3x and blur.
 * If a Ferrari background is wanted, use ferrari-hero-2 or -3.
 */

/**
 * Vehicle-type buckets for the /gallery filter. "Interiors" is the exception —
 * a cabin shot doesn't fit an exterior vehicle-type bucket, so any interior
 * lands here regardless of the vehicle. Categories were assigned by looking at
 * each photo, not by filename.
 *
 * "Details" is the same kind of exception for close-ups — a wheel or an engine
 * bay shows a SERVICE, not a vehicle, so those are filed together rather than
 * scattered across the vehicle buckets (where a wheel on a sports car would
 * also have been pulled toward the exotics-only hero).
 */
export type GalleryCategory =
  | "Exotic"
  | "Sedans"
  | "SUVs"
  | "Trucks"
  | "Vans"
  | "Interiors"
  | "Details";

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
};

export type FeatureVehicle = {
  id: string;
  /** Internal grouping reference only — never rendered. */
  label: string;
  exterior: GalleryImage[];
  interior: GalleryImage[];
};

const AREA = "Riverside & San Diego County";

/**
 * ORDER MATTERS. This array is the head of allGalleryImages, which is both the
 * /gallery masonry order and the hero carousel slide order. vehicle-4 sits
 * first so ferrari-hero.jpeg is slide 0 — the lead tile, and the one the hero
 * renders with priority.
 */
export const featureVehicles: FeatureVehicle[] = [
  {
    id: "vehicle-4",
    label: "Vehicle 4",
    exterior: [
      {
        src: "/royal-feature/ferrari-hero.jpeg",
        alt: `Mobile car detailing in ${AREA}, sports car with a mirror-gloss paint finish after a full exterior detail`,
        width: 1024,
        height: 768,
        category: "Exotic",
      },
      {
        src: "/royal-feature/ferrari-hero-2.jpeg",
        alt: `Mobile car detailing in ${AREA}, sports car detailed on site, paintwork polished to a deep reflective shine`,
        width: 3840,
        height: 5120,
        category: "Exotic",
      },
      {
        src: "/royal-feature/ferrari-hero-3.jpeg",
        alt: `Exterior car detailing in ${AREA}, sports car with cleaned wheels and gloss-finished bodywork`,
        width: 3840,
        height: 5120,
        category: "Exotic",
      },
    ],
    interior: [],
  },
  {
    id: "vehicle-5",
    label: "Vehicle 5",
    exterior: [
      {
        src: "/royal-feature/tesla-2.jpeg",
        alt: `Mobile car detailing in ${AREA}, electric SUV with a streak-free gloss finish, detailed on the customer's street`,
        width: 2921,
        height: 2958,
        category: "SUVs",
      },
    ],
    interior: [
      {
        src: "/royal-feature/tesla-1.jpeg",
        alt: `Interior car detailing in ${AREA}, electric SUV cabin with cleaned white leather seats, dashboard, and door sill`,
        width: 3840,
        height: 5120,
        category: "Interiors",
      },
    ],
  },
  {
    id: "vehicle-1",
    label: "Vehicle 1",
    exterior: [
      {
        src: "/royal-feature/vehicle-1-ext-1.jpg",
        alt: `Mobile car detailing in ${AREA}, sports car with a polished gloss finish, detailed in a residential driveway`,
        width: 576,
        height: 1024,
        category: "Exotic",
      },
      {
        src: "/royal-feature/vehicle-1-ext-2.jpg",
        alt: `Mobile car detailing in ${AREA}, freshly detailed sports car beside the Royal Rinse mobile detailing van`,
        width: 576,
        height: 1024,
        category: "Exotic",
      },
    ],
    interior: [],
  },
  {
    id: "vehicle-2",
    label: "Vehicle 2",
    exterior: [
      {
        src: "/royal-feature/vehicle-2-ext-1.jpg",
        alt: `Exterior car detailing in ${AREA}, sports car with a deep gloss finish after a full exterior detail`,
        width: 900,
        height: 1600,
        category: "Exotic",
      },
      {
        src: "/royal-feature/vehicle-2-ext-2.jpg",
        alt: `Mobile auto detailing in ${AREA}, sports car detailed on site with the Royal Rinse van in the background`,
        width: 900,
        height: 1600,
        category: "Exotic",
      },
      {
        src: "/royal-feature/vehicle-2-ext-3.jpg",
        alt: `Wheel and paint detailing in ${AREA}, close-up of a cleaned wheel and reflective paintwork`,
        width: 900,
        height: 1600,
        category: "Exotic",
      },
    ],
    interior: [
      {
        src: "/royal-feature/vehicle-2-int-1.jpg",
        alt: `Interior car detailing in ${AREA}, cleaned cabin with detailed seats, dashboard, and door sill`,
        width: 900,
        height: 1600,
        category: "Interiors",
      },
    ],
  },
  {
    id: "vehicle-3",
    label: "Vehicle 3",
    exterior: [],
    interior: [
      {
        src: "/royal-feature/vehicle-3-int-1.jpg",
        alt: `Interior car detailing in ${AREA}, cleaned cabin with two-tone leather seats, steering wheel, and centre console`,
        width: 1024,
        height: 683,
        category: "Interiors",
      },
    ],
  },
  /**
   * Blue classic coupe. "Exotic" because that bucket carries collector cars —
   * exterior-1.jpg (the classic Chevy) is already filed there.
   *
   * APPENDED LAST ON PURPOSE. homeGalleryShots in app/page.tsx takes one
   * exterior per vehicle and slices the first four; sitting last keeps this car
   * out of that masonry, so the homepage shows it once (in the hero) rather
   * than twice.
   *
   * All three are 576x1024 — phone-res, so they belong in narrow slots. See
   * the RESOLUTION note at the top of this file.
   */
  {
    id: "vehicle-6",
    label: "Vehicle 6",
    exterior: [
      {
        src: "/royal-feature/corvette-c2-1.jpeg",
        alt: `Classic car detailing in ${AREA}, classic sports coupe with a mirror-gloss finish and polished chrome wire wheels, detailed in a residential driveway`,
        width: 576,
        height: 1024,
        category: "Exotic",
      },
      {
        src: "/royal-feature/corvette-c2-2.jpeg",
        alt: `Classic car detailing in ${AREA}, rear three-quarter view of a classic sports coupe with deep gloss paint and whitewall tires after a full exterior detail`,
        width: 576,
        height: 1024,
        category: "Exotic",
      },
      {
        src: "/royal-feature/corvette-c2-3.jpeg",
        alt: `Classic car detailing in ${AREA}, classic sports coupe detailed on site beside the Royal Rinse mobile detailing rig`,
        width: 576,
        height: 1024,
        category: "Exotic",
      },
    ],
    interior: [],
  },
];

export const exteriorGallery: GalleryImage[] = [
  {
    src: "/royal-exterior/exterior-1.jpg",
    alt: `Exterior car detailing in ${AREA}, classic car with polished chrome trim and a mirror-gloss paint finish`,
    width: 900,
    height: 1600,
    category: "Exotic",
  },
  {
    src: "/royal-exterior/exterior-2.jpg",
    alt: `Exterior truck detailing in ${AREA}, lifted pickup truck with off-road wheels, detailed in a driveway`,
    width: 576,
    height: 1024,
    category: "Trucks",
  },
  {
    src: "/royal-exterior/exterior-3.jpg",
    alt: `Exterior truck detailing in ${AREA}, lifted pickup truck with a roof light bar after a full exterior detail`,
    width: 576,
    height: 1024,
    category: "Trucks",
  },
  {
    src: "/royal-exterior/exterior-4.jpg",
    alt: `Exterior truck detailing in ${AREA}, pickup truck with a deep gloss finish and polished chrome grille`,
    width: 900,
    height: 1600,
    category: "Trucks",
  },
  {
    src: "/royal-feature/royal-truck-1.jpeg",
    alt: `Mobile detailing in ${AREA}, the Royal Rinse mobile detailing truck, washed and detailed`,
    width: 2268,
    height: 4032,
    category: "Trucks",
  },
  {
    src: "/royal-feature/royal-truck-tire-1.jpeg",
    alt: `Wheel and tire detailing in ${AREA}, close-up of a cleaned truck wheel with dressed tire sidewall`,
    width: 2268,
    height: 4032,
    category: "Trucks",
  },
  {
    src: "/royal-exterior/suv-exterior-1.jpeg",
    alt: `SUV mobile detailing in ${AREA}, full-size SUV with a deep gloss finish after a full exterior detail`,
    width: 720,
    height: 1280,
    category: "SUVs",
  },
  {
    src: "/royal-exterior/ford-bronco-1.jpeg",
    alt: `SUV mobile detailing in ${AREA}, off-road SUV with cleaned wheels and detailed bodywork in a driveway`,
    width: 768,
    height: 1024,
    category: "SUVs",
  },
  {
    src: "/royal-exterior/sprinter-van-1.jpeg",
    alt: `Van mobile detailing in ${AREA}, high-roof cargo van detailed on site, cleaned rear doors and wheels`,
    width: 576,
    height: 1024,
    category: "Vans",
  },
  {
    src: "/royal-exterior/sprinter-van-2.jpeg",
    alt: `Van mobile detailing in ${AREA}, high-roof passenger van with a washed and glossed exterior`,
    width: 576,
    height: 1024,
    category: "Vans",
  },
  {
    src: "/royal-exterior/ferrari-exterior-1.jpeg",
    alt: `Exotic car exterior detailing in ${AREA}, sports car with a deep gloss finish after a full exterior detail`,
    width: 900,
    height: 1600,
    category: "Exotic",
  },
  {
    src: "/royal-exterior/suv-exterior-2.jpeg",
    alt: `SUV mobile detailing in ${AREA}, off-road SUV with a clean gloss finish and detailed wheels`,
    width: 1200,
    height: 1600,
    category: "SUVs",
  },
  {
    src: "/royal-feature/white-porsche-1.jpeg",
    alt: `Mobile car detailing in ${AREA}, white sports coupe with a gloss finish, detailed in a residential driveway`,
    width: 2268,
    height: 4032,
    category: "Exotic",
  },
  // Doubles as the proof shot of the mobile setup: the open, stocked van is in
  // frame behind the car. 768px wide — keep it in slots of ~384px or less.
  {
    src: "/royal-feature/mobile-rig-1.jpeg",
    alt: `Mobile detailing service at a customer's home in ${AREA}, electric SUV detailed in the driveway beside the stocked Royal Rinse van`,
    width: 768,
    height: 1024,
    category: "SUVs",
  },
];

/**
 * Close-ups: wheels and engine bays. All 2268x4032, so sharp in any slot.
 * Each is placed once elsewhere on the site as proof of a service that was
 * otherwise only described in text — see lib/serviceImages.ts.
 */
export const detailGallery: GalleryImage[] = [
  {
    src: "/royal-feature/wheel-detail-1.jpeg",
    alt: `Wheel and rim detailing in ${AREA}, gloss black wheel with a cleaned and dressed tire`,
    width: 2268,
    height: 4032,
    category: "Details",
  },
  {
    src: "/royal-feature/wheel-detail-2.jpeg",
    alt: `Wheel and tire detailing in ${AREA}, cleaned black wheel and dressed tire on a sports car`,
    width: 2268,
    height: 4032,
    category: "Details",
  },
  {
    src: "/royal-feature/wheel-detail-3.jpeg",
    alt: `Wheel and rim detailing in ${AREA}, cleaned silver wheel and glossy paintwork on a sports coupe`,
    width: 2268,
    height: 4032,
    category: "Details",
  },
  {
    src: "/royal-feature/engine-bay-1.jpeg",
    alt: `Engine bay cleaning in ${AREA}, degreased and dressed engine bay under an open hood`,
    width: 2268,
    height: 4032,
    category: "Details",
  },
  {
    src: "/royal-feature/engine-bay-2.jpeg",
    alt: `Engine bay cleaning in ${AREA}, cleaned engine bay with dressed plastics and hoses`,
    width: 2268,
    height: 4032,
    category: "Details",
  },
];

/**
 * Newest sedan interior, two after shots. 1080x1350, saved as progressive
 * JPEGs. Cabin shots are filed under Interiors, same as the other sedans
 * in this folder — Sedans is the exterior bucket, and it is still empty.
 *
 * These are also spliced into allGalleryImages right after the lead tile
 * so they sit in the first row of /gallery. featureVehicles and HERO_ORDER
 * are not touched; those are what the hero carousel and the homepage
 * masonry read.
 */
export const sedanInteriorShots: GalleryImage[] = [
  {
    src: "/royal-interior/sedan-interior-front-seats.jpg",
    alt: `Interior car detailing in ${AREA}, sedan cabin with cleaned cloth front seats, center console, and floor mats`,
    width: 1080,
    height: 1350,
    category: "Interiors",
  },
  {
    src: "/royal-interior/sedan-interior-console.jpg",
    alt: `Interior car detailing in ${AREA}, sedan center console with cleaned cupholders, shifter, and armrest`,
    width: 1080,
    height: 1350,
    category: "Interiors",
  },
];

/**
 * Photos in public/royal-interior/. Feeds interiorGallery, which feeds
 * allGalleryImages — so anything added here shows up on /gallery,
 * automatically. (Not the homepage hero — that is an explicit allow-list.)
 */
export const royalInteriorGallery: GalleryImage[] = [
  ...sedanInteriorShots,
  {
    src: "/royal-interior/benz-interior.jpeg",
    alt: `Interior car detailing in ${AREA}, luxury sedan cabin with cleaned cream leather seats, dashboard, and wood trim`,
    width: 900,
    height: 1600,
    category: "Interiors",
  },
  {
    src: "/royal-interior/classic-interior.jpeg",
    alt: `Interior car detailing in ${AREA}, classic car cabin with red and white upholstery, cleaned dashboard and steering wheel`,
    width: 900,
    height: 1600,
    category: "Interiors",
  },
  {
    src: "/royal-interior/classic-interior-2.jpeg",
    alt: `Interior car detailing in ${AREA}, classic car rear bench seat and carpets after a full interior clean`,
    width: 900,
    height: 1600,
    category: "Interiors",
  },
  {
    src: "/royal-interior/porsche-interiors.jpeg",
    alt: `Interior car detailing in ${AREA}, SUV cabin with cleaned tan leather seats, centre console, and floor mats`,
    width: 900,
    height: 1600,
    category: "Interiors",
  },
  {
    src: "/royal-interior/porsche-interiors-2.jpeg",
    alt: `Interior car detailing in ${AREA}, detailed SUV dashboard, vents, and front seats in tan leather`,
    width: 900,
    height: 1600,
    category: "Interiors",
  },
  {
    src: "/royal-interior/porsche-interiors-3.jpeg",
    alt: `Interior car detailing in ${AREA}, SUV rear seats and footwells cleaned and conditioned`,
    width: 900,
    height: 1600,
    category: "Interiors",
  },
  {
    src: "/royal-interior/suv-interior-2.jpeg",
    alt: `Interior car detailing in ${AREA}, SUV cabin with cleaned black leather seats, dashboard, and steering wheel`,
    width: 720,
    height: 1280,
    category: "Interiors",
  },
];

/**
 * The interior page shows the royal-interior folder first, then falls back on
 * the interior shots already captured in the feature set, so the page is never
 * blank while royal-interior is still empty.
 */
export const interiorGallery: GalleryImage[] = [
  ...royalInteriorGallery,
  ...featureVehicles.flatMap((vehicle) => vehicle.interior),
];

export type BeforeAfterPair = {
  id: string;
  /** Names the pair for screen readers. The photos themselves are labeled Before / After. */
  label: string;
  before: GalleryImage;
  after: GalleryImage;
};

/**
 * Headlight restoration on a pickup, two views of the work. 1080x1350 — sharp
 * side by side inside the 72rem gallery container (~540px CSS, about 1080
 * device pixels on a 2x display). Do not promote these to a full-bleed
 * background; they would upscale.
 *
 * APPENDED LAST on purpose. featureVehicles is the head of allGalleryImages,
 * the hero is an allow-list over that set, and the homepage masonry takes one
 * exterior from the first four feature vehicles plus exteriorGallery's first
 * two. These close-ups stay out of all three.
 */
const headlightBefore1: GalleryImage = {
  src: "/royal-feature/pickup-headlight-before-1.jpg",
  alt: `Headlight restoration in ${AREA}, pickup truck headlight before restoration, yellowed and hazy lens`,
  width: 1080,
  height: 1350,
  category: "Trucks",
};

const headlightAfter1: GalleryImage = {
  src: "/royal-feature/pickup-headlight-after-1.jpg",
  alt: `Headlight restoration in ${AREA}, pickup truck headlight after restoration, lens clear`,
  width: 1080,
  height: 1350,
  category: "Trucks",
};

const headlightBefore2: GalleryImage = {
  src: "/royal-feature/pickup-headlight-before-2.jpg",
  alt: `Headlight restoration in ${AREA}, second view of a pickup truck headlight before restoration, oxidized hazy lens`,
  width: 1080,
  height: 1350,
  category: "Trucks",
};

const headlightAfter2: GalleryImage = {
  src: "/royal-feature/pickup-headlight-after-2.jpg",
  alt: `Headlight restoration in ${AREA}, second view of a pickup truck headlight after restoration, lens clear`,
  width: 1080,
  height: 1350,
  category: "Trucks",
};

export const headlightRestorationPairs: BeforeAfterPair[] = [
  {
    id: "pickup-headlight-1",
    label: "First view of a pickup truck headlight, before and after restoration",
    before: headlightBefore1,
    after: headlightAfter1,
  },
  {
    id: "pickup-headlight-2",
    label: "Second view of a pickup truck headlight, before and after restoration",
    before: headlightBefore2,
    after: headlightAfter2,
  },
];

export const headlightRestorationGallery: GalleryImage[] =
  headlightRestorationPairs.flatMap((pair) => [pair.before, pair.after]);

/**
 * Gallery order. The lead tile stays first — allGalleryImages[0] is the
 * fallback photo, and ferrari-hero.jpeg is the hero's slide 0. The new
 * sedan interiors go directly after it so they are in the first row of
 * /gallery, without moving any later shot relative to the others.
 * HERO_ORDER still decides the carousel; this array does not.
 */
const featureShots = featureVehicles.flatMap((vehicle) => [
  ...vehicle.exterior,
  ...vehicle.interior,
]);
const leadIndex = featureShots.findIndex(
  (image) => image.src === "/royal-feature/ferrari-hero.jpeg",
);
const galleryHead =
  leadIndex === -1
    ? [...sedanInteriorShots, ...featureShots]
    : [
        ...featureShots.slice(0, leadIndex + 1),
        ...sedanInteriorShots,
        ...featureShots.slice(leadIndex + 1),
      ];

/** Every photo on the site, de-duplicated by src. Powers the main /gallery. */
export const allGalleryImages: GalleryImage[] = Array.from(
  new Map(
    [
      ...galleryHead,
      ...exteriorGallery,
      ...interiorGallery,
      ...detailGallery,
      ...headlightRestorationGallery,
    ].map((image) => [image.src, image]),
  ).values(),
);

/**
 * ============================================================
 *  HERO ROTATION — a view over allGalleryImages, not a new set.
 * ============================================================
 * The hero shows several tiles at once (3 on desktop), so unlike the /gallery
 * masonry it is sensitive to what sits NEXT TO what. Two adjustments, both
 * about the Ferrari set — three shots of the same cream car taken minutes
 * apart in the same driveway.
 *
 * Nothing here removes a photo from the SITE. /gallery renders
 * allGalleryImages, so anything left out below is still on /gallery.
 */

/**
 * ferrari-hero.jpeg and ferrari-hero-2.jpeg are the same front-three-quarter
 * framing of the same car against the same villa — side by side in a row they
 * read as a stutter rather than two pieces of work. -2 is the keeper: more
 * head-on, and 3840x5120 against the other's 1024x768.
 *
 * ANY surface that shows several photos at once should filter with
 * isNearDuplicate() — the hero row and the homepage "Recent work" masonry both
 * do. /gallery deliberately does not: it renders allGalleryImages, one photo
 * per tile with no pairing implied, so the extra angle is welcome there.
 */
const NEAR_DUPLICATE_SRCS = new Set(["/royal-feature/ferrari-hero.jpeg"]);

export const isNearDuplicate = (src: string) => NEAR_DUPLICATE_SRCS.has(src);

/**
 * Hero rotation: EXOTICS ONLY — the Ferraris, the Porsches and the blue classic
 * coupe. No trucks, SUVs, vans, interiors or close-ups.
 *
 * HERO_ORDER is an ALLOW-LIST and the exact slide sequence. Nothing reaches the
 * hero unless it is named here, so adding a photo to the gallery (even an
 * "Exotic" one) can never change the carousel by accident. Explicit and
 * deterministic (not random), so it's identical on every load.
 *
 * The cream Ferrari (ferrari-hero.jpeg — the driveway shot in front of the
 * Spanish house) is pinned first, so it's HeroCarousel's slide 0:
 * priority/eager-loaded, with the "featured" ring. The rest are hand-sequenced
 * strongest-first, with no two shots of the same car adjacent and the two
 * cream-Ferrari angles 5 apart.
 *
 * The blue classic coupe (corvette-c2-1.jpeg) sits at slide 1, directly behind
 * the lead: a different car, era and colour makes the first viewport read as
 * range rather than repetition.
 *
 * The white Porsche sits at slide 4, between the green Porsche and the cream
 * Ferrari — neither neighbour is white, which keeps it clear of the white
 * Ferraris either side of that stretch.
 *
 * Deliberately NOT here (all still on /gallery):
 *   ferrari-hero-2 ........ same front-3/4 framing as the pinned lead (its
 *                           sharper twin). isNearDuplicate still governs the
 *                           homepage masonry, which keeps -2 and drops -1.
 *   corvette-c2-2 / -3 .... the classic coupe earns ONE hero slot, not three.
 *   vehicle-2-ext-3 ....... wheel close-up, not a car shot.
 *   exterior-1 ............ the classic Chevy — filed "Exotic" for the gallery
 *                           filter, but not a Ferrari, Porsche or the coupe.
 */
const HERO_ORDER = [
  "/royal-feature/ferrari-hero.jpeg", // cream Ferrari, stripe — LEAD (slide 0)
  "/royal-feature/corvette-c2-1.jpeg", // blue classic coupe (slide 1)
  "/royal-exterior/ferrari-exterior-1.jpeg", // white Ferrari
  "/royal-feature/vehicle-2-ext-1.jpg", // green Porsche
  "/royal-feature/white-porsche-1.jpeg", // white Porsche
  "/royal-feature/ferrari-hero-3.jpeg", // cream Ferrari, door open (gap 5 from lead)
  "/royal-feature/vehicle-1-ext-1.jpg", // white Ferrari Roma
  "/royal-feature/vehicle-2-ext-2.jpg", // green Porsche
  "/royal-feature/vehicle-1-ext-2.jpg", // white Ferrari Roma
];

export const heroSlides: GalleryImage[] = HERO_ORDER.map((src) =>
  allGalleryImages.find((image) => image.src === src),
).filter((image): image is GalleryImage => Boolean(image));
