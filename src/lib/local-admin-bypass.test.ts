import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { isLocalAdminBypassAllowed } from "./local-admin-bypass";

const env = process.env as Record<string, string | undefined>;
const original = { ...env };

function request(extra: Record<string, string> = {}) {
  return new Headers({ host: "localhost:3000", ...extra });
}

beforeEach(() => {
  for (const key of ["VERCEL", "VERCEL_ENV", "VERCEL_URL", "CI"]) delete env[key];
  env.NODE_ENV = "development";
  env.LOCAL_ADMIN_BYPASS = "true";
  env.AUTH_URL = "http://localhost:3000";
});

afterEach(() => {
  for (const key of Object.keys(env)) if (!(key in original)) delete env[key];
  Object.assign(env, original);
});

test("allows localhost requests in development", () => {
  assert.equal(isLocalAdminBypassAllowed(request()), true);
  assert.equal(
    isLocalAdminBypassAllowed(
      request({
        origin: "http://localhost:3000",
        "x-forwarded-for": "::1",
        "sec-fetch-site": "same-origin",
      }),
    ),
    true,
  );
});

test("never applies in production or on Vercel", () => {
  env.NODE_ENV = "production";
  assert.equal(isLocalAdminBypassAllowed(request()), false);
  env.NODE_ENV = "development";
  env.VERCEL = "1";
  assert.equal(isLocalAdminBypassAllowed(request()), false);
});

test("requires the opt-in flag and a localhost AUTH_URL", () => {
  env.LOCAL_ADMIN_BYPASS = "false";
  assert.equal(isLocalAdminBypassAllowed(request()), false);
  env.LOCAL_ADMIN_BYPASS = "true";
  env.AUTH_URL = "https://techlyser.com";
  assert.equal(isLocalAdminBypassAllowed(request()), false);
});

test("rejects remote and cross-site requests", () => {
  const rejected: Record<string, string>[] = [
    { host: "techlyser.com" },
    { host: "192.168.1.5:3000" },
    { host: "evil.com@localhost" },
    { "x-forwarded-host": "techlyser.com" },
    { "x-forwarded-for": "192.168.1.9" },
    { origin: "https://evil.com" },
    { "sec-fetch-site": "cross-site", "sec-fetch-mode": "no-cors" },
  ];
  for (const headers of rejected) {
    assert.equal(isLocalAdminBypassAllowed(request(headers)), false, JSON.stringify(headers));
  }
});
