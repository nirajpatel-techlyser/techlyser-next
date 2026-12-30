import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { generateBlog, writerInputSchema } from "@/ai/writer";
import { requireAdminApi } from "@/lib/ai-api-auth";
import { databaseIssueMessage, logDatabaseError } from "@/lib/db-status";

export const runtime = "nodejs";
export const maxDuration = 300;

function fail(error: string, status: number) {
  return NextResponse.json({ success: false, error }, { status });
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const parsed = writerInputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Check the topic and keywords.", 400);
  }

  try {
    const blog = await generateBlog(parsed.data);

    revalidatePath("/admin");
    revalidatePath("/admin/blogs");
    if (blog.status === "PUBLISHED") {
      revalidatePath("/blog");
      revalidatePath(`/${blog.slug}`);
    }

    return NextResponse.json({ success: true, blog });
  } catch (err) {
    const issue = logDatabaseError("api.admin.blogs.generate", err);
    if (issue) {
      return fail(`The blog was not created. ${databaseIssueMessage(issue)}`, 503);
    }
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      return fail("The blog could not be saved. Please try again.", 500);
    }
    return fail(err instanceof Error ? err.message : "Blog creation failed.", 502);
  }
}
