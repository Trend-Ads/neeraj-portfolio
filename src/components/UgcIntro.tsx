import Image from "next/image";
import { BrandLogosBar } from "./Icons";

export default function UgcIntro() {
  return (
    <section className="ugc-intro" aria-label="About Neeraj">
      {/* macOS Browser/Photo Window */}
      <div className="intro-window">
        <div className="macos-titlebar" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-yellow" />
          <span className="dot-green" />
        </div>
        <div className="intro-photo-wrap">
          <Image
            src="/photos/2e82f0c8-254c-4943-b6f8-299bae72425d.jpg"
            alt="Neeraj outdoor lifestyle portrait in blue sweatshirt and yellow aviators"
            width={640}
            height={480}
            className="intro-photo-img"
          />
        </div>
      </div>

      {/* Heading + First Paragraph */}
      <div className="intro-heading-p1">
        <h2 className="intro-script-heading">Hi, I&apos;m Neeraj!</h2>
        <p className="intro-text">
          UGC creator passionate about helping brands build authentic
          connections through engaging and relatable content.
        </p>
      </div>

      {/* Second Paragraph */}
      <p className="intro-text intro-p2">
        I specialize in creating videos and photos for lifestyle, tech, fashion,
        skincare, and everyday brands that inspire audiences and drive
        engagement.
      </p>

      {/* Black Worked With Brand Bar */}
      <div className="intro-brands">
        <BrandLogosBar />
      </div>
    </section>
  );
}
