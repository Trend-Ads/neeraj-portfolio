"use client";

import { useState } from "react";

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  italicTitle?: string;
  shortDesc: string;
  deliverables: string[];
  noteHighlight: string;
  noteTag: string;
  badge: string;
}

const services: ServiceItem[] = [
  {
    id: "brand-identity",
    num: "01",
    title: "Brand Identity &",
    italicTitle: "Visual Systems",
    shortDesc: "Foundational visual architecture engineered to differentiate your business and build permanent cultural equity.",
    deliverables: [
      "Core visual identity & logo marks",
      "Bespoke typographic hierarchies & styling",
      "Harmonious color theory & tone guidelines",
      "Packaging, print & physical touchpoints",
      "Comprehensive digital brand guidelines book",
    ],
    noteHighlight: "Turn thoughts into progress.",
    noteTag: "Brand strategy and direction.",
    badge: "Identity",
  },
  {
    id: "performance-ads",
    num: "02",
    title: "Social Media &",
    italicTitle: "Performance Creative",
    shortDesc: "Scroll-stopping static, carousel, and motion ad creative engineered to lower acquisition costs and scale revenue.",
    deliverables: [
      "Meta, TikTok & LinkedIn ad batch suites",
      "High-converting motion graphics & video edits",
      "Creative testing matrices & Hook-Rate optimization",
      "Direct-response visual psychology & CRO assets",
      "Weekly performance review & iteration cycles",
    ],
    noteHighlight: "Ideas, anytime, anywhere.",
    noteTag: "Design across digital channels.",
    badge: "Growth",
  },
  {
    id: "pitch-decks",
    num: "03",
    title: "Venture Pitch Decks &",
    italicTitle: "Keynotes",
    shortDesc: "High-stakes investor presentations that turn dense technical complexity into clear, persuasive founder narratives.",
    deliverables: [
      "15–20 slide master fundraising decks",
      "Defensible unit economics & TAM diagrams",
      "Complex system architecture & workflow visuals",
      "Executive one-pagers & read-deck versions",
      "Founder rehearsal coaching & slide pacing",
    ],
    noteHighlight: "Less chaos. More clarity.",
    noteTag: "Decks that command conviction.",
    badge: "Capital",
  },
  {
    id: "marketing-direction",
    num: "04",
    title: "Full Studio Marketing &",
    italicTitle: "Campaign Direction",
    shortDesc: "Comprehensive creative direction and campaign orchestration through Trend Ads studio for ambitious brands.",
    deliverables: [
      "Holistic go-to-market creative strategy",
      "Multi-channel launch campaign execution",
      "Creative asset pipelines & production oversight",
      "Brand positioning & messaging architecture",
      "Full ongoing creative studio partnership",
    ],
    noteHighlight: "The studio advantage.",
    noteTag: "Design and marketing in unison.",
    badge: "Studio",
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<string>("brand-identity");

  return (
    <section id="services" className="section-container" aria-labelledby="services-heading">
      <div className="frame-card">
        {/* Section Header */}
        <div className="section-header">
          <div className="meta-badge">
            <span className="star-icon">✷</span>
            <span>Capabilities · What I Do</span>
          </div>
          <h2 id="services-heading" className="editorial-headline">
            Clarity across every <br />
            <em>creative touchpoint.</em>
          </h2>
          <p className="section-intro">
            Design is never just aesthetic decoration—it is the sharpest operational tool to build trust,
            command higher pricing, and accelerate customer conversion.
          </p>
        </div>

        {/* Services 2x2 Grid */}
        <div className="services-grid">
          {services.map((service) => {
            const isSelected = selectedService === service.id;
            return (
              <div
                key={service.id}
                className={`service-card ${isSelected ? "selected" : ""}`}
                onClick={() => setSelectedService(service.id)}
              >
                <div className="service-header-row">
                  <span className="service-number">{service.num}</span>
                  <span className="service-badge">{service.badge}</span>
                </div>

                <h3 className="service-title">
                  {service.title} <br />
                  {service.italicTitle && <em>{service.italicTitle}</em>}
                </h3>

                <p className="service-desc">{service.shortDesc}</p>

                <div className="service-deliverables">
                  <div className="deliverables-heading">Deliverables Include:</div>
                  <ul className="service-items">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx}>
                        <span className="bullet">✷</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Floating Note Component inside Service */}
                <div className="service-floating-note">
                  <div className="service-note-sound" aria-hidden="true">
                    ❙╿❙
                  </div>
                  <div>
                    <strong>{service.noteHighlight}</strong>
                    <small>{service.noteTag}</small>
                  </div>
                </div>

                <div className="service-card-action">
                  <a href="#contact" className="pill black service-cta">
                    Request {service.badge} &nbsp; →
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="service-philosophy-banner">
          <div className="banner-left">
            <span className="star-badge">✷</span>
            <div>
              <h4>Need a tailored combination?</h4>
              <p>
                Most clients partner on a unified retainer through Trend Ads to handle brand design,
                monthly ad creative, and marketing strategy under one cohesive roof.
              </p>
            </div>
          </div>
          <div className="banner-right">
            <a href="#contact" className="pill black">
              Schedule a Consultation &nbsp; →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
