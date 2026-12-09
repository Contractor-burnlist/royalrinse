import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, offerCatalogJsonLd } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import {
  addOns,
  ceramicCoating,
  engineBayCleaning,
  exteriorDetailing,
  interiorDetailing,
  maintenancePlan,
  paintCorrection,
  rvDetailing,
  tiers,
  truckSuvDetailing,
} from "@/lib/services";
import { SERVICE_AREA_LINE } from "@/lib/site";
import { addOnsPhoto } from "@/lib/serviceImages";
import { QuoteCta } from "@/components/QuoteCta";
import { Card, Container, Eyebrow, Icon, Section } from "@/components/ui";
import { Gold } from "@/components/Gold";

export const metadata: Metadata = buildMetadata({
  title: "Auto Detailing Services | Royal Rinse",
  description: `Mobile auto detailing in Menifee and across ${SERVICE_AREA_LINE}: Bronze to Diamond packages, ceramic coating, paint correction, and engine bay cleaning.`,
  path: "/services",
});

/** Name + tagline + link. Depth lives on the detail page, not here. */
function DirectoryCard({
  name,
  tagline,
  href,
  icon,
}: {
  name: string;
  tagline: string;
  href: string;
  icon: string;
}) {
  return (
    <Card className="flex flex-col">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-chrome/10 text-chrome">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <h3 className="mt-5 font-display text-lg font-bold text-ink">{name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{tagline}</p>
      <Link
        href={href}
        aria-label={`Learn more about ${name}`}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
      >
        Learn more
        <span aria-hidden="true">→</span>
      </Link>
    </Card>
  );
}

const tierIcons: Record<string, string> = {
  bronze: "droplet",
  silver: "car",
  gold: "sparkle",
  platinum: "polish",
  diamond: "diamond",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <JsonLd data={offerCatalogJsonLd()} />
      <div className="metal-strong metal-edge-b">
        <Container className="py-16 sm:py-20">
          <Eyebrow>Services</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-metal sm:text-5xl">
            Detailing, <Gold>delivered to you</Gold>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Five packages, ceramic coating, and a full add-on menu, all done on
            site across Menifee, Hemet, and {SERVICE_AREA_LINE}.
          </p>
        </Container>
      </div>

      <Section className="!pb-0">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Packages
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <DirectoryCard
              key={tier.slug}
              name={tier.name}
              tagline={tier.tagline}
              href={`/services/${tier.slug}`}
              icon={tierIcons[tier.slug] ?? "sparkle"}
            />
          ))}
          <DirectoryCard
            name={ceramicCoating.name}
            tagline={ceramicCoating.tagline}
            href={`/services/${ceramicCoating.slug}`}
            icon="shield"
          />
        </div>
      </Section>

      <Section className="!pb-0">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Specialty services
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            paintCorrection,
            engineBayCleaning,
            interiorDetailing,
            exteriorDetailing,
            truckSuvDetailing,
          ].map((service) => (
            <DirectoryCard
              key={service.slug}
              name={service.name}
              tagline={service.tagline}
              href={`/services/${service.slug}`}
              icon="sparkle"
            />
          ))}
        </div>
      </Section>

      <Section id="add-ons" className="!pb-0">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Add-ons
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Bolt any of these onto a package.
        </p>

        {/* List on the left, one proof photo on the right (below on mobile). */}
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {addOns.map((addOn) => (
              <li key={addOn.name} className="flex gap-3">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-chrome" />
                <p className="text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-ink">
                    {addOn.name === "Engine Bay Cleaning" ? (
                      <Link href="/services/engine-bay-cleaning" className="hover:text-accent">
                        {addOn.name}
                      </Link>
                    ) : (
                      addOn.name
                    )}
                  </span>
                  : {addOn.desc}
                </p>
              </li>
            ))}
          </ul>

          <figure className="w-full max-w-xs">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl edge-chrome shadow-2xl">
              <Image
                src={addOnsPhoto.src}
                alt={addOnsPhoto.alt}
                fill
                loading="lazy"
                quality={75}
                // The figure is capped at 20rem on every breakpoint, so the
                // slot is a flat 320px — a 2268px source, never upscaled.
                sizes="320px"
                className="object-cover object-[center_70%]"
              />
            </div>
            <figcaption className="mt-3 text-xs font-medium text-chrome">
              Engine Bay Cleaning, done on site.
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Also available
        </h2>

        <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
          {[maintenancePlan, rvDetailing].map((service) => (
            <li
              key={service.slug}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5"
            >
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-display text-base font-bold text-ink">
                  {service.name}
                </span>
                <span className="mx-2 text-muted">:</span>
                {service.tagline}
              </p>
              <Link
                href={`/services/${service.slug}`}
                aria-label={`Learn more about ${service.name}`}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
              >
                Learn more
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <QuoteCta />
    </>
  );
}
