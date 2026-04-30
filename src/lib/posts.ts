import type { ComponentType } from "react";
import * as glueJob from "@/content/blog/the-glue-job.mdx";
import * as hireDev from "@/content/blog/how-to-hire-a-php-dev.mdx";
import * as threePl from "@/content/blog/three-pl-integration-checklist.mdx";

type PostMetadata = {
  title: string;
  description: string;
  date: string;
  readingMinutes: number;
  tags?: string[];
};

type MdxModule = {
  metadata: PostMetadata;
  default: ComponentType;
};

type Post = {
  slug: string;
  metadata: PostMetadata;
  Content: ComponentType;
};

const registry: Record<string, MdxModule> = {
  "the-glue-job": glueJob as MdxModule,
  "how-to-hire-a-php-dev": hireDev as MdxModule,
  "three-pl-integration-checklist": threePl as MdxModule,
};

export const posts: Post[] = Object.entries(registry)
  .map(([slug, mod]) => ({
    slug,
    metadata: mod.metadata,
    Content: mod.default,
  }))
  .sort(
    (a, b) =>
      new Date(b.metadata.date).getTime() -
      new Date(a.metadata.date).getTime(),
  );

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return posts.map((p) => p.slug);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
