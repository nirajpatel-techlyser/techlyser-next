import { formatInternalUrlsForPrompt } from "@/ai/brand/positioning";
import { WRITER_CATEGORIES, WRITER_TARGET_WORDS } from "../config";
import type { WriterInput } from "../input";

export function buildArticlePrompt(input: Pick<WriterInput, "topic" | "keywords">): string {
  const [primary, ...secondary] = input.keywords;
  const brief = [
    input.topic
      ? `- Topic chosen by the editor: ${input.topic}`
      : "- Topic: choose the single most useful topic that covers the keywords below",
    primary ? `- Primary keyword: ${primary}` : "- Primary keyword: infer the best one from the topic",
    secondary.length ? `- Secondary keywords (use naturally): ${secondary.join(", ")}` : "",
    `- Target word count: ~${WRITER_TARGET_WORDS} words (articleMarkdown body only)`,
  ]
    .filter(Boolean)
    .join("\n");

  return `Write THREE distinct content assets as one JSON object: (1) website SEO article, (2) personal LinkedIn thought leadership, (3) company LinkedIn page post.

Primary job: educate readers with practical, original guidance on exactly the subject below. Do NOT force-promote Techlyser.

Inputs:
${brief}

Stay on this subject. Infer the audience and search intent that fit it best. If the inputs are in another language, still write in English.

Requirements:
1. seoTitle — ≤60 chars when possible; includes the primary keyword; no clickbait
2. metaDescription — 140–160 chars; keyword + educational value; no hard sell
3. slug — lowercase kebab-case
4. outline — markdown H2/H3 bullets only
5. excerpt — 1–2 sentences for blog cards
6. articleMarkdown — original long-form markdown. Use ## / ### (no H1 in body). Include: the real problem, why it matters, practical recommendations, common mistakes, useful conclusion. At most 1 natural Techlyser mention. Never wrap the article in code fences.
7. faqs — 4–6 { question, answer }; answers should teach, not pitch Techlyser
8. howTo — { name, description, steps } when how-to intent fits; else null
9. comparisonTable — only when it improves understanding; else null
10. cta — { headline, body, buttonText, href }. Soft, contextual invite. href MUST be one of: ${formatInternalUrlsForPrompt()}
11. featuredImagePrompt — professional hero image concept; no text in image
12. category — exactly one of: ${WRITER_CATEGORIES.join(" | ")}
13. tags — 3–6 lowercase tags
14. linkedinPersonalPost — founder/expert 1st-person voice (~150–250 words). Strong hook, insight, business impact, discussion prompt. No hard sell.
15. linkedinPagePost — company voice (~120–200 words). Useful takeaway + engagement question. Do NOT copy the personal post.

Return JSON:
{
  "seoTitle": string,
  "metaDescription": string,
  "slug": string,
  "outline": string,
  "excerpt": string,
  "articleMarkdown": string,
  "faqs": [{ "question": string, "answer": string }],
  "howTo": { "name": string, "description": string, "steps": [{ "name": string, "text": string }] } | null,
  "comparisonTable": { "headers": string[], "rows": string[][] } | null,
  "cta": { "headline": string, "body": string, "buttonText": string, "href": string },
  "featuredImagePrompt": string,
  "category": string,
  "tags": string[],
  "linkedinPersonalPost": string,
  "linkedinPagePost": string
}`;
}
