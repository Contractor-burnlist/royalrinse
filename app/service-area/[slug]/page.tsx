import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity, type City } from "@/lib/serviceAreas";
import { cityCover, getCityPage, type CityPage } from "@/lib/cityPages";
import { ceramicCoating, engineBayCleaning, exteriorDetailing, interiorDetailing, paintCorrection, tiers } from "@/lib/services";
import {
  site,
  telHref,
} from "@/lib/site";
import { team } from "@/lib/team";
import { absoluteUrl } from "@/lib/url";
import { breadcrumbJsonLd, buildMetadata, BUSINESS_ID, faqJsonLd } from "@/lib/seo";
import { servicesSentence } from "@/lib/facts";
import { JsonLd } from "@/components/JsonLd";
import { BookNowButton } from "@/components/BookNowButton";
import { QuoteCta } from "@/components/QuoteCta";
import { ButtonAnchor, Card, Container, Eyebrow, Icon, Section } from "@/components/ui";
import { Gold } from "@/components/Gold";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return cities.map((city) => ({ slug: city.slug }));
}

/**
 * Title tags aim for 55-60 characters. City names run 5 to 13 letters, so
 * one template cannot hit that window for every city: take the first
 * variant that fits.
 */
function cityTitle(name: string) {
  return `Mobile Car Detailing in ${name}, CA | Royal Rinse`;
}

/** Same idea for the fallback description: 150-160 characters. */
function cityDescription(city: { name: string; county: string }) {
  const variants = [
    `Royal Rinse brings professional mobile auto detailing to ${city.name} in ${city.county} County. We come to your home or office: licensed, insured, fully self-contained.`,
    `Royal Rinse brings mobile auto detailing to ${city.name} in ${city.county} County. We come to your home or office: licensed, insured, bonded, fully self-contained.`,
  ];
  return (
    variants.find((d) => d.length >= 150 && d.length <= 160) ?? variants[1]
  );
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const city = getCity(params.slug);
  if (!city) return {};

  const page = getCityPage(params.slug);
  return buildMetadata({
    title: cityTitle(city.name),
    description: page?.metaDescription ?? cityDescription(city),
    path: `/service-area/${city.slug}`,
  });
}

const tierIcons: Record<string, string> = {
  bronze: "droplet",
  silver: "car",
  gold: "sparkle",
  platinum: "polish",
  diamond: "diamond",
};

const services = [
  ...tiers.map((tier) => ({
    slug: tier.slug,
    name: tier.name,
    tagline: tier.tagline,
    icon: tierIcons[tier.slug] ?? "sparkle",
  })),
  {
    slug: ceramicCoating.slug,
    name: ceramicCoating.name,
    tagline: ceramicCoating.tagline,
    icon: "shield",
  },
  {
    slug: paintCorrection.slug,
    name: paintCorrection.name,
    tagline: paintCorrection.tagline,
    icon: "polish",
  },
  {
    slug: engineBayCleaning.slug,
    name: engineBayCleaning.name,
    tagline: engineBayCleaning.tagline,
    icon: "car",
  },
  {
    slug: interiorDetailing.slug,
    name: interiorDetailing.name,
    tagline: interiorDetailing.tagline,
    icon: "seat",
  },
  {
    slug: exteriorDetailing.slug,
    name: exteriorDetailing.name,
    tagline: exteriorDetailing.tagline,
    icon: "droplet",
  },
];

/** Service JSON-LD scoped to this city. The provider is the sitewide business @id. */
function CitySchema({ city, page }: { city: City; page?: CityPage }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/service-area/${city.slug}`)}#service`,
    serviceType: "Mobile auto detailing",
    name: `Mobile Auto Detailing in ${city.name}, CA`,
    description: page?.answer,
    provider: { "@id": BUSINESS_ID },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: `${city.county} County, CA`,
      },
    },
    url: absoluteUrl(`/service-area/${city.slug}`),
  };
  return (
    <>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Service Area", path: "/service-area" },
          { name: city.name, path: `/service-area/${city.slug}` },
        ])}
      />
      {page?.faqs?.length ? <JsonLd data={faqJsonLd(page.faqs)} /> : null}
    </>
  );
}

/**
 * The plain statement every city page carries, in real text: who provides
 * what, where, and that we come to them. Answer engines quote sentences like
 * this one verbatim.
 */
