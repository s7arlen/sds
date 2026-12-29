import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { admissionPolicies, schoolRules } from "@/data/schoolContent";

export const metadata: Metadata = {
  title: "Admissions | St. Dominic's School CBSE - Mariashram",
};

export default function AdmissionsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Admissions</h1>
          <p>
            Join the St. Dominic&apos;s family. Walk in with hope, walk out with
            pride.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Admissions</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Admission Guidelines</div>
            <h2>Admission Policy &amp; Requirements</h2>
            <p>
              Official admission guidelines for St. Dominic&apos;s School,
              Mariashram, Badakabail.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "40px",
              marginBottom: "60px",
            }}
          >
            <div className="fade-in">
              <h2 style={{ fontSize: "30px", marginBottom: "20px" }}>
                Admission Guidelines
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                {admissionPolicies.map((policy, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: "var(--white)",
                      borderRadius: "12px",
                      padding: "18px 20px",
                      borderLeft: "4px solid var(--accent-gold)",
                      boxShadow: "var(--shadow-sm)",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-body)",
                        lineHeight: 1.65,
                      }}
                    >
                      <i
                        className="fas fa-check-circle"
                        style={{
                          color: "var(--primary-green)",
                          marginRight: "8px",
                        }}
                      ></i>
                      {policy}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="fade-in">
              <h2 style={{ fontSize: "30px", marginBottom: "20px" }}>
                School Rules &amp; Code of Conduct
              </h2>
              <div
                style={{
                  background: "var(--white)",
                  borderRadius: "16px",
                  padding: "28px",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <ol
                  style={{
                    paddingLeft: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    fontSize: "14px",
                    color: "var(--text-body)",
                    lineHeight: 1.65,
                  }}
                >
                  {schoolRules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ol>
              </div>
              <div
                style={{
                  marginTop: "24px",
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  borderRadius: "12px",
                  padding: "20px",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontSize: "14px",
                    marginBottom: "8px",
                    opacity: 0.9,
                  }}
                >
                  <i
                    className="fas fa-info-circle"
                    style={{ marginRight: "6px" }}
                  ></i>{" "}
                  Admissions are open for Academic Year 2026-27
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginTop: "10px",
                  }}
                >
                  <a href="#inquiry" className="btn btn-primary">
                    Apply Online Now
                  </a>
                  <Link
                    href="/mandatory-details/fee-structure"
                    className="btn btn-white"
                  >
                    Fee Structure PDF
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--white)" }}
        id="inquiry"
      >
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Get Started</div>
            <h2>Admission Form</h2>
            <p>
              Fill in your details and our admissions team will contact you
              shortly.
            </p>
          </div>
          <div
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              background: "var(--bg-warm)",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
