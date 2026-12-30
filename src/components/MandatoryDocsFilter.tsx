"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  mandatoryDocCategories,
  mandatoryDocs,
  type MandatoryDoc,
} from "@/data/mandatoryDocs";

export default function MandatoryDocsFilter() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | MandatoryDoc["category"]
  >("All");

  const visibleCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mandatoryDocCategories
      .filter(
        (cat) => selectedCategory === "All" || cat.name === selectedCategory
      )
      .map((cat) => ({
        ...cat,
        items: mandatoryDocs.filter((doc) => {
          if (doc.category !== cat.name) return false;
          if (!q) return true;
          return (
            doc.title.toLowerCase().includes(q) ||
            doc.description.toLowerCase().includes(q) ||
            doc.category.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [search, selectedCategory]);

  return (
    <>
      <div className="filter-toolbar">
        <div className="search-input-wrap">
          <i className="fas fa-search"></i>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search certificates, fee structure, calendar..."
            aria-label="Search mandatory disclosure documents"
          />
        </div>
        <div className="filter-pills">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`filter-pill${selectedCategory === "All" ? " active" : ""}`}
          >
            All ({mandatoryDocs.length})
          </button>
          {mandatoryDocCategories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`filter-pill${
                selectedCategory === cat.name ? " active" : ""
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {visibleCategories.length === 0 ? (
        <div
          style={{
            background: "var(--white)",
            borderRadius: "16px",
            padding: "40px 24px",
            textAlign: "center",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <p style={{ color: "var(--text-light)", marginBottom: "12px" }}>
            No disclosure documents matched &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
          >
            Show All Documents
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
          {visibleCategories.map((category) => (
            <div key={category.name} className="fade-in visible doc-category-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "16px",
                  marginBottom: "20px",
                  paddingBottom: "16px",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <div
                    className="card-icon"
                    style={{ marginBottom: 0, width: "48px", height: "48px" }}
                  >
                    <i className={category.icon}></i>
                  </div>
                  <div>
                    <h3 style={{ fontSize: "22px", marginBottom: "4px" }}>
                      {category.name}
                    </h3>
                    <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                      {category.description}
                    </p>
                  </div>
                </div>
                <span
                  style={{
                    background: "var(--light-green)",
                    color: "var(--primary-green)",
                    padding: "6px 14px",
                    borderRadius: "50px",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  {category.items.length} Documents
                </span>
              </div>

              <div className="doc-link-grid">
                {category.items.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/mandatory-details/${doc.slug}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      padding: "16px 20px",
                      borderRadius: "12px",
                      border: "1px solid #e5e7eb",
                      textDecoration: "none",
                      color: "var(--text-dark)",
                      background: "var(--bg-warm)",
                      transition: "all 0.25s",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <i
                        className={
                          doc.pdf ? "fas fa-file-pdf" : "fas fa-file-alt"
                        }
                        style={{
                          color: doc.pdf ? "#b91c1c" : "var(--primary-green)",
                          fontSize: "18px",
                        }}
                      ></i>
                      <span style={{ fontWeight: 600, fontSize: "15px" }}>
                        {doc.title}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "var(--primary-green)",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                      }}
                    >
                      View <i className="fas fa-arrow-right"></i>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
