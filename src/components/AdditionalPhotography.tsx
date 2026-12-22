"use client";

import Image from "next/image";
import { useState, useRef } from "react";

type PhotoFilter = "ALL" | "LIFESTYLE" | "TECH" | "FASHION" | "PRODUCT" | "TRAVEL";

interface PhotoShot {
  id: string;
  src: string;
  alt: string;
  category: Exclude<PhotoFilter, "ALL">;
  caption: string;
  objectPosition: string;
}

const filters: PhotoFilter[] = ["ALL", "LIFESTYLE", "TECH", "FASHION", "PRODUCT", "TRAVEL"];

const galleryShots: PhotoShot[] = [
  {
    id: "shot-1",
    src: "/photos/1e80c365-81ba-4b9a-a2ee-470b021067c7.jpg",
    alt: "Neeraj wearing black tailored suit and smartwatch",
    category: "TECH",
    caption: "Smartwatch & Minimalist Tech Editorial",
    objectPosition: "center 22%",
  },
  {
    id: "shot-2",
    src: "/photos/148d6c59-bf84-4bd9-b497-974204ccc3bd.jpg",
    alt: "Neeraj with classic red Royal Enfield motorcycle",
    category: "TRAVEL",
    caption: "Open Road & Lifestyle Brand Campaign",
    objectPosition: "center 20%",
  },
  {
    id: "shot-3",
    src: "/photos/e3869351-bcb4-4be5-a4a2-a19667957dcd.jpg",
    alt: "Neeraj streetwear look in front of botanical wall",
    category: "FASHION",
    caption: "Contemporary Menswear & Footwear Lookbook",
    objectPosition: "center 18%",
  },
  {
    id: "shot-4",
    src: "/photos/83518863-4eb3-47f0-86de-023800c0ad70.jpg",
    alt: "Neeraj sunlit portrait with analog watch",
    category: "PRODUCT",
    caption: "Natural Light Grooming & Watch Showcase",
    objectPosition: "center 20%",
  },
  {
    id: "shot-5",
    src: "/photos/2e82f0c8-254c-4943-b6f8-299bae72425d.jpg",
    alt: "Neeraj urban portrait in cobalt sweatshirt and red cap",
    category: "LIFESTYLE",
    caption: "Everyday Stories & Street Culture Frame",
    objectPosition: "center 24%",
  },
];

export default function AdditionalPhotography() {
  const [activeFilter, setActiveFilter] = useState<PhotoFilter>("ALL");
  const [lightboxShot, setLightboxShot] = useState<PhotoShot | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleShots =
    activeFilter === "ALL"
      ? galleryShots
      : galleryShots.filter((s) => s.category === activeFilter);

  const openLightbox = (shot: PhotoShot) => {
    setLightboxShot(shot);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxShot(null);
  };

  return (
    <section
      id="photography"
      className="photography-section"
      aria-labelledby="photography-heading"
    >
      <div className="photography-header-row">
        <div className="photography-title-group">
          <span className="photo-script">Additional</span>
          <h2 id="photography-heading" className="section-display-title left">
            PHOTOGRAPHY
          </h2>
        </div>

        <div className="photography-meta-group">
          <p className="photography-subtitle">
            A curated collection of brand collaborations featuring lifestyle,
            tech, fashion, product, and everyday photography.
          </p>
          <div className="photography-filters" role="group" aria-label="Filter photography">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`photo-filter-pill ${activeFilter === filter ? "active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="photography-strip">
        {visibleShots.map((shot) => (
          <button
            type="button"
            key={shot.id}
            className="photo-tile"
            onClick={() => openLightbox(shot)}
            aria-label={`Open ${shot.caption}`}
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(max-width: 639px) 46vw, (max-width: 899px) 31vw, 19vw"
              className="photo-tile-img"
              style={{ objectPosition: shot.objectPosition }}
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="ugc-modal"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
      >
        {lightboxShot && (
          <div className="ugc-modal-body">
            <div className="ugc-modal-head">
              <span className="sky-badge">{lightboxShot.category}</span>
              <button
                type="button"
                className="ugc-modal-close"
                onClick={closeLightbox}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="ugc-modal-img-box">
              <Image
                src={lightboxShot.src}
                alt={lightboxShot.alt}
                width={720}
                height={540}
                className="ugc-modal-img"
                style={{ objectPosition: lightboxShot.objectPosition }}
              />
            </div>
            <p className="ugc-modal-desc">{lightboxShot.caption}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}
