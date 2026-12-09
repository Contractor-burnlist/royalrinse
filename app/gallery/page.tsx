import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { allGalleryImages } from "@/lib/gallery";
import { FilterableGallery } from "@/components/FilterableGallery";
import { HeadlightBeforeAfter } from "@/components/HeadlightBeforeAfter";
import { QuoteCta } from "@/components/QuoteCta";
import { Container, Eyebrow } from "@/components/ui";
import { Gold } from "@/components/Gold";

export const metadata: Metadata = buildMetadata({
  title: "Detailing Gallery, Riverside, San Bernardino & San Diego | Royal Rinse",
  description:
    "Photos of recent Royal Rinse mobile detailing work across Riverside, San Bernardino, and San Diego counties: exotics, SUVs, trucks, vans and interiors. Filter by category.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Gallery", path: "/gallery" }])} />
      <div className="metal-strong metal-edge-b">
        <Container className="py-16 sm:py-20">
          <Eyebrow>Gallery</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-metal sm:text-5xl">
            Our <Gold>work</Gold>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Every vehicle below was detailed on site, in a driveway, not a shop.
            Filter by category to see the work that&rsquo;s relevant to you.
          </p>
        </Container>
      </div>

      <HeadlightBeforeAfter />

      {/* Edge-to-edge: breaks out of the container for a fuller showcase. */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[110rem] px-3 sm:px-5">
          <FilterableGallery images={allGalleryImages} />
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
