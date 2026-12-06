"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { SPECIALTIES, UI_COPY, type ProjectItem } from "@/data/portfolio";

export function ProjectDetailClient({ project }: { project: ProjectItem }) {
  const { t } = useApp();

  const relatedSpecialties = SPECIALTIES.filter((s) =>
    project.specialtySlugs.includes(s.slug)
  );

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <Link href="/projects" className="back-link">
            ← {t(UI_COPY.projectsPage.backToProjects)}
          </Link>

          <div className="detail-meta-strip">
            <span className="mono-tag">{project.code}</span>
            <span className="card-metric">{t(project.metric)}</span>
            <span className="mono-tag">{project.period}</span>
          </div>

          <h1 className="detail-title">{t(project.title)}</h1>
          <p className="detail-lead">{t(project.summary)}</p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-body-grid">
          <div>
            <div className="prose-block">
              <h2>{t(UI_COPY.projectsPage.challengeTitle)}</h2>
              <p>{t(project.challenge)}</p>
            </div>

            <div className="prose-block">
              <h2>{t(UI_COPY.projectsPage.solutionTitle)}</h2>
              <p>{t(project.solution)}</p>
            </div>

            <div className="prose-block">
              <h2>{t(UI_COPY.projectsPage.archTitle)}</h2>
              <ul className="detail-list" style={{ marginBottom: 0 }}>
                {project.architecture.map((item, idx) => (
                  <li key={idx}>{t(item)}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="side-panel">
            <h3>{t(project.role)}</h3>
            <div className="tag-row" style={{ marginBottom: "24px" }}>
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <h3>{t(UI_COPY.projectsPage.relatedSpecs)}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {relatedSpecialties.map((spec) => (
                <Link
                  key={spec.slug}
                  href={`/specialties/${spec.slug}`}
                  className="btn btn-secondary"
                  style={{ justifyContent: "space-between", width: "100%" }}
                >
                  <span>{t(spec.title)}</span>
                  <span>→</span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
