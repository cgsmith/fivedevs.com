import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/jsonld";
import { Eyebrow } from "@/components/section-heading";
import { articleSchema, breadcrumbSchema } from "@/lib/jsonld";
import { formatDate, getAllSlugs, getPost } from "@/lib/posts";
import type { Metadata } from "next";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.metadata.title,
    description: post.metadata.description,
    openGraph: {
      title: post.metadata.title,
      description: post.metadata.description,
      type: "article",
      publishedTime: post.metadata.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { Content, metadata } = post;

  return (
    <article className="py-20 sm:py-28">
      <JsonLd
        data={articleSchema({
          title: metadata.title,
          description: metadata.description,
          slug,
          date: metadata.date,
          basePath: "blog",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/blog" },
          { name: metadata.title, path: `/blog/${slug}` },
        ])}
      />
      <Container width="narrow">
        <Link
          href="/blog"
          className="text-sm text-muted hover:text-ink"
        >
          &larr; All writing
        </Link>
        <Eyebrow className="mt-8">Writing</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          {metadata.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted">
          <time>{formatDate(metadata.date)}</time>
          <span>&middot;</span>
          <span>{metadata.readingMinutes} min read</span>
          {metadata.tags?.length ? (
            <>
              <span>&middot;</span>
              <span>{metadata.tags.join(", ")}</span>
            </>
          ) : null}
        </div>

        <div className="prose prose-lg mt-12 max-w-none text-ink-soft prose-headings:font-serif prose-headings:text-ink prose-headings:font-semibold prose-h2:mt-12 prose-h2:text-2xl prose-h3:text-xl prose-strong:text-ink prose-blockquote:border-accent prose-blockquote:text-ink prose-a:text-accent prose-a:no-underline hover:prose-a:underline">
          <Content />
        </div>

        <hr className="my-16 border-line/70" />
        <div className="flex flex-col items-start gap-6 rounded-2xl border border-line/80 bg-cream-soft p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md">
            <h3 className="font-serif text-xl font-semibold text-ink">
              Need a senior PHP developer in your corner?
            </h3>
            <p className="mt-2 text-ink-soft">
              Five Devs is me, Chris. Twenty minutes, no pitch deck.
            </p>
          </div>
          <Button href="/contact" variant="primary">
            Book a call
          </Button>
        </div>
      </Container>
    </article>
  );
}
