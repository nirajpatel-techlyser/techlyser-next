import fs from "fs";
import path from "path";

const envPath = path.join(process.cwd(), ".env.local");
if (!fs.existsSync(envPath)) {
  console.error(".env.local missing");
  process.exit(1);
}

const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
let changed = false;

const next = lines.map((line) => {
  if (!line.startsWith("DATABASE_URL=")) return line;
  let value = line.slice("DATABASE_URL=".length).trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }
  const url = new URL(value);
  url.searchParams.delete("channel_binding");
  url.searchParams.set("sslmode", "require");
  url.searchParams.set("connect_timeout", "60");
  url.searchParams.set("pool_timeout", "60");
  if (url.hostname.includes("-pooler.")) {
    url.searchParams.set("pgbouncer", "true");
  }
  changed = true;
  console.log("host:", url.hostname);
  console.log("query:", url.search);
  return `DATABASE_URL=${url.toString()}`;
});

if (!changed) {
  console.error("DATABASE_URL not found in .env.local");
  process.exit(1);
}

fs.writeFileSync(envPath, next.join("\n"));
console.log("Updated .env.local DATABASE_URL params");
