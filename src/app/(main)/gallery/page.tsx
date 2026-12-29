"use client";

import Link from "next/link";
import { useState } from "react";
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

  const filtered =
    activeCategory === "All"
      ? galleryPhotos
      : galleryPhotos.filter((item) => item.category === activeCategory);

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
                onClick={() => setActiveCategory(cat)}
                className={
                  activeCategory === cat ? "btn btn-primary" : "btn btn-outline"
                }
                style={{ padding: "10px 24px", fontSize: "14px" }}
              >
                {cat}
              </button>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "16px",
            }}
          >
            {filtered.map((item, idx) => (
              <div
                key={`${item.src}-${idx}`}
                className="fade-in visible gallery-item"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  ...(activeCategory === "All" && item.tall
                    ? { gridRow: "span 2" }
                    : {}),
                }}
              >
                <img
                  src={withBasePath(item.src)}
                  alt={item.caption}
                  style={
                    activeCategory === "All" && item.tall
                      ? {
                          width: "100%",
                          height: "100%",
                          minHeight: "416px",
                          objectFit: "cover",
                          display: "block",
                        }
                      : {
                          width: "100%",
                          height: "200px",
                          objectFit: "cover",
                          display: "block",
                        }
                  }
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
