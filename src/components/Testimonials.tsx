"use client";

import Image from "next/image";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  avatar: string;
  rotation: string;
}

const testimonials: Testimonial[] = [
  {
    id: "marcus",
    quote:
      "Neeraj rebuilt our paid ad engine from the ground up. In less than 90 days, our ROAS climbed by 340% while slashing our acquisition costs. His ability to fuse high-end design with performance math is singular.",
    author: "Marcus Chen",
    role: "Head of Growth",
    company: "Kinetics Financial",
    metric: "+340%",
    metricLabel: "ROAS Increase",
    avatar: "/photos/6e329867-7516-4237-998e-74bcc2d5699b.jpg",
    rotation: "-1.5deg",
  },
  {
    id: "elena",
    quote:
      "When we approached Neeraj, our brand was lost in a sea of generic competitors. He delivered an identity and packaging system so striking that high-end retailers were reaching out to stock us before we even opened our wholesale outreach.",
    author: "Elena Rostova",
    role: "Founder & Creative Director",
    company: "Aura Botanicals",
    metric: "+220%",
    metricLabel: "Retail Pull-Through",
    avatar: "/photos/1e80c365-81ba-4b9a-a2ee-470b021067c7.jpg",
    rotation: "1.2deg",
  },
  {
    id: "david",
    quote:
      "Our Series A deck was a nightmare of technical schematics before Neeraj got his hands on it. He transformed our complex thesis into an irresistible, crystal-clear presentation. We closed an oversubscribed $8.5M round in 6 weeks.",
    author: "David Vance",
    role: "Co-Founder & CEO",
    company: "Verve Mobility Group",
    metric: "$8.5M",
    metricLabel: "Series A Closed",
    avatar: "/photos/2e82f0c8-254c-4943-b6f8-299bae72425d.jpg",
    rotation: "-1deg",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-container" aria-labelledby="testimonials-heading">
      <div className="frame-card">
        {/* Header */}
        <div className="section-header">
          <div className="meta-badge">
            <span className="star-icon">✷</span>
            <span>Proof of Clarity · Endorsements</span>
          </div>
          <h2 id="testimonials-heading" className="editorial-headline">
            Trusted by founders who <br />
            <em>demand excellence.</em>
          </h2>
          <p className="section-intro">
            Real outcomes from ambitious founders, growth leaders, and directors who partnered with Neeraj
            to clarify their narrative and accelerate growth.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="testimonial-card"
              style={{ transform: `rotate(${t.rotation})` }}
            >
              <div className="testimonial-top">
                <div className="testimonial-metric-pill">
                  <strong>{t.metric}</strong>
                  <small>{t.metricLabel}</small>
                </div>
                <span className="quote-star">✷</span>
              </div>

              <blockquote className="testimonial-quote">
                “{t.quote}”
              </blockquote>

              <div className="testimonial-footer">
                <div className="testimonial-avatar-wrapper">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    width={44}
                    height={44}
                    className="testimonial-avatar"
                  />
                </div>
                <div className="testimonial-author-meta">
                  <strong>{t.author}</strong>
                  <small>
                    {t.role}, <em>{t.company}</em>
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Decorative Seal & Metric Summary */}
        <div className="testimonials-bottom-strip">
          <div className="strip-left">
            <span className="sound" aria-hidden="true">
              ❙╿❙
            </span>
            <small>
              Average client satisfaction rating: <strong>4.98 / 5.0</strong> across 120+ client engagements.
            </small>
          </div>
          <div className="strip-right">
            <span className="star">✷</span>
            <small>Less chaos. More clarity. Tangible growth.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
