import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPostDate, getPost, posts, readingMinutes } from "@/lib/blog";
import { SERVICE_AREA_LINE, site, telHref } from "@/lib/site";
import { team } from "@/lib/team";
import { absoluteUrl } from "@/lib/url";
import { breadcrumbJsonLd, BUSINESS_ID, LOGO_URL } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { BlogBody } from "@/components/BlogBody";
import { BookNowButton } from "@/components/BookNowButton";
import { ButtonAnchor, Container, Eyebrow, Section } from "@/components/ui";

type Params = { slug: string };

/** Every post is a static page — no runtime rendering for content that never changes. */
export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};

  const canonical = `/blog/${post.slug}`;

  const description = post.metaDescription ?? post.excerpt.slice(0, 155);

  return {
    title: post.seoTitle ?? `${post.title} | Royal Rinse`,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: canonical,
      publishedTime: post.date,
      modifiedTime: post.dateModified ?? post.date,
      authors: [post.author],
      images: post.coverImage ? [{ url: post.coverImage.src }] : undefined,
    },
  };
}

export default function BlogPostPage({ params }: { params: Params }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  /**
   * BlogPosting schema. Kept to fields we can state truthfully: dateModified
   * is the post's own dateModified (or its publish date when it has never
   * been edited), and the logo is the real 1254x1254 file.
   */
  const authorMember = post.authorSlug
    ? team.find((member) => member.slug === post.authorSlug)
    : undefined;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    abstract: post.summary,
    datePublished: post.date,
    dateModified: post.dateModified ?? post.date,
    author: authorMember
      ? { "@id": `${absoluteUrl("/about")}#${authorMember.slug}` }
      : {
          "@type": "Organization",
          name: site.legalName,
          url: absoluteUrl("/"),
        },
    publisher: {
      "@id": BUSINESS_ID,
      name: site.legalName,
      logo: { "@type": "ImageObject", url: LOGO_URL, width: 1254, height: 1254 },
    },
    // Absolute: crawlers resolve JSON-LD URLs from their own origin, so a
    // bare "/blog/x" here is either ignored or resolved against the wrong host.
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
    ...(post.coverImage ? { image: [absoluteUrl(post.coverImage.src)] } : {}),
  };

  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        <div className="metal-strong metal-edge-b">
          <Container className="py-16 sm:py-20">
            <Eyebrow>Blog</Eyebrow>

            <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-metal sm:text-5xl">
              {post.title}
            </h1>

            <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
              {authorMember ? (
                <Link href={`/about#${authorMember.slug}`} className="font-semibold text-chrome hover:text-ink">
                  {authorMember.name}, {authorMember.role}
                </Link>
              ) : (
                <span className="text-chrome">{post.author}</span>
              )}
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {post.dateModified && post.dateModified !== post.date ? (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.dateModified}>Updated {formatPostDate(post.dateModified)}</time>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{readingMinutes(post)} min read</span>
            </p>

            <Link
              href="/blog"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
            >
              <span aria-hidden="true">←</span>
              All articles
            </Link>
          </Container>
        </div>

        {post.coverImage ? (
          <Container className="pt-10 sm:pt-14">
            {/* 21:9 keeps a portrait source from eating the fold while still
                reading as a banner. Sized to the container, never the viewport. */}
            <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl edge-chrome shadow-2xl">
              <Image
                src={post.coverImage.src}
                alt={post.coverAlt ?? post.coverImage.alt}
                fill
                priority
                quality={75}
                sizes="(max-width: 1152px) 92vw, 1088px"
                className="object-cover object-center"
              />
            </div>
          </Container>
        ) : null}

        <Section className="!pb-0 !pt-12 sm:!pt-16">
          {/* The direct answer comes first, then the facts worth lifting,
              then the full article. */}
          <div className="max-w-[54ch]">
            <p className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
              {post.summary}
            </p>
            <section
              aria-labelledby="key-takeaways"
              className="metal-soft edge-chrome mt-8 rounded-xl p-6"
            >
              <h2
                id="key-takeaways"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-chrome"
              >
                Key takeaways
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {post.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-chrome"
                    />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-12">
            <BlogBody blocks={post.body} />
          </div>

          {post.faqs?.length ? (
            <section aria-labelledby="post-faq" className="mt-16 max-w-[54ch]">
              <h2
                id="post-faq"
                className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Frequently asked questions
              </h2>
              <div className="mt-6 divide-y divide-hairline border-y border-hairline">
                {post.faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </Section>
      </article>

      {/* Closing CTA band. */}
      <Section>
        <div className="relative overflow-hidden rounded-2xl metal-strong metal-dim metal-edge-t edge-chrome px-6 py-14 text-center shadow-card sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-chrome/5 blur-3xl"
          />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Want this done to your car?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted">
              We come to you anywhere in {SERVICE_AREA_LINE}. Call or book
              online and we&rsquo;ll quote the right level for your vehicle.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {/* Booking online is the preferred path, so it leads. */}
              <BookNowButton />
              <ButtonAnchor href={telHref} variant="secondary">
                Call now for an instant quote
              </ButtonAnchor>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
