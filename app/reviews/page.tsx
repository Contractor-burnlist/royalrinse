import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { featuredReviews } from "@/lib/reviews";
import { GoogleRatingSummary } from "@/components/GoogleRatingSummary";
import { GoogleReviewsLink } from "@/components/GoogleReviewsLink";
import { ReviewCard } from "@/components/ReviewCard";
import { Container, Eyebrow, Section } from "@/components/ui";
import { Gold } from "@/components/Gold";

export const metadata: Metadata = buildMetadata({
  title: "Reviews, Mobile Auto Detailing | Royal Rinse",
  description:
    "See what Royal Rinse customers say about our mobile auto detailing across Riverside, San Bernardino, and San Diego counties: real reviews, plus our verified Google profile.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Reviews", path: "/reviews" }])} />
      <div className="metal-strong metal-edge-b">
        <Container className="py-16 sm:py-20">
          <Eyebrow>Reviews</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-metal sm:text-5xl">
            What Our <Gold>Customers</Gold> Say
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Real words from drivers who let us into their driveways, a curated
            selection from our verified Google Business Profile.
          </p>
          <GoogleRatingSummary className="mt-6" />
        </Container>
      </div>

      <Section>
        <ul className="grid gap-6 md:grid-cols-3">
          {featuredReviews.map((review) => (
            <li key={review.name}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <GoogleReviewsLink variant="button">
            See all reviews on Google
          </GoogleReviewsLink>
          <GoogleReviewsLink variant="button">
            Leave us a review on Google
          </GoogleReviewsLink>
        </div>
      </Section>
    </>
  );
}
