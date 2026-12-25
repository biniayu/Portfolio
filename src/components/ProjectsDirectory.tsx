"use client";

import { useMemo, useState } from "react";
import { toGeezNumber } from "@/lib/geez";
import { PROJECT_CATEGORIES } from "@/lib/validation";

export interface PublicProjectItem {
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
}

interface ProjectsDirectoryProps {
  projects: PublicProjectItem[];
}

const FILTER_OPTIONS = ["All", ...PROJECT_CATEGORIES] as const;

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: projects.length };
    for (const cat of PROJECT_CATEGORIES) {
      map[cat] = 0;
    }
    for (const project of projects) {
      map[project.category] = (map[project.category] ?? 0) + 1;
    }
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <div>
      <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
        {FILTER_OPTIONS.map((category) => {
          const isActive = activeCategory === category;
          const count = counts[category] ?? 0;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`filter-pill ${isActive ? "is-active" : ""}`}
            >
              <span>{category}</span>
              <span className="geez-num filter-count" aria-label={`${count} projects`}>
                {count > 0 ? toGeezNumber(count) : "0"}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="callout">No published projects in this category yet.</p>
      ) : (
        <ol className="project-list">
          {filtered.map((project, index) => {
            const tags = project.techStack
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean);
            const geezIdx = toGeezNumber(index + 1);

            return (
              <li key={project.id} className="project-entry">
                <div className="project-entry-head">
                  <div className="project-title-wrap">
                    <span className="geez-num project-index" aria-hidden="true">
                      {geezIdx}
                    </span>
                    <h2 className="project-title">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h2>
                    {project.status === "WIP" ? (
                      <span className="status-badge">WIP</span>
                    ) : null}
                    {project.status === "ARCHIVED" ? (
                      <span className="status-badge">Archived</span>
                    ) : null}
                  </div>
                  <span className="project-category">{project.category}</span>
                </div>

                <p className="project-summary">{project.summary}</p>

                <div className="project-meta-row">
                  <ul className="stack-tags" aria-label="Tech stack">
                    {tags.map((tag) => (
                      <li key={tag}>
                        <code>{tag}</code>
                      </li>
                    ))}
                  </ul>

                  <div className="project-links">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-ext-link"
                      >
                        Live ↗
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-ext-link"
                      >
                        Source ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
