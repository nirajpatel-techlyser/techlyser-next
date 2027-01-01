import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

function loadEnvFile(file: string) {
  const full = path.join(process.cwd(), file);
  if (!fs.existsSync(full)) return;
  for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

function withParams(raw: string, params: Record<string, string | null>) {
  const url = new URL(raw);
  for (const [key, value] of Object.entries(params)) {
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  return url.toString();
}

loadEnvFile(".env");
loadEnvFile(".env.local");

const raw = process.env.DATABASE_URL || "";
if (!raw) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const variants: Array<{ name: string; url: string }> = [
  { name: "as-is", url: raw },
  {
    name: "no-channel-binding + connect_timeout=30",
    url: withParams(raw, {
      channel_binding: null,
      connect_timeout: "30",
      sslmode: "require",
    }),
  },
  {
    name: "pgbouncer=true + no-channel-binding",
    url: withParams(raw, {
      channel_binding: null,
      pgbouncer: "true",
      connect_timeout: "30",
      sslmode: "require",
    }),
  },
];

async function tryConnect(name: string, url: string) {
  process.env.DATABASE_URL = url;
  const parsed = new URL(url);
  console.log(`\n=== ${name} ===`);
  console.log("query:", parsed.search);
  const prisma = new PrismaClient({
    datasources: { db: { url } },
    log: ["error"],
  });
  try {
    const rows = await prisma.$queryRawUnsafe<{ ok: number }[]>("SELECT 1 as ok");
    console.log("CONNECT_OK", rows);
    return true;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("CONNECT_FAIL", message.replace(/\s+/g, " ").slice(0, 220));
    return false;
  } finally {
    await prisma.$disconnect().catch(() => undefined);
  }
}

async function main() {
  for (const variant of variants) {
    const ok = await tryConnect(variant.name, variant.url);
    if (ok) {
      console.log("\nWorking connection params found:", variant.name);
      process.exit(0);
    }
  }
  console.error("\nAll connection variants failed.");
  console.error(
    "Open https://console.neon.tech → select project → ensure compute is Active (wake from Idle), then copy a fresh DATABASE_URL.",
  );
  process.exit(1);
}

void main();
