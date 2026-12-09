/**
 * Central SEO helpers: one metadata builder every page uses (so canonical +
 * Open Graph + Twitter are consistent and never duplicated), and the site-wide
 * LocalBusiness / Organization / WebSite JSON-LD graph.
 */

import type { Metadata } from "next";
import { HCP_BOOKING_URL } from "@/lib/hcp";
import { cities, sanBernardinoCityNames } from "@/lib/serviceAreas";
import { serviceDetails } from "@/lib/services";
import {
  FACEBOOK_URL,
  GOOGLE_MAPS_URL,
  GOOGLE_PLACE_ID,
  INSTAGRAM_URL,
  OPENING_HOURS,
  PHONE_SCHEMA,
  PRICE_RANGE,
  SERVICE_AREA_COUNTIES,
  SERVICE_AREA_LINE,
  THUMBTACK_URL,
  site,
} from "@/lib/site";
import { absoluteUrl, PRODUCTION_URL, siteUrl } from "@/lib/url";

/** Logo + a default social image, both absolute. */
export const LOGO_URL = absoluteUrl("/royal-logo.jpeg");

/** The LocalBusiness node's @id, for `worksFor` and other references. */
export const BUSINESS_ID = `${siteUrl}/#business`;
const ORGANIZATION_ID = `${siteUrl}/#organization`;

const cityServed = (name: string) => ({ "@type": "City" as const, name: `${name}, CA` });

const countyServed = SERVICE_AREA_COUNTIES.map((name) => ({
  "@type": "AdministrativeArea" as const,
  name,
}));

/**
 * One service-area list for the whole site. City pages name their own city.
 * They do not publish a different business-level areaServed.
 */
export const AREA_SERVED = [
  ...cities.map((city) => cityServed(city.name)),
  ...sanBernardinoCityNames.map((name) => cityServed(name)),
  ...countyServed,
];

/** Alias kept so existing imports stay valid. Same list, every page. */
export const AREA_SERVED_PRIMARY = AREA_SERVED;

export const CATALOG_ID = `${absoluteUrl("/services")}#catalog`;

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function offerCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": CATALOG_ID,
    name: "Mobile auto detailing services",
    itemListElement: [
      ...serviceDetails.map((detail) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${absoluteUrl(`/services/${detail.slug}`)}#service` },
      })),
      {
        "@type": "Offer",
        itemOffered: { "@id": `${absoluteUrl("/fleet")}#service` },
      },
    ],
  };
}

/** What the business is expert in, for entity resolution. */
const KNOWS_ABOUT = [
  "Mobile auto detailing",
  "Ceramic coating",
  "Paint correction",
  "Interior detailing",
  "Engine bay cleaning",
  "Fleet detailing",
  "Exotic car detailing",
  "Luxury car detailing",
  "Classic car care",
  "Deionized water washing",
];

/** Reference to the one business node. Do not repeat name, phone, or areaServed. */
export const PROVIDER_REF = { "@id": BUSINESS_ID };

/**
 * BreadcrumbList JSON-LD. Pass the trail BELOW the homepage; Home is added
 * first automatically.
 */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Build page metadata. Pass a root-relative `path` and you get a self-canonical
 * page with Open Graph + Twitter filled in. Omit `image` to use the
 * site-wide card (app/opengraph-image.tsx, linked explicitly below); pass one
 * for a page-specific share image (e.g. a blog cover).
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const url = absoluteUrl(path);
  /**
   * A page-level `openGraph` object replaces the root one wholesale, so the
   * file-based card in app/opengraph-image.tsx is NOT inherited once a page
   * sets openGraph. Point at it explicitly when no page image is given.
   */
  const images = image
    ? [{ url: image }]
    : [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${site.legalName}, Mobile Auto Detailing, ${SERVICE_AREA_LINE}`,
        },
      ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: site.legalName,
      locale: "en_US",
      images,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [absoluteUrl("/twitter-image")],
    },
  };
}

/**
 * Site-wide JSON-LD graph: the AutoWash local business (a Service-Area
 * business — no public storefront address), plus Organization and WebSite
 * nodes. Emitted once in the root layout; other pages reference @id where
 * useful.
 */
export function siteJsonLd() {
  const businessId = BUSINESS_ID;

  const business: Record<string, unknown> = {
    // AutomotiveBusiness is the primary type. AutoWash is included because
    // the company holds a California DLSE car wash registration and the work
    // includes washing. No street address: customers are served at their
    // own home or office.
    "@type": ["AutomotiveBusiness", "AutoWash"],
    "@id": businessId,
    name: site.legalName,
    url: siteUrl,
    telephone: PHONE_SCHEMA,
    email: site.email,
    image: absoluteUrl("/opengraph-image"),
    logo: LOGO_URL,
    priceRange: PRICE_RANGE,
    description: `Mobile auto detailing based in Menifee, California. Self-contained vans with their own water and power and a deionized water rinse. Interior and exterior detailing, ceramic coating, paint correction, engine bay cleaning, and RV and fleet detailing at your home or office across ${SERVICE_AREA_LINE}.`,
    slogan: site.tagline,
    knowsAbout: KNOWS_ABOUT,
    parentOrganization: { "@id": ORGANIZATION_ID },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Menifee",
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: AREA_SERVED,
    hasMap: GOOGLE_MAPS_URL,
    sameAs: [GOOGLE_MAPS_URL, FACEBOOK_URL, INSTAGRAM_URL, THUMBTACK_URL],
    identifier: {
      "@type": "PropertyValue",
      propertyID: "California DLSE Car Wash Registration",
      value: site.licenseNumber,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...OPENING_HOURS.days],
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
    ],
    potentialAction: {
      "@type": "ReserveAction",
      target: HCP_BOOKING_URL,
      name: "Book a mobile detail",
    },
    hasOfferCatalog: { "@id": CATALOG_ID },
    additionalProperty: {
      "@type": "PropertyValue",
      propertyID: "Google Place ID",
      value: GOOGLE_PLACE_ID,
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: site.legalName,
        alternateName: site.name,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: LOGO_URL,
          width: 1254,
          height: 1254,
        },
        image: LOGO_URL,
        email: site.email,
        telephone: PHONE_SCHEMA,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: PHONE_SCHEMA,
          contactType: "customer service",
          areaServed: "US-CA",
          availableLanguage: "English",
        },
        sameAs: [GOOGLE_MAPS_URL, FACEBOOK_URL, INSTAGRAM_URL, THUMBTACK_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.legalName,
        publisher: { "@id": businessId },
      },
    ],
  };
}

export { PRODUCTION_URL };
