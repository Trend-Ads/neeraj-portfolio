"use client";

import { useState } from "react";

const projectTypes = [
  "Brand Identity",
  "Performance Ad Creative",
  "Investor Pitch Deck",
  "Full Studio Retainer",
  "Other Creative Strategy",
];

const budgetRanges = [
  "Under $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
];

export default function Contact() {
  const [selectedType, setSelectedType] = useState<string>("Brand Identity");
  const [selectedBudget, setSelectedBudget] = useState<string>("$5,000 – $10,000");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-container" aria-labelledby="contact-heading">
      <div className="frame-card">
        {/* Header */}
        <div className="section-header">
          <div className="meta-badge">
            <span className="star-icon">✷</span>
            <span>Start a Conversation</span>
          </div>
          <h2 id="contact-heading" className="editorial-headline">
            Let’s bring clarity to <br />
            <em>your next chapter.</em>
          </h2>
          <p className="section-intro">
            Currently accepting select new client commissions and strategic studio advisory engagements for 2026.
            Tell me about your vision, timeline, and goals below.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Info & Editorial Notes */}
          <div className="contact-info-column">
            <div className="contact-floating-card">
              <span className="sound" aria-hidden="true">
                ❙╿❙
              </span>
              <h3>Turn thoughts into progress.</h3>
              <p>
                Have a fast-moving initiative or upcoming fundraising round?
                Direct emails receive a personal response within 24 hours.
              </p>
              <div className="contact-direct-links">
                <a href="mailto:hello@trend-ads.com" className="pill black">
                  hello@trend-ads.com &nbsp; ↗
                </a>
                <a
                  href="https://www.trend-ads.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  Trend Ads Studio ↗
                </a>
              </div>
            </div>

            <div className="contact-channels-card">
              <h4>Digital Channels & Connect</h4>
              <ul className="channels-list">
                <li>
                  <span>Location</span>
                  <strong>Worldwide · Remote First</strong>
                </li>
                <li>
                  <span>Studio</span>
                  <strong>Trend Ads Creative Lab</strong>
                </li>
                <li>
                  <span>Focus</span>
                  <strong>Identity · Ads · Pitch Decks</strong>
                </li>
                <li>
                  <span>Response Time</span>
                  <strong>Within 24 Hours</strong>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="contact-form-column">
            {submitted ? (
              <div className="form-success-card">
                <span className="success-star">✷</span>
                <h3>Inquiry Received with Clarity.</h3>
                <p>
                  Thank you, <strong>{formData.name || "friend"}</strong>. Your project brief has been delivered
                  directly to Neeraj. You will receive a personal reply at <em>{formData.email || "your email"}</em>{" "}
                  shortly.
                </p>
                <div className="success-actions">
                  <button className="pill black" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </button>
                  <a href="#hero" className="pill">
                    Back to Top ↑
                  </a>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">01 · Project Discipline</label>
                  <div className="form-pills-selector">
                    {projectTypes.map((type) => (
                      <button
                        type="button"
                        key={type}
                        className={`pill ${selectedType === type ? "black" : ""}`}
                        onClick={() => setSelectedType(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">02 · Anticipated Investment / Budget</label>
                  <div className="form-pills-selector">
                    {budgetRanges.map((budget) => (
                      <button
                        type="button"
                        key={budget}
                        className={`pill ${selectedBudget === budget ? "black" : ""}`}
                        onClick={() => setSelectedBudget(budget)}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row-2col">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="company" className="form-label">
                    Company / Organization (Optional)
                  </label>
                  <input
                    id="company"
                    type="text"
                    placeholder="e.g. Acme Studio or Series A Startup"
                    className="form-input"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Tell me about your goals, challenge, or timeline *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Describe what you want to achieve, your primary bottleneck, and any critical dates..."
                    className="form-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <div className="form-submit-row">
                  <button type="submit" className="pill black submit-btn">
                    Submit Inquiry &nbsp; →
                  </button>
                  <span className="submit-security-note">
                    <span className="bullet">✷</span> No spam. Direct founder contact.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