function CityFactLine({ city }: { city: City }) {
  return (
    <p className="text-lg leading-relaxed text-ink">
      Royal Rinse provides mobile auto detailing in {city.name}, California. We
      come to your home or office anywhere in {city.name}.{" "}
      <span className="text-muted">{servicesSentence}</span>
    </p>
  );
}

/** Licensed & Insured · CA DLSE · 10% Military Discount · Mobile — one place. */
function TrustLine({ className = "" }: { className?: string }) {
  const items = [
    "Licensed & Insured",
    `CA DLSE ${site.licenseNumber}`,
    "10% Military Discount",
    "Mobile: We Come To You",
  ];
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted ${className}`}
    >
      {items.map((item, index) => (
        <span key={item} className="flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="text-accent">
              ·
            </span>
          ) : null}
          <span className="text-chrome">{item}</span>
        </span>
      ))}
    </p>
  );
}

function ServicesGrid({ intro, cityName }: { intro: string; cityName: string }) {
  return (
    <Section className="!pb-0">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        Services available in {cityName}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        {intro} See the full lineup on our{" "}
        <Link
          href="/packages"
          className="font-semibold text-accent transition-colors hover:text-ink"
        >
          packages page
        </Link>
        .
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.slug} className="flex flex-col">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-chrome/10 text-chrome">
              <Icon name={service.icon} className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">
              {service.name}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {service.tagline}
            </p>
            <Link
              href={`/services/${service.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
            >
              Learn more
              <span aria-hidden="true">→</span>
            </Link>
          </Card>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
        >
          All services
          <span aria-hidden="true">→</span>
        </Link>
        <Link
          href="/packages"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
        >
          Compare packages
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  );
}

/** Urgency CTA band with the city-specific "we come to you" line. */
function CityCta({ ctaLine }: { ctaLine: string }) {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-xl metal-strong metal-dim metal-edge-t edge-chrome px-6 py-14 text-center shadow-card sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-chrome/5 blur-3xl"
        />
        <div className="relative">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Ready for a showroom finish?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted">{ctaLine}</p>
          <p className="mx-auto mt-6 max-w-md text-sm font-semibold text-chrome">
            Same-week appointments available. Call now for an instant quote.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            {/* Booking online is the preferred path, so it leads. */}
            <BookNowButton>Book Now</BookNowButton>
            <ButtonAnchor href={telHref} variant="secondary">
              Call now for an instant quote
            </ButtonAnchor>
          </div>

          <TrustLine className="mt-8 justify-center" />
        </div>
      </div>
    </Section>
  );
}

/** The rich, hand-written page for the six showcase cities. */
function OwnerTodo({ note }: { note: string }) {
  return (
    <span hidden dangerouslySetInnerHTML={{ __html: `<!-- TODO(owner): ${note} -->` }} />
  );
}

function WhoCovers({ city }: { city: City }) {
  return (
    <Section className="!pb-0">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        Who comes to {city.name}
      </h2>
      <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
        Andre, our Founding Technician, and Luna, our Detail Technician, both cover{" "}
        {city.name} and every other city we serve in Riverside County, San Bernardino
        County, and San Diego County.
        {city.slug === "hemet" || city.slug === "san-jacinto"
          ? " Andre is based in Hemet."
          : null}
      </p>
      <p className="mt-4 flex flex-wrap gap-4">
        {team.map((member) => (
          <Link
            key={member.slug}
            href={`/about#${member.slug}`}
            className="text-sm font-semibold text-accent transition-colors hover:text-ink"
          >
            Meet {member.name}
          </Link>
        ))}
      </p>
    </Section>
  );
}

