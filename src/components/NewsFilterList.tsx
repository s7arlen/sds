"use client";

import Link from "next/link";
import { useState } from "react";
import { recentNewsItems } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

const categories = ["All", "Awareness", "Celebrations", "Community"] as const;

export default function NewsFilterList() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? recentNewsItems
      : recentNewsItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <div className="filter-pills" style={{ marginBottom: "32px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`filter-pill${activeCategory === cat ? " active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "960px",
          margin: "0 auto",
        }}
      >
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/news/${item.slug}`}
            className="fade-in visible news-card"
            style={{
              textDecoration: "none",
              color: "inherit",
              borderLeft: `4px solid ${
                item.isNew ? "var(--accent-gold)" : "var(--primary-green)"
              }`,
            }}
          >
            <div className="news-card-thumb">
              <img
                src={withBasePath(item.image)}
                alt={item.title}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
            <div className="news-card-date">
              <span className="news-card-date-day">{item.day}</span>
              <span className="news-card-date-month">{item.monthYear}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "8px",
                  flexWrap: "wrap",
                }}
              >
                {item.isNew && (
                  <span
                    style={{
                      background: "var(--accent-gold-light)",
                      color: "var(--dark-green)",
                      padding: "4px 12px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    NEW
                  </span>
                )}
                <span
                  style={{
                    background: "var(--light-green)",
                    color: "var(--primary-green)",
                    padding: "4px 10px",
                    borderRadius: "4px",
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  {item.category}
                </span>
                <h3 style={{ fontSize: "20px" }}>{item.title}</h3>
              </div>
              <p
                style={{
                  fontSize: "15px",
                  color: "var(--text-body)",
                  lineHeight: 1.7,
                  marginBottom: "10px",
                }}
              >
                {item.summary}
              </p>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--primary-green)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                Read Full Story <i className="fas fa-arrow-right"></i>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
