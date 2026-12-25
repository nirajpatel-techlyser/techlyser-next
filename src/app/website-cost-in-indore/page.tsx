import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideArticle from "@/components/guides/GuideArticle";
import { getGuideBySlug } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo";

const guide = getGuideBySlug("website-cost-in-indore");

export const metadata: Metadata = buildPageMetadata({
  title: guide?.seoTitle || "Website Cost in Indore",
  description: guide?.description || "",
  path: "/website-cost-in-indore",
});

export default function WebsiteCostInIndorePage() {
  if (!guide) notFound();
  return <GuideArticle guide={guide} />;
}