function UniqueCityPage({ city, page }: { city: City; page: CityPage }) {
  const cover = cityCover(page);
  const neighbors = (page.neighbors ?? [])
    .map((slug) => getCity(slug))
    .filter((item): item is City => Boolean(item));

  return (
    <>
      <CitySchema city={city} page={page} />

      {/* Hero: copy on the left, a unique framed cover photo on the right. */}
      <div className="rule-chrome-b metal-inset">
        <Container className="py-12 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <Eyebrow>{city.county} County</Eyebrow>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-metal sm:text-5xl">
                Mobile Auto Detailing in <Gold>{city.name}</Gold>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-chrome">
                {page.subhead}
              </p>
              <TrustLine className="mt-6" />
              <Link
                href="/service-area"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
              >
                <span aria-hidden="true">←</span>
                All service areas
              </Link>
            </div>

            {cover ? (
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl edge-chrome shadow-2xl">
                <Image
                  src={cover.src}
                  alt={`${cover.alt}, shown on the ${city.name} service page`}
                  fill
                  priority
                  quality={75}
                  // Half the container on lg (~540px), near-full-width below —
                  // matched to the slot so 900px sources never upscale.
                  sizes="(min-width: 1024px) 540px, 92vw"
                  className="object-cover object-center"
                />
              </div>
            ) : null}
          </div>
        </Container>
      </div>

      {/* Unique, city-specific intro, led by the plain fact statement. */}
      <Section className="!pb-0">
        <div className="max-w-[62ch] space-y-5 text-base leading-relaxed text-muted">
          {page.answer ? <p className="text-lg leading-relaxed text-ink">{page.answer}</p> : null}
          <CityFactLine city={city} />
          {page.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </Section>

      {/* Local angle: which services matter most here. */}
      <Section className="!pb-0">
        <div className="rounded-2xl surface-machined edge-chrome p-6 shadow-card sm:p-10">
          <Eyebrow>Local focus</Eyebrow>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {page.angleHeading}
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
            {page.angleBody}
          </p>
        </div>
      </Section>

      {page.neighborhoods?.length ? (
        <Section className="!pb-0">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Neighborhoods we come to in {city.name}
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {page.neighborhoods.map((place) => (
              <li key={place} className="flex gap-3 text-sm leading-relaxed text-muted">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-chrome" />
                {place}
              </li>
            ))}
          </ul>
          {page.conditions ? (
            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted">{page.conditions}</p>
          ) : null}
        </Section>
      ) : null}

      <WhoCovers city={city} />

      <Section className="!pb-0">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Work in {city.name}
        </h2>
        <OwnerTodo note="add a real local job photo/story" />
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          The gallery shows exteriors, interiors, and coatings done at customers&apos; homes.
          This page does not yet have a photo or a write-up of a specific job in {city.name}.
        </p>
        <Link
          href="/gallery"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
        >
          See the gallery
          <span aria-hidden="true">→</span>
        </Link>
      </Section>

      <ServicesGrid intro={page.servicesIntro} cityName={city.name} />

      {neighbors.length ? (
        <Section className="!pb-0">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Nearby cities
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {neighbors.map((neighbor) => (
              <li key={neighbor.slug}>
                <Link
                  href={`/service-area/${neighbor.slug}`}
                  className="inline-flex items-center rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-chrome transition-colors hover:text-ink"
                >
                  {neighbor.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {page.faqs?.length ? (
        <Section className="!pb-0">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Questions about detailing in {city.name}
          </h2>
          <dl className="mt-6 max-w-3xl divide-y divide-hairline">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="py-6 first:pt-0">
                <dt className="font-display text-lg font-bold text-ink">{faq.question}</dt>
                <dd className="mt-2 text-base leading-relaxed text-muted">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      <CityCta ctaLine={page.ctaLine} />
    </>
  );
}

/** Generic fallback for cities without a hand-written page (still valid, no 404). */
function TemplatedCityPage({ city }: { city: City }) {
  return (
    <>
      <CitySchema city={city} />

      <div className="rule-chrome-b metal-inset">
        <Container className="py-16 sm:py-20">
          <Eyebrow>{city.county} County</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-metal sm:text-5xl">
            Mobile Auto Detailing in <Gold>{city.name}</Gold>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            We come to you in {city.name}. Our fully self-contained mobile rig arrives at
            your home or office and details your vehicle right where it sits: no
            drop-off, no waiting room, no lost afternoon.
          </p>
          <TrustLine className="mt-6" />
          <Link
            href="/service-area"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span>
            All service areas
          </Link>
        </Container>
      </div>

      <Section className="!pb-0">
        <div className="max-w-[62ch]">
          <CityFactLine city={city} />
        </div>
      </Section>

      <WhoCovers city={city} />

      <ServicesGrid
        intro={`Every Royal Rinse package is available in ${city.name}.`}
        cityName={city.name}
      />

      <QuoteCta heading={`Ready for a showroom finish in ${city.name}?`} />
    </>
  );
}

export default function CityPage({ params }: { params: Params }) {
  const city = getCity(params.slug);
  if (!city) notFound();

  const page = getCityPage(params.slug);
  return page ? (
    <UniqueCityPage city={city} page={page} />
  ) : (
    <TemplatedCityPage city={city} />
  );
}
