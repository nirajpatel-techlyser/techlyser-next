import { BlogStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { WriterOutput } from "./types";

/** Fails fast before spending time on the AI call. */
export async function assertDatabaseReady() {
  await prisma.$queryRaw`SELECT 1`;
}

async function resolveUniqueSlug(baseSlug: string): Promise<string> {
  const rows = await prisma.blog.findMany({
    where: { slug: { startsWith: baseSlug } },
    select: { slug: true },
  });
  const taken = new Set(rows.map((row) => row.slug));

  let slug = baseSlug;
  for (let suffix = 2; taken.has(slug); suffix += 1) {
    slug = `${baseSlug}-${suffix}`;
  }
  return slug;
}

export async function saveGeneratedBlog(output: WriterOutput, publish: boolean) {
  const slug = await resolveUniqueSlug(output.slug);
  return prisma.blog.create({
    data: {
      ...output,
      slug,
      status: publish ? BlogStatus.PUBLISHED : BlogStatus.DRAFT,
      publishedAt: publish ? new Date() : null,
    },
    select: { id: true, slug: true, title: true, status: true },
  });
}
