import { isAllowedInternalHref } from "@/ai/brand/positioning";
import { estimateWordCount, slugifyTaxonomy } from "@/lib/blog-html";
import { prepareBlogHtml } from "@/lib/prepare-blog-html";
import { WRITER_CATEGORIES, WRITER_DEFAULT_CTA } from "../config";
import type { WriterInput } from "../input";
import {
  articleHtmlLooksLikeEmbeddedJson,
  coerceArticleMarkdown,
  unwrapEmbeddedWriterPayload,
} from "../llm/coerce-body";
import type { WriterLlmPayload, WriterOutput } from "../types";
import { assembleArticleHtml } from "./html";

const MIN_WORDS = 200;

/** Top-level routes a generated blog slug must not shadow. */
const RESERVED_SLUGS = new Set([
  "about",
  "admin",
  "api",
  "blog",
  "blogs",
  "category",
  "contact",
  "free-resources",
  "free-shopify-audit",
  "guides",
  "home",
  "platforms",
  "portfolio",
  "redesign-without-losing-google-traffic",
  "resources",
  "services",
  "shopify-developers",
  "shopify-developers-india",
  "tag",
  "website-cost-in-indore",
  "website-growth-audit",
  "wordpress-vs-shopify",
]);

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function toBlogSlug(...candidates: string[]): string {
  const slug =
    candidates
      .map((candidate) => slugifyTaxonomy(candidate).slice(0, 80).replace(/-+$/, ""))
      .find((candidate) => candidate.length >= 2) ?? "article";
  return RESERVED_SLUGS.has(slug) ? `${slug}-guide` : slug;
}

function toCategory(value: unknown): string | null {
  const wanted = slugifyTaxonomy(text(value));
  return WRITER_CATEGORIES.find((category) => slugifyTaxonomy(category) === wanted) ?? null;
}

async function toSocialHtml(value: unknown): Promise<string | null> {
  const body = text(value);
  if (!body) return null;
  return (await prepareBlogHtml(body, null, "LinkedIn post")).html;
}

/** Turns the raw LLM payload into the fields stored on a Blog row. */
export async function composeArticle(
  input: Pick<WriterInput, "topic" | "keywords">,
  raw: WriterLlmPayload,
): Promise<WriterOutput> {
  const payload = unwrapEmbeddedWriterPayload(raw);
  const subject = input.topic || input.keywords[0];
  const title = text(payload.seoTitle) || subject;

  const body = await prepareBlogHtml(
    coerceArticleMarkdown(text(payload.articleMarkdown)),
    null,
    title,
  );
  if (body.wordCount < MIN_WORDS) {
    throw new Error("The AI returned an incomplete article. Please try again.");
  }

  const steps = (payload.howTo?.steps ?? []).filter((step) => step?.name && step.text);
  const table = payload.comparisonTable;
  const ctaHref = text(payload.cta?.href);

  const content = assembleArticleHtml({
    bodyHtml: body.html,
    toc: body.toc,
    faqs: Array.isArray(payload.faqs)
      ? payload.faqs.filter((faq) => faq?.question && faq.answer)
      : [],
    howTo:
      payload.howTo?.name && payload.howTo.description && steps.length
        ? { ...payload.howTo, steps }
        : undefined,
    comparisonTable:
      table?.headers?.length && table.rows?.length ? table : undefined,
    cta: {
      headline: text(payload.cta?.headline) || WRITER_DEFAULT_CTA.headline,
      body: text(payload.cta?.body) || WRITER_DEFAULT_CTA.body,
      buttonText: text(payload.cta?.buttonText) || WRITER_DEFAULT_CTA.buttonText,
      href: isAllowedInternalHref(ctaHref) ? ctaHref : WRITER_DEFAULT_CTA.href,
    },
  });

  if (articleHtmlLooksLikeEmbeddedJson(content)) {
    throw new Error("The AI returned an invalid article. Please try again.");
  }

  const tags = [
    ...new Set(
      (Array.isArray(payload.tags) ? payload.tags : [])
        .map((tag) => slugifyTaxonomy(String(tag)))
        .filter(Boolean),
    ),
  ].slice(0, 8);

  const seoDescription = text(payload.metaDescription) || text(payload.excerpt);
  const [linkedinPersonalPost, linkedinPagePost] = await Promise.all([
    toSocialHtml(payload.linkedinPersonalPost),
    toSocialHtml(payload.linkedinPagePost),
  ]);

  return {
    title,
    slug: toBlogSlug(text(payload.slug), title, subject),
    excerpt: text(payload.excerpt) || seoDescription,
    content,
    category: toCategory(payload.category),
    tags,
    seoTitle: title,
    seoDescription,
    metaKeywords: input.keywords.length ? input.keywords.join(", ") : input.topic,
    linkedinPersonalPost,
    linkedinPagePost,
    readingTime: Math.max(1, Math.ceil(estimateWordCount(content) / 200)),
  };
}
