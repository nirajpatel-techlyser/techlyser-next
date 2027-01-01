import assert from "node:assert/strict";
import { test } from "node:test";
import {
  GA_MEASUREMENT_ID_PATTERN,
  isSafeGaParam,
  safePagePath,
  sanitizeGaParams,
} from "./ga";

test("accepts a GA4 measurement id", () => {
  assert.equal(GA_MEASUREMENT_ID_PATTERN.test("G-CF6LCG59K1"), true);
  assert.equal(GA_MEASUREMENT_ID_PATTERN.test("UA-123"), false);
  assert.equal(GA_MEASUREMENT_ID_PATTERN.test(""), false);
});

test("keeps only short coded event params", () => {
  const params = sanitizeGaParams({
    source: "contact_form",
    cta: "consultation",
    method: "whatsapp",
    email: "person@example.com",
    phone: "+919203708608",
    message: "Please call me",
  });
  assert.deepEqual(params, {
    source: "contact_form",
    cta: "consultation",
    method: "whatsapp",
  });
});

test("rejects values that look like personal data", () => {
  assert.equal(isSafeGaParam("header"), true);
  assert.equal(isSafeGaParam("person@example.com"), false);
  assert.equal(isSafeGaParam("+919203708608"), false);
  assert.equal(isSafeGaParam("a".repeat(50)), false);
});

test("redacts form-like query params from page paths", () => {
  assert.equal(safePagePath("/contact", ""), "/contact");
  assert.equal(
    safePagePath("/website-growth-audit", "?url=https://brand.com&id=abc"),
    "/website-growth-audit?id=abc",
  );
  assert.equal(
    safePagePath("/contact", "?email=hi@techlyser.com&utm_source=google"),
    "/contact?utm_source=google",
  );
});
