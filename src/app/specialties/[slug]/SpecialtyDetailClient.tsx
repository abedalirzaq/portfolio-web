"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { PROJECTS, UI_COPY, type SpecialtyItem } from "@/data/portfolio";

export function SpecialtyDetailClient({ specialty }: { specialty: SpecialtyItem }) {
  const { lang, t } = useApp();

  const relatedProjects = PROJECTS.filter((p) =>
    p.specialtySlugs.includes(specialty.slug)
  );

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <Link href="/" className="back-link">
            ← {t(UI_COPY.specialtiesPage.backToSpecs)}
          </Link>

          <h1 className="detail-title">{t(specialty.title)}</h1>
          <p className="detail-lead">{t(specialty.heroStatement)}</p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-body-grid">
          <div>
            <div className="prose-block">
              <h2>{t(specialty.title)}</h2>
              <p>{t(specialty.overview)}</p>
            </div>

            <div className="prose-block">
              <h2>{t(UI_COPY.specialtiesPage.pillarsTitle)}</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px", marginTop: "14px" }}>
                {specialty.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "16px",
                      background: "var(--surface-alt)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius)",
                    }}
                  >
                    <h3 style={{ fontSize: "1.04rem", marginBottom: "6px" }}>
                      {t(pillar.title)}
                    </h3>
                    <p style={{ fontSize: "0.93rem" }}>{t(pillar.desc)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="prose-block">
              <h2>{t(UI_COPY.specialtiesPage.deliverablesTitle)}</h2>
              <ul className="detail-list" style={{ marginBottom: 0 }}>
                {specialty.deliverables.map((deliv, idx) => (
                  <li key={idx}>{t(deliv)}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="side-panel">
            <h3>{t(UI_COPY.hero.stackLabel)}</h3>
            <div className="tag-row" style={{ marginBottom: "24px" }}>
              {specialty.stack.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>

            <h3>{t(UI_COPY.specialtiesPage.relatedProjects)}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {relatedProjects.slice(0, 3).map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="btn btn-secondary"
                  style={{
                    justifyContent: "space-between",
                    width: "100%",
                    height: "auto",
                    paddingBlock: "10px",
                    textAlign: "start",
                  }}
                >
                  <span>{t(proj.title)}</span>
                  <span>→</span>
                </Link>
              ))}
              <Link
                href="/projects"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: "6px" }}
              >
                {lang === "ar" ? "المزيد من المشاريع" : "More Projects"}
              </Link>
            </div>

          </aside>
        </div>
      </section>
    </>
  );
}
