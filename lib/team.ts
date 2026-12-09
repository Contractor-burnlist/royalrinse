import { cities, sanBernardinoCityNames } from "@/lib/serviceAreas";

/**
 * Both technicians cover the same places: every city page, the San Bernardino
 * County cities we travel to, and the three counties. This is service area,
 * not a home address.
 */
export const technicianCoverage: string[] = [
  "Riverside County",
  "San Bernardino County",
  "San Diego County",
  ...cities.map((city) => city.name),
  ...sanBernardinoCityNames,
];

/**
 * The technicians shown in "Meet the Team" on /about. Single source of truth:
 * the cards and the Person JSON-LD both read from this list.
 *
 * Optional fields. Add any of these to a person below and the card shows it;
 * leave it out and the card shows nothing in its place:
 *   yearsDetailing?: number    photo badge reads "{n}+ YEARS DETAILING";
 *                              unset, it reads "SEASONED PRO DETAILER"
 *   specialties?:    string[]  gold-outline chips
 *   certifications?: string[]  chips with a badge icon
 *   favoriteJob?:    string    one short labeled line
 *   quote?:          string    pull quote, no quote marks needed
 *
 * `covers` lists the areas a technician serves. Andre's bio is where we say
 * he is based in Hemet. That is not repeated as a separate home field.
 * `photoFocus` is the CSS object-position for the 4:5 crop of their photo on
 * /about; `homePhotoFocus` is the one for the 3:2 crop on the homepage.
 */

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  photoFocus: string; // CSS object-position, e.g. "50% 25%"
  homePhotoFocus?: string; // homepage 3:2 crop; falls back to photoFocus
  since: string; // start date at Royal Rinse; kept in the data, not shown on the card
  covers: string[]; // service areas, NOT home city
  bio: string;
  yearsDetailing?: number; // total years detailing professionally
  specialties?: string[]; // optional, render only if present
  certifications?: string[]; // optional, render only if present
  favoriteJob?: string; // optional, render only if present
  quote?: string; // optional, render only if present
};

export const team: TeamMember[] = [
  {
    slug: "andre",
    name: "Andre",
    role: "Founding Technician",
    photo: "/team/andre.png",
    // Wide shot: Andre stands at the right edge, beside the van. The 4:5 crop
    // keeps the full width, so only the vertical value moves the frame; the
    // horizontal value marks where he stands and anchors the hover zoom.
    photoFocus: "86% 62%",
    homePhotoFocus: "86% 71%",
    since: "April 2026",
    covers: technicianCoverage,
    bio: "Andre has been detailing cars professionally for years. He perfected his craft working on vehicles for other shops before putting his own name on the door with Royal Rinse. He is based in Hemet. He and Luna cover the same cities across Riverside County, San Bernardino County, and San Diego County. Every detail that leaves our vans is held to the standard he built over all those years.",
    // yearsDetailing, specialties, certifications, favoriteJob, quote: leave out until Tim provides them
  },
  {
    slug: "luna",
    name: "Luna",
    role: "Detail Technician",
    photo: "/team/luna.png",
    photoFocus: "47% 45%",
    homePhotoFocus: "47% 64%",
    since: "August 2026",
    covers: technicianCoverage,
    bio: "Luna is a seasoned detailer with years of hands-on experience behind her. She runs our second van and brings that same showroom standard to every city Andre covers, across Riverside County, San Bernardino County, and San Diego County.",
  },
];

/**
 * The gold badge on a technician's photo, on /about and the homepage alike.
 * Experience only, never the Royal Rinse start date, and a number only when
 * yearsDetailing is set. Rendered in caps by CSS.
 */
export function experienceBadge(member: TeamMember): string {
  return member.yearsDetailing
    ? `${member.yearsDetailing}+ Years Detailing`
    : "Seasoned Pro Detailer";
}
