import type { Metadata } from "next";
import Link from "next/link";
import { mandatoryDocCategories, mandatoryDocs } from "@/data/mandatoryDocs";

export const metadata: Metadata = {
  title: "Mandatory Details | St. Dominic's School CBSE - Mariashram",
};

export default function MandatoryDetailsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Mandatory Details</h1>
          <p>
            CBSE Mandatory Public Disclosure, statutory certificates, academic
            records, and governance documents.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <span>Mandatory Details</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Public Disclosure</div>
            <h2>Official School Documents &amp; Disclosures</h2>
            <p>
              Browse all 22 official disclosure records organized across five
              statutory categories.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {mandatoryDocCategories.map((category) => {
              const items = mandatoryDocs.filter(
                (d) => d.category === category.name
              );
              return (
                <div
                  key={category.name}
                  className="fade-in"
                  style={{
                    background: "var(--white)",
                    borderRadius: "20px",
                    padding: "32px",
                    boxShadow: "var(--shadow-md)",
                    borderTop: "4px solid var(--accent-gold)",
                  }}
                >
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
                        <p
                          style={{
                            fontSize: "14px",
                            color: "var(--text-light)",
                          }}
                        >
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
                      {items.length} Documents
                    </span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2,1fr)",
                      gap: "14px",
                    }}
                  >
                    {items.map((doc) => (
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
                              color: doc.pdf
                                ? "#b91c1c"
                                : "var(--primary-green)",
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
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
