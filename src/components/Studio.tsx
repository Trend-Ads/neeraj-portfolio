"use client";

import Image from "next/image";

const studioUrl = "https://www.trend-ads.com";

const studioSteps = [
  {
    step: "01",
    phase: "Discovery & Core Narrative",
    title: "Uncover the Signal",
    description: "We audit your existing position, audience friction, and competitive whitespace to identify the single defensible angle that sets you apart.",
  },
  {
    step: "02",
    phase: "System Design & Craft",
    title: "Build the Aesthetic Moat",
    description: "Crafting the visual identity, typography system, high-hook creative assets, and storytelling collateral that elevate your perceived value.",
  },
  {
    step: "03",
    phase: "Deployment & Rapid Testing",
    title: "Validate in the Market",
    description: "Launching across social, paid acquisition channels, and investor rooms to gather concrete feedback and optimize conversion velocity.",
  },
  {
    step: "04",
    phase: "Scale & Ongoing Evolution",
    title: "Compound Your Equity",
    description: "Systematizing winning creative workflows so your marketing engine consistently scales without diluting brand prestige.",
  },
];

export default function Studio() {
  const teamPortraits = [
    "1e80c365-81ba-4b9a-a2ee-470b021067c7",
    "6e329867-7516-4237-998e-74bcc2d5699b",
    "2e82f0c8-254c-4943-b6f8-299bae72425d",
    "83518863-4eb3-47f0-86de-023800c0ad70",
  ];

  return (
    <section id="studio" className="section-container" aria-labelledby="studio-heading">
      <div className="frame-card">
        {/* Section Header */}
        <div className="section-header">
          <div className="meta-badge">
            <span className="star-icon">✷</span>
            <span>The Studio · Trend Ads</span>
          </div>
          <h2 id="studio-heading" className="editorial-headline">
            Built to bring graphic design and <br />
            <em>digital marketing together.</em>
          </h2>
          <p className="section-intro">
            Trend Ads is an agile, founder-led creative studio founded by Neeraj Sudheer. We don’t just deliver static files;
            we build cohesive creative ecosystems that generate compounding commercial value.
          </p>
        </div>

        {/* 4-Stage Process Flow */}
        <div className="process-flow-grid">
          {studioSteps.map((item) => (
            <div key={item.step} className="process-card">
              <div className="process-card-top">
                <span className="process-step-num">{item.step}</span>
                <span className="process-phase-tag">{item.phase}</span>
              </div>
              <h3 className="process-card-title">{item.title}</h3>
              <p className="process-card-desc">{item.description}</p>
              <div className="process-card-arrow">
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Studio Showcase Spotlight Card */}
        <div className="studio-spotlight-card">
          <div className="spotlight-left">
            <div className="spotlight-brand">
              <span className="brand-badge">Official Studio</span>
              <h3 className="spotlight-title">Trend Ads Creative Lab</h3>
            </div>
            <p className="spotlight-text">
              Whether partnering for an intensive sprint or an ongoing monthly retainer, our studio operates as your
              dedicated chief creative partner. Direct access to Neeraj, no agency bureaucracy, and rapid execution.
            </p>
            <div className="spotlight-meta">
              <div className="faces" aria-hidden="true">
                {teamPortraits.map((id) => (
                  <Image
                    key={id}
                    src={`/photos/${id}.jpg`}
                    width={28}
                    height={28}
                    alt="Team avatar"
                  />
                ))}
                <span>+</span>
              </div>
              <small>
                Collaborative network of senior strategists, copywriters, and motion designers.
              </small>
            </div>
          </div>

          <div className="spotlight-right">
            <a
              href={studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill black studio-action-pill"
            >
              Explore Trend Ads Studio ↗
            </a>
            <small className="studio-action-hint">Opens official studio platform (www.trend-ads.com)</small>
          </div>
        </div>
      </div>
    </section>
  );
}
