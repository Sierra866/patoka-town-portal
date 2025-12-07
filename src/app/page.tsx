"use client";

import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export default function HomePage() {
  return (
    <main className="homepage">
      {/* HERO */}
      <section className="hero-wrapper">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <h1 className="hero-title">Town of Patoka</h1>

          <div className="hero-divider"></div>

          <p className="hero-description">
            Serving residents with transparency, accessibility, and digital access
            to town records, ordinances, council meetings, and public notices.
          </p>

          <div className="hero-buttons">
            <Link href="/ordinances" className="primary-btn">
              View Ordinances
            </Link>

            <Link href="/meetings" className="secondary-btn">
              Watch Meetings
            </Link>
          </div>
        </div>

        {/* IMAGE */}
        <div className="hero-image-container">
          <div className="hero-image-glow"></div>

          <Image
            src="/townofpatoka.png"
            width={650}
            height={450}
            alt="Patoka Town Hall"
            className="hero-image"
          />
        </div>
      </section>

      {/* QUICK LINKS SECTION */}
      <section className="quick-links-section">
        <div className="quick-links-grid">
          <Link href="/alerts" className="quick-card">
            <h3 className="quick-card-title">Alerts & Notices</h3>
            <p className="quick-card-desc">
              Emergency alerts, boil advisories, closures, and official announcements.
            </p>
            <span className="quick-card-link">View Alerts →</span>
          </Link>

          <Link href="/ordinances" className="quick-card">
            <h3 className="quick-card-title">Ordinances Archive</h3>
            <p className="quick-card-desc">
              Adopted regulations including zoning, utilities, public safety, and more.
            </p>
            <span className="quick-card-link">Browse Ordinances →</span>
          </Link>

          <Link href="/minutes" className="quick-card">
            <h3 className="quick-card-title">Meetings & Minutes</h3>
            <p className="quick-card-desc">
              Access recorded council meetings, agendas, and published minutes.
            </p>
            <span className="quick-card-link">Access Records →</span>
          </Link>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <div className="contact-card">
          <h3 className="contact-title">Town Contact Info</h3>

          <p className="contact-subtext">
            Clerk-Treasurer Office • Monday – Friday, normal business hours.
          </p>

          <p className="contact-line">
            Phone: <span className="contact-highlight">(812) 779-1304</span>
          </p>

          <p className="contact-line">
            Email: <span className="contact-highlight">patokatownhall@yahoo.com</span>
          </p>
        </div>
      </section>
    </main>
  );
}
