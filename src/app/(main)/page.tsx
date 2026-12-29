import type { Metadata } from "next";
import Link from "next/link";
import { recentNewsItems } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Home | St. Dominic's School CBSE - Mariashram",
};

export default function HomePage() {
  const heroBg = withBasePath("/uploads/campus/school-greenery.jpg");

  return (
    <>
      {/* Hero Section */}
      <section
        className="page-hero"
        id="home"
        style={{
          position: "relative",
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          background: `linear-gradient(105deg, var(--dark-green) 0%, var(--dark-green) 45%, rgba(15,61,38,0.85) 45%, rgba(15,61,38,0.7) 100%), url('${heroBg}') center/cover`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "55%",
            height: "100%",
            background:
              "url('data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><circle cx=\\'50\\' cy=\\'50\\' r=\\'40\\' fill=\\'none\\' stroke=\\'%23C9A227\\' stroke-width=\\'0.5\\' opacity=\\'0.1\\'/><circle cx=\\'50\\' cy=\\'50\\' r=\\'30\\' fill=\\'none\\' stroke=\\'%23C9A227\\' stroke-width=\\'0.5\\' opacity=\\'0.1\\'/><circle cx=\\'50\\' cy=\\'50\\' r=\\'20\\' fill=\\'none\\' stroke=\\'%23C9A227\\' stroke-width=\\'0.5\\' opacity=\\'0.1\\'/></svg>')",
            backgroundSize: "200px",
            opacity: 0.3,
          }}
        ></div>
        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 2,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
        >
          <div style={{ color: "var(--white)", maxWidth: "600px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(201,162,39,0.15)",
                border: "1px solid rgba(201,162,39,0.3)",
                padding: "8px 16px",
                borderRadius: "50px",
                fontSize: "13px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#F5E6A3",
                marginBottom: "24px",
              }}
            >
              <i
                className="fas fa-award"
                style={{ color: "var(--accent-gold)" }}
              ></i>{" "}
              CBSE Affiliated · Unit of Dominic&apos;s Education Trust&reg;
            </div>
            <h1
              style={{
                fontSize: "52px",
                fontWeight: 700,
                color: "var(--white)",
                marginBottom: "20px",
                lineHeight: 1.1,
                fontFamily: "'Playfair Display',serif",
              }}
            >
              Where Learning{" "}
              <span style={{ color: "var(--accent-gold)" }}>Shapes</span>{" "}
              Futures
            </h1>
            <p
              style={{
                fontSize: "18px",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.85)",
                marginBottom: "32px",
                fontWeight: 300,
              }}
            >
              We nurture young minds with quality education, strong values, and
              life-ready skills to build confident, responsible citizens of
              tomorrow.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Link href="/admissions" className="btn btn-primary">
                <i className="fas fa-user-plus"></i> Apply for Admission
              </Link>
              <Link
                href="/about"
                className="btn"
                style={{
                  background: "transparent",
                  color: "var(--white)",
                  border: "2px solid rgba(255,255,255,0.3)",
                }}
              >
                <i className="fas fa-play-circle"></i> Explore Our Campus
              </Link>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: "24px",
                marginTop: "48px",
                paddingTop: "32px",
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "32px",
                    color: "var(--accent-gold)",
                    fontWeight: 700,
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  17+
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.7)",
                    margin: 0,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  Years of Experience
                </p>
              </div>
              <div>
                <h3
                  style={{
                    fontSize: "32px",
                    color: "var(--accent-gold)",
                    fontWeight: 700,
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  5k+
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.7)",
                    margin: 0,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  Happy Students
                </p>
              </div>
              <div>
                <h3
                  style={{
                    fontSize: "32px",
                    color: "var(--accent-gold)",
                    fontWeight: 700,
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  50+
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.7)",
                    margin: 0,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  Professional Teachers
                </p>
              </div>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                bottom: "-20px",
                left: "-20px",
                width: "150px",
                height: "150px",
                background: "var(--accent-gold)",
                borderRadius: "20px",
                zIndex: -1,
                opacity: 0.8,
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "100px",
                height: "100px",
                border: "3px solid var(--accent-gold)",
                borderRadius: "20px",
                zIndex: -1,
              }}
            ></div>
            <div
              style={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "var(--shadow-xl)",
              }}
            >
              <img
                src={withBasePath("/uploads/campus/school-entrance.jpg")}
                alt="St. Dominic's School Main Entrance"
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Announcement Bar */}
      <div
        style={{
          background: "linear-gradient(90deg, var(--accent-gold), #D4AF37)",
          padding: "16px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "url('data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 60 60\\'><path d=\\'M30 0L35 25L60 30L35 35L30 60L25 35L0 30L25 25Z\\' fill=\\'%23fff\\' opacity=\\'0.1\\'/></svg>')",
            backgroundSize: "40px",
          }}
        ></div>
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            position: "relative",
            zIndex: 1,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              background: "var(--dark-green)",
              color: "var(--accent-gold)",
              padding: "6px 14px",
              borderRadius: "4px",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Admissions Open
          </span>
          <span
            style={{
              color: "var(--dark-green)",
              fontWeight: 600,
              fontSize: "16px",
            }}
          >
            Academic Year 2026-27 — Enroll Your Child Today!
          </span>
          <Link
            href="/admissions"
            style={{
              background: "var(--dark-green)",
              color: "var(--accent-gold)",
              padding: "8px 20px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "14px",
              transition: "all 0.3s",
            }}
          >
            Apply Now <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Why Choose Us</div>
            <h2>Why Parents Choose Our School</h2>
            <p>
              We don&apos;t just teach subjects &mdash; we shape character,
              confidence, and competence for a brighter tomorrow.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "24px",
            }}
          >
            <div className="card fade-in" style={{ textAlign: "center" }}>
              <div className="card-icon" style={{ margin: "0 auto 20px" }}>
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h3>Experienced &amp; Caring Teachers</h3>
              <p>
                Our dedicated faculty guide every student with personal
                attention, strong subject knowledge, and genuine care for growth
                and discipline.
              </p>
            </div>
            <div className="card fade-in" style={{ textAlign: "center" }}>
              <div className="card-icon" style={{ margin: "0 auto 20px" }}>
                <i className="fas fa-laptop-code"></i>
              </div>
              <h3>Learning Beyond Classroom</h3>
              <p>
                We promote creative thinking, leadership, sports, arts, and life
                skills to build well-rounded individuals prepared for real life.
              </p>
            </div>
            <div className="card fade-in" style={{ textAlign: "center" }}>
              <div className="card-icon" style={{ margin: "0 auto 20px" }}>
                <i className="fas fa-running"></i>
              </div>
              <h3>Sports &amp; Activities</h3>
              <p>
                Extensive playground, indoor table tennis, school clubs, and
                inter-school events for holistic development.
              </p>
            </div>
            <div className="card fade-in" style={{ textAlign: "center" }}>
              <div className="card-icon" style={{ margin: "0 auto 20px" }}>
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Safe Environment</h3>
              <p>
                Discipline, healthy midday meals, secure bus transportation, and
                a caring campus where every child matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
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
                    height: "420px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "-20px",
                  right: "-20px",
                  width: "180px",
                  height: "180px",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "6px solid var(--white)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <img
                  src={withBasePath("/uploads/campus/about-students-1.jpg")}
                  alt="St. Dominic's Students"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
            <div className="fade-in">
              <div
                className="section-label"
                style={{ justifyContent: "flex-start" }}
              >
                Get To Know Us
              </div>
              <h2 style={{ fontSize: "38px", marginBottom: "20px" }}>
                A Legacy of Excellence in Education
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "20px",
                }}
              >
                St. Dominic&apos;s School, managed by the Dominican Fathers,
                carries a rich legacy of dedicated service in the field of
                education. Rooted in the noble vision of St. Dominic, the school
                is committed to nurturing young minds through quality education,
                moral values, and holistic development.
              </p>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "28px",
                }}
              >
                St. Dominic&apos;s School is a minority-run Catholic
                institution, primarily established to serve Catholic students,
                while warmly welcoming students of all communities without any
                distinction of caste, creed, or religion.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/about" className="btn btn-outline">
                  Read Our Full Story <i className="fas fa-arrow-right"></i>
                </Link>
                <Link href="/mandatory-details" className="btn btn-primary">
                  Mandatory Disclosure
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Preview */}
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
              <span style={{ background: "var(--accent-gold)" }}></span> Our
              Campus <span style={{ background: "var(--accent-gold)" }}></span>
            </div>
            <h2 style={{ color: "var(--white)" }}>World-Class Facilities</h2>
            <p style={{ color: "rgba(255,255,255,0.8)" }}>
              State-of-the-art infrastructure designed to inspire learning,
              creativity, and spiritual growth in every student.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                overflow: "hidden",
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "200px", overflow: "hidden" }}>
                <img
                  src={withBasePath("/uploads/facilities/computer-center.jpg")}
                  alt="Computer Center"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    color: "var(--white)",
                    fontSize: "20px",
                    marginBottom: "8px",
                  }}
                >
                  The Computer Center
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "14px",
                  }}
                >
                  Hands-on modern computer lab training students in coding
                  basics, digital literacy, and responsible technology use.
                </p>
              </div>
            </div>
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                overflow: "hidden",
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "200px", overflow: "hidden" }}>
                <img
                  src={withBasePath("/uploads/facilities/library.jpg")}
                  alt="School Library"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    color: "var(--white)",
                    fontSize: "20px",
                    marginBottom: "8px",
                  }}
                >
                  Library &amp; Reading Hall
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "14px",
                  }}
                >
                  Well-stocked library with textbooks, reference works,
                  storybooks, journals, and educational magazines.
                </p>
              </div>
            </div>
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                overflow: "hidden",
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "200px", overflow: "hidden" }}>
                <img
                  src={withBasePath("/uploads/facilities/sports-ground.jpg")}
                  alt="Sports & Playground"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    color: "var(--white)",
                    fontSize: "20px",
                    marginBottom: "8px",
                  }}
                >
                  Games &amp; Sports
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "14px",
                  }}
                >
                  Extensive playground for outdoor games and an indoor facility
                  for Table Tennis promoting teamwork and fitness.
                </p>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/facilities" className="btn btn-white">
              View All Facilities <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News Preview */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Latest Updates</div>
            <h2>Popular Events &amp; News</h2>
            <p>
              Highlights from recent celebrations, awareness programmes, and
              student achievements on campus.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            {recentNewsItems.slice(0, 3).map((item) => (
              <div
                key={item.title}
                className="card fade-in"
                style={{ padding: 0, overflow: "hidden" }}
              >
                <div style={{ height: "200px", overflow: "hidden" }}>
                  <img
                    src={withBasePath(item.image)}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div style={{ padding: "24px" }}>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--accent-gold)",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    {item.day} {item.monthYear}
                  </span>
                  <h3 style={{ fontSize: "19px", margin: "8px 0 10px" }}>
                    {item.title}
                  </h3>
                  <p>{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <Link href="/news" className="btn btn-outline">
              All News &amp; Events <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          background:
            "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
          padding: "80px 0",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-50%",
            left: "-50%",
            width: "200%",
            height: "200%",
            background:
              "url('data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><circle cx=\\'50\\' cy=\\'50\\' r=\\'40\\' fill=\\'none\\' stroke=\\'%23C9A227\\' stroke-width=\\'0.3\\' opacity=\\'0.1\\'/></svg>')",
            backgroundSize: "80px",
            animation: "rotate 60s linear infinite",
          }}
        ></div>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <h2
            style={{
              color: "var(--white)",
              fontSize: "40px",
              marginBottom: "16px",
            }}
          >
            Begin Your Child&apos;s Journey With Us
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: "18px",
              maxWidth: "600px",
              margin: "0 auto 32px",
            }}
          >
            Walk in with hope, walk out with pride. Admissions for the academic
            year 2026-27 are now open.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <Link href="/admissions" className="btn btn-white">
              <i className="fas fa-file-alt"></i> Admission Rules &amp; Form
            </Link>
            <Link href="/contact" className="btn btn-primary">
              <i className="fas fa-phone"></i> Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
