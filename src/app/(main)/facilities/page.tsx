import type { Metadata } from "next";
import Link from "next/link";
import { schoolFacilities } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Facilities | St. Dominic's School CBSE - Mariashram",
};

export default function FacilitiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Our Facilities</h1>
          <p>
            World-class infrastructure designed to inspire learning, creativity,
            and spiritual growth.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Facilities</span>
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--white)",
          padding: "40px 0",
          borderBottom: "1px solid #f0f0f0",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "24px",
              textAlign: "center",
            }}
          >
            <div className="fade-in">
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--primary-green)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                5k+
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Happy Students
              </p>
            </div>
            <div className="fade-in">
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--primary-green)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                17+
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Years of Experience
              </p>
            </div>
            <div className="fade-in">
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--primary-green)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                50+
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Professional Teachers
              </p>
            </div>
            <div className="fade-in">
              <h3
                style={{
                  fontSize: "34px",
                  color: "var(--primary-green)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                100+
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Admissions Every Year
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Campus Infrastructure</div>
            <h2>Explore Our Campus Facilities</h2>
            <p>
              Every corner of our campus is designed to support holistic student
              development.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            {schoolFacilities.map((facility) => (
              <div
                key={facility.title}
                className="fade-in"
                style={{
                  background: "var(--white)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-md)",
                  transition: "all 0.4s",
                }}
              >
                <div style={{ height: "220px", overflow: "hidden" }}>
                  <img
                    src={withBasePath(facility.image)}
                    alt={facility.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div style={{ padding: "24px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        background: "var(--light-green)",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--primary-green)",
                        flexShrink: 0,
                      }}
                    >
                      <i className={facility.icon}></i>
                    </div>
                    <h3 style={{ fontSize: "20px" }}>{facility.title}</h3>
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--text-light)",
                      lineHeight: 1.6,
                      marginBottom: "12px",
                    }}
                  >
                    {facility.summary}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--text-body)",
                      lineHeight: 1.6,
                      marginBottom: "12px",
                    }}
                  >
                    {facility.details}
                  </p>
                  <ul
                    style={{
                      paddingLeft: "18px",
                      fontSize: "13px",
                      color: "var(--primary-green)",
                      lineHeight: 1.7,
                    }}
                  >
                    {facility.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background:
            "linear-gradient(135deg, var(--primary-green), var(--dark-green))",
          padding: "60px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2
            style={{
              color: "var(--white)",
              fontSize: "32px",
              marginBottom: "12px",
            }}
          >
            Experience Our Campus in Person
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: "16px",
              marginBottom: "24px",
            }}
          >
            Schedule a campus tour and see our facilities firsthand.
          </p>
          <Link href="/contact" className="btn btn-white">
            Book a Campus Tour <i className="fas fa-calendar-check"></i>
          </Link>
        </div>
      </section>
    </>
  );
}
