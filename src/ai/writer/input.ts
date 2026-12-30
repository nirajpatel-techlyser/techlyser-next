import { z } from "zod";

export const MAX_KEYWORDS = 10;

/** Splits comma- or newline-separated keywords and drops duplicates. */
export function parseKeywords(raw: string): string[] {
  const seen = new Set<string>();
  const keywords: string[] = [];
  for (const part of raw.split(/[,\n]/)) {
    const keyword = part.trim().replace(/\s+/g, " ");
    const key = keyword.toLowerCase();
    if (!keyword || seen.has(key)) continue;
    seen.add(key);
    keywords.push(keyword);
  }
  return keywords;
}

export const writerInputSchema = z
  .object({
    topic: z.string().trim().max(200, "Topic is too long (200 characters max).").default(""),
    keywords: z
      .string()
      .max(1000, "Too many keywords.")
      .default("")
      .transform(parseKeywords)
      .refine((list) => list.length <= MAX_KEYWORDS, `Use ${MAX_KEYWORDS} keywords or fewer.`)
      .refine(
        (list) => list.every((keyword) => keyword.length <= 100),
        "Each keyword must be 100 characters or fewer.",
      ),
    publish: z.boolean().default(false),
  })
  .refine((input) => input.topic.length >= 3 || input.keywords.some((k) => k.length >= 2), {
    message: "Enter a topic or at least one keyword.",
  });

export type WriterInput = z.infer<typeof writerInputSchema>;
