"use client";

import Image from "next/image";
import React from "react";

interface StepItem {
  label: string;
  icon: React.ReactNode;
}

function StepIconDesign() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}

function StepIconVideo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function StepIconCreate() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9 9h6v6H9z" />
    </svg>
  );
}

function StepIconPublish() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function StepIconTease() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z" />
    </svg>
  );
}

function StepIconLaunch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    </svg>
  );
}

function StepIconAmplify() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function StepIconRetarget() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

const stepsOne: StepItem[] = [
  { label: "DESIGN", icon: <StepIconDesign /> },
  { label: "VIDEO", icon: <StepIconVideo /> },
  { label: "CREATE", icon: <StepIconCreate /> },
  { label: "PUBLISH", icon: <StepIconPublish /> },
];

const stepsTwo: StepItem[] = [
  { label: "TEASE", icon: <StepIconTease /> },
  { label: "LAUNCH", icon: <StepIconLaunch /> },
  { label: "AMPLIFY", icon: <StepIconAmplify /> },
  { label: "RETARGET", icon: <StepIconRetarget /> },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="case-studies-section"
      aria-labelledby="case-studies-heading"
    >
      <div className="section-top-rule" />
      <h2 id="case-studies-heading" className="section-display-title left">
        CASE STUDIES
      </h2>

      <div className="case-studies-grid">
        {/* CASE STUDY 01 */}
        <article className="case-card">
          <div className="case-card-top">
            <span className="sky-badge">CASE STUDY 01</span>
          </div>

          <div className="case-card-main">
            <div className="case-card-info">
              <div className="case-title-block">
                <span className="case-script">Brand</span>
                <h3 className="case-condensed">COLLABORATION</h3>
                <div className="case-brand">LUMIERE BEAUTY</div>
                <div className="case-sub">
                  UGC CONTENT CREATION • SKINCARE CAMPAIGN
                </div>
              </div>

              <div className="case-copy-block">
                <h4>THE CHALLENGE</h4>
                <p>
                  The brand needed authentic, creator-led content that increases
                  awareness among young adults.
                </p>
              </div>

              <div className="case-copy-block">
                <h4>THE APPROACH</h4>
                <p>
                  Created relatable skincare content through product demos,
                  everyday routines, and short-form videos optimized for Reels,
                  Shorts, and TikTok.
                </p>
              </div>
            </div>

            {/* Right Collage: 1 tall left + 2 stacked right */}
            <div className="case-collage-one" aria-hidden="true">
              <div className="collage-tall">
                <Image
                  src="/photos/83518863-4eb3-47f0-86de-023800c0ad70.jpg"
                  alt="Skincare routine daylight portrait"
                  fill
                  sizes="(max-width: 639px) 45vw, 180px"
                  className="collage-img"
                  style={{ objectPosition: "center 18%" }}
                />
              </div>
              <div className="collage-stack">
                <div className="collage-sq">
                  <Image
                    src="/photos/6e329867-7516-4237-998e-74bcc2d5699b.jpg"
                    alt="Close-up skincare glow"
                    fill
                    sizes="120px"
                    className="collage-img"
                    style={{ objectPosition: "center 20%" }}
                  />
                </div>
                <div className="collage-sq">
                  <Image
                    src="/photos/1e80c365-81ba-4b9a-a2ee-470b021067c7.jpg"
                    alt="Studio product portrait"
                    fill
                    sizes="120px"
                    className="collage-img"
                    style={{ objectPosition: "center 18%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Step Process Icons */}
          <div className="case-steps-row" aria-label="Campaign workflow">
            {stepsOne.map((step, idx) => (
              <React.Fragment key={step.label}>
                <div className="case-step-item">
                  <div className="case-step-box">{step.icon}</div>
                  <span>{step.label}</span>
                </div>
                {idx < stepsOne.length - 1 && (
                  <span className="case-step-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Result Divider & Metric Pills */}
          <div className="case-result-divider">
            <span />
            <strong>RESULT</strong>
            <span />
          </div>

          <div className="case-metrics-row">
            <div className="case-metric-pill">
              <strong>+245%</strong>
              <span>ENGAGEMENT</span>
            </div>
            <div className="case-metric-pill">
              <strong>+68%</strong>
              <span>REACH</span>
            </div>
          </div>
        </article>

        {/* CASE STUDY 02 */}
        <article className="case-card">
          <div className="case-card-top">
            <span className="sky-badge">CASE STUDY 02</span>
          </div>

          <div className="case-card-main">
            <div className="case-card-info">
              <div className="case-title-block">
                <span className="case-script">Content</span>
                <h3 className="case-condensed">LIFESTYLE</h3>
                <div className="case-brand">NOVA COLLECTIVE</div>
                <div className="case-sub">
                  UGC CREATIVE • VISUAL STORYTELLING
                </div>
              </div>

              <div className="case-copy-block">
                <h4>THE CHALLENGE</h4>
                <p>
                  A new product launch needed engaging UGC to build social proof
                  and interest.
                </p>
              </div>

              <div className="case-copy-block">
                <h4>THE APPROACH</h4>
                <p>
                  Built a campaign with lifestyle stories, unboxing, and
                  real-use scenarios across short-form video.
                </p>
              </div>
            </div>

            {/* Right Collage: 2x2 grid */}
            <div className="case-collage-two" aria-hidden="true">
              <div className="collage-grid-item">
                <Image
                  src="/photos/e3869351-bcb4-4be5-a4a2-a19667957dcd.jpg"
                  alt="Streetwear lifestyle look"
                  fill
                  sizes="120px"
                  className="collage-img"
                  style={{ objectPosition: "center 18%" }}
                />
              </div>
              <div className="collage-grid-item">
                <Image
                  src="/photos/148d6c59-bf84-4bd9-b497-974204ccc3bd.jpg"
                  alt="Outdoor motorcycle lifestyle"
                  fill
                  sizes="120px"
                  className="collage-img"
                  style={{ objectPosition: "center 22%" }}
                />
              </div>
              <div className="collage-grid-item">
                <Image
                  src="/photos/2e82f0c8-254c-4943-b6f8-299bae72425d.jpg"
                  alt="Urban creator shoot"
                  fill
                  sizes="120px"
                  className="collage-img"
                  style={{ objectPosition: "center 24%" }}
                />
              </div>
              <div className="collage-grid-item">
                <Image
                  src="/photos/1e80c365-81ba-4b9a-a2ee-470b021067c7.jpg"
                  alt="Smartwatch lifestyle frame"
                  fill
                  sizes="120px"
                  className="collage-img"
                  style={{ objectPosition: "center 18%" }}
                />
              </div>
            </div>
          </div>

          {/* 4-Step Process Icons */}
          <div className="case-steps-row" aria-label="Campaign workflow">
            {stepsTwo.map((step, idx) => (
              <React.Fragment key={step.label}>
                <div className="case-step-item">
                  <div className="case-step-box">{step.icon}</div>
                  <span>{step.label}</span>
                </div>
                {idx < stepsTwo.length - 1 && (
                  <span className="case-step-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Result Divider & Metric Pills */}
          <div className="case-result-divider">
            <span />
            <strong>RESULT</strong>
            <span />
          </div>

          <div className="case-metrics-row">
            <div className="case-metric-pill">
              <strong>3.2M+</strong>
              <span>IMPRESSIONS</span>
            </div>
            <div className="case-metric-pill">
              <strong>+126%</strong>
              <span>PAGE TRAFFIC</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
