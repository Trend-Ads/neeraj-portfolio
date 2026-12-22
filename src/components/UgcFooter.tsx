"use client";

import { SocialLinksRow } from "./Icons";

interface UgcFooterProps {
  onConnectClick: () => void;
}

export default function UgcFooter({ onConnectClick }: UgcFooterProps) {
  return (
    <footer className="ugc-footer">
      <a href="#top" className="ugc-brand footer-brand-mark">
        NEERAJ
      </a>

      <div className="footer-center-cta">
        <span className="footer-tagline">Let&apos;s create something together.</span>
        <button
          type="button"
          className="sky-pill footer-connect-btn"
          onClick={onConnectClick}
        >
          LET&apos;S CONNECT
        </button>
      </div>

      <SocialLinksRow className="footer-socials" />
    </footer>
  );
}
