"use client";

const studioUrl = "https://www.trend-ads.com";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="editorial-footer-container">
      <div className="footer-frame">
        {/* Top Strip */}
        <div className="footer-top-row">
          <div className="footer-brand">
            <span className="footer-logo">
              Neeraj<sup>©</sup>
            </span>
            <p className="footer-bio">
              Independent digital marketer and graphic designer.
              <br />
              CEO and founder of Trend Ads.
            </p>
          </div>

          <div className="footer-nav-columns">
            <div className="footer-col">
              <h5>Navigation</h5>
              <ul>
                <li>
                  <a href="#hero">Overview</a>
                </li>
                <li>
                  <a href="#work">Selected Work</a>
                </li>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#about">About Neeraj</a>
                </li>
                <li>
                  <a href="#studio">Trend Ads Studio</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Direct</h5>
              <ul>
                <li>
                  <a href="mailto:hello@trend-ads.com">hello@trend-ads.com</a>
                </li>
                <li>
                  <a href={studioUrl} target="_blank" rel="noopener noreferrer">
                    trend-ads.com ↗
                  </a>
                </li>
                <li>
                  <span>Remote Worldwide</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-seal-box">
            <svg className="footer-seal" viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <path
                  id="footer-circle"
                  d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0"
                />
              </defs>
              <text>
                <textPath href="#footer-circle" textLength="242">
                  MORE FOCUSED YOU · EVERY DAY · 
                </textPath>
              </text>
              <text x="50" y="63" textAnchor="middle" className="star">
                ✷
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="footer-bottom-row">
          <div className="footer-copyright">
            <small>
              © 2026 Neeraj Sudheer. All rights reserved.
              <span className="footer-sep">·</span> Less chaos. More clarity.
            </small>
          </div>

          <div className="footer-actions">
            <button className="pill back-to-top-btn" onClick={scrollToTop}>
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
