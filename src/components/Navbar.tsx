"use client";

import { useEffect, useState } from "react";

const studio = "https://www.trend-ads.com";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ["hero", "work", "services", "about", "studio", "testimonials", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!scrolled) return null;

  return (
    <aside className="sticky-nav-container" aria-label="Floating Navigation">
      <nav className="sticky-nav">
        <a className="sticky-logo" href="#hero">
          Neeraj<sup>©</sup>
        </a>
        <div className="sticky-links">
          <a
            href="#work"
            className={`sticky-link ${activeSection === "work" ? "active" : ""}`}
          >
            Work
          </a>
          <a
            href="#services"
            className={`sticky-link ${activeSection === "services" ? "active" : ""}`}
          >
            Services
          </a>
          <a
            href="#about"
            className={`sticky-link ${activeSection === "about" ? "active" : ""}`}
          >
            About
          </a>
          <a
            href="#studio"
            className={`sticky-link ${activeSection === "studio" ? "active" : ""}`}
          >
            Studio
          </a>
          <a
            href="#contact"
            className={`sticky-link ${activeSection === "contact" ? "active" : ""}`}
          >
            Contact
          </a>
        </div>
        <a
          className="pill black sticky-cta"
          href={studio}
          target="_blank"
          rel="noopener noreferrer"
        >
          Trend Ads ↗
        </a>
      </nav>
    </aside>
  );
}
