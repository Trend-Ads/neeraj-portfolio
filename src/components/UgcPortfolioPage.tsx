"use client";

import { useState } from "react";
import UgcHeader from "./UgcHeader";
import UgcHero from "./UgcHero";
import UgcIntro from "./UgcIntro";
import WorkCategories from "./WorkCategories";
import CaseStudies from "./CaseStudies";
import ContentPerformance from "./ContentPerformance";
import AdditionalPhotography from "./AdditionalPhotography";
import UgcFooter from "./UgcFooter";
import ConnectModal from "./ConnectModal";

export default function UgcPortfolioPage() {
  const [connectOpen, setConnectOpen] = useState(false);

  return (
    <div id="top" className="ugc-page-shell">
      <div className="ugc-container">
        <UgcHeader onConnectClick={() => setConnectOpen(true)} />
        <main>
          <UgcHero onConnectClick={() => setConnectOpen(true)} />
          <UgcIntro />
          <WorkCategories />
          <CaseStudies />
          <ContentPerformance />
          <AdditionalPhotography />
        </main>
        <UgcFooter onConnectClick={() => setConnectOpen(true)} />
      </div>

      <ConnectModal
        isOpen={connectOpen}
        onClose={() => setConnectOpen(false)}
      />
    </div>
  );
}
