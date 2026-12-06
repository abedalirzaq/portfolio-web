"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import {
  CAREER_TIMELINE,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SPECIALTIES,
  UI_COPY,
} from "@/data/portfolio";

export default function HomePage() {
  const { t, showToast } = useApp();
  const [freedomsTab, setFreedomsTab] = useState<"resp" | "sys">("resp");

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(t(UI_COPY.sections.copied));
    } catch {
      showToast(value);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-meta-row">
            <span className="meta-location">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{t(PROFILE.location)}</span>
            </span>
          </div>

          <div className="hero-grid">
            <div>
              <p className="eyebrow">{t(PROFILE.eyebrow)}</p>
              <h1 className="hero-title">{t(PROFILE.name)}</h1>
              <p className="hero-current-role">{t(PROFILE.currentStatus)}</p>
              <p className="hero-lead">{t(PROFILE.lead)}</p>
              <div className="hero-cta-row">
                <a href="#specialties" className="btn btn-primary">
                  {t(UI_COPY.hero.ctaPrimary)}
                </a>
                <a href="#projects" className="btn btn-secondary">
                  {t(UI_COPY.hero.ctaProjects)}
                </a>
                <a href="#contact" className="btn btn-secondary">
                  {t(UI_COPY.hero.ctaContact)}
                </a>
              </div>
            </div>

            <aside className="hero-dossier" aria-label="Profile Summary">
              <div className="dossier-header">
                <span className="mono-tag">{t(UI_COPY.hero.dossierTag)}</span>
                <span className="mono-tag">AMM-JO</span>
              </div>
              <div className="dossier-stats">
                {PROFILE.stats.map((stat, idx) => (
                  <div className="stat-item" key={idx}>
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{t(stat.label)}</span>
                  </div>
                ))}
              </div>
              <div className="dossier-footer">
                <div className="dossier-line">
                  <span className="dossier-k">{t(UI_COPY.hero.focusLabel)}</span>
                  <span className="dossier-v">{t(UI_COPY.hero.focusValue)}</span>
                </div>
                <div className="dossier-line">
                  <span className="dossier-k">{t(UI_COPY.hero.stackLabel)}</span>
                  <span className="dossier-v">Flutter · PHP · MySQL · Python · Next.js</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 01 Career Trajectory */}
      <section id="experience" className="section section-bordered">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="section-index">01</span>
              <div>
                <p className="eyebrow">{t(UI_COPY.sections.expEyebrow)}</p>
                <h2 className="section-title">{t(UI_COPY.sections.expTitle)}</h2>
              </div>
            </div>
          </div>

          <div className="timeline">
            {CAREER_TIMELINE.map((item) => (
              <article
                key={item.id}
                className={`timeline-card ${item.isCurrent ? "current-role" : ""} ${
                  item.isFeatured ? "featured-role" : ""
                }`}
              >
                <div className="timeline-aside">
                  <span className="timeline-period">{t(item.period)}</span>
                  <span className={`timeline-badge ${item.isCurrent ? "active" : ""}`}>
                    {t(item.badge)}
                  </span>
                </div>

                <div>
                  <h3 className="role-title">{t(item.role)}</h3>
                  <p className="role-company">
                    {t(item.company)} · {t(item.location)}
                  </p>
                  <p className="role-summary">{t(item.summary)}</p>

                  {item.systems ? (
                    <div className="deepdive-box">
                      <div className="deepdive-tabs" role="tablist">
                        <button
                          type="button"
                          className={`tab-btn ${freedomsTab === "resp" ? "active" : ""}`}
                          onClick={() => setFreedomsTab("resp")}
                        >
                          {t(UI_COPY.sections.tabResp)}
                        </button>
                        <button
                          type="button"
                          className={`tab-btn ${freedomsTab === "sys" ? "active" : ""}`}
                          onClick={() => setFreedomsTab("sys")}
                        >
                          {t(UI_COPY.sections.tabSys)}
                        </button>
                      </div>

                      {freedomsTab === "resp" ? (
                        <ul className="detail-list">
                          {item.highlights.map((hl, i) => (
                            <li key={i}>{t(hl)}</li>
                          ))}
                        </ul>
                      ) : (
                        <>
                          <div className="feature-grid">
                            {item.systems.map((sys, i) => (
                              <span key={i} className="feature-chip">
                                {t(sys)}
                              </span>
                            ))}
                          </div>
                          {item.strategicNote && (
                            <p className="strategic-note">{t(item.strategicNote)}</p>
                          )}
                        </>
                      )}
                    </div>
                  ) : (
                    <ul className="detail-list">
                      {item.highlights.map((hl, i) => (
                        <li key={i}>{t(hl)}</li>
                      ))}
                    </ul>
                  )}

                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Specializations Directory */}
      <section id="specialties" className="section section-bordered">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="section-index">02</span>
              <div>
                <p className="eyebrow">{t(UI_COPY.sections.specEyebrow)}</p>
                <h2 className="section-title">{t(UI_COPY.sections.specTitle)}</h2>
                <p className="section-subtitle">{t(UI_COPY.sections.specSubtitle)}</p>
              </div>
            </div>
            <Link href="/specialties" className="btn btn-ghost">
              {t(UI_COPY.sections.viewAllSpec)}
            </Link>
          </div>

          <div className="cards-grid-3">
            {SPECIALTIES.map((spec) => (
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
                  <h3 className="card-title">{t(spec.title)}</h3>
                  <p className="card-desc">{t(spec.shortDesc)}</p>
                </div>
                <span className="card-link-row">{t(UI_COPY.sections.exploreSpec)} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Selected Work */}
      <section id="projects" className="section section-bordered">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="section-index">03</span>
              <div>
                <p className="eyebrow">{t(UI_COPY.sections.projEyebrow)}</p>
                <h2 className="section-title">{t(UI_COPY.sections.projTitle)}</h2>
              </div>
            </div>
            <Link href="/projects" className="btn btn-ghost">
              {t(UI_COPY.sections.viewAllProj)}
            </Link>
          </div>

          <div className="cards-grid-2">
            {PROJECTS.slice(0, 4).map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="editorial-card"
              >
                <div>
                  <div className="card-head">
                    <span className="mono-tag">
                      {proj.code} {"//"} {t(proj.categoryLabel)}
                    </span>
                    <span className="card-metric">{t(proj.metric)}</span>
                  </div>
                  <h3 className="card-title">{t(proj.title)}</h3>
                  <p className="card-desc">{t(proj.tagline)}</p>
                </div>
                <div>
                  <div className="tag-row" style={{ marginBottom: "14px" }}>
                    {proj.stack.slice(0, 4).map((s) => (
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

      {/* 04 Education & Languages */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="section-index">04</span>
              <div>
                <p className="eyebrow">{t(UI_COPY.sections.eduEyebrow)}</p>
                <h2 className="section-title">{t(UI_COPY.sections.eduTitle)}</h2>
              </div>
            </div>
          </div>

          <div className="edu-grid">
            {EDUCATION.map((edu, idx) => (
              <div className="edu-card" key={idx}>
                <span className="mono-tag">{edu.period}</span>
                <h3 className="edu-degree">{t(edu.degree)}</h3>
                <p className="edu-school">{t(edu.school)}</p>
              </div>
            ))}
            <div className="edu-card">
              <span className="mono-tag">{t(UI_COPY.sections.langTag)}</span>
              <h3 className="edu-degree">{t(UI_COPY.sections.langTitle)}</h3>
              <p className="edu-school">{t(UI_COPY.sections.langList)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section section-bordered">
        <div className="container">
          <div className="contact-box">
            <div>
              <p className="eyebrow">{t(UI_COPY.sections.contactEyebrow)}</p>
              <h2 className="contact-title">{t(UI_COPY.sections.contactTitle)}</h2>
              <p className="contact-desc">{t(UI_COPY.sections.contactDesc)}</p>
            </div>

            <div className="contact-methods">
              <div className="contact-item">
                <span className="contact-label">{t(UI_COPY.sections.emailLabel)}</span>
                <div className="contact-value-row">
                  <a href={`mailto:${PROFILE.email}`} className="contact-link">
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy(PROFILE.email)}
                  >
                    {t(UI_COPY.sections.copy)}
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-label">{t(UI_COPY.sections.phoneLabel)}</span>
                <div className="contact-value-row">
                  <a href="tel:+962782556917" className="contact-link" dir="ltr">
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy(PROFILE.phone)}
                  >
                    {t(UI_COPY.sections.copy)}
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-label">{t(UI_COPY.sections.locLabel)}</span>
                <span className="contact-link">{t(PROFILE.location)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
