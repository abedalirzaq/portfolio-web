"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { SPECIALTIES, UI_COPY } from "@/data/portfolio";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <p className="footer-copy">{t(UI_COPY.footer.copy)}</p>
          <p className="mono-tag">AMMAN · JORDAN</p>
        </div>
        <div className="footer-links-col">
          {SPECIALTIES.map((spec) => (
            <Link key={spec.slug} href={`/specialties/${spec.slug}`} className="footer-spec-link">
              {t(spec.title)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
