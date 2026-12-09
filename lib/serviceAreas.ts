export type CountyName = "Riverside" | "San Bernardino" | "San Diego";

export type City = {
  slug: string;
  name: string;
  county: CountyName;
};

/**
 * ORDER MATTERS: this is the order cities appear in on the service-area hub
 * and in every list built from it. Priority markets lead Riverside County
 * (Menifee, then Hemet) and San Diego County (San Diego). San Bernardino
 * County is served, but those cities are listed in sanBernardinoCityNames
 * rather than here, because they do not have pages yet.
 */
export const cities: City[] = [
  { slug: "menifee", name: "Menifee", county: "Riverside" },
  { slug: "temecula", name: "Temecula", county: "Riverside" },
  { slug: "murrieta", name: "Murrieta", county: "Riverside" },
  { slug: "riverside", name: "Riverside", county: "Riverside" },
  { slug: "wildomar", name: "Wildomar", county: "Riverside" },
  { slug: "lake-elsinore", name: "Lake Elsinore", county: "Riverside" },
  { slug: "canyon-lake", name: "Canyon Lake", county: "Riverside" },
  { slug: "perris", name: "Perris", county: "Riverside" },
  { slug: "hemet", name: "Hemet", county: "Riverside" },
  { slug: "san-jacinto", name: "San Jacinto", county: "Riverside" },
  { slug: "corona", name: "Corona", county: "Riverside" },
  { slug: "moreno-valley", name: "Moreno Valley", county: "Riverside" },
  { slug: "san-diego", name: "San Diego", county: "San Diego" },
  { slug: "escondido", name: "Escondido", county: "San Diego" },
  { slug: "fallbrook", name: "Fallbrook", county: "San Diego" },
  { slug: "la-jolla", name: "La Jolla", county: "San Diego" },
  { slug: "san-marcos", name: "San Marcos", county: "San Diego" },
  { slug: "carlsbad", name: "Carlsbad", county: "San Diego" },
  { slug: "vista", name: "Vista", county: "San Diego" },
  { slug: "oceanside", name: "Oceanside", county: "San Diego" },
  { slug: "poway", name: "Poway", county: "San Diego" },
];

/**
 * The five PRIORITY markets, in priority order: Menifee (home base), Temecula,
 * Murrieta, Riverside, San Diego. They lead the footer, the homepage, the
 * FAQ, the fact block and the schema areaServed list. Each has a dedicated,
 * hand-written page in lib/cityPages.ts.
 *
 * La Jolla and Escondido also have hand-written pages; they stay live but are
 * SECONDARY and are not featured ahead of these five anywhere.
 */
export const priorityCitySlugs = [
  "menifee",
  "hemet",
  "temecula",
  "murrieta",
  "riverside",
  "san-diego",
] as const;

/**
 * Cities in the header menu. Hemet, San Jacinto, and Perris are in the menu
 * because they are core Riverside County markets, not because they outrank
 * the priority list everywhere else.
 */
export const navCitySlugs = [
  "menifee",
  "hemet",
  "san-jacinto",
  "perris",
  "moreno-valley",
  "temecula",
  "murrieta",
  "riverside",
  "corona",
  "san-diego",
  "fallbrook",
  "escondido",
] as const;

export const priorityCities: City[] = priorityCitySlugs
  .map((slug) => cities.find((city) => city.slug === slug))
  .filter((city): city is City => Boolean(city));

/** Every other city we serve, in list order. */
export const secondaryCities: City[] = cities.filter(
  (city) => !(priorityCitySlugs as readonly string[]).includes(city.slug),
);

export const navCities: City[] = navCitySlugs
  .map((slug) => cities.find((city) => city.slug === slug))
  .filter((city): city is City => Boolean(city));

/** Footer and homepage chips: the header cities, so new pages are linked. */
export const featuredCities: City[] = navCities;

export const counties = ["Riverside", "San Bernardino", "San Diego"] as const;

/**
 * San Bernardino County cities we travel to. They do not have their own pages.
 * A page needs a real local job to show, and we do not have one yet.
 */
export const sanBernardinoCityNames = [
  "Fontana",
  "Rialto",
  "Redlands",
  "San Bernardino",
] as const;

export function citiesInCounty(county: City["county"]): City[] {
  return cities.filter((city) => city.county === county);
}

export function getCity(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}
