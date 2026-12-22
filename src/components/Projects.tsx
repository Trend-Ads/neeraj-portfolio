"use client";

import { useState, useRef } from "react";
import Image from "next/image";

type ProjectCategory = "All" | "Brand Identity" | "Performance Ads" | "Pitch Decks" | "Creative Direction";

interface Project {
  id: string;
  title: string;
  italicTitle?: string;
  category: ProjectCategory;
  year: string;
  client: string;
  metric: string;
  metricLabel: string;
  summary: string;
  tags: string[];
  deliverables: string[];
  challenge: string;
  solution: string;
  impact: string;
  quote: {
    text: string;
    author: string;
    title: string;
    avatar: string;
  };
  accentColor: string;
}

const projects: Project[] = [
  {
    id: "aura-skincare",
    title: "Aura Botanical",
    italicTitle: "Skincare System",
    category: "Brand Identity",
    year: "2025",
    client: "Aura Botanicals Ltd.",
    metric: "+220%",
    metricLabel: "Customer Brand Recall",
    summary: "Monolithic luxury identity, minimalist packaging architecture, and editorial digital storefront for an organic botanical apothecary.",
    tags: ["Brand Identity", "Packaging Design", "Art Direction", "Print Systems"],
    deliverables: [
      "Full Visual Identity & Logo System",
      "Custom Serif Typographic Hierarchy",
      "Sustainable Glass & Box Packaging",
      "Brand Guidelines & Art Direction Manual",
      "E-Commerce Design Direction",
    ],
    challenge: "The clean beauty space is overcrowded with generic pastel aesthetics. Aura needed an identity that conveyed clinical efficacy while preserving bespoke, tactile luxury.",
    solution: "We designed a monolithic, serif-driven identity grounded in warm stone palettes, debossed tactile unboxing rituals, and strict typographic grids that immediately positioned the brand in the premium boutique tier.",
    impact: "Following the brand relaunch, Aura achieved a 220% lift in unprompted brand recall and secured placement in 14 luxury concept stores across London and Tokyo.",
    quote: {
      text: "Neeraj brought rare discipline to our visual language. Every single box and digital touchpoint now looks like an artifact people want to keep on display.",
      author: "Elena Rostova",
      title: "Founder & Creative Director",
      avatar: "/photos/1e80c365-81ba-4b9a-a2ee-470b021067c7.jpg",
    },
    accentColor: "#f3ede3",
  },
  {
    id: "kinetics-fintech",
    title: "Kinetics",
    italicTitle: "Performance Engine",
    category: "Performance Ads",
    year: "2025",
    client: "Kinetics Financial Inc.",
    metric: "+340%",
    metricLabel: "ROAS in 90 Days",
    summary: "High-velocity paid advertising suites, motion graphics, and creative testing frameworks across Meta and TikTok ads.",
    tags: ["Paid Social Creative", "Motion Graphics", "Conversion Design", "Ad Testing"],
    deliverables: [
      "60+ Modular Video & Static Ad Variations",
      "High-Hook UGC & Graphic Hybrid Creative",
      "Audience Persona Messaging Matrix",
      "Landing Page CRO Optimizations",
      "Weekly Creative Performance Audits",
    ],
    challenge: "Kinetics was burning budget on stagnant ad creative with rising customer acquisition costs (CAC) and declining click-through rates.",
    solution: "Developed an agile creative engine combining bold typography, clear value-proposition motion hooks, and rapid A/B visual testing designed to stop the scroll in under 1.2 seconds.",
    impact: "Decreased CAC by 42%, increased ROAS by 340%, and scaled monthly spend past $250k while maintaining high conversion efficiency.",
    quote: {
      text: "Working with Neeraj transformed our paid media. His creatives didn't just look world-class—they converted like clockwork.",
      author: "Marcus Chen",
      title: "Head of Growth, Kinetics",
      avatar: "/photos/6e329867-7516-4237-998e-74bcc2d5699b.jpg",
    },
    accentColor: "#e6eaf5",
  },
  {
    id: "verve-mobility",
    title: "Verve Mobility",
    italicTitle: "Series A Narrative",
    category: "Pitch Decks",
    year: "2024",
    client: "Verve Mobility Group",
    metric: "$8.5M",
    metricLabel: "Venture Capital Raised",
    summary: "Investor presentation and narrative architecture turning complex autonomous fleet telematics into an irresistible founder story.",
    tags: ["Investor Pitch Deck", "Data Visualization", "Story Architecture", "Keynote"],
    deliverables: [
      "18-Slide High-Stakes Investor Deck",
      "Custom 3D-Inflected Telematics Diagrams",
      "Unit Economics & TAM Visualizations",
      "Interactive Digital Read-Deck Edition",
      "Executive Summary Leave-Behind One-Pager",
    ],
    challenge: "The founders possessed extraordinary technical depth, but their existing deck was overwhelming investors with dense engineering diagrams and losing the commercial momentum.",
    solution: "We stripped away cognitive friction, architected a crisp 3-act narrative arc ('Problem → Defensibility → Inevitable Scale'), and illustrated technical diagrams with surgical graphic clarity.",
    impact: "The founders closed their $8.5M oversubscribed Series A lead round in under 6 weeks, receiving unanimous praise for deck clarity from Tier-1 venture funds.",
    quote: {
      text: "Multiple VCs explicitly commented that our deck was the clearest presentation they had reviewed all quarter. Neeraj's sense of pacing and clarity is unmatched.",
      author: "David Vance",
      title: "Co-Founder & CEO, Verve",
      avatar: "/photos/2e82f0c8-254c-4943-b6f8-299bae72425d.jpg",
    },
    accentColor: "#ebe9e5",
  },
  {
    id: "nordic-coffee",
    title: "Nordic Roasters",
    italicTitle: "Visual Architecture",
    category: "Creative Direction",
    year: "2025",
    client: "Nordic Roasting Co.",
    metric: "+185%",
    metricLabel: "D2C Online Revenue",
    summary: "Rebranding artisanal Scandinavian specialty coffee with numbered origin systems, editorial unboxing, and digital campaign creative.",
    tags: ["Packaging System", "E-Commerce Design", "Campaign Creative", "Photography Direction"],
    deliverables: [
      "Bespoke Origin Numbering System",
      "Foil-Stamped Roast Packaging",
      "Social Launch Storyboard & Assets",
      "Subscription Box Experience Architecture",
      "Digital Storefront Art Direction",
    ],
    challenge: "Creating differentiation in the saturated third-wave coffee market without alienating everyday drinkers who find specialty jargon intimidating.",
    solution: "Introduced a simple, intuitive tasting-note index paired with stark Scandinavian contrast typography, tactile textured kraft pouches, and editorial lifestyle campaign assets.",
    impact: "Online subscription revenue surged 185% in the first quarter, while retail wholesale accounts expanded into 80+ premium grocers.",
    quote: {
      text: "The aesthetic Neeraj built gave our coffee an instantly recognizable presence on the shelf and across social feeds.",
      author: "Astrid Lindholm",
      title: "Managing Partner",
      avatar: "/photos/83518863-4eb3-47f0-86de-023800c0ad70.jpg",
    },
    accentColor: "#f4ede6",
  },
  {
    id: "pulse-athletics",
    title: "Pulse Athletic",
    italicTitle: "Social Ecosystem",
    category: "Performance Ads",
    year: "2024",
    client: "Pulse Athletics Inc.",
    metric: "0 → 120k",
    metricLabel: "Community Growth in 6 Mo",
    summary: "An organic design system and short-form video design language built for rapid viral distribution, paid scale, and high brand loyalty.",
    tags: ["Social Strategy", "Organic & Paid Creative", "Content Architecture", "Video Design"],
    deliverables: [
      "Social Brand System & Motion Templates",
      "Performance Creative Batch Testing",
      "Daily Story & Carousel Design Frameworks",
      "Creator Collateral & Influencer Kits",
      "Conversion Landing Pages",
    ],
    challenge: "Scaling brand awareness from zero in the hyper-competitive athleisure and fitness subscription sector.",
    solution: "Engineered a high-contrast editorial social visual language using micro-data badges, bold typographic assertions, and kinetic motion designed specifically for mobile feeds.",
    impact: "Grew from zero to 120,000 engaged followers in 6 months with an organic viral coefficient of 2.4x and an average ROAS of 3.8x on initial cohorts.",
    quote: {
      text: "Neeraj is a rare designer who deeply understands algorithms and human psychology in equal measure.",
      author: "Kareem Harris",
      title: "Founder, Pulse",
      avatar: "/photos/148d6c59-bf84-4bd9-b497-974204ccc3bd.jpg",
    },
    accentColor: "#e9ebef",
  },
  {
    id: "luminary-studio",
    title: "Luminary",
    italicTitle: "Architectural Identity",
    category: "Brand Identity",
    year: "2024",
    client: "Luminary Architecture",
    metric: "100%",
    metricLabel: "Client Inbound Rebrand",
    summary: "Custom serif wordmark, architectural portfolio book, and tactile physical collateral for a boutique luxury residential design firm.",
    tags: ["Monogram & Wordmark", "Editorial Print", "Portfolio Book", "Signage Systems"],
    deliverables: [
      "Custom Typography & Wordmark",
      "Linen-Bound Project Monograph",
      "Physical Spec Sheets & Signage",
      "Minimalist Digital Portfolio Experience",
      "Stationery & Wax Seal Collateral",
    ],
    challenge: "The firm's work commanded eight-figure budgets, but their previous collateral felt uninspired and failed to reflect their spatial mastery.",
    solution: "Designed an austere, proportion-governed identity with custom serif letterforms inspired by classical European proportions, executed on thick cotton paper stocks.",
    impact: "Shifted the firm’s incoming inquiries to 100% qualified high-net-worth commissions and won regional accolades for print excellence.",
    quote: {
      text: "Our clients notice the craft before we even begin speaking. That’s the power of the visual standard Neeraj set for us.",
      author: "Julian St. Claire",
      title: "Principal Architect",
      avatar: "/photos/e3869351-bcb4-4be5-a4a2-a19667957dcd.jpg",
    },
    accentColor: "#ecece7",
  },
];

