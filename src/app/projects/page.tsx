import type { Metadata } from "next";
import Link from "next/link";
import { ChapterHeader } from "@/components/ChapterHeader";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";
import { toGeezNumber } from "@/lib/geez";
import { getPublicProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "SaaS products, developer tools, AI experiments, games, and web builds by Biniam Ayenew.",
};

export default async function ProjectsPage() {
  const projects = await getPublicProjects();

  const serialized = projects.map((project) => ({
    id: project.id,
    slug: project.slug,
    title: project.title,
    category: project.category,
    status: project.status,
    summary: project.summary,
    techStack: project.techStack,
    liveUrl: project.liveUrl,
    repoUrl: project.repoUrl,
    isFeatured: project.isFeatured,
  }));

  return (
    <div className="app-frame">
      <ChapterHeader
        geezNumber={toGeezNumber(2)}
        title="Projects"
        subtitle="SaaS builds, developer tools, worlds, and client work."
      />

      <main id="content">
        <ProjectsDirectory projects={serialized} />

        <footer className="page-colophon">
          <Link href="/background">Next: ፫ Background →</Link>
          <Link href="/admin">Manage</Link>
        </footer>
      </main>
    </div>
  );
}
