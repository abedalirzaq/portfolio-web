"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { PROJECTS, SPECIALTIES, UI_COPY } from "@/data/portfolio";

export default function SpecialtiesPage() {
  const { t } = useApp();

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{t(UI_COPY.specialtiesPage.eyebrow)}</p>
            <h1 className="detail-title">{t(UI_COPY.specialtiesPage.title)}</h1>
            <p className="section-subtitle">{t(UI_COPY.specialtiesPage.desc)}</p>
          </div>
        </div>

        <div className="cards-grid-3">
          {SPECIALTIES.map((spec) => {
            const count = PROJECTS.filter((p) =>
              p.specialtySlugs.includes(spec.slug)
            ).length;

            return (
              <Link
                key={spec.slug}
                href={`/specialties/${spec.slug}`}
                className="editorial-card"
              >
                <div>
                  <div className="card-head">
                    <span className="mono-tag">{spec.code}</span>
                    <span className="card-metric">{spec.experienceYears}</span>
                  </div>
                  <h2 className="card-title">{t(spec.title)}</h2>
                  <p className="card-desc">{t(spec.shortDesc)}</p>
                </div>

                <div>
                  <div className="tag-row" style={{ marginBottom: "14px" }}>
                    {spec.stack.slice(0, 3).map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="card-link-row">
                    {t(UI_COPY.sections.exploreSpec)} ({count}) →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
