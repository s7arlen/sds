import type { Metadata } from "next";
import Link from "next/link";
import { chairmanMessage, managerMessage, principalMessage } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About Us | St. Dominic's School CBSE - Mariashram",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About Our School</h1>
          <p>
            A legacy of excellence in education, values, and holistic
            development since our founding.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>About Us</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
            }}
          >
            <div className="fade-in">
              <div
                className="section-label"
                style={{ justifyContent: "flex-start" }}
              >
                Guaranteed &amp; Certified
              </div>
              <h2 style={{ fontSize: "38px", marginBottom: "20px" }}>
                Welcome to St. Dominic&apos;s School
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "16px",
                }}
              >
                St. Dominic&apos;s School, run by the Dominicans, has a legacy
                of service to the cause of education. Those students who study
                under the shadow of St. Dominic are prepared to serve the
                country in different capacities. It offers various facilities so
                students can make proper use of the many talents God has given
                them and prepare as full-fledged persons to serve God and
                humankind.
              </p>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "16px",
                }}
              >
                St. Dominic&apos;s School is a minority-run Catholic institution
                primarily for Catholic students; however, the school also
                accepts students of all communities without any distinction.
              </p>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "24px",
                }}
              >
                We adopt the most modern methods of teaching and lay equal
                emphasis on the values and traditions of the Indian system of
                learning, focusing on the overall development of children and
                fostering harmony and interaction between teacher and student.
              </p>
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                <div style={{ textAlign: "center" }}>
                  <h3
                    style={{
                      fontSize: "32px",
                      color: "var(--primary-green)",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    17+
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    Years of Service
                  </p>
                </div>
                <div style={{ width: "1px", background: "#e5e7eb" }}></div>
                <div style={{ textAlign: "center" }}>
                  <h3
                    style={{
                      fontSize: "32px",
                      color: "var(--primary-green)",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    1,000+
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    Students
                  </p>
                </div>
                <div style={{ width: "1px", background: "#e5e7eb" }}></div>
                <div style={{ textAlign: "center" }}>
                  <h3
                    style={{
                      fontSize: "32px",
                      color: "var(--primary-green)",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    50+
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    Faculty &amp; Staff
                  </p>
                </div>
                <div style={{ width: "1px", background: "#e5e7eb" }}></div>
                <div style={{ textAlign: "center" }}>
                  <h3
                    style={{
                      fontSize: "32px",
                      color: "var(--primary-green)",
                      fontFamily: "'Inter',sans-serif",
                    }}
                  >
                    30+
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    Learning Spaces
                  </p>
                </div>
              </div>
            </div>
            <div className="fade-in" style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-xl)",
                }}
              >
                <img
                  src={withBasePath("/uploads/campus/school-greenery.jpg")}
                  alt="St. Dominic's School Campus"
                  style={{
                    width: "100%",
                    height: "450px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "-20px",
                  left: "-20px",
                  width: "160px",
                  height: "160px",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "6px solid var(--white)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <img
                  src={withBasePath("/uploads/campus/about-students-2.jpg")}
                  alt="Students at St. Dominic's"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Patron & Crest */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "340px 1fr",
              gap: "48px",
              alignItems: "center",
              marginBottom: "64px",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "var(--bg-warm)",
                borderRadius: "20px",
                padding: "32px",
                textAlign: "center",
                boxShadow: "var(--shadow-md)",
                borderTop: "4px solid var(--accent-gold)",
              }}
            >
              <img
                src={withBasePath("/uploads/campus/st-dominic-patron.png")}
                alt="St. Dominic de Guzman"
                style={{
                  width: "220px",
                  height: "220px",
                  objectFit: "contain",
                  margin: "0 auto 16px",
                  display: "block",
                }}
              />
              <h3 style={{ fontSize: "20px", marginBottom: "6px" }}>
                St. Dominic de Guzman
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                Patron &amp; Guiding Model
              </p>
            </div>
            <div className="fade-in">
              <div
                className="section-label"
                style={{ justifyContent: "flex-start" }}
              >
                Our Patron
              </div>
              <h2 style={{ fontSize: "34px", marginBottom: "16px" }}>
                St. Dominic de Guzman
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "14px",
                }}
              >
                Born in 12th-century Spain, St. Dominic de Guzman was the noble
                heir to the throne of Felix de Guzman. Surrounded by wealth and
                privilege, he chose a life of service over luxury, moved by a
                deep spirit of faith and ardent love for humanity.
              </p>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "14px",
                }}
              >
                Inspired by the Gospel, St. Dominic founded the{" "}
                <strong>Order of Preachers (Dominicans)</strong> and dedicated
                his life to spreading the Word of God, uplifting the poor,
                caring for the sick, and bringing hope to the downtrodden.
              </p>
              <p style={{ fontSize: "16px", lineHeight: 1.8 }}>
                At St. Dominic&apos;s School, his life of humility, purity,
                sacrifice, truth, and compassion guides our mission of forming
                young minds that are intellectually strong, morally upright, and
                socially responsible.
              </p>
            </div>
          </div>

          <div
            className="fade-in"
            style={{
              background:
                "linear-gradient(135deg, var(--dark-green), var(--primary-green))",
              color: "var(--white)",
              borderRadius: "20px",
              padding: "40px",
              display: "grid",
              gridTemplateColumns: "160px 1fr",
              gap: "32px",
              alignItems: "center",
            }}
          >
            <img
              src={withBasePath("/logo.png")}
              alt="St. Dominic's School Crest"
              style={{
                width: "140px",
                height: "140px",
                borderRadius: "50%",
                background: "#fff",
                padding: "8px",
                border: "4px solid var(--accent-gold)",
                objectFit: "contain",
              }}
            />
            <div>
              <span
                style={{
                  color: "var(--accent-gold)",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                }}
              >
                The School Crest &amp; Motto
              </span>
              <h3
                style={{
                  color: "var(--white)",
                  fontSize: "28px",
                  margin: "8px 0 12px",
                }}
              >
                &ldquo;VERITAS VOS LIBERABIT&rdquo; &mdash; Truth Will Liberate
                You
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                }}
              >
                The School Crest reflects the core values, vision, and mission
                of our institution. Together with our Latin motto{" "}
                <em>Veritas Vos Liberabit</em>, it inspires every student to
                pursue excellence in learning, character, and service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Our Foundation</div>
            <h2>Vision, Mission &amp; Values</h2>
            <p>
              The guiding principles that shape every aspect of life at St.
              Dominic&apos;s School.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "30px",
            }}
          >
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--accent-gold)" }}
            >
              <div className="card-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3>Our Vision</h3>
              <p>
                To nurture the students with the core values of our school
                &mdash; truthfulness, honesty, integrity, respect, tolerance,
                and equality &mdash; as accomplished individuals with a sense of
                fairness and justice to become responsible global citizens.
              </p>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--primary-green)" }}
            >
              <div className="card-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3>Our Mission</h3>
              <p>
                To discover the child by providing an innovative and
                value-added learning environment which optimises all-round
                development at different levels of life and empowers students to
                respond proactively to concerns and conflicts with confidence
                and courage.
              </p>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--accent-gold)" }}
            >
              <div className="card-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Our Core Values</h3>
              <p>
                Truthfulness, Honesty, Integrity, Respect, Tolerance, and
                Equality. These core values are woven into every lesson,
                activity, and interaction at St. Dominic&apos;s School.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Leadership &amp; Team</div>
            <h2>Our Management &amp; Faculty</h2>
            <p>
              Dedicated leaders guiding the school with wisdom, vision, and
              commitment.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "30px",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "var(--shadow-md)",
                textAlign: "center",
                border: "1px solid #f0f0f0",
              }}
            >
              <div style={{ height: "280px", overflow: "hidden" }}>
                <img
                  src={withBasePath(managerMessage.image)}
                  alt={managerMessage.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                    display: "block",
                  }}
                />
              </div>
              <div style={{ padding: "28px" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "4px" }}>
                  {managerMessage.name}
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  Manager &amp; Correspondent
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                    marginBottom: "18px",
                  }}
                >
                  Ensuring our campus remains a sanctuary of growth where
                  academic rigor is balanced with compassion.
                </p>
                <Link href="/about/manager" className="btn btn-outline">
                  Read Message
                </Link>
              </div>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "var(--shadow-md)",
                textAlign: "center",
                border: "1px solid #f0f0f0",
              }}
            >
              <div style={{ height: "280px", overflow: "hidden" }}>
                <img
                  src={withBasePath(principalMessage.image)}
                  alt={principalMessage.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                    display: "block",
                  }}
                />
              </div>
              <div style={{ padding: "28px" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "4px" }}>
                  {principalMessage.name}
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  Principal
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                    marginBottom: "18px",
                  }}
                >
                  Leading our academic community so every child walks in with
                  hope and walks out with pride.
                </p>
                <Link href="/about/principal" className="btn btn-outline">
                  Read Message
                </Link>
              </div>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "var(--shadow-md)",
                textAlign: "center",
                border: "1px solid #f0f0f0",
              }}
            >
              <div style={{ height: "280px", overflow: "hidden" }}>
                <img
                  src={withBasePath("/uploads/faculty/staff-group.jpeg")}
                  alt="Faculty and Staff"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div style={{ padding: "28px" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "4px" }}>
                  {chairmanMessage.role} &amp; Faculty
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  50+ Educators &amp; Staff
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                    marginBottom: "18px",
                  }}
                >
                  Meet our Chairman&apos;s message, teaching faculty, and
                  statutory CBSE disclosures.
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    justifyContent: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <Link href="/about/chairman" className="btn btn-outline">
                    Chairman
                  </Link>
                  <Link href="/faculty" className="btn btn-primary">
                    View Faculty
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
