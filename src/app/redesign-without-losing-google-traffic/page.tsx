import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideArticle from "@/components/guides/GuideArticle";
import { getGuideBySlug } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo";

const guide = getGuideBySlug("redesign-without-losing-google-traffic");

export const metadata: Metadata = buildPageMetadata({
  title: guide?.seoTitle || "Website Redesign Without Losing Google Traffic",
  description: guide?.description || "",
  path: "/redesign-without-losing-google-traffic",
});

export default function RedesignWithoutLosingTrafficPage() {
  if (!guide) notFound();
  return <GuideArticle guide={guide} />;
}
