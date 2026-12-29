import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";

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
            <div className="section-label">Apply Now</div>
            <h2>Admission Process 2026-27</h2>
            <p>
              Simple, transparent, and welcoming process for every aspiring
              student.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "20px",
              marginBottom: "60px",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px 24px",
                textAlign: "center",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "var(--accent-gold)",
                  color: "var(--dark-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "20px",
                  margin: "0 auto 16px",
                }}
              >
                1
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>Inquiry</h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.6,
                }}
              >
                Visit our campus or contact the admissions office to learn about
                programs and eligibility.
              </p>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px 24px",
                textAlign: "center",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "var(--accent-gold)",
                  color: "var(--dark-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "20px",
                  margin: "0 auto 16px",
                }}
              >
                2
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                Application
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.6,
                }}
              >
                Fill out the application form online or offline and submit
                required documents.
              </p>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px 24px",
                textAlign: "center",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "var(--accent-gold)",
                  color: "var(--dark-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "20px",
                  margin: "0 auto 16px",
                }}
              >
                3
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                Interaction
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.6,
                }}
              >
                Student and parent interaction with the principal to understand
                expectations.
              </p>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "32px 24px",
                textAlign: "center",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "var(--accent-gold)",
                  color: "var(--dark-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "20px",
                  margin: "0 auto 16px",
                }}
              >
                4
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                Enrollment
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.6,
                }}
              >
                Complete fee payment and receive admission confirmation and
                welcome kit.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "40px",
            }}
          >
            <div className="fade-in">
              <h2 style={{ fontSize: "32px", marginBottom: "24px" }}>
                Eligibility Criteria
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    background: "var(--white)",
                    borderRadius: "12px",
                    padding: "20px",
                    borderLeft: "4px solid var(--accent-gold)",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      marginBottom: "6px",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    <i
                      className="fas fa-check-circle"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "8px",
                      }}
                    ></i>
                    Pre-Primary (LKG)
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Child must be 3+ years of age as of June 1st of the academic
                    year.
                  </p>
                </div>
                <div
                  style={{
                    background: "var(--white)",
                    borderRadius: "12px",
                    padding: "20px",
                    borderLeft: "4px solid var(--accent-gold)",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      marginBottom: "6px",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    <i
                      className="fas fa-check-circle"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "8px",
                      }}
                    ></i>
                    UKG &amp; Primary
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Completion of previous grade from a recognized school.
                    Transfer certificate required.
                  </p>
                </div>
                <div
                  style={{
                    background: "var(--white)",
                    borderRadius: "12px",
                    padding: "20px",
                    borderLeft: "4px solid var(--accent-gold)",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      marginBottom: "6px",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    <i
                      className="fas fa-check-circle"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "8px",
                      }}
                    ></i>
                    Middle &amp; Secondary
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Previous school records, transfer certificate, and entrance
                    assessment for certain grades.
                  </p>
                </div>
                <div
                  style={{
                    background: "var(--white)",
                    borderRadius: "12px",
                    padding: "20px",
                    borderLeft: "4px solid var(--accent-gold)",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      marginBottom: "6px",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    <i
                      className="fas fa-check-circle"
                      style={{
                        color: "var(--primary-green)",
                        marginRight: "8px",
                      }}
                    ></i>
                    Senior Secondary (11-12)
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Grade 10 pass certificate from CBSE or recognized board.
                    Stream selection based on merit.
                  </p>
                </div>
              </div>
            </div>
            <div className="fade-in">
              <h2 style={{ fontSize: "32px", marginBottom: "24px" }}>
                Required Documents
              </h2>
              <div
                style={{
                  background: "var(--white)",
                  borderRadius: "16px",
                  padding: "28px",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Birth Certificate (Original + 2 copies)
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Aadhaar Card (Student &amp; Parent)
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Passport Size Photographs (4 copies)
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Transfer Certificate (if applicable)
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Previous School Report Cards
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Caste Certificate (if applicable)
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Migration Certificate (for interstate transfers)
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <i
                      className="fas fa-file-alt"
                      style={{ color: "var(--accent-gold)", width: "20px" }}
                    ></i>{" "}
                    Baptism Certificate (for Catholic students)
                  </li>
                </ul>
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
                <a
                  href="#inquiry"
                  className="btn btn-primary"
                  style={{ marginTop: "8px" }}
                >
                  Apply Online Now
                </a>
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
            <h2>Online Admission Inquiry</h2>
            <p>
              Fill in your details and our admissions team will contact you
              within 24 hours.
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
