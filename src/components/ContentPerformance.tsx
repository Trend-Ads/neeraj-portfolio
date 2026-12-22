export default function ContentPerformance() {
  const monthlyReach = [
    { month: "Aug", value: "1.8M", pct: 51 },
    { month: "Sep", value: "1.6M", pct: 46 },
    { month: "Oct", value: "2.5M", pct: 71 },
    { month: "Nov", value: "2.9M", pct: 83 },
    { month: "Dec", value: "3.5M", pct: 100 },
  ];

  const audienceGrowth = [
    { platform: "Instagram", value: "92%", pct: 92 },
    { platform: "YouTube", value: "87%", pct: 87 },
    { platform: "Pinterest", value: "74%", pct: 74 },
    { platform: "Facebook", value: "65%", pct: 65 },
    { platform: "TikTok", value: "61%", pct: 61 },
  ];

  const engagementByContent = [
    { type: "Reel", value: "5.1%", pct: 100 },
    { type: "Carousel", value: "3.8%", pct: 74 },
    { type: "Story", value: "2.5%", pct: 49 },
    { type: "Post", value: "1.3%", pct: 25 },
  ];

  return (
    <section
      id="performance"
      className="performance-section"
      aria-labelledby="performance-heading"
    >
      <h2 id="performance-heading" className="section-display-title left">
        CONTENT PERFORMANCE
      </h2>

      <div className="performance-grid">
        {/* Card 1: Content Performance Mix (Donut / Pie) */}
        <div className="perf-card">
          <div className="perf-card-header">CONTENT PERFORMANCE MIX</div>
          <div className="perf-card-body perf-mix-body">
            <div className="donut-wrap">
              <svg viewBox="0 0 120 120" className="donut-svg" aria-label="56% Reels, 14% Carousels, 14% Stories, 16% Other">
                {/* 56% Reels (#7bc0f7) */}
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  fill="transparent"
                  stroke="#7bc0f7"
                  strokeWidth="26"
                  strokeDasharray="140.7 251.3"
                  strokeDashoffset="62.8"
                />
                {/* 14% Carousels (#1f2023) */}
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  fill="transparent"
                  stroke="#1f2023"
                  strokeWidth="26"
                  strokeDasharray="35.2 251.3"
                  strokeDashoffset="-77.9"
                />
                {/* 14% Stories (#6f7b87) */}
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  fill="transparent"
                  stroke="#6f7b87"
                  strokeWidth="26"
                  strokeDasharray="35.2 251.3"
                  strokeDashoffset="-113.1"
                />
                {/* 16% Static & Other (#cfd5dc) */}
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  fill="transparent"
                  stroke="#cfd5dc"
                  strokeWidth="26"
                  strokeDasharray="40.2 251.3"
                  strokeDashoffset="-148.3"
                />
                <circle cx="60" cy="60" r="22" fill="#ffffff" />
              </svg>
              <span className="donut-pct pct-56">56%</span>
              <span className="donut-pct pct-14a">14%</span>
              <span className="donut-pct pct-14b">14%</span>
              <span className="donut-pct pct-16">16%</span>
            </div>

            <ul className="donut-legend">
              <li>
                <span className="swatch" style={{ background: "#7bc0f7" }} />
                Reels
              </li>
              <li>
                <span className="swatch" style={{ background: "#1f2023" }} />
                Carousels
              </li>
              <li>
                <span className="swatch" style={{ background: "#6f7b87" }} />
                Stories
              </li>
              <li>
                <span className="swatch" style={{ background: "#b0b8c1" }} />
                Static Posts
              </li>
              <li>
                <span className="swatch" style={{ background: "#d9dee3" }} />
                Other
              </li>
            </ul>
          </div>
        </div>

        {/* Card 2: Monthly Reach */}
        <div className="perf-card">
          <div className="perf-card-header">MONTHLY REACH</div>
          <div className="perf-card-body perf-bars-body">
            {monthlyReach.map((row) => (
              <div key={row.month} className="bar-row">
                <span className="bar-label">{row.month}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${row.pct}%` }}
                  />
                  <span className="bar-val">{row.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Audience Growth */}
        <div className="perf-card">
          <div className="perf-card-header">AUDIENCE GROWTH</div>
          <div className="perf-card-body perf-growth-body">
            {audienceGrowth.map((item) => (
              <div key={item.platform} className="growth-row">
                <span className="growth-platform">{item.platform}</span>
                <div className="growth-mini-track" aria-hidden="true">
                  <div
                    className="growth-mini-fill"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <strong className="growth-val">{item.value}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Card 4: Engagement By Content */}
        <div className="perf-card">
          <div className="perf-card-header">ENGAGEMENT BY CONTENT</div>
          <div className="perf-card-body perf-bars-body">
            {engagementByContent.map((row) => (
              <div key={row.type} className="bar-row eng-row">
                <span className="bar-label eng-label">{row.type}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${row.pct}%` }}
                  />
                  <span className="bar-val">{row.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 5: Performance Growth (Line Chart) */}
        <div className="perf-card perf-card-line">
          <div className="perf-card-header">PERFORMANCE GROWTH</div>
          <div className="perf-card-body perf-line-body">
            <svg viewBox="0 0 180 108" className="line-chart-svg" aria-label="Performance growth from Aug to Dec reaching 120%">
              {/* Y-axis labels */}
              <text x="4" y="22" className="axis-text">120%</text>
              <text x="8" y="48" className="axis-text">80%</text>
              <text x="8" y="74" className="axis-text">40%</text>

              {/* Dashed grid lines */}
              <line x1="34" y1="19" x2="170" y2="19" stroke="#e5e4df" strokeDasharray="2 2" />
              <line x1="34" y1="45" x2="170" y2="45" stroke="#e5e4df" strokeDasharray="2 2" />
              <line x1="34" y1="71" x2="170" y2="71" stroke="#e5e4df" strokeDasharray="2 2" />
              <line x1="34" y1="88" x2="170" y2="88" stroke="#111111" strokeWidth="1" />

              {/* Line Curve */}
              <polyline
                fill="none"
                stroke="#111111"
                strokeWidth="1.8"
                points="42,74 72,64 102,49 132,37 162,21"
              />

              {/* Data Points */}
              <circle cx="42" cy="74" r="2.8" fill="#111111" />
              <circle cx="72" cy="64" r="2.8" fill="#111111" />
              <circle cx="102" cy="49" r="2.8" fill="#111111" />
              <circle cx="132" cy="37" r="2.8" fill="#7bc0f7" stroke="#111111" strokeWidth="1.2" />
              <circle cx="162" cy="21" r="2.8" fill="#7bc0f7" stroke="#111111" strokeWidth="1.2" />

              {/* X-axis labels */}
              <text x="36" y="101" className="axis-text">Aug</text>
              <text x="66" y="101" className="axis-text">Sep</text>
              <text x="96" y="101" className="axis-text">Oct</text>
              <text x="125" y="101" className="axis-text">Nov</text>
              <text x="154" y="101" className="axis-text">Dec</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
