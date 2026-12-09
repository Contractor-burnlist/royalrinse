import Image from "next/image";
import Link from "next/link";
import {
  FACEBOOK_URL,
  GOOGLE_REVIEWS_URL,
  INSTAGRAM_URL,
  PHONE_ARIA,
  SERVICE_AREA_LINE,
  SERVICE_AREA_PRIORITY,
  mailHref,
  site,
  telHref,
  THUMBTACK_URL,
} from "@/lib/site";
import { featuredCities } from "@/lib/serviceAreas";
import { ceramicCoating, engineBayCleaning, paintCorrection, tiers } from "@/lib/services";
import { BusinessFacts } from "@/components/BusinessFacts";
import { MilitaryDiscountBadge } from "@/components/MilitaryDiscountBadge";
import {
  BrandChip,
  FacebookMark,
  GoogleMark,
  InstagramMark,
  ThumbtackMark,
  brandChipSizes,
} from "@/components/SocialMarks";
import { Container } from "@/components/ui";

/** Footer social row, in this order. */
const socialProfiles = [
  { name: "Google", href: GOOGLE_REVIEWS_URL, Mark: GoogleMark },
  { name: "Facebook", href: FACEBOOK_URL, Mark: FacebookMark },
  { name: "Instagram", href: INSTAGRAM_URL, Mark: InstagramMark },
  { name: "Thumbtack", href: THUMBTACK_URL, Mark: ThumbtackMark },
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-chrome">
      {children}
    </h2>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark metal-footer">
      <Container>
        <BusinessFacts />

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex" aria-label="Royal Rinse, home">
              <Image
                src="/royal-logo.jpeg"
                alt="Royal Rinse mobile auto detailing"
                width={1254}
                height={1254}
                className="h-44 w-auto rounded-xl border border-hairline"
                sizes="176px"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted">{site.tagline}</p>
            <p className="mt-6 text-sm font-medium text-chrome">{site.license}</p>

            <MilitaryDiscountBadge size="md" className="mt-6" />
          </div>

          <div>
            <ColumnHeading>Contact</ColumnHeading>
            <address className="mt-4 space-y-2 text-sm not-italic text-muted">
              <p className="font-semibold text-chrome">{site.legalName}</p>
              <p>
                <a
                  href={telHref}
                  aria-label={PHONE_ARIA}
                  className="transition-colors hover:text-ink"
                >
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={mailHref} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </p>
              <p>{SERVICE_AREA_PRIORITY}</p>
            </address>

            {/* Social and review profiles: official marks on white chips,
                muted until hover. */}
            <ul aria-label="Royal Rinse online" className="mt-5 flex items-center gap-3">
              {socialProfiles.map(({ name, href, Mark }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Royal Rinse on ${name}, opens in a new tab`}
                    className="group/brand block rounded-full opacity-75 transition-opacity hover:opacity-100 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                  >
                    <BrandChip size="lg">
                      <Mark className={brandChipSizes.lg.mark} />
                    </BrandChip>
                  </a>
                </li>
              ))}
            </ul>

            <dl className="mt-6 space-y-1.5 text-sm text-muted">
              {site.hours.map((entry) => (
                <div key={entry.days} className="flex justify-between gap-4">
                  <dt>{entry.days}</dt>
                  <dd className="text-chrome">{entry.time}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2 text-sm text-muted">
              <li>
                <Link href="/book" className="transition-colors hover:text-ink">
                  Book online
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-ink">
                  Contact &amp; map
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-colors hover:text-ink">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="transition-colors hover:text-ink">
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>

          <nav aria-label="Service areas">
            <ColumnHeading>Service Area</ColumnHeading>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {featuredCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/service-area/${city.slug}`}
                    className="transition-colors hover:text-ink"
                  >
                    {city.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/service-area"
                  className="font-semibold text-chrome transition-colors hover:text-ink"
                >
                  View all service areas <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer">
            <ColumnHeading>Services</ColumnHeading>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {[...tiers, ceramicCoating, paintCorrection, engineBayCleaning].map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-ink"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="transition-colors hover:text-ink">
                  All services
                </Link>
              </li>
              <li>
                <Link href="/fleet" className="transition-colors hover:text-ink">
                  Fleet &amp; Commercial
                </Link>
              </li>
              <li>
                <Link href="/packages" className="transition-colors hover:text-ink">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/offers" className="transition-colors hover:text-ink">
                  Offers
                </Link>
              </li>
              <li>
                <Link href="/gift-cards" className="transition-colors hover:text-ink">
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link href="/referral" className="transition-colors hover:text-ink">
                  Referral Program
                </Link>
              </li>
              <li>
                <Link
                  href="/ceramic-warranty"
                  className="transition-colors hover:text-ink"
                >
                  Ceramic Warranty
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="transition-colors hover:text-ink">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-ink">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-ink">
                  Blog
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-hairline py-6 text-xs text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>
            Mobile auto detailing in Menifee, Temecula &amp; throughout{" "}
            {SERVICE_AREA_LINE}.
          </p>
          <ul className="flex gap-4">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-ink">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-ink">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
