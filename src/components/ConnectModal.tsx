"use client";

import { useEffect, useRef, useState } from "react";
import { SocialLinksRow } from "./Icons";

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Lifestyle & Everyday Stories");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="ugc-modal connect-modal"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
    >
      <div className="ugc-modal-body">
        <div className="ugc-modal-head">
          <span className="sky-badge">LET&apos;S CONNECT</span>
          <button
            type="button"
            className="ugc-modal-close"
            onClick={handleClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="connect-success">
            <h3 className="connect-script-title">Thank you, {name || "friend"}!</h3>
            <p className="connect-success-copy">
              Your collaboration inquiry has been received. Neeraj will reply to{" "}
              <strong>{email}</strong> within 24 hours.
            </p>
            <button type="button" className="sky-pill" onClick={handleClose}>
              DONE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="connect-form">
            <h3 className="connect-script-title">Let&apos;s create something together!</h3>
            <p className="connect-subcopy">
              Tell me about your product, campaign goals, and timeline.
            </p>

            <div className="connect-field">
              <label htmlFor="connect-name">YOUR NAME / BRAND</label>
              <input
                id="connect-name"
                type="text"
                required
                placeholder="e.g. Sarah from Lumiere Beauty"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="connect-field">
              <label htmlFor="connect-email">EMAIL ADDRESS</label>
              <input
                id="connect-email"
                type="email"
                required
                placeholder="brand@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="connect-field">
              <label htmlFor="connect-cat">CONTENT CATEGORY</label>
              <select
                id="connect-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Lifestyle &amp; Everyday Stories</option>
                <option>Tech &amp; Product Unboxing</option>
                <option>Fashion &amp; Streetwear</option>
                <option>Skincare &amp; Grooming</option>
                <option>Food &amp; Beverage</option>
              </select>
            </div>

            <div className="connect-field">
              <label htmlFor="connect-notes">PROJECT BRIEF</label>
              <textarea
                id="connect-notes"
                rows={3}
                required
                placeholder="Deliverables (Reels, TikToks, Stills), usage rights, or launch dates..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="connect-actions">
              <button type="submit" className="sky-pill connect-submit-btn">
                SEND INQUIRY
              </button>
              <SocialLinksRow />
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
