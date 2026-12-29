import type { Metadata } from "next";
import Link from "next/link";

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
            and growth.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Facilities</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Campus Infrastructure</div>
            <h2>Explore Our World-Class Facilities</h2>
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
            <div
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
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-chalkboard"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Smart Classrooms</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Digital-enabled classrooms equipped with interactive smart
                  boards, projectors, and audio-visual systems for an immersive
                  learning experience.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-flask"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Science Laboratories</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Well-furnished and upgraded Physics, Chemistry, and Biology
                  labs with modern equipment for hands-on experimentation and
                  practical learning.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-laptop"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Computer Lab</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  State-of-the-art computer laboratory with high-speed internet,
                  latest software, and individual workstations for every
                  student.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-book"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>
                    Library &amp; Reading Room
                  </h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  A vast collection of books, journals, encyclopedias, and
                  digital resources in a quiet, comfortable reading environment.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-running"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Sports Facilities</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Spacious playground for cricket, football, basketball court,
                  volleyball court, and indoor games room for year-round
                  activities.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-shapes"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Indoor Kids Play Zone</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Safe and well-arranged play park for kindergarten children
                  with age-appropriate equipment and a dedicated Math&apos;s
                  Park.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-bus"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Safe Transport</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  GPS-enabled school buses covering major routes with trained
                  drivers and attendants ensuring safe commute for all students.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-utensils"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Healthy Midday Meals</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  Nutritious and hygienic midday meals prepared in a modern
                  kitchen facility, ensuring balanced nutrition for growing
                  children.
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
                transition: "all 0.4s",
              }}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?w=600&q=80"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
                    }}
                  >
                    <i className="fas fa-theater-masks"></i>
                  </div>
                  <h3 style={{ fontSize: "20px" }}>Auditorium &amp; AV Room</h3>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-light)",
                    lineHeight: 1.6,
                  }}
                >
                  A spacious auditorium for school events, assemblies, and
                  cultural programs with professional sound and lighting
                  systems.
                </p>
              </div>
            </div>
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