const categories: ProjectCategory[] = ["All", "Brand Identity", "Performance Ads", "Pitch Decks", "Creative Direction"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const modalRef = useRef<HTMLDialogElement>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const openProjectDetails = (project: Project) => {
    setActiveProject(project);
    modalRef.current?.showModal();
  };

  const closeModal = () => {
    modalRef.current?.close();
    setActiveProject(null);
  };

  return (
    <section id="work" className="section-container" aria-labelledby="work-heading">
      <div className="frame-card">
        {/* Header */}
        <div className="section-header">
          <div className="meta-badge">
            <span className="star-icon">✷</span>
            <span>Selected Works · 2024–2026</span>
          </div>
          <h2 id="work-heading" className="editorial-headline">
            Crafted for impact, <br />
            <em>measured in growth.</em>
          </h2>
          <p className="section-intro">
            Every engagement blends graphic precision with commercial intent. Here is a curated selection of
            brand systems, high-converting performance campaigns, and venture pitch decks designed by Neeraj.
          </p>

          {/* Filter Pills */}
          <div className="filter-pill-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`pill ${selectedCategory === cat ? "black" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => openProjectDetails(project)}
            >
              <div className="project-card-top">
                <div className="project-category-badge">{project.category}</div>
                <div className="project-year">{project.year}</div>
              </div>

              <div className="project-visual-preview" style={{ background: project.accentColor }}>
                <div className="preview-decorative-thread" aria-hidden="true">
                  <svg viewBox="0 0 400 180" fill="none" preserveAspectRatio="none">
                    <path
                      d="M20 160 Q120 40 260 120 T380 30"
                      stroke="#141311"
                      strokeWidth="0.8"
                      strokeDasharray="3 3"
                      opacity="0.25"
                    />
                  </svg>
                </div>
                <div className="preview-card-floating">
                  <div className="preview-metric-pill">
                    <strong>{project.metric}</strong>
                    <small>{project.metricLabel}</small>
                  </div>
                  <span className="preview-glyph">✷</span>
                </div>
              </div>

              <div className="project-card-body">
                <h3 className="project-title">
                  {project.title} {project.italicTitle && <em>{project.italicTitle}</em>}
                </h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-tags">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="micro-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card-footer">
                <button
                  className="pill black view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openProjectDetails(project);
                  }}
                >
                  View Case Study &nbsp; →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Section Bottom Byline */}
        <div className="section-byline">
          <div className="byline-content">
            <span className="byline-star">✷</span>
            <small>
              Looking for bespoke creative for your company?
              <br />
              All projects are engineered from strategy through execution.
            </small>
          </div>
          <a href="#contact" className="pill">
            Inquire for Availability →
          </a>
        </div>
      </div>

      {/* Case Study Modal Dialog */}
      <dialog
        ref={modalRef}
        className="editorial-dialog"
        onClick={(e) => {
          if (e.target === modalRef.current) closeModal();
        }}
      >
        {activeProject && (
          <div className="dialog-inner">
            <div className="dialog-header">
              <div className="dialog-meta">
                <span className="pill">{activeProject.category}</span>
                <span className="dialog-client">{activeProject.client}</span>
              </div>
              <button className="dialog-close-btn" onClick={closeModal} aria-label="Close dialog">
                ✕
              </button>
            </div>

            <div className="dialog-title-group">
              <h2 className="dialog-headline">
                {activeProject.title} {activeProject.italicTitle && <em>{activeProject.italicTitle}</em>}
              </h2>
              <div className="dialog-metric-box">
                <span className="dialog-metric-value">{activeProject.metric}</span>
                <span className="dialog-metric-desc">{activeProject.metricLabel}</span>
              </div>
            </div>

            <p className="dialog-summary-lead">{activeProject.summary}</p>

            <div className="dialog-grid-sections">
              <div className="dialog-section">
                <h4>The Challenge</h4>
                <p>{activeProject.challenge}</p>
              </div>
              <div className="dialog-section">
                <h4>The Solution</h4>
                <p>{activeProject.solution}</p>
              </div>
            </div>

            <div className="dialog-deliverables-box">
              <h4>Key Deliverables</h4>
              <ul className="deliverables-list">
                {activeProject.deliverables.map((item, idx) => (
                  <li key={idx}>
                    <span className="bullet">✷</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="dialog-quote-box">
              <div className="dialog-quote-avatar">
                <Image
                  src={activeProject.quote.avatar}
                  alt={activeProject.quote.author}
                  width={48}
                  height={48}
                  className="rounded-avatar"
                />
              </div>
              <div className="dialog-quote-content">
                <blockquote>“{activeProject.quote.text}”</blockquote>
                <cite>
                  <strong>{activeProject.quote.author}</strong> — {activeProject.quote.title}
                </cite>
              </div>
            </div>

            <div className="dialog-actions">
              <a href="#contact" className="pill black" onClick={closeModal}>
                Start a Project Like This &nbsp; →
              </a>
              <button className="pill" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
