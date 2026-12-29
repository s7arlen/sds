import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Testimonials | St. Dominic's School CBSE - Mariashram",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Testimonials</h1>
          <p>
            Voices from our students, parents, and alumni who carry the
            Dominic&apos;s spirit.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Testimonials</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Student Voices</div>
            <h2>What Our Students Say</h2>
            <p>
              Alumni who grew under the guidance and inspiration of St.
              Dominic&apos;s.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "30px",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  fontSize: "60px",
                  color: "var(--accent-gold)",
                  opacity: 0.2,
                  lineHeight: 1,
                  position: "absolute",
                  top: "20px",
                  left: "24px",
                }}
              >
                <i className="fas fa-quote-left"></i>
              </div>
              <p
                style={{
                  fontSize: "17px",
                  lineHeight: 1.8,
                  color: "var(--text-body)",
                  fontStyle: "italic",
                  marginBottom: "28px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                St. Dominic&apos;s School has truly been my second home, where I
                learned lessons that went far beyond textbooks. My teachers
                inspired me to believe in myself and strive for higher goals. I
                actively participated in competitions and school programs with
                great enthusiasm, and I proudly carry my school&apos;s values
                with me wherever I go.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background:
                      "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent-gold)",
                    fontWeight: 700,
                    fontSize: "20px",
                    border: "3px solid var(--accent-gold)",
                  }}
                >
                  AS
                </div>
                <div>
                  <h4 style={{ fontSize: "18px", marginBottom: "2px" }}>
                    Ananya S
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Batch of 2021-22
                  </p>
                </div>
              </div>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  fontSize: "60px",
                  color: "var(--accent-gold)",
                  opacity: 0.2,
                  lineHeight: 1,
                  position: "absolute",
                  top: "20px",
                  left: "24px",
                }}
              >
                <i className="fas fa-quote-left"></i>
              </div>
              <p
                style={{
                  fontSize: "17px",
                  lineHeight: 1.8,
                  color: "var(--text-body)",
                  fontStyle: "italic",
                  marginBottom: "28px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                The discipline and values instilled at St. Dominic&apos;s shaped
                not just my academic journey but my entire personality. The
                teachers went above and beyond to ensure every student
                understood concepts deeply. I am grateful for the foundation
                this school gave me.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background:
                      "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent-gold)",
                    fontWeight: 700,
                    fontSize: "20px",
                    border: "3px solid var(--accent-gold)",
                  }}
                >
                  RK
                </div>
                <div>
                  <h4 style={{ fontSize: "18px", marginBottom: "2px" }}>
                    Rohan K
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Batch of 2020-21
                  </p>
                </div>
              </div>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  fontSize: "60px",
                  color: "var(--accent-gold)",
                  opacity: 0.2,
                  lineHeight: 1,
                  position: "absolute",
                  top: "20px",
                  left: "24px",
                }}
              >
                <i className="fas fa-quote-left"></i>
              </div>
              <p
                style={{
                  fontSize: "17px",
                  lineHeight: 1.8,
                  color: "var(--text-body)",
                  fontStyle: "italic",
                  marginBottom: "28px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                From the sports ground to the science lab, every experience at
                St. Dominic&apos;s was memorable. The school gave me the
                confidence to pursue engineering and the moral compass to stay
                grounded. Thank you to all my teachers who believed in me.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background:
                      "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent-gold)",
                    fontWeight: 700,
                    fontSize: "20px",
                    border: "3px solid var(--accent-gold)",
                  }}
                >
                  MP
                </div>
                <div>
                  <h4 style={{ fontSize: "18px", marginBottom: "2px" }}>
                    Manoj P
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Batch of 2019-20
                  </p>
                </div>
              </div>
            </div>
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "var(--shadow-md)",
                position: "relative",
              }}
            >
              <div
                style={{
                  fontSize: "60px",
                  color: "var(--accent-gold)",
                  opacity: 0.2,
                  lineHeight: 1,
                  position: "absolute",
                  top: "20px",
                  left: "24px",
                }}
              >
                <i className="fas fa-quote-left"></i>
              </div>
              <p
                style={{
                  fontSize: "17px",
                  lineHeight: 1.8,
                  color: "var(--text-body)",
                  fontStyle: "italic",
                  marginBottom: "28px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                St. Dominic&apos;s is not just a school — it&apos;s a family.
                The values of compassion, honesty, and hard work that I learned
                here continue to guide me in medical school. I will always be
                proud to be a Dominic&apos;s student.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background:
                      "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent-gold)",
                    fontWeight: 700,
                    fontSize: "20px",
                    border: "3px solid var(--accent-gold)",
                  }}
                >
                  SF
                </div>
                <div>
                  <h4 style={{ fontSize: "18px", marginBottom: "2px" }}>
                    Sarah F
                  </h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                    Batch of 2018-19
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Parent Feedback</div>
            <h2>What Parents Say</h2>
            <p>
              Parents trust us with their most precious gift — their children.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            <div className="card fade-in" style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "40px",
                  color: "var(--accent-gold)",
                  opacity: 0.3,
                  marginBottom: "16px",
                }}
              >
                <i className="fas fa-quote-left"></i>
              </div>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.7,
                  color: "var(--text-body)",
                  fontStyle: "italic",
                  marginBottom: "20px",
                }}
              >
                As parents, we couldn&apos;t have asked for a better school. The
                teachers are incredibly caring, the facilities are excellent,
                and our child has grown tremendously in confidence and
                knowledge.
              </p>
              <h4 style={{ fontSize: "16px" }}>Mr. &amp; Mrs. Fernandes</h4>
              <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                Parents of Grade 5 Student
              </p>
            </div>
            <div className="card fade-in" style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "40px",
                  color: "var(--accent-gold)",
                  opacity: 0.3,
                  marginBottom: "16px",
                }}
              >
                <i className="fas fa-quote-left"></i>
              </div>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.7,
                  color: "var(--text-body)",
                  fontStyle: "italic",
                  marginBottom: "20px",
                }}
              >
                The value-based education at St. Dominic&apos;s is what sets it
                apart. Our children learn not just academics but also respect,
                kindness, and responsibility. We are proud to be part of this
                community.
              </p>
              <h4 style={{ fontSize: "16px" }}>Mr. &amp; Mrs. Pinto</h4>
              <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                Parents of Grade 8 Student
              </p>
            </div>
            <div className="card fade-in" style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "40px",
                  color: "var(--accent-gold)",
                  opacity: 0.3,
                  marginBottom: "16px",
                }}
              >
                <i className="fas fa-quote-left"></i>
              </div>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.7,
                  color: "var(--text-body)",
                  fontStyle: "italic",
                  marginBottom: "20px",
                }}
              >
                The communication from the school is excellent. Regular updates,
                parent-teacher meetings, and the parent portal keep us fully
                involved in our child&apos;s education. Highly recommended!
              </p>
              <h4 style={{ fontSize: "16px" }}>Mr. &amp; Mrs. D&apos;Souza</h4>
              <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                Parents of Grade 3 Student
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
