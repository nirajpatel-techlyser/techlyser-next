import { BlogStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { runMarketResearch } from "@/ai/research";
import { runOpportunityEngine } from "@/ai/opportunity";
import { generateArticleDraft } from "@/ai/writer";
import { optimizeSeoAndGeo } from "@/ai/seo";
import { runGrowthQualityCheck } from "@/ai/growth-engine";
import {
  AUTOPILOT_WORKFLOW_ID,
  autopilotGenerateImageEnabled,
  autopilotOncePerDay,
  autopilotPublishEnabled,
  isAutopilotEnabled,
} from "./config";
import { generateFeaturedImage } from "./image";
import {
  markTopicUsed,
  pickNextAutopilotTopicWithDecision,
} from "./pick-topic";
import type { DailyAutopilotOptions, DailyAutopilotReport } from "./types";

function startOfTodayUtc() {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

async function alreadyRanToday(): Promise<boolean> {
  const run = await prisma.aiAgentRun.findFirst({
    where: {
      workflowId: AUTOPILOT_WORKFLOW_ID,
      status: "SUCCEEDED",
      createdAt: { gte: startOfTodayUtc() },
    },
    select: { id: true },
  });
  return Boolean(run);
}

/** Mark timed-out / crashed cron runs so they don't linger as RUNNING forever. */
export async function cleanupStuckAutopilotRuns(maxAgeMinutes = 10) {
  const cutoff = new Date(Date.now() - maxAgeMinutes * 60_000);
  const result = await prisma.aiAgentRun.updateMany({
    where: {
      workflowId: AUTOPILOT_WORKFLOW_ID,
      status: "RUNNING",
      createdAt: { lt: cutoff },
    },
    data: {
      status: "FAILED",
      currentStep: "failed",
      errorMessage:
        "Autopilot run stayed RUNNING until Vercel killed the function (usually during AI writing). Cron already skips market research; retry with Run now.",
      completedAt: new Date(),
    },
  });
  return result.count;
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${Math.round(ms / 1000)}s`));
    }, ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

async function createRun(initialStep = "research") {
  return prisma.aiAgentRun.create({
    data: {
      workflowId: AUTOPILOT_WORKFLOW_ID,
      status: "RUNNING",
      currentStep: initialStep,
      startedAt: new Date(),
    },
  });
}

async function completeRun(
  runId: string,
  output: DailyAutopilotReport,
  errorMessage?: string,
) {
  return prisma.aiAgentRun.update({
    where: { id: runId },
    data: {
      status: errorMessage ? "FAILED" : "SUCCEEDED",
      currentStep: errorMessage ? "failed" : "done",
      output: output as object,
      errorMessage: errorMessage || null,
      completedAt: new Date(),
    },
  });
}

export async function runDailyAutopilot(
  options: DailyAutopilotOptions = {},
): Promise<DailyAutopilotReport> {
  // Always clear stuck runs first (even when skipping / disabled).
  await cleanupStuckAutopilotRuns();

  const oncePerDay = options.oncePerDay ?? autopilotOncePerDay();
  // Opt-in only — never auto-run research unless caller sets refreshMarket: true.
  const refreshMarket = options.refreshMarket === true;
  const applySeo = options.applySeo !== false;
  const generateImage =
    options.generateImage ?? autopilotGenerateImageEnabled();

  const report: DailyAutopilotReport = {
    workflowId: AUTOPILOT_WORKFLOW_ID,
    runId: "",
    skipped: false,
    steps: {},
  };

  if (!isAutopilotEnabled()) {
    report.skipped = true;
    report.skipReason = "AI_AUTOPILOT_ENABLED is off";
    return report;
  }

  if (oncePerDay && (await alreadyRanToday())) {
    report.skipped = true;
    report.skipReason = "Already ran successfully today";
    return report;
  }

  if (options.dryRun) {
    const selected = await pickNextAutopilotTopicWithDecision();
    report.skipped = true;
    report.skipReason = "dryRun";
    report.topic = selected?.topic || undefined;
    report.growthDecision = selected?.result.decision;
    return report;
  }

  const run = await createRun(refreshMarket ? "research" : "pickTopic");
  report.runId = run.id;

  try {
    if (refreshMarket) {
      // Cap research so Vercel never kills the whole cron before writing.
      report.steps.research = { ok: false };
      try {
        const research = await withTimeout(
          runMarketResearch({
            createRun: true,
            runTitle: `Autopilot research ${new Date().toISOString().slice(0, 10)}`,
            locale: "en-IN",
          }),
          45_000,
          "Market research",
        );
        report.steps.research = {
          ok: true,
          detail: `collected ${research.collected}, upserted ${research.upserted}`,
        };
      } catch (err) {
        report.steps.research = {
          ok: false,
          detail: err instanceof Error ? err.message : "research failed",
        };
      }

      report.steps.opportunities = { ok: false };
      try {
        const opp = await withTimeout(
          runOpportunityEngine({ limit: 40 }),
          30_000,
          "Opportunity engine",
        );
        report.steps.opportunities = {
          ok: true,
          detail: `analyzed ${opp.analyzed}, upserted ${opp.upserted}`,
        };
      } catch (err) {
        report.steps.opportunities = {
          ok: false,
          detail: err instanceof Error ? err.message : "opportunities failed",
        };
      }

      await prisma.aiAgentRun.update({
        where: { id: run.id },
        data: { currentStep: "pickTopic" },
      });
    } else {
      report.steps.research = {
        ok: true,
        detail: "skipped (cron write-first mode)",
      };
    }

    report.steps.pickTopic = { ok: false };
    const selected = await pickNextAutopilotTopicWithDecision();
    if (!selected) {
      report.skipped = true;
      report.skipReason = "No Growth Engine topic passed relevance / filters";
      await completeRun(run.id, report, report.skipReason);
      return report;
    }
    const topic = selected.topic;
    report.topic = topic;
    report.growthDecision = selected.result.decision;
    report.steps.pickTopic = {
      ok: true,
      detail: `${topic.source}: ${topic.keyword} (techlyserGrowthScore ${selected.result.decision.techlyserGrowthScore})`,
    };

    await prisma.aiAgentRun.update({
      where: { id: run.id },
      data: { currentStep: "write" },
    });

    report.steps.write = { ok: false };
    const draft = await withTimeout(
      generateArticleDraft({
        keyword: topic.keyword,
        audience: topic.audience,
        searchIntent: topic.searchIntent,
        category: topic.category,
        tone: topic.tone,
        length: topic.length,
        contentIdeaId: topic.contentIdeaId,
      }),
      options.writerTimeoutMs ?? 240_000,
      "AI writer",
    );
    report.blogId = draft.blogId;
    report.slug = draft.slug;
    report.steps.write = {
      ok: true,
      detail: `${draft.seoTitle} (${draft.readingTimeMinutes} min)`,
    };

    await prisma.aiAgentRun.update({
      where: { id: run.id },
      data: { currentStep: "seo" },
    });

    await markTopicUsed(topic, draft.blogId);

    if (generateImage && draft.output.featuredImagePrompt) {
      report.steps.image = { ok: false };
      try {
        const image = await generateFeaturedImage({
          prompt: draft.output.featuredImagePrompt,
          slug: draft.slug,
        });
        if (image?.url) {
          await prisma.blog.update({
            where: { id: draft.blogId },
            data: { featuredImage: image.url },
          });
          report.featuredImage = image.url;
          report.steps.image = {
            ok: true,
            detail: `${image.storage} · ${image.model}`,
          };
        } else {
          report.steps.image = { ok: false, detail: "skipped (no OpenAI key)" };
        }
      } catch (err) {
        report.steps.image = {
          ok: false,
          detail: err instanceof Error ? err.message : "image failed",
        };
      }
    }

    if (applySeo) {
      report.steps.seoGeo = { ok: false };
      const optimized = await optimizeSeoAndGeo({
        blogId: draft.blogId,
        primaryKeyword: topic.keyword,
        apply: true,
      });
      report.seoScore = optimized.seo.score;
      report.geoScore = optimized.geo.score;
      report.steps.seoGeo = {
        ok: true,
        detail: `SEO ${optimized.seo.score} · GEO ${optimized.geo.score}`,
      };
    }

    await prisma.aiAgentRun.update({
      where: { id: run.id },
      data: { currentStep: "quality" },
    });

    report.steps.quality = { ok: false };
    const quality = runGrowthQualityCheck({
      title: draft.seoTitle || topic.title,
      slug: draft.slug,
      excerpt: draft.output.excerpt,
      category: topic.category,
      tags: draft.output.tags,
      seoTitle: draft.output.seoTitle || draft.seoTitle,
      seoDescription: draft.output.metaDescription,
      seoScore: report.seoScore,
      geoScore: report.geoScore,
      readingTimeMinutes: draft.readingTimeMinutes,
      contentLength: draft.output.articleHtml?.length ?? 0,
      ctaHref: draft.output.cta?.href ?? null,
      techlyserGrowthScore: report.growthDecision?.techlyserGrowthScore,
      articleMarkdownOrHtml: draft.output.articleHtml,
    });
    report.quality = quality;
    report.steps.quality = {
      ok: quality.ok,
      detail: quality.ok
        ? `validateContent passed (${quality.score.toFixed(2)}; growth ${report.growthDecision?.techlyserGrowthScore ?? "?"})`
        : `validateContent failed: ${quality.checks
            .filter((c) => !c.ok)
            .map((c) => c.id)
            .join(", ")}`,
    };

    if (autopilotPublishEnabled() && quality.ok) {
      await prisma.blog.update({
        where: { id: draft.blogId },
        data: {
          status: BlogStatus.PUBLISHED,
          publishedAt: new Date(),
        },
      });
      report.steps.done = { ok: true, detail: "published" };
    } else if (autopilotPublishEnabled() && !quality.ok) {
      report.steps.done = {
        ok: true,
        detail: "saved as DRAFT (quality gate blocked auto-publish)",
      };
    } else {
      report.steps.done = { ok: true, detail: "saved as DRAFT" };
    }

    await completeRun(run.id, report);
    return report;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Autopilot failed";
    report.steps.done = { ok: false, detail: message };
    await completeRun(run.id, report, message);
    throw err;
  }
}
