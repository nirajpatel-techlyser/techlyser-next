import { PrismaClient } from "@prisma/client";
import { normalizeAuthEnv } from "@/lib/env";

normalizeAuthEnv();

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function databaseUrlWithTimeouts() {
  const raw = process.env.DATABASE_URL;
  if (!raw) return undefined;

  try {
    const url = new URL(raw);
    // Fail faster when Neon is unreachable so admin and blog pages can show an error.
    url.searchParams.set("connect_timeout", "15");
    url.searchParams.set("pool_timeout", "15");
    return url.toString();
  } catch {
    return raw;
  }
}

function createPrismaClient() {
  const url = databaseUrlWithTimeouts();
  return new PrismaClient({
    ...(url ? { datasources: { db: { url } } } : {}),
    // Callers log failures themselves; Prisma's own logging would duplicate them.
    log: process.env.NODE_ENV === "development" ? ["warn"] : ["error"],
  });
}

/**
 * Dev servers keep a global PrismaClient across HMR. After schema changes,
 * that stale instance lacks new model delegates (opportunity, aiWriterRun, …).
 * Recreate when required AI models are missing.
 */
function hasAiModels(client: PrismaClient) {
  const c = client as PrismaClient & {
    opportunity?: unknown;
    contentPlan?: unknown;
    aiWriterRun?: unknown;
    aiSeoGeoRun?: unknown;
    researchItem?: unknown;
    socialAccount?: unknown;
    businessOpportunity?: unknown;
    businessOpportunityJob?: unknown;
  };
  return Boolean(
    c.opportunity &&
      c.contentPlan &&
      c.aiWriterRun &&
      c.aiSeoGeoRun &&
      c.researchItem &&
      c.socialAccount &&
      c.businessOpportunity &&
      c.businessOpportunityJob,
  );
}

function getPrismaClient() {
  const existing = globalForPrisma.prisma;
  if (existing && hasAiModels(existing)) {
    return existing;
  }

  if (existing) {
    void existing.$disconnect().catch(() => undefined);
  }

  const client = createPrismaClient();
  globalForPrisma.prisma = client;
  return client;
}

export const prisma = getPrismaClient();
