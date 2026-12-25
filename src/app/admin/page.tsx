import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllProjectsAdmin } from "@/lib/projects";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Desk",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  const projects = await getAllProjectsAdmin();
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
    isVisible: project.isVisible,
    sortOrder: project.sortOrder,
  }));

  return (
    <div className="app-frame is-wide">
      <AdminDashboardClient initialProjects={serialized} />
    </div>
  );
}
