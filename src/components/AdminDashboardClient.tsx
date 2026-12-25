"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { toGeezNumber } from "@/lib/geez";
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from "@/lib/validation";
import { ThemeToggle } from "./ThemeToggle";

export interface AdminProjectRecord {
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
}

interface AdminDashboardClientProps {
  initialProjects: AdminProjectRecord[];
}

interface ProjectFormState {
  title: string;
  slug: string;
  category: string;
  status: string;
  summary: string;
  techStack: string;
  liveUrl: string;
  repoUrl: string;
  isFeatured: boolean;
  isVisible: boolean;
  sortOrder: string;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  slug: "",
  category: PROJECT_CATEGORIES[0],
  status: "LIVE",
  summary: "",
  techStack: "",
  liveUrl: "",
  repoUrl: "",
  isFeatured: false,
  isVisible: true,
  sortOrder: "0",
};

function projectToForm(project: AdminProjectRecord): ProjectFormState {
  return {
    title: project.title,
    slug: project.slug,
    category: project.category,
    status: project.status,
    summary: project.summary,
    techStack: project.techStack,
    liveUrl: project.liveUrl ?? "",
    repoUrl: project.repoUrl ?? "",
    isFeatured: project.isFeatured,
    isVisible: project.isVisible,
    sortOrder: String(project.sortOrder),
  };
}

