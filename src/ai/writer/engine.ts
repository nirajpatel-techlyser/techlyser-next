import { composeArticle } from "./compose/article";
import { hasLlmProvider } from "./config";
import type { WriterInput } from "./input";
import { callWriterLlm } from "./llm/client";
import { buildArticlePrompt } from "./prompts/article-full";
import { WRITER_SYSTEM_BRAND_TEMPLATE } from "./prompts/system-brand";
import { assertDatabaseReady, saveGeneratedBlog } from "./store";

/** Writes one blog from an admin's topic or keywords. Runs only on request. */
export async function generateBlog(input: WriterInput) {
  if (!hasLlmProvider()) {
    throw new Error("AI writing is not set up. Add GEMINI_API_KEY to the environment.");
  }

  await assertDatabaseReady();

  const { payload } = await callWriterLlm(
    WRITER_SYSTEM_BRAND_TEMPLATE,
    buildArticlePrompt(input),
  );
  const article = await composeArticle(input, payload);
  return saveGeneratedBlog(article, input.publish);
}
