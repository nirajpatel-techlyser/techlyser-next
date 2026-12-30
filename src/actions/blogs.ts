"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { BlogStatus } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logDatabaseError, tryDatabaseWrite } from "@/lib/db-status";

const blogSchema = z.object({
  title: z.string().min(3),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  excerpt: z.string().optional(),
  content: z.string().min(1),
  featuredImage: z.string().optional().nullable(),
  socialImages: z.array(z.string().url()).max(6).default([]),
  category: z.string().optional().nullable(),
  tags: z.array(z.string()).default([]),
  author: z.string().default("Techlyser Web Solutions"),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  metaKeywords: z.string().optional().nullable(),
  linkedinPersonalPost: z.string().optional().nullable(),
  linkedinPagePost: z.string().optional().nullable(),
  status: z.nativeEnum(BlogStatus),
  featured: z.boolean().default(false),
  commentsEnabled: z.boolean().default(false),
  publishedAt: z.string().optional().nullable(),
  scheduledAt: z.string().optional().nullable(),
});

export type BlogInput = z.infer<typeof blogSchema>;

function readingTimeMinutes(content: string): number {
  const words = content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean)
    .length;
  return Math.max(1, Math.ceil(words / 200));
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  return session;
}

function invalidInput(error: z.ZodError) {
  const issue = error.issues[0];
  const field = issue?.path.join(".") || "form";
  return { success: false as const, error: `Check the ${field} field: ${issue?.message}` };
}

export async function createBlog(raw: BlogInput) {
  await requireAdmin();
  const parsed = blogSchema.safeParse(raw);
  if (!parsed.success) return invalidInput(parsed.error);
  return tryDatabaseWrite("blogs/create", () => insertBlog(parsed.data));
}

async function insertBlog(data: BlogInput) {
  const existing = await prisma.blog.findUnique({ where: { slug: data.slug } });
  if (existing) {
    return { success: false as const, error: "Slug already exists." };
  }

  const publishedAt =
    data.status === BlogStatus.PUBLISHED
      ? data.publishedAt
        ? new Date(data.publishedAt)
        : new Date()
      : data.publishedAt
        ? new Date(data.publishedAt)
        : null;

  const blog = await prisma.blog.create({
    data: {
      ...data,
      featuredImage: data.featuredImage || null,
      socialImages: data.socialImages || [],
      category: data.category || null,
      seoTitle: data.seoTitle || data.title,
      seoDescription: data.seoDescription || data.excerpt || null,
      metaKeywords: data.metaKeywords || null,
      linkedinPersonalPost: data.linkedinPersonalPost || null,
      linkedinPagePost: data.linkedinPagePost || null,
      readingTime: readingTimeMinutes(data.content),
      publishedAt,
      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/${blog.slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/blogs");

  return { success: true as const, id: blog.id };
}

export async function updateBlog(id: string, raw: BlogInput) {
  await requireAdmin();
  const parsed = blogSchema.safeParse(raw);
  if (!parsed.success) return invalidInput(parsed.error);
  return tryDatabaseWrite("blogs/update", () => saveBlog(id, parsed.data));
}

async function saveBlog(id: string, data: BlogInput) {
  const conflict = await prisma.blog.findFirst({
    where: { slug: data.slug, NOT: { id } },
  });
  if (conflict) {
    return { success: false as const, error: "Slug already exists." };
  }

  const current = await prisma.blog.findUnique({ where: { id } });
  if (!current) {
    return { success: false as const, error: "Blog not found." };
  }

  let publishedAt = current.publishedAt;
  if (data.status === BlogStatus.PUBLISHED) {
    publishedAt = data.publishedAt
      ? new Date(data.publishedAt)
      : current.publishedAt ?? new Date();
  }

  const blog = await prisma.blog.update({
    where: { id },
    data: {
      ...data,
      featuredImage: data.featuredImage || null,
      socialImages: data.socialImages || [],
      category: data.category || null,
      seoTitle: data.seoTitle || data.title,
      seoDescription: data.seoDescription || data.excerpt || null,
      metaKeywords: data.metaKeywords || null,
      linkedinPersonalPost: data.linkedinPersonalPost || null,
      linkedinPagePost: data.linkedinPagePost || null,
      readingTime: readingTimeMinutes(data.content),
      publishedAt,
      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/${blog.slug}`);
  if (current.slug !== blog.slug) {
    revalidatePath(`/${current.slug}`);
  }
  revalidatePath("/admin");
  revalidatePath("/admin/blogs");
  revalidatePath(`/admin/blogs/${id}/edit`);

  return { success: true as const, id: blog.id };
}

export async function deleteBlog(id: string) {
  await requireAdmin();
  const deleted = await tryDatabaseWrite("blogs/delete", async () => ({
    success: true as const,
    blog: await prisma.blog.delete({ where: { id }, select: { slug: true } }),
  }));
  if (!deleted.success) return deleted;
  const { blog } = deleted;
  revalidatePath("/blog");
  revalidatePath(`/${blog.slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/blogs");
  return { success: true as const };
}

export async function duplicateBlog(id: string) {
  await requireAdmin();
  let copyId: string | null;
  try {
    copyId = await copyBlog(id);
  } catch (error) {
    logDatabaseError("blogs/duplicate", error);
    return { success: false as const, error: "Could not duplicate this blog. Please try again." };
  }
  if (!copyId) {
    return { success: false as const, error: "Blog not found." };
  }

  revalidatePath("/admin/blogs");
  redirect(`/admin/blogs/${copyId}/edit`);
}

async function copyBlog(id: string) {
  const blog = await prisma.blog.findUnique({ where: { id } });
  if (!blog) return null;

  const baseSlug = `${blog.slug}-copy`;
  let slug = baseSlug;
  let i = 1;
  while (await prisma.blog.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${i++}`;
  }

  const copy = await prisma.blog.create({
    data: {
      title: `${blog.title} (Copy)`,
      slug,
      excerpt: blog.excerpt,
      content: blog.content,
      featuredImage: blog.featuredImage,
      socialImages: blog.socialImages || [],
      category: blog.category,
      tags: blog.tags,
      author: blog.author,
      seoTitle: blog.seoTitle,
      seoDescription: blog.seoDescription,
      metaKeywords: blog.metaKeywords,
      linkedinPersonalPost: blog.linkedinPersonalPost,
      linkedinPagePost: blog.linkedinPagePost,
      status: BlogStatus.DRAFT,
      featured: false,
      readingTime: blog.readingTime,
      publishedAt: null,
    },
  });

  return copy.id;
}
