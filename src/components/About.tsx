"use client";

import Image from "next/image";

function AvatarStack() {
  const portraits = [
    "1e80c365-81ba-4b9a-a2ee-470b021067c7",
    "6e329867-7516-4237-998e-74bcc2d5699b",
    "2e82f0c8-254c-4943-b6f8-299bae72425d",
  ];
  return (
    <span className="faces" aria-hidden="true">
      {portraits.map((id) => (
        <Image
          key={id}
          src={`/photos/${id}.jpg`}
          width={32}
          height={32}
          alt="Collaborator avatar"
        />
      ))}
      <span>+</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section-container" aria-labelledby="about-heading">
      <div className="frame-card">
        {/* Top Header */}
        <div className="section-header">
          <div className="meta-badge">
            <span className="star-icon">✷</span>
            <span>Meet Neeraj Sudheer</span>
          </div>
          <h2 id="about-heading" className="editorial-headline">
            Where graphic craft meets <br />
            <em>performance psychology.</em>
          </h2>
        </div>

        {/* 2-Column Split: Visual & Narrative */}
        <div className="about-grid">
          {/* Left Column: Portrait & Visual Notes */}
          <div className="about-visual-column">
            <div className="about-portrait-wrapper">
              <div className="about-portrait-frame">
                <Image
                  src="/neeraj-portrait.png"
                  alt="Neeraj Sudheer - Founder of Trend Ads"
                  width={680}
                  height={880}
                  className="about-portrait-img"
                  priority
                />
              </div>

              {/* Floating Note Over Portrait */}
              <div className="about-floating-note">
                <span className="sound" aria-hidden="true">
                  ❙╿❙
                </span>
                <strong>
                  Design without strategy is art.
                  <br />
                  Strategy without craft is invisible.
                </strong>
                <small>The Neeraj Sudheer principle.</small>
              </div>

              {/* Floating Circular Seal */}
              <svg className="about-seal" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <path
                    id="about-circle"
                    d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0"
                  />
                </defs>
                <text>
                  <textPath href="#about-circle" textLength="242">
                    NEERAJ SUDHEER · FOUNDER & CEO · 
                  </textPath>
                </text>
                <text x="50" y="63" textAnchor="middle" className="star">
                  ✷
                </text>
              </svg>
            </div>
          </div>

          {/* Right Column: Narrative & Manifesto */}
          <div className="about-text-column">
            <div className="about-lead">
              <p className="lead-paragraph">
                I’m Neeraj Sudheer, an independent designer, digital marketer, and the CEO & Founder of{" "}
                <a href="https://www.trend-ads.com" target="_blank" rel="noopener noreferrer" className="highlight-link">
                  Trend Ads
                </a>
                .
              </p>
              <p className="standard-paragraph">
                Over the past 5+ years, I observed a persistent fracture in the industry: traditional
                design agencies produce breathtaking aesthetics that fail to convert, while performance marketing
                shops churn out visually disposable ads that degrade brand credibility.
              </p>
              <p className="standard-paragraph">
                I founded Trend Ads to dissolve that divide. By uniting rigorous typographic design with analytical
                performance marketing, I help high-conviction founders build brands that both look timeless and scale aggressively.
              </p>
            </div>

            {/* The Clarity Manifesto */}
            <div className="manifesto-card">
              <div className="manifesto-header">
                <span className="star-icon">✷</span>
                <h3>The Clarity Manifesto</h3>
              </div>
              <div className="manifesto-points">
                <div className="manifesto-point">
                  <span className="point-num">01</span>
                  <div>
                    <strong>Less Chaos, More Clarity</strong>
                    <p>Every superfluous graphic element creates cognitive drag. We ruthlessly edit until only the essential message remains.</p>
                  </div>
                </div>
                <div className="manifesto-point">
                  <span className="point-num">02</span>
                  <div>
                    <strong>Form Fuels Function</strong>
                    <p>Beauty is not a passive coat of paint—it is the quickest shortcut to establishing pricing power and consumer trust.</p>
                  </div>
                </div>
                <div className="manifesto-point">
                  <span className="point-num">03</span>
                  <div>
                    <strong>Velocity With Discipline</strong>
                    <p>Agile iteration in the market, grounded in foundational design systems built to remain fresh for a decade.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">120+</span>
                <span className="stat-label">Projects Delivered</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">$14M+</span>
                <span className="stat-label">Revenue Driven</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years of Mastery</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">45M+</span>
                <span className="stat-label">Ad Impressions</span>
              </div>
            </div>

            {/* Signature Block */}
            <div className="about-signature-block">
              <div className="about-byline">
                <AvatarStack />
                <small>
                  Independent creative.
                  <br />
                  Founder of Trend Ads.
                </small>
              </div>
              <div className="signature-mark">
                <b>✷</b>
                <small>
                  Less chaos.
                  <br />
                  More clarity.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
