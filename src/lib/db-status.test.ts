import assert from "node:assert/strict";
import { test } from "node:test";
import { getDatabaseIssue, tryDatabase, tryDatabaseWrite } from "./db-status";

function prismaError(name: string, message: string, code?: string) {
  return Object.assign(new Error(message), { name, code });
}

const quota = prismaError(
  "PrismaClientInitializationError",
  "ERROR: Your account or project has exceeded the quota. Upgrade your plan to increase limits.",
);
const down = prismaError("PrismaClientInitializationError", "Can't reach database server");

test("classifies database errors", () => {
  assert.equal(getDatabaseIssue(quota), "quota");
  assert.equal(getDatabaseIssue(down), "unreachable");
  assert.equal(getDatabaseIssue(prismaError("PrismaClientKnownRequestError", "x", "P2024")), "unreachable");
  assert.equal(getDatabaseIssue(prismaError("PrismaClientKnownRequestError", "x", "P2002")), null);
  assert.equal(getDatabaseIssue(new Error("bug")), null);
});

test("returns outages and rethrows other errors", async () => {
  assert.deepEqual(await tryDatabase("t", async () => 1), { ok: true, data: 1 });
  assert.deepEqual(await tryDatabase("t", () => Promise.reject(down)), { ok: false, issue: "unreachable" });
  await assert.rejects(tryDatabase("t", () => Promise.reject(new Error("bug"))), /bug/);
});

test("turns failed writes into a message", async () => {
  const result = await tryDatabaseWrite("t", () => Promise.reject(down));
  assert.equal(result.success, false);
});

test("skips queries briefly after a quota error", async () => {
  await tryDatabase("t", () => Promise.reject(quota));
  let called = false;
  const result = await tryDatabase("t", async () => (called = true));
  assert.deepEqual(result, { ok: false, issue: "quota" });
  assert.equal(called, false);
});
