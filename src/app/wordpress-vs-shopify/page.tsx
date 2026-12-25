import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideArticle from "@/components/guides/GuideArticle";
import { getGuideBySlug } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo";

const guide = getGuideBySlug("wordpress-vs-shopify");

export const metadata: Metadata = buildPageMetadata({
  title: guide?.seoTitle || "WordPress vs Shopify",
  description: guide?.description || "",
  path: "/wordpress-vs-shopify",
});

export default function WordpressVsShopifyPage() {
  if (!guide) notFound();
  return <GuideArticle guide={guide} />;
}
