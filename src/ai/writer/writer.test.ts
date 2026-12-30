import assert from "node:assert/strict";
import { test } from "node:test";
import { composeArticle, toBlogSlug } from "./compose/article";
import { parseKeywords, writerInputSchema } from "./input";
import { buildArticlePrompt } from "./prompts/article-full";
import type { WriterLlmPayload } from "./types";

const payload: WriterLlmPayload = {
  seoTitle: "Website Cost in India",
  metaDescription: "What a business website costs.",
  slug: "Website Cost in India",
  outline: "",
  excerpt: "A short guide.",
  articleMarkdown: `## Costs\n\n${"Planning a website takes care. ".repeat(60)}`,
  faqs: [{ question: "How long?", answer: "A few weeks." }],
  cta: { headline: "Talk", body: "Ask us.", buttonText: "Go", href: "https://evil.com" },
  featuredImagePrompt: "",
  category: "web development",
  tags: ["Web Cost", "web cost", "Pricing"],
  linkedinPersonalPost: "A thought.",
};

test("accepts a topic, keywords, or both", () => {
  assert.equal(writerInputSchema.safeParse({ topic: "Website cost" }).success, true);
  assert.equal(writerInputSchema.safeParse({ keywords: "seo tips" }).success, true);
  assert.equal(writerInputSchema.safeParse({ topic: " ", keywords: " , " }).success, false);
  assert.equal(writerInputSchema.parse({ topic: "Website cost" }).publish, false);
});

test("parses and dedupes keywords", () => {
  assert.deepEqual(parseKeywords("SEO, local seo\nseo, "), ["SEO", "local seo"]);
});

test("puts the topic and keywords in the prompt", () => {
  const prompt = buildArticlePrompt({ topic: "Pricing", keywords: ["site cost", "india"] });
  for (const part of ["Pricing", "site cost", "india"]) assert.ok(prompt.includes(part));
});

test("composes blog fields", async () => {
  const blog = await composeArticle({ topic: "", keywords: ["site cost", "india"] }, payload);
  assert.equal(blog.slug, "website-cost-in-india");
  assert.equal(blog.category, "Web Development");
  assert.deepEqual(blog.tags, ["web-cost", "pricing"]);
  assert.equal(blog.metaKeywords, "site cost, india");
  assert.ok(blog.content.includes("How long?"));
  assert.ok(!blog.content.includes("evil.com"));
  assert.equal(blog.linkedinPagePost, null);
});

test("rejects incomplete articles and reserved slugs", async () => {
  await assert.rejects(
    composeArticle({ topic: "Pricing", keywords: [] }, { ...payload, articleMarkdown: "Too short" }),
  );
  assert.equal(toBlogSlug("contact"), "contact-guide");
  assert.equal(toBlogSlug("", "!!!"), "article");
});
