import { prisma } from "./prisma";
import { slugifyTitle, type ProjectInput } from "./validation";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  techStack: string;
  liveUrl: string | null;
  repoUrl: string | null;
  isFeatured: boolean;
  isVisible: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export async function getPublicProjects(): Promise<PortfolioProject[]> {
  return prisma.project.findMany({
    where: { isVisible: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

export async function getAllProjectsAdmin(): Promise<PortfolioProject[]> {
  return prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

async function resolveUniqueSlug(baseSlug: string, excludeId?: string): Promise<string> {
  const cleanBase = baseSlug || "project";
  let candidate = cleanBase;
  let counter = 2;

  while (true) {
    const existing = await prisma.project.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing || existing.id === excludeId) {
      return candidate;
    }
    candidate = `${cleanBase}-${counter}`;
    counter += 1;
  }
}

export async function createProject(input: ProjectInput): Promise<PortfolioProject> {
  const baseSlug = input.slug || slugifyTitle(input.title);
  const slug = await resolveUniqueSlug(baseSlug);

  let sortOrder = input.sortOrder;
  if (sortOrder === 0) {
    const maxOrder = await prisma.project.aggregate({
      _max: { sortOrder: true },
    });
    sortOrder = (maxOrder._max.sortOrder ?? 0) + 1;
  }

  return prisma.project.create({
    data: {
      slug,
      title: input.title,
      category: input.category,
      status: input.status,
      summary: input.summary,
      techStack: input.techStack,
      liveUrl: input.liveUrl,
      repoUrl: input.repoUrl,
      isFeatured: input.isFeatured,
      isVisible: input.isVisible,
      sortOrder,
    },
  });
}

export async function updateProject(
  id: string,
  input: ProjectInput
): Promise<PortfolioProject> {
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) {
    throw new Error("PROJECT_NOT_FOUND");
  }

  const baseSlug = input.slug || slugifyTitle(input.title);
  const slug = await resolveUniqueSlug(baseSlug, id);

  return prisma.project.update({
    where: { id },
    data: {
      slug,
      title: input.title,
      category: input.category,
      status: input.status,
      summary: input.summary,
      techStack: input.techStack,
      liveUrl: input.liveUrl,
      repoUrl: input.repoUrl,
      isFeatured: input.isFeatured,
      isVisible: input.isVisible,
      sortOrder: input.sortOrder,
    },
  });
}

export async function deleteProject(id: string): Promise<void> {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!existing) {
    throw new Error("PROJECT_NOT_FOUND");
  }
  await prisma.project.delete({ where: { id } });
}
