import React from "react";

export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function YouTubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

export function FolderIcon({
  color,
  tabColor,
  className = "",
}: {
  color: string;
  tabColor: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 88 70"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 10C4 5.58172 7.58172 2 12 2H30.3431C32.4649 2 34.5 2.84285 36 4.34315L40.6569 9C42.1571 10.5 44.1922 11.3431 46.3137 11.3431H76C80.4183 11.3431 84 14.9249 84 19.3431V58C84 62.4183 80.4183 66 76 66H12C7.58172 66 4 62.4183 4 58V10Z"
        fill={tabColor}
      />
      <rect x="4" y="15" width="80" height="51" rx="8" fill={color} />
      <rect x="4" y="15" width="80" height="3" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

export function CursorIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 3.5L10.2 20.2L13.1 13.7L19.6 10.8L4.5 3.5Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogosBar() {
  return (
    <div className="worked-with-bar" aria-label="Worked with brands">
      <span className="worked-with-label">Worked with</span>
      <div className="worked-with-logos">
        <span className="brand-ordinary">
          The<br />
          <strong>Ordinary.</strong>
        </span>
        <span className="brand-samsung">SAMSUNG</span>
        <span className="brand-boat">
          bo<span>A</span>t
        </span>
        <span className="brand-amazon">
          amazon
          <svg viewBox="0 0 64 12" fill="none" className="amazon-smile" aria-hidden="true">
            <path
              d="M4 3C16 10 38 11 54 4"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M50 2L56 3.8L53.5 9.2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export function SocialLinksRow({ className = "" }: { className?: string }) {
  return (
    <div className={`social-row ${className}`}>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="social-icon-link"
      >
        <InstagramIcon size={19} />
      </a>
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="social-icon-link"
      >
        <YouTubeIcon size={20} />
      </a>
      <a
        href="https://tiktok.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        className="social-icon-link"
      >
        <TikTokIcon size={18} />
      </a>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="social-icon-link"
      >
        <FacebookIcon size={19} />
      </a>
    </div>
  );
}
