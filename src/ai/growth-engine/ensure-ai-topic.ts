import { AI_TOPIC_BANK } from "@/ai/brand/ai-topic-bank";
import { prisma } from "@/lib/prisma";

function slugify(title: string) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return base || "ai-topic";
}

/**
 * Insert the next unused AI brief as a content idea.
 * Skips when an unused brief is already waiting in the queue.
 */
export async function ensureNextAiTopicIdea() {
  const [blogs, ideas] = await Promise.all([
    prisma.blog.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
      select: { title: true },
    }),
    prisma.contentIdea.findMany({
      select: { title: true, blogId: true, slug: true },
    }),
  ]);

  const published = new Set(
    [
      ...blogs.map((row) => row.title),
      ...ideas.filter((row) => row.blogId).map((row) => row.title),
    ].map((title) => title.trim().toLowerCase()),
  );
  const open = new Set(
    ideas
      .filter((row) => !row.blogId)
      .map((row) => row.title.trim().toLowerCase()),
  );

  if (AI_TOPIC_BANK.some((topic) => open.has(topic.title.toLowerCase()))) {
    return;
  }

  const next = AI_TOPIC_BANK.find(
    (topic) => !published.has(topic.title.toLowerCase()),
  );
  if (!next) return;

  const usedSlugs = new Set(
    ideas.map((row) => row.slug).filter((slug): slug is string => Boolean(slug)),
  );
  let slug = slugify(next.title);
  let n = 2;
  while (usedSlugs.has(slug)) {
    slug = `${slugify(next.title).slice(0, 70)}-${n}`;
    n += 1;
  }

  await prisma.contentIdea.create({
    data: {
      title: next.title,
      slug,
      angle: next.angle,
      status: "DRAFT",
      priority: 100,
      targetWords: 1400,
      metadata: {
        source: "ai-topic-bank",
        pillar: next.pillar,
        keywords: [next.keyword],
      },
    },
  });
}
