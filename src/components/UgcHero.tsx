"use client";

import Image from "next/image";
import { CursorIcon, FolderIcon, SocialLinksRow } from "./Icons";

interface UgcHeroProps {
  onConnectClick: () => void;
}

export default function UgcHero({ onConnectClick }: UgcHeroProps) {
  return (
    <section className="ugc-hero" aria-labelledby="hero-title">
      <div className="ugc-hero-left">
        <div className="hero-title-lockup">
          <span className="hero-script-ugc">UGC</span>
          <h1 id="hero-title" className="hero-portfolio-title">
            PORTFOLIO
          </h1>
        </div>
        <p className="hero-subtitle">Lifestyle, tech &amp; everyday stories.</p>

        <div className="hero-cta-desktop-tablet">
          <button
            type="button"
            className="sky-pill hero-connect-btn"
            onClick={onConnectClick}
          >
            LET&apos;S CONNECT
          </button>
          <SocialLinksRow className="hero-socials" />
        </div>
      </div>

      <div className="ugc-hero-right">
        <div className="portrait-collage">
          {/* Floating Pastel macOS Folders behind portrait */}
          <FolderIcon
            color="#f8b6d0"
            tabColor="#e89eba"
            className="folder folder-pink"
          />
          <FolderIcon
            color="#a2d5ff"
            tabColor="#82bef0"
            className="folder folder-blue"
          />
          <FolderIcon
            color="#f6ab6f"
            tabColor="#e29456"
            className="folder folder-orange"
          />
          <FolderIcon
            color="#d8ee7f"
            tabColor="#bed662"
            className="folder folder-lime"
          />
          <FolderIcon
            color="#9ee1a9"
            tabColor="#7fc98b"
            className="folder folder-mint"
          />

          {/* Main Cutout Portrait from public/photos */}
          <div className="hero-cutout-wrapper">
            <Image
              src="/photos/neeraj-portrait.png"
              alt="Neeraj portrait looking up in yellow sunglasses and black hoodie"
              width={520}
              height={520}
              priority
              className="hero-cutout-img"
            />
          </div>

          {/* Floating Name Badge + Pointer Cursor */}
          <div className="neeraj-badge-wrap">
            <span className="neeraj-tag">NEERAJ</span>
            <span className="neeraj-cursor">
              <CursorIcon />
            </span>
          </div>
        </div>
      </div>

      {/* Mobile-only CTA block placed below portrait collage matching Screen 4 */}
      <div className="hero-cta-mobile">
        <button
          type="button"
          className="sky-pill hero-connect-btn"
          onClick={onConnectClick}
        >
          LET&apos;S CONNECT
        </button>
        <SocialLinksRow className="hero-socials" />
      </div>
    </section>
  );
}
