import type { Metadata } from "next";
import Link from "next/link";
import { chairmanMessage } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Chairman's Message | St. Dominic's School CBSE - Mariashram",
};

export default function ChairmanPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Chairman&apos;s Message</h1>
          <p>
            Guided by the vision of the Dominicans in India: &ldquo;Go, become
            all that you can become.&rdquo;
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <Link href="/about">About Us</Link> <span>/</span>{" "}
            <span>Chairman</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "380px 1fr",
              gap: "48px",
              alignItems: "start",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "var(--shadow-lg)",
                borderTop: "4px solid var(--accent-gold)",
              }}
            >
              <img
                src={withBasePath(chairmanMessage.image)}
                alt={chairmanMessage.name}
                style={{
                  width: "100%",
                  height: "420px",
                  objectFit: "cover",
                  objectPosition: "top",
                  display: "block",
                }}
              />
              <div style={{ padding: "24px", textAlign: "center" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "6px" }}>
                  {chairmanMessage.name}
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  {chairmanMessage.role}
                </p>
              </div>
            </div>

            <div className="fade-in">
              <div
                className="section-label"
                style={{ justifyContent: "flex-start" }}
              >
                Chairman&apos;s Desk
              </div>
              <h2 style={{ fontSize: "34px", marginBottom: "16px" }}>
                Dear Parents and Students,
              </h2>
              <blockquote
                style={{
                  background: "var(--white)",
                  borderLeft: "4px solid var(--accent-gold)",
                  padding: "20px 24px",
                  borderRadius: "0 12px 12px 0",
                  fontStyle: "italic",
                  color: "var(--primary-green)",
                  fontSize: "18px",
                  fontWeight: 600,
                  marginBottom: "24px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                &ldquo;{chairmanMessage.highlight}&rdquo;
              </blockquote>

              {chairmanMessage.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  style={{
                    fontSize: "16px",
                    lineHeight: 1.85,
                    marginBottom: "18px",
                    color: "var(--text-body)",
                  }}
                >
                  {para}
                </p>
              ))}

              <div
                style={{
                  marginTop: "28px",
                  paddingTop: "20px",
                  borderTop: "1px solid #e5e7eb",
                }}
              >
                <p
                  style={{
                    fontWeight: 700,
                    color: "var(--primary-green)",
                    fontSize: "18px",
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {chairmanMessage.name}
                </p>
                <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                  {chairmanMessage.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
