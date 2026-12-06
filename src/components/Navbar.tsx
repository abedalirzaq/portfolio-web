"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { PROFILE, PROJECTS, SPECIALTIES, UI_COPY } from "@/data/portfolio";

export function Navbar() {
  const { lang, toggleLang, t } = useApp();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["experience", "specialties", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      if (window.scrollY < 200) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const navItems = [
    {
      href: "/",
      label: t(UI_COPY.nav.home),
      match: (p: string) => p === "/" && activeSection === "",
    },
    {
      href: "/#experience",
      label: t(UI_COPY.nav.experience),
      match: (p: string) => p === "/" && activeSection === "experience",
    },
    {
      href: "/#specialties",
      label: t(UI_COPY.nav.specialties),
      match: (p: string) =>
        p.startsWith("/specialties") || (p === "/" && activeSection === "specialties"),
    },
    {
      href: "/#projects",
      label: t(UI_COPY.nav.projects),
      match: (p: string) =>
        p.startsWith("/projects") || (p === "/" && activeSection === "projects"),
    },
    {
      href: "/#contact",
      label: t(UI_COPY.nav.contact),
      match: (p: string) => p === "/" && activeSection === "contact",
    },
  ];

  let brandTitle = t(PROFILE.name);
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace("/projects/", "");
    const proj = PROJECTS.find((p) => p.slug === slug);
    if (proj) brandTitle = t(proj.title).split(" — ")[0];
  } else if (pathname.startsWith("/specialties/")) {
    const slug = pathname.replace("/specialties/", "");
    const spec = SPECIALTIES.find((s) => s.slug === slug);
    if (spec) brandTitle = t(spec.title);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" onClick={() => setMobileOpen(false)}>
          <span className="brand-name">{brandTitle}</span>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${item.match(pathname) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`lang-text-btn ${lang === "en" ? "font-ar" : "font-en"}`}
            onClick={toggleLang}
            aria-label="Switch Language"
          >
            {lang === "en" ? "العربية" : "English"}
          </button>

          <Link href="/#contact" className="nav-cta-btn">
            {t(UI_COPY.hero.ctaContact)}
          </Link>

          <button
            type="button"
            className="ctrl-btn icon-btn mobile-only"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-nav-link ${item.match(pathname) ? "active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
