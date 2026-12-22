"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const studio = "https://www.trend-ads.com";
const panels = {
  About: "I’m Neeraj Sudheer, a digital marketer, graphic designer, and CEO and founder of Trend Ads.",
  Services: "Brand identity, social media design, pitch decks, and digital campaign creative.",
  Studio: "Trend Ads is the studio I founded to bring graphic design and digital marketing together.",
};

function PhotoStack() {
  const portraits = [
    "1e80c365-81ba-4b9a-a2ee-470b021067c7",
    "6e329867-7516-4237-998e-74bcc2d5699b",
    "2e82f0c8-254c-4943-b6f8-299bae72425d",
  ];
  return (
    <span className="faces" aria-hidden="true">
      {portraits.map((id) => (
        <Image key={id} src={`/photos/${id}.jpg`} width={28} height={28} alt="" />
      ))}
      <span>+</span>
    </span>
  );
}

function SideNotes() {
  return (
    <>
      <aside className="note note-left">
        <span className="sound" aria-hidden="true">
          ❙╿❙
        </span>
        <strong>
          Turn thoughts
          <br />
          into progress.
        </strong>
        <small>
          Brand strategy
          <br />
          and direction.
        </small>
      </aside>
      <aside className="note note-right">
        <PhotoStack />
        <strong>
          Ideas, anytime,
          <br />
          anywhere.
        </strong>
        <small>
          Design across
          <br />
          digital channels.
        </small>
      </aside>
    </>
  );
}

export default function Hero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<keyof typeof panels>("About");

  function openPanel(name: keyof typeof panels) {
    setPanel(name);
    dialog.current?.showModal();
  }

  return (
    <main className="canvas" id="hero">
      <section className="frame" aria-labelledby="headline">
        <header>
          <a className="logo" href="#hero">
            Neeraj<sup>©</sup>
          </a>
          <nav aria-label="Portfolio">
            <a href="#work" className="nav-item">
              Work
            </a>
            <a href="#services" className="nav-item">
              Services
            </a>
            <a href="#about" className="nav-item">
              About
            </a>
            <a href="#studio" className="nav-item">
              Studio
            </a>
            <a href="#contact" className="nav-item">
              Contact
            </a>
          </nav>
          <a
            className="pill black studio"
            href={studio}
            target="_blank"
            rel="noopener noreferrer"
          >
            Trend Ads ↗
          </a>
        </header>

        <div className="intro">
          <h1 id="headline">
            A clearer mind
            <br />
            <em>for a brighter you.</em>
          </h1>
          <p>
            Neeraj Sudheer, digital marketer and graphic designer.
            <br />
            CEO and founder of Trend Ads.
          </p>
          <div className="actions">
            <a href="#services" className="pill black">
              Explore services &nbsp; →
            </a>
            <a href="#about" className="pill">
              <span
                className="dot"
                title="Quick Bio Preview"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  openPanel("About");
                }}
              >
                i
              </span>{" "}
              Meet Neeraj
            </a>
          </div>
        </div>

        <svg
          className="threads"
          viewBox="0 0 1120 760"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M165 326 Q151 458 382 500 M953 392 Q970 508 774 536" />
        </svg>

        <SideNotes />

        <svg className="seal" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <path
              id="circle"
              d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0"
            />
          </defs>
          <text>
            <textPath href="#circle" textLength="242">
              MORE FOCUSED YOU · EVERY DAY · 
            </textPath>
          </text>
          <text x="50" y="63" textAnchor="middle" className="star">
            ✷
          </text>
        </svg>

        <Image
          className="art"
          src="/photos/neeraj-orbit.webp"
          alt="Neeraj in monochrome, surrounded by curved translucent cards"
          width={1450}
          height={1086}
          sizes="(max-width:650px) 92vw, 48vw"
          priority
        />

        <div className="byline">
          <small>
            Independent creative.
            <br />
            Founder of Trend Ads.
          </small>
          <PhotoStack />
        </div>

        <div className="signature">
          <b>✷</b>
          <small>
            Less chaos.
            <br />
            More clarity.
          </small>
        </div>
      </section>

      <dialog
        ref={dialog}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <h2>{panel}</h2>
        <p>{panels[panel]}</p>
        {panel === "Studio" && (
          <a href={studio} target="_blank" rel="noopener noreferrer">
            Visit Trend Ads ↗
          </a>
        )}
        <form method="dialog">
          <button className="pill black">Close</button>
        </form>
      </dialog>
    </main>
  );
}
