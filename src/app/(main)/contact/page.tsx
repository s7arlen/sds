import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | St. Dominic's School CBSE - Mariashram",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            We&apos;d love to hear from you. Reach out for admissions,
            inquiries, or feedback.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Contact</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "40px",
            }}
          >
            <div className="fade-in">
              <div
                className="section-label"
                style={{ justifyContent: "flex-start" }}
              >
                Get In Touch
              </div>
              <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>
                Contact Information
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.7,
                  marginBottom: "32px",
                  color: "var(--text-body)",
                }}
              >
                Have questions about admissions, academics, or anything else?
                Our team is here to help. Reach out through any of the channels
                below.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    background: "var(--white)",
                    padding: "24px",
                    borderRadius: "12px",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "var(--light-green)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--primary-green)",
                      fontSize: "20px",
                      flexShrink: 0,
                    }}
                  >
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: "16px",
                        marginBottom: "4px",
                        fontFamily: "'Inter',sans-serif",
                      }}
                    >
                      School Address
                    </h4>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-light)",
                        lineHeight: 1.6,
                      }}
                    >
                      St. Dominic&apos;s School, Mariashram,
                      <br />
                      Badakabail, Bantwal Taluk,
                      <br />
                      Dakshina Kannada, Karnataka - 574211
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    background: "var(--white)",
                    padding: "24px",
                    borderRadius: "12px",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "var(--light-green)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--primary-green)",
                      fontSize: "20px",
                      flexShrink: 0,
                    }}
                  >
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: "16px",
                        marginBottom: "4px",
                        fontFamily: "'Inter',sans-serif",
                      }}
                    >
                      Phone Numbers
                    </h4>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-light)",
                        lineHeight: 1.6,
                      }}
                    >
                      <a
                        href="tel:+919686005158"
                        style={{
                          color: "var(--primary-green)",
                          textDecoration: "none",
                          fontWeight: 500,
                        }}
                      >
                        +91 9686005158
                      </a>{" "}
                      (Office)
                      <br />
                      <a
                        href="tel:+919686005158"
                        style={{
                          color: "var(--primary-green)",
                          textDecoration: "none",
                          fontWeight: 500,
                        }}
                      >
                        +91 9686005158
                      </a>{" "}
                      (Admissions)
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    background: "var(--white)",
                    padding: "24px",
                    borderRadius: "12px",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "var(--light-green)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--primary-green)",
                      fontSize: "20px",
                      flexShrink: 0,
                    }}
                  >
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: "16px",
                        marginBottom: "4px",
                        fontFamily: "'Inter',sans-serif",
                      }}
                    >
                      Email Addresses
                    </h4>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-light)",
                        lineHeight: 1.6,
                      }}
                    >
                      <a
                        href="mailto:dominicguzman688@gmail.com"
                        style={{
                          color: "var(--primary-green)",
                          textDecoration: "none",
                          fontWeight: 500,
                        }}
                      >
                        dominicguzman688@gmail.com
                      </a>
                      <br />
                      <a
                        href="mailto:info@sdscbsebantwal.in"
                        style={{
                          color: "var(--primary-green)",
                          textDecoration: "none",
                          fontWeight: 500,
                        }}
                      >
                        info@sdscbsebantwal.in
                      </a>
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    background: "var(--white)",
                    padding: "24px",
                    borderRadius: "12px",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "var(--light-green)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--primary-green)",
                      fontSize: "20px",
                      flexShrink: 0,
                    }}
                  >
                    <i className="fas fa-clock"></i>
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: "16px",
                        marginBottom: "4px",
                        fontFamily: "'Inter',sans-serif",
                      }}
                    >
                      Office Hours
                    </h4>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-light)",
                        lineHeight: 1.6,
                      }}
                    >
                      Monday - Saturday: 8:00 AM - 4:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fade-in">
              <div
                style={{
                  background: "var(--white)",
                  borderRadius: "20px",
                  padding: "40px",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>
                  Send Us a Message
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    marginBottom: "24px",
                  }}
                >
                  Fill in the form and we&apos;ll get back to you within 24
                  hours.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: 0 }}>
        <div
          style={{
            width: "100%",
            height: "400px",
            background: "linear-gradient(135deg, var(--light-green), #d1e7dd)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: "80px",
                height: "80px",
                background: "var(--primary-green)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <i
                className="fas fa-map-marked-alt"
                style={{ fontSize: "32px", color: "var(--accent-gold)" }}
              ></i>
            </div>
            <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>
              Find Us on the Map
            </h3>
            <p style={{ color: "var(--text-light)" }}>
              St. Dominic&apos;s School, Mariashram, Badakabail, Bantwal
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ marginTop: "12px" }}
            >
              <i className="fas fa-external-link-alt"></i> Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
