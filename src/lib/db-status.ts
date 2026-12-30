export type DatabaseIssue = "quota" | "unreachable";

const CONNECTION_CODES = new Set(["P1000", "P1001", "P1002", "P1008", "P1017", "P2024"]);
const QUOTA_PATTERN = /exceeded the (compute time |data transfer )?quota|quota exceeded/i;
const CONNECTION_PATTERN =
  /can't reach database server|timed out fetching a new connection|server has closed the connection|connection terminated|ECONNREFUSED|ETIMEDOUT|ENOTFOUND/i;

/** After a quota failure, skip new attempts briefly so pages respond at once. */
const QUOTA_COOLDOWN_MS = 60_000;

const state = globalThis as unknown as { dbQuotaBlockedUntil?: number };

export function getDatabaseIssue(error: unknown): DatabaseIssue | null {
  if (!error || typeof error !== "object") return null;
  const { name, code, message } = error as {
    name?: string;
    code?: unknown;
    message?: unknown;
  };
  const text = typeof message === "string" ? message : "";

  if (QUOTA_PATTERN.test(text)) return "quota";
  if (
    name === "PrismaClientInitializationError" ||
    (typeof code === "string" && CONNECTION_CODES.has(code)) ||
    CONNECTION_PATTERN.test(text)
  ) {
    return "unreachable";
  }
  return null;
}

export function databaseIssueMessage(issue: DatabaseIssue) {
  return issue === "quota"
    ? "The database has reached its usage limit. Your data is safe and will be available again when the limit resets or the plan is upgraded."
    : "The database is unreachable right now. Please try again in a minute.";
}

/** Logs outages as one warning line; unexpected errors keep their full detail. */
export function logDatabaseError(scope: string, error: unknown): DatabaseIssue | null {
  const issue = getDatabaseIssue(error);
  if (issue) {
    if (issue === "quota") state.dbQuotaBlockedUntil = Date.now() + QUOTA_COOLDOWN_MS;
    console.warn(`[${scope}] database unavailable (${issue})`);
  } else {
    console.error(`[${scope}] database error:`, error);
  }
  return issue;
}

export type DatabaseResult<T> =
  | { ok: true; data: T }
  | { ok: false; issue: DatabaseIssue };

/** Runs a read for a page. Outages come back as a result; other errors throw. */
export async function tryDatabase<T>(
  scope: string,
  query: () => Promise<T>,
): Promise<DatabaseResult<T>> {
  if ((state.dbQuotaBlockedUntil ?? 0) > Date.now()) {
    return { ok: false, issue: "quota" };
  }
  try {
    const data = await query();
    state.dbQuotaBlockedUntil = 0;
    return { ok: true, data };
  } catch (error) {
    const issue = logDatabaseError(scope, error);
    if (!issue) throw error;
    return { ok: false, issue };
  }
}

/** Runs a write for a form and turns failures into a message for the user. */
export async function tryDatabaseWrite<T extends { success: boolean }>(
  scope: string,
  write: () => Promise<T>,
): Promise<T | { success: false; error: string }> {
  try {
    return await write();
  } catch (error) {
    const issue = logDatabaseError(scope, error);
    return {
      success: false,
      error: issue
        ? `Not saved. ${databaseIssueMessage(issue)}`
        : "Not saved. Something went wrong, please try again.",
    };
  }
}
