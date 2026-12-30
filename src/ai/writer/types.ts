export type { WriterInput } from "./input";

export type WriterFaq = {
  question: string;
  answer: string;
};

export type WriterHowTo = {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
};

export type WriterComparisonTable = {
  headers: string[];
  rows: string[][];
};

export type WriterCta = {
  headline: string;
  body: string;
  buttonText: string;
  href: string;
};

/** Raw LLM JSON payload before HTML assembly. */
export type WriterLlmPayload = {
  seoTitle: string;
  metaDescription: string;
  slug: string;
  outline: string;
  excerpt: string;
  articleMarkdown: string;
  faqs: WriterFaq[];
  howTo?: WriterHowTo | null;
  comparisonTable?: WriterComparisonTable | null;
  cta: WriterCta;
  featuredImagePrompt: string;
  category?: string;
  tags?: string[];
  linkedinPersonalPost?: string;
  linkedinPagePost?: string;
};

export type WriterOutput = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string | null;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  metaKeywords: string;
  linkedinPersonalPost: string | null;
  linkedinPagePost: string | null;
  readingTime: number;
};
