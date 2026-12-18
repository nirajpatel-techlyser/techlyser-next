import type { ContentPillarId } from "./positioning";

export type AiTopicBrief = {
  pillar: ContentPillarId;
  title: string;
  keyword: string;
  angle: string;
};

/**
 * Prepared AI briefs. The daily picker inserts the next unused one
 * so the website keeps publishing AI work even when the queue is Shopify-heavy.
 */
export const AI_TOPIC_BANK: readonly AiTopicBrief[] = [
  {
    pillar: "video-editor",
    title: "When a business should use an AI video editor for product videos",
    keyword: "AI video editor for product videos",
    angle:
      "Help a business owner decide when an AI video editor saves a week of product-video work, and what a human still has to check before customers see it.",
  },
  {
    pillar: "video-editor",
    title: "How a video editor workflow cuts the cost of weekly customer videos",
    keyword: "video editor workflow for customer videos",
    angle:
      "Show how a repeatable video editing workflow removes manual work from weekly customer and product videos without lowering trust.",
  },
  {
    pillar: "video-editor",
    title: "What to fix before an AI video editor publishes customer-facing videos",
    keyword: "AI video editor quality checks",
    angle:
      "A practical checklist for brand, claims, and accuracy before an AI video workflow publishes anything a customer will watch.",
  },
  {
    pillar: "ai-automation",
    title: "How AI automation removes manual work from lead follow-up",
    keyword: "AI automation for lead follow-up",
    angle:
      "Explain which lead follow-up steps AI automation can own, and which replies still need a person so customers are not ignored.",
  },
  {
    pillar: "ai-automation",
    title: "When AI automation is worth more than another hire",
    keyword: "AI automation versus hiring",
    angle:
      "A decision guide for founders comparing AI automation with another hire for repetitive website and operations work.",
  },
  {
    pillar: "ai-automation",
    title: "A practical AI automation checklist for repetitive website operations",
    keyword: "AI automation checklist for website operations",
    angle:
      "Map the repetitive website operations worth automating first, and the failure points that make automation expensive.",
  },
  {
    pillar: "product-catalogs",
    title: "How AI product catalogs stay accurate when the product line changes",
    keyword: "AI product catalogs",
    angle:
      "Show how a product catalog should update from business data when SKUs, prices, or variants change, instead of being rewritten by hand.",
  },
  {
    pillar: "product-catalogs",
    title: "What breaks in a product catalog when data is updated by hand",
    keyword: "product catalog data accuracy",
    angle:
      "Describe the customer and sales problems caused by a hand-maintained product catalog, and what a generated catalog has to lock down.",
  },
  {
    pillar: "product-catalogs",
    title: "When a product catalog should be generated from business data",
    keyword: "product catalog generation",
    angle:
      "Help a merchant decide when catalog generation beats manual product pages, including the fields that must stay human-approved.",
  },
  {
    pillar: "ai-flows",
    title: "How AI flows connect research, draft, and review without extra staff",
    keyword: "AI flows for content operations",
    angle:
      "Explain a multi-step AI flow for research, drafting, and review so a small team can publish without adding headcount.",
  },
  {
    pillar: "ai-flows",
    title: "When an AI flow is safer than a single prompt for customer content",
    keyword: "AI flow versus a single prompt",
    angle:
      "Compare one prompt with an AI flow that separates research, writing, and checks before customer-facing content goes live.",
  },
  {
    pillar: "ai-flows",
    title: "What to map before building an AI flow for website operations",
    keyword: "design an AI flow",
    angle:
      "A practical map of inputs, decisions, and handoffs a business should write down before building an AI flow.",
  },
  {
    pillar: "ai-generators",
    title: "How AI generators help a business publish product pages without a content team",
    keyword: "AI generators for product pages",
    angle:
      "Show how an AI generator can draft product pages from real catalog data, and the review step that keeps pages trustworthy.",
  },
  {
    pillar: "ai-generators",
    title: "When an AI generator helps, and when a human still has to decide",
    keyword: "AI generator with human review",
    angle:
      "Draw the line between generation that saves time and decisions a person must still make before a page is published.",
  },
  {
    pillar: "ai-generators",
    title: "What quality checks an AI generator needs before a page goes live",
    keyword: "AI generator quality checks",
    angle:
      "Checklist for facts, brand voice, and search intent before anything an AI generator writes reaches the website.",
  },
  {
    pillar: "agentic-ai",
    title: "When agentic AI should own a business task from start to finish",
    keyword: "agentic AI for business tasks",
    angle:
      "Help a founder choose which tasks agentic AI can finish alone, and which ones need a person to approve the outcome.",
  },
  {
    pillar: "agentic-ai",
    title: "How agentic AI changes website operations for a small team",
    keyword: "agentic AI for website operations",
    angle:
      "Describe how agentic AI takes a website operations task through research, action, and a review note a small team can trust.",
  },
  {
    pillar: "agentic-ai",
    title: "What to supervise when agentic AI touches customer data",
    keyword: "supervise agentic AI",
    angle:
      "Practical supervision for agentic AI that reads or updates customer data: permissions, logs, and a stop condition.",
  },
  {
    pillar: "agents-for-you",
    title: "How custom AI agents for you take repetitive website work off the team",
    keyword: "custom AI agents for you",
    angle:
      "Explain what a custom AI agent built for one business should do each week, and what it should refuse to do.",
  },
  {
    pillar: "agents-for-you",
    title: "When a business should build AI agents for you instead of buying another tool",
    keyword: "AI agents for you versus off-the-shelf tools",
    angle:
      "A decision guide for choosing a custom AI agent over another generic tool when the work is specific to the business.",
  },
  {
    pillar: "agents-for-you",
    title: "What a useful AI agent for your business actually does in a week",
    keyword: "AI agent for your business",
    angle:
      "Walk through a week of a business agent: inputs it needs, tasks it closes, and the handoff back to the team.",
  },
  {
    pillar: "ai-web",
    title: "How AI search changes what a business website must publish",
    keyword: "AI search GEO and AEO for business websites",
    angle:
      "Explain how GEO and AEO change the pages a business website needs so AI search can cite the company, not a competitor.",
  },
  {
    pillar: "ai-web",
    title: "When a website is not ready for AI search and what to fix first",
    keyword: "prepare a website for AI search",
    angle:
      "A first-fix list for structured data, clear answers, and page quality before a site can benefit from AI search.",
  },
  {
    pillar: "ai-web",
    title: "How structured data helps AI search cite a business",
    keyword: "structured data for AI search",
    angle:
      "Show which structured data actually helps AI search understand a business, and which markup does not change visibility.",
  },
];
