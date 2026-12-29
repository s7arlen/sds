import type { Metadata } from "next";
import Link from "next/link";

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
                Our Story
              </div>
              <h2 style={{ fontSize: "38px", marginBottom: "20px" }}>
                Rooted in Faith, Committed to Excellence
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "16px",
                }}
              >
                St. Dominic&apos;s School was established under the patronage of
                St. Dominic de Guzman, the founder of the Order of Preachers
                (Dominicans). Managed by the Dominican Fathers, the school has
                grown from a modest beginning into one of the most respected
                CBSE-affiliated institutions in the Bantwal region.
              </p>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "16px",
                }}
              >
                Our mission is to provide quality education that nurtures not
                just academic excellence, but also moral integrity, spiritual
                growth, and social responsibility. We believe every child is a
                unique gift, and our role is to help them discover and develop
                their potential.
              </p>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "24px",
                }}
              >
                As a minority-run Catholic institution, we primarily serve
                Catholic students while warmly welcoming children of all
                communities, castes, and creeds in the spirit of inclusiveness
                and harmony.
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
                    25+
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
                    2000+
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
                    100+
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                    Faculty Members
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
                    Classrooms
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
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80"
                  alt="School Building"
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
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80"
                  alt="Classroom"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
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
                To be a center of excellence in education that forms young minds
                into responsible, compassionate, and spiritually grounded leaders
                who serve God and humanity with integrity and purpose.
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
                To provide a holistic education that blends academic rigor with
                moral values, creative expression, physical fitness, and social
                awareness — empowering every student to reach their full
                potential.
              </p>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--accent-gold)" }}
            >
              <div className="card-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Our Values</h3>
              <p>
                Faith, Integrity, Compassion, Excellence, Discipline, and
                Service. These core values are woven into every lesson,
                activity, and interaction at St. Dominic&apos;s School.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Leadership</div>
            <h2>Our Management</h2>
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
                transition: "all 0.3s",
              }}
            >
              <div
                style={{
                  height: "280px",
                  background:
                    "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "120px",
                    height: "120px",
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "4px solid var(--accent-gold)",
                  }}
                >
                  <i
                    className="fas fa-user"
                    style={{ fontSize: "48px", color: "var(--accent-gold)" }}
                  ></i>
                </div>
              </div>
              <div style={{ padding: "28px" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "4px" }}>
                  Rev. Fr. Principal
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  Principal &amp; Administrator
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Leading the school with a vision for academic excellence and
                  spiritual formation under the guidance of the Dominican
                  Fathers.
                </p>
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
                transition: "all 0.3s",
              }}
            >
              <div
                style={{
                  height: "280px",
                  background: "linear-gradient(135deg, var(--dark-green), #0a2a1a)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "120px",
                    height: "120px",
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "4px solid var(--accent-gold)",
                  }}
                >
                  <i
                    className="fas fa-user"
                    style={{ fontSize: "48px", color: "var(--accent-gold)" }}
                  ></i>
                </div>
              </div>
              <div style={{ padding: "28px" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "4px" }}>
                  Rev. Fr. Manager
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  Correspondent
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Overseeing the school&apos;s administration and ensuring
                  alignment with the educational vision of the Dominican Order.
                </p>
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
                transition: "all 0.3s",
              }}
            >
              <div
                style={{
                  height: "280px",
                  background:
                    "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "120px",
                    height: "120px",
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "4px solid var(--accent-gold)",
                  }}
                >
                  <i
                    className="fas fa-user"
                    style={{ fontSize: "48px", color: "var(--accent-gold)" }}
                  ></i>
                </div>
              </div>
              <div style={{ padding: "28px" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "4px" }}>
                  Headmistress
                </h3>
                <p
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  Academic Coordinator
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Driving academic standards, curriculum implementation, and
                  faculty development across all grade levels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Our Strengths</div>
            <h2>Why Parents Choose St. Dominic&apos;s</h2>
            <p>
              We don&apos;t just teach subjects — we shape character,
              confidence, and competence.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "24px",
            }}
          >
            <div
              className="card fade-in"
              style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
            >
              <div className="card-icon" style={{ minWidth: "56px" }}>
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div>
                <h3>Academic Excellence</h3>
                <p>
                  Consistently high CBSE board results with a focus on
                  conceptual understanding, critical thinking, and
                  application-based learning.
                </p>
              </div>
            </div>
            <div
              className="card fade-in"
              style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
            >
              <div className="card-icon" style={{ minWidth: "56px" }}>
                <i className="fas fa-praying-hands"></i>
              </div>
              <div>
                <h3>Value-Based Education</h3>
                <p>
                  Moral instruction, prayer sessions, and community service
                  programs that instill compassion, honesty, and respect in
                  every child.
                </p>
              </div>
            </div>
            <div
              className="card fade-in"
              style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
            >
              <div className="card-icon" style={{ minWidth: "56px" }}>
                <i className="fas fa-users"></i>
              </div>
              <div>
                <h3>Individual Attention</h3>
                <p>
                  Optimal student-teacher ratios ensure every child receives
                  personalized guidance, mentoring, and support for their unique
                  needs.
                </p>
              </div>
            </div>
            <div
              className="card fade-in"
              style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
            >
              <div className="card-icon" style={{ minWidth: "56px" }}>
                <i className="fas fa-globe"></i>
              </div>
              <div>
                <h3>Global Perspective</h3>
                <p>
                  Inter-school competitions, cultural exchanges, and modern
                  pedagogy that prepare students for a connected, multicultural
                  world.
                </p>
              </div>
            </div>
            <div
              className="card fade-in"
              style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
            >
              <div className="card-icon" style={{ minWidth: "56px" }}>
                <i className="fas fa-palette"></i>
              </div>
              <div>
                <h3>Co-Curricular Activities</h3>
                <p>
                  Extensive programs in music, dance, art, drama, debate, and
                  clubs that nurture creativity and build well-rounded
                  personalities.
                </p>
              </div>
            </div>
            <div
              className="card fade-in"
              style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
            >
              <div className="card-icon" style={{ minWidth: "56px" }}>
                <i className="fas fa-hand-holding-heart"></i>
              </div>
              <div>
                <h3>Safe &amp; Nurturing Environment</h3>
                <p>
                  Round-the-clock security, CCTV surveillance, safe transport,
                  and a caring atmosphere where every child feels at home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
