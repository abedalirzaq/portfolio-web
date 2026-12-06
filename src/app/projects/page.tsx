"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { PROJECTS, UI_COPY } from "@/data/portfolio";

type FilterKey = "all" | "social-ai" | "mobile" | "erp-crm" | "web";

export default function ProjectsPage() {
  const { t } = useApp();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const filterKeys: FilterKey[] = ["all", "social-ai", "mobile", "erp-crm", "web"];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{t(UI_COPY.projectsPage.eyebrow)}</p>
            <h1 className="detail-title">{t(UI_COPY.projectsPage.title)}</h1>
            <p className="section-subtitle">{t(UI_COPY.projectsPage.desc)}</p>
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Project Categories">
          {filterKeys.map((key) => (
            <button
              key={key}
              type="button"
              className={`filter-btn ${activeFilter === key ? "active" : ""}`}
              onClick={() => setActiveFilter(key)}
            >
              {t(UI_COPY.projectsPage.filters[key])}
            </button>
          ))}
        </div>

        <div className="cards-grid-2">
          {filtered.map((proj) => (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className="editorial-card"
            >
              <div>
                <div className="card-head">
                  <span className="mono-tag">
                    {proj.code} {"//"} {proj.period}
                  </span>
                  <span className="card-metric">{t(proj.metric)}</span>
                </div>
                <h2 className="card-title">{t(proj.title)}</h2>
                <p className="card-desc">{t(proj.summary)}</p>
              </div>
              <div>
                <div className="tag-row" style={{ marginBottom: "14px" }}>
                  {proj.stack.slice(0, 5).map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
                <span className="card-link-row">{t(UI_COPY.sections.readCaseStudy)} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
