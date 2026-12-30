"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { galleryPhotos } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

const categories = [
  "All",
  "Campus",
  "Events",
  "Sports",
  "Activities",
  "Achievements",
] as const;

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryPhotos
      : galleryPhotos.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filtered.length]);

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Photo Gallery</h1>
          <p>
            Capturing moments of learning, celebration, and growth at St.
            Dominic&apos;s.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Gallery</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              marginBottom: "40px",
              flexWrap: "wrap",
            }}
            className="fade-in"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={
                  activeCategory === cat ? "btn btn-primary" : "btn btn-outline"
                }
                style={{ padding: "10px 24px", fontSize: "14px" }}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid-gallery">
            {filtered.map((item, idx) => (
              <button
                type="button"
                key={`${item.src}-${idx}`}
                onClick={() => setLightboxIdx(idx)}
                aria-label={`View ${item.caption}`}
                className={`fade-in visible gallery-item${
                  activeCategory === "All" && item.tall ? " gallery-item-tall" : ""
                }`}
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  border: "none",
                  padding: 0,
                  background: "transparent",
                  display: "block",
                  width: "100%",
                }}
              >
                <img
                  src={withBasePath(item.src)}
                  alt={item.caption}
                  loading="lazy"
                  className="gallery-item-img"
                />
                <div
                  className="overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(15,61,38,0.72)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "16px",
                    textAlign: "center",
                    gap: "8px",
                  }}
                >
                  <i
                    className="fas fa-search-plus"
                    style={{ color: "var(--accent-gold)", fontSize: "22px" }}
                  ></i>
                  <span
                    style={{
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    {item.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && lightboxIdx !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close lightbox"
            onClick={() => setLightboxIdx(null)}
          >
            <i className="fas fa-times"></i>
          </button>
          {filtered.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (lightboxIdx - 1 + filtered.length) % filtered.length
                  );
                }}
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % filtered.length);
                }}
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </>
          )}
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={withBasePath(activePhoto.src)}
              alt={activePhoto.caption}
              className="lightbox-img"
            />
            <div className="lightbox-caption">
              <h3>{activePhoto.caption}</h3>
              <p>
                {activePhoto.category} &middot; {lightboxIdx + 1} of{" "}
                {filtered.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
