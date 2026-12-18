/**
 * Techlyser editorial strategy for topic seeding and writer guidance.
 * Business outcomes first — never "what is X technology" explainers.
 */

export const TECHLYSER_STACK = [
  "Shopify",
  "WordPress",
  "PHP",
  "Next.js",
  "AngularJS",
  "React.js",
] as const;

/**
 * Soft editorial mix — not a rigid daily quota.
 * AI fields are the majority so the site shows Techlyser builds with AI.
 * The daily picker still prefers an eligible AI topic whenever one exists.
 */
export const CONTENT_MIX = {
  aiWeb: 0.12,
  aiAutomation: 0.14,
  agenticAi: 0.12,
  agentsForYou: 0.1,
  aiFlows: 0.1,
  aiGenerators: 0.1,
  videoEditor: 0.08,
  productCatalogs: 0.08,
  shopifyEcommerce: 0.06,
  wordpressVisibility: 0.03,
  nextjsPerformance: 0.03,
  reactExperience: 0.02,
  phpAutomation: 0.01,
  angularModernization: 0.01,
  crossTechGrowth: 0,
} as const;

export const CONTENT_OBJECTIVES = [
  "attract more potential customers",
  "improve online visibility",
  "convert visitors into leads or buyers",
  "improve customer engagement",
  "build customer trust",
  "improve website performance",
  "increase customer retention",
  "reduce repetitive manual work",
  "build scalable digital systems",
  "improve overall digital business strategy",
] as const;

export const TECHLYSER_CONTENT_PHILOSOPHY =
  "When our clients' businesses grow, Techlyser grows with them.";

/** Editorial rule for every automated draft. */
export const EDUCATE_FIRST_RULE = `Do not force-promote Techlyser services. Educate business owners with practical solutions. Enquiries and brand trust improve when readers feel understood — not when content sells.`;
