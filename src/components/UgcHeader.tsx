"use client";

import { useState } from "react";

interface UgcHeaderProps {
  onConnectClick: () => void;
}

export default function UgcHeader({ onConnectClick }: UgcHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="ugc-header">
      <a href="#top" className="ugc-brand">
        NEERAJ
      </a>

      {/* Desktop Navigation */}
      <nav className="ugc-nav-desktop" aria-label="Main navigation">
        <a href="#work">WORK</a>
        <a href="#case-studies">CASE STUDIES</a>
        <button
          type="button"
          className="ugc-nav-btn"
          onClick={onConnectClick}
        >
          CONTACT
        </button>
      </nav>

      {/* Tablet & Mobile Hamburger */}
      <button
        type="button"
        className="ugc-hamburger"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span className={`hamburger-line ${menuOpen ? "open-1" : ""}`} />
        <span className={`hamburger-line ${menuOpen ? "open-2" : ""}`} />
        <span className={`hamburger-line ${menuOpen ? "open-3" : ""}`} />
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="ugc-mobile-drawer" role="dialog" aria-label="Mobile Menu">
          <a href="#work" onClick={handleLinkClick}>
            WORK
          </a>
          <a href="#case-studies" onClick={handleLinkClick}>
            CASE STUDIES
          </a>
          <a href="#performance" onClick={handleLinkClick}>
            PERFORMANCE
          </a>
          <a href="#photography" onClick={handleLinkClick}>
            PHOTOGRAPHY
          </a>
          <button
            type="button"
            className="sky-pill mobile-drawer-cta"
            onClick={() => {
              setMenuOpen(false);
              onConnectClick();
            }}
          >
            LET&apos;S CONNECT
          </button>
        </div>
      )}
    </header>
  );
}
