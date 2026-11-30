/**
 * One-off: crawl a site, build growth-audit PDF with actual + suggested previews.
 *
 *   npx tsx scripts/generate-trubrain-audit-pdf.ts
 *   npx tsx scripts/generate-trubrain-audit-pdf.ts https://trubrain.com
 */
import fs from "fs";
import path from "path";
import { generateAiRecommendations } from "@/website-audit/ai";
import { runTechnicalAudit } from "@/website-audit/engine";
import { buildReportAssets } from "@/website-audit/report";
import { normalizeAuditUrl } from "@/website-audit/url";
import type { AiRecommendation } from "@/website-audit/types";

async function main() {
  const raw = process.argv[2] || "https://trubrain.com";
  const { normalizedUrl } = await normalizeAuditUrl(raw);
  console.log("Auditing", normalizedUrl);

  const result = await runTechnicalAudit(normalizedUrl);
  console.log(
    "Pages:",
    result.pages.length,
    "score:",
    result.overallScore,
    "findings:",
    result.findings.length,
  );

  let recommendations: AiRecommendation[] = [];
  try {
    recommendations = await generateAiRecommendations(result);
    console.log("Recommendations:", recommendations.length);
  } catch (err) {
    console.warn(
      "AI recommendations failed, continuing with empty list:",
      err instanceof Error ? err.message : err,
    );
  }

  console.log("Building PDF (screenshots + suggested mockups)…");
  const { pdfBase64, screenshots, reportHtml } = await buildReportAssets({
    websiteUrl: normalizedUrl,
    businessName: "TruBrain",
    result,
    recommendations,
  });

  const outDir = path.join(process.cwd(), "backups");
  fs.mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const pdfPath = path.join(
    outDir,
    `trubrain-website-growth-audit-${stamp}.pdf`,
  );
  const htmlPath = path.join(
    outDir,
    `trubrain-website-growth-audit-${stamp}.html`,
  );
  fs.writeFileSync(pdfPath, Buffer.from(pdfBase64, "base64"));
  fs.writeFileSync(htmlPath, reportHtml, "utf8");

  const withImages = screenshots.filter((s) => s.imageBytes?.length).length;
  console.log("Screenshots with images:", withImages, "/", screenshots.length);
  for (const s of screenshots) {
    console.log(
      `- ${s.kind}/${s.device}/${s.pageLabel}: ${s.imageBytes ? `${s.imageBytes.byteLength} bytes` : "NO IMAGE"}`,
    );
  }
  console.log("Wrote", pdfPath);
  console.log("Wrote", htmlPath);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