export function AdminDashboardClient({ initialProjects }: AdminDashboardClientProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<AdminProjectRecord[]>(initialProjects);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const stats = useMemo(() => {
    const visible = projects.filter((p) => p.isVisible).length;
    const wip = projects.filter((p) => p.status === "WIP").length;
    const hidden = projects.length - visible;
    return { total: projects.length, visible, wip, hidden };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (categoryFilter !== "All" && project.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.techStack.toLowerCase().includes(q)
      );
    });
  }, [projects, searchQuery, categoryFilter]);

  function openNewForm() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      sortOrder: String(projects.length + 1),
    });
    setFeedback(null);
    setIsFormOpen(true);
  }

  function openEditForm(project: AdminProjectRecord) {
    setEditingId(project.id);
    setForm(projectToForm(project));
    setFeedback(null);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function refreshFromServer() {
    const res = await fetch("/api/admin/projects", { cache: "no-store" });
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    const payload = (await res.json()) as { success?: boolean; data?: AdminProjectRecord[] };
    if (payload.success && Array.isArray(payload.data)) {
      setProjects(payload.data);
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setFeedback(null);

    const payloadBody = {
      title: form.title,
      slug: form.slug || undefined,
      category: form.category,
      status: form.status,
      summary: form.summary,
      techStack: form.techStack,
      liveUrl: form.liveUrl.trim() || null,
      repoUrl: form.repoUrl.trim() || null,
      isFeatured: form.isFeatured,
      isVisible: form.isVisible,
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      const endpoint = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadBody),
      });

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: { message?: string };
      } | null;

      if (!response.ok || !data?.success) {
        setFeedback({
          type: "err",
          text: data?.error?.message ?? "Could not save project.",
        });
        setSaving(false);
        return;
      }

      await refreshFromServer();
      setFeedback({
        type: "ok",
        text: editingId ? `Updated “${form.title}”.` : `Added “${form.title}”.`,
      });
      closeForm();
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleVisibility(project: AdminProjectRecord) {
    if (busyId) return;
    setBusyId(project.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: project.title,
          slug: project.slug,
          category: project.category,
          status: project.status,
          summary: project.summary,
          techStack: project.techStack,
          liveUrl: project.liveUrl,
          repoUrl: project.repoUrl,
          isFeatured: project.isFeatured,
          isVisible: !project.isVisible,
          sortOrder: project.sortOrder,
        }),
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!response.ok) {
        setFeedback({ type: "err", text: "Failed to toggle visibility." });
        return;
      }
      await refreshFromServer();
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(project: AdminProjectRecord) {
    if (busyId) return;
    const confirmed = window.confirm(`Delete “${project.title}” permanently?`);
    if (!confirmed) return;

    setBusyId(project.id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/projects/${project.id}`, {
        method: "DELETE",
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!response.ok) {
        setFeedback({ type: "err", text: "Failed to delete project." });
        return;
      }
      await refreshFromServer();
      setFeedback({ type: "ok", text: `Removed “${project.title}”.` });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div>
          <div className="admin-breadcrumb">
            <Link href="/">← Cover</Link>
            <span aria-hidden="true">·</span>
            <Link href="/projects">Public Projects</Link>
          </div>
          <h1 className="page-display-title admin-title">Project Desk</h1>
        </div>

        <div className="admin-topbar-actions">
          <ThemeToggle />
          <button type="button" onClick={openNewForm} className="editorial-btn">
            + Add Project
          </button>
          <button type="button" onClick={handleLogout} className="editorial-btn-outline">
            Sign out
          </button>
        </div>
      </header>

      <section className="admin-stats" aria-label="Portfolio summary">
        <div className="stat-cell">
          <span className="stat-label">Total</span>
          <strong className="geez-num stat-value">{toGeezNumber(stats.total)}</strong>
          <span className="stat-sub">({stats.total})</span>
        </div>
        <div className="stat-cell">
          <span className="stat-label">Published</span>
          <strong className="geez-num stat-value">
            {stats.visible > 0 ? toGeezNumber(stats.visible) : "0"}
          </strong>
          <span className="stat-sub">({stats.visible})</span>
        </div>
        <div className="stat-cell">
          <span className="stat-label">WIP</span>
          <strong className="geez-num stat-value">
            {stats.wip > 0 ? toGeezNumber(stats.wip) : "0"}
          </strong>
          <span className="stat-sub">({stats.wip})</span>
        </div>
        <div className="stat-cell">
          <span className="stat-label">Drafts / Hidden</span>
          <strong className="geez-num stat-value">
            {stats.hidden > 0 ? toGeezNumber(stats.hidden) : "0"}
          </strong>
          <span className="stat-sub">({stats.hidden})</span>
        </div>
      </section>

      {feedback ? (
        <p
          className={`admin-banner ${feedback.type === "err" ? "is-error" : "is-ok"}`}
          role="status"
        >
          {feedback.text}
        </p>
      ) : null}

      {isFormOpen ? (
        <section className="admin-editor-panel" aria-label="Project editor">
          <div className="admin-editor-head">
            <h2>{editingId ? `Edit: ${form.title}` : "New Project"}</h2>
            <button type="button" onClick={closeForm} className="editorial-btn-outline">
              Cancel
            </button>
          </div>

          <form onSubmit={handleSave} className="admin-editor-form">
            <div className="admin-form-grid">
              <div className="field-group">
                <label htmlFor="p-title" className="field-label">
                  Title *
                </label>
                <input
                  id="p-title"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="field-input"
                  placeholder="e.g. Buna"
                />
              </div>

              <div className="field-group">
                <label htmlFor="p-slug" className="field-label">
                  Slug (auto if blank)
                </label>
                <input
                  id="p-slug"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="field-input"
                  placeholder="e.g. buna"
                />
              </div>

              <div className="field-group">
                <label htmlFor="p-category" className="field-label">
                  Category *
                </label>
                <select
                  id="p-category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="field-input"
                >
                  {PROJECT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="p-status" className="field-label">
                  Status *
                </label>
                <select
                  id="p-status"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="field-input"
                >
                  {PROJECT_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="p-summary" className="field-label">
                Product Thinking / Summary *
              </label>
              <textarea
                id="p-summary"
                required
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="field-input"
                placeholder="What problem does it solve and why was it built this way?"
              />
            </div>

            <div className="field-group">
              <label htmlFor="p-stack" className="field-label">
                Tech Stack (comma-separated) *
              </label>
              <input
                id="p-stack"
                required
                value={form.techStack}
                onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                className="field-input"
                placeholder="Next.js, Tailwind, Spring Boot, PostgreSQL"
              />
            </div>

            <div className="admin-form-grid">
              <div className="field-group">
                <label htmlFor="p-live" className="field-label">
                  Live URL
                </label>
                <input
                  id="p-live"
                  type="url"
                  value={form.liveUrl}
                  onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  className="field-input"
                  placeholder="https://..."
                />
              </div>

              <div className="field-group">
                <label htmlFor="p-repo" className="field-label">
                  Repository URL
                </label>
                <input
                  id="p-repo"
                  type="url"
                  value={form.repoUrl}
                  onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                  className="field-input"
                  placeholder="https://github.com/biniayu/..."
                />
              </div>
            </div>

            <div className="admin-form-checks">
              <div className="field-group field-inline-num">
                <label htmlFor="p-order" className="field-label">
                  Sort Order
                </label>
                <input
                  id="p-order"
                  type="number"
                  min={0}
                  max={9999}
                  value={form.sortOrder}
                  onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                  className="field-input"
                />
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={form.isVisible}
                  onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                />
                <span>Visible on public `/projects`</span>
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                />
                <span>Featured</span>
              </label>
            </div>

            <div className="admin-editor-submit">
              <button type="submit" disabled={saving} className="editorial-btn">
                {saving ? "Saving..." : editingId ? "Save Changes" : "Create Project"}
              </button>
            </div>
          </form>
        </section>
      ) : null}

      <section className="admin-controls" aria-label="Filter admin list">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search title, stack, or summary..."
          className="field-input admin-search"
          aria-label="Search projects"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="field-input admin-cat-select"
          aria-label="Filter by category"
        >
          <option value="All">All categories</option>
          {PROJECT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </section>

      <ol className="admin-project-list">
        {filteredProjects.map((project) => (
          <li
            key={project.id}
            className={`admin-project-row ${!project.isVisible ? "is-hidden-row" : ""}`}
          >
            <div className="admin-project-info">
              <div className="admin-project-head">
                <span className="geez-num project-index">
                  {project.sortOrder > 0 ? toGeezNumber(project.sortOrder) : "·"}
                </span>
                <h3>{project.title}</h3>
                <span className="status-badge">{project.status}</span>
                {!project.isVisible ? (
                  <span className="status-badge">Hidden Draft</span>
                ) : null}
                <span className="project-category">{project.category}</span>
              </div>
              <p className="admin-project-summary">{project.summary}</p>
              <p className="admin-project-stack">{project.techStack}</p>
            </div>

            <div className="admin-row-actions">
              <button
                type="button"
                onClick={() => openEditForm(project)}
                className="editorial-btn-outline"
              >
                Edit
              </button>
              <button
                type="button"
                disabled={busyId === project.id}
                onClick={() => handleToggleVisibility(project)}
                className="editorial-btn-outline"
              >
                {project.isVisible ? "Hide" : "Publish"}
              </button>
              <button
                type="button"
                disabled={busyId === project.id}
                onClick={() => handleDelete(project)}
                className="editorial-btn-outline is-danger"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
