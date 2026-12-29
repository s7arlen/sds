import type { Metadata } from "next";
import Link from "next/link";
import { principalMessage } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Principal's Message | St. Dominic's School CBSE - Mariashram",
};

export default function PrincipalPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Principal&apos;s Message</h1>
          <p>
            Shaping character, nurturing values, and empowering young minds to
            walk in with hope and walk out with pride.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <Link href="/about">About Us</Link> <span>/</span>{" "}
            <span>Principal</span>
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
                borderTop: "4px solid var(--primary-green)",
              }}
            >
              <img
                src={withBasePath(principalMessage.image)}
                alt={principalMessage.name}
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
                  {principalMessage.name}
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  Principal
                </p>
              </div>
            </div>

            <div className="fade-in">
              <div
                className="section-label"
                style={{ justifyContent: "flex-start" }}
              >
                From the Principal&apos;s Desk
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
                &ldquo;{principalMessage.quote}&rdquo;
                <span
                  style={{
                    display: "block",
                    fontSize: "13px",
                    color: "var(--text-light)",
                    fontStyle: "normal",
                    marginTop: "6px",
                  }}
                >
                  — {principalMessage.quoteAuthor}
                </span>
              </blockquote>

              {principalMessage.paragraphs.map((para, idx) => (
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
                <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                  With every good wish and blessings,
                </p>
                <p
                  style={{
                    fontWeight: 700,
                    color: "var(--primary-green)",
                    fontSize: "18px",
                    fontFamily: "'Playfair Display', serif",
                    marginTop: "4px",
                  }}
                >
                  {principalMessage.name}
                </p>
                <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                  {principalMessage.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background:
            "linear-gradient(180deg, var(--dark-green) 0%, var(--primary-green) 100%)",
          color: "var(--white)",
        }}
      >
        <div className="container">
          <div className="section-header fade-in">
            <div
              className="section-label"
              style={{ color: "var(--accent-gold)" }}
            >
              Standard Academic Infrastructure
            </div>
            <h2 style={{ color: "var(--white)" }}>
              Modern Campus · Safe Environment · Holistic Development
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "24px",
              textAlign: "center",
              marginBottom: "40px",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "16px",
                padding: "28px",
              }}
            >
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--accent-gold)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                5k+
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
                Happy &amp; Active Students
              </p>
            </div>
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "16px",
                padding: "28px",
              }}
            >
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--accent-gold)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                50+
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
                Qualified &amp; Experienced Teachers
              </p>
            </div>
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "16px",
                padding: "28px",
              }}
            >
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--accent-gold)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                17+
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
                Years of Academic Excellence
              </p>
            </div>
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "16px",
                padding: "28px",
              }}
            >
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--accent-gold)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                30+
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
                Classrooms &amp; Learning Spaces
              </p>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <Link href="/facilities" className="btn btn-white">
              Explore Campus Facilities <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
