import type { Metadata } from "next";
import Link from "next/link";
import CareersForm from "@/components/CareersForm";

export const metadata: Metadata = {
  title: "Careers | St. Dominic's School CBSE - Mariashram",
};

export default function CareersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Careers</h1>
          <p>
            Join our dedicated team of educators and staff shaping the future of
            young minds.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Careers</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Join Our Team</div>
            <h2>Current Openings</h2>
            <p>
              We are always looking for passionate educators and professionals
              to join the St. Dominic&apos;s family.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--accent-gold)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                  PGT Mathematics
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-briefcase"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Full Time
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-map-marker-alt"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Bantwal
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-graduation-cap"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    M.Sc + B.Ed
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-body)",
                    lineHeight: 1.6,
                  }}
                >
                  Looking for an experienced Post Graduate Teacher in
                  Mathematics with strong subject knowledge and passion for
                  teaching higher secondary students.
                </p>
              </div>
              <a
                href="#apply"
                className="btn btn-primary"
                style={{ whiteSpace: "nowrap" }}
              >
                Apply Now
              </a>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--primary-green)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                  TGT Science (Physics/Chemistry)
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-briefcase"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Full Time
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-map-marker-alt"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Bantwal
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-graduation-cap"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    B.Sc + B.Ed
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-body)",
                    lineHeight: 1.6,
                  }}
                >
                  Trained Graduate Teacher required for middle school science
                  with ability to conduct practical demonstrations and lab
                  sessions.
                </p>
              </div>
              <a
                href="#apply"
                className="btn btn-primary"
                style={{ whiteSpace: "nowrap" }}
              >
                Apply Now
              </a>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--accent-gold)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                  PRT English Language
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-briefcase"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Full Time
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-map-marker-alt"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Bantwal
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-graduation-cap"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    BA + B.Ed / D.Ed
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-body)",
                    lineHeight: 1.6,
                  }}
                >
                  Primary Teacher for English language with creative teaching
                  approach, phonics expertise, and love for young learners.
                </p>
              </div>
              <a
                href="#apply"
                className="btn btn-primary"
                style={{ whiteSpace: "nowrap" }}
              >
                Apply Now
              </a>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--primary-green)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                  Physical Education Instructor
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-briefcase"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Full Time
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-map-marker-alt"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Bantwal
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-graduation-cap"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    B.P.Ed / M.P.Ed
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-body)",
                    lineHeight: 1.6,
                  }}
                >
                  Qualified physical education instructor with specialization in
                  multiple sports and fitness training for school students.
                </p>
              </div>
              <a
                href="#apply"
                className="btn btn-primary"
                style={{ whiteSpace: "nowrap" }}
              >
                Apply Now
              </a>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--accent-gold)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                  Administrative Staff
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-briefcase"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Full Time
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-map-marker-alt"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Bantwal
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    <i
                      className="fas fa-graduation-cap"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "6px",
                      }}
                    ></i>
                    Any Graduate
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-body)",
                    lineHeight: 1.6,
                  }}
                >
                  Office administrator with computer proficiency, communication
                  skills, and experience in educational institution management.
                </p>
              </div>
              <a
                href="#apply"
                className="btn btn-primary"
                style={{ whiteSpace: "nowrap" }}
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--white)" }}
        id="apply"
      >
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Apply Now</div>
            <h2>Submit Your Application</h2>
            <p>
              Fill in the form below to apply for any of the open positions.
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
            <CareersForm />
          </div>
        </div>
      </section>
    </>
  );
}
