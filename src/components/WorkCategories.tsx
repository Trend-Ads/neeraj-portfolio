"use client";

import Image from "next/image";
import { useState, useRef } from "react";

interface WorkItem {
  id: string;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
  description: string;
}

const workCategories: WorkItem[] = [
  {
    id: "lifestyle",
    label: "LIFESTYLE",
    src: "/photos/148d6c59-bf84-4bd9-b497-974204ccc3bd.jpg",
    alt: "Neeraj lifestyle shoot with red motorcycle",
    objectPosition: "center 22%",
    description:
      "Authentic day-in-the-life reels, outdoor routines, and natural storytelling built for high retention.",
  },
  {
    id: "tech",
    label: "TECH",
    src: "/photos/1e80c365-81ba-4b9a-a2ee-470b021067c7.jpg",
    alt: "Neeraj tech and wearable showcase",
    objectPosition: "center 20%",
    description:
      "Sleek unboxings, smartwatch & gadget demos, and clean studio close-ups highlighting product features.",
  },
  {
    id: "fashion",
    label: "FASHION",
    src: "/photos/e3869351-bcb4-4be5-a4a2-a19667957dcd.jpg",
    alt: "Neeraj fashion lookbook portrait",
    objectPosition: "center 18%",
    description:
      "Editorial lookbooks, outfit transitions, and streetwear styling tailored for modern apparel brands.",
  },
  {
    id: "skincare",
    label: "SKINCARE",
    src: "/photos/83518863-4eb3-47f0-86de-023800c0ad70.jpg",
    alt: "Neeraj skincare and grooming daylight portrait",
    objectPosition: "center 18%",
    description:
      "Morning & evening grooming routines, texture shots, and honest creator reviews in crisp natural light.",
  },
  {
    id: "food-beverage",
    label: "FOOD & BEVERAGE",
    src: "/photos/2e82f0c8-254c-4943-b6f8-299bae72425d.jpg",
    alt: "Neeraj casual food and beverage lifestyle moment",
    objectPosition: "center 24%",
    description:
      "Relatable cafe moments, taste-test reactions, and vibrant vertical video hooks for CPG & beverage brands.",
  },
  {
    id: "everyday-stories",
    label: "EVERYDAY STORIES",
    src: "/photos/6e329867-7516-4237-998e-74bcc2d5699b.jpg",
    alt: "Neeraj everyday storytelling portrait",
    objectPosition: "center 22%",
    description:
      "High-converting talking-head hooks, POV stories, and organic creator narratives that feel native to feeds.",
  },
];

export default function WorkCategories() {
  const [selected, setSelected] = useState<WorkItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openPreview = (item: WorkItem) => {
    setSelected(item);
    dialogRef.current?.showModal();
  };

  const closePreview = () => {
    dialogRef.current?.close();
    setSelected(null);
  };

  return (
    <section id="work" className="work-section" aria-labelledby="work-heading">
      <h2 id="work-heading" className="section-display-title centered">
        MY WORK INCLUDES
      </h2>

      <div className="work-grid">
        {workCategories.map((item) => (
          <button
            type="button"
            key={item.id}
            className="work-card"
            onClick={() => openPreview(item)}
            aria-label={`View ${item.label} work details`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 639px) 94vw, (max-width: 899px) 46vw, 31vw"
              className="work-card-img"
              style={{ objectPosition: item.objectPosition }}
            />
            <span className="work-card-label">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Category Preview Modal */}
      <dialog
        ref={dialogRef}
        className="ugc-modal"
        onClick={(e) => {
          if (e.target === dialogRef.current) closePreview();
        }}
      >
        {selected && (
          <div className="ugc-modal-body">
            <div className="ugc-modal-head">
              <span className="sky-badge">{selected.label}</span>
              <button
                type="button"
                className="ugc-modal-close"
                onClick={closePreview}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="ugc-modal-img-box">
              <Image
                src={selected.src}
                alt={selected.alt}
                width={720}
                height={480}
                className="ugc-modal-img"
                style={{ objectPosition: selected.objectPosition }}
              />
            </div>
            <p className="ugc-modal-desc">{selected.description}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}
