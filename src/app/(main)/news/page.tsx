import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "News & Events | St. Dominic's School CBSE - Mariashram",
};

export default function NewsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>News &amp; Events</h1>
          <p>
            Stay updated with the latest happenings, achievements, and
            celebrations at St. Dominic&apos;s.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <span>News &amp; Events</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Latest Updates</div>
            <h2>Recent News</h2>
            <p>
              Important announcements and milestones from our school community.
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
              className="fade-in news-card"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--accent-gold)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  textAlign: "center",
                  minWidth: "80px",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 700,
                    lineHeight: 1,
                    display: "block",
                  }}
                >
                  31
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    opacity: 0.9,
                  }}
                >
                  Mar 2026
                </span>
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      background: "var(--accent-gold-light)",
                      color: "var(--dark-green)",
                      padding: "4px 12px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    NEW
                  </span>
                  <h3 style={{ fontSize: "20px" }}>
                    Grand Opening: PowerPlay Summer Camp 2026
                  </h3>
                </div>
                <p
                  style={{
                    fontSize: "15px",
                    color: "var(--text-body)",
                    lineHeight: 1.7,
                  }}
                >
                  We are thrilled to announce the grand opening of our annual
                  PowerPlay Summer Camp for 2026. The camp features exciting
                  activities including sports coaching, arts &amp; crafts
                  workshops, adventure trails, and STEM learning programs.
                  Registrations are now open for all students from Grades 1 to
                  10.
                </p>
              </div>
            </div>
            <div
              className="fade-in news-card"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--primary-green)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  textAlign: "center",
                  minWidth: "80px",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 700,
                    lineHeight: 1,
                    display: "block",
                  }}
                >
                  31
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    opacity: 0.9,
                  }}
                >
                  Mar 2026
                </span>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>
                  Indoor Kids Play Zone &amp; Math&apos;s Park Unveiled
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "var(--text-body)",
                    lineHeight: 1.7,
                  }}
                >
                  St. Dominic&apos;s proudly unveils two new facilities — a
                  state-of-the-art Indoor Kids Play Zone for our youngest
                  learners and an interactive Math&apos;s Park that makes
                  mathematics fun and tangible. These additions reinforce our
                  commitment to experiential learning and child-friendly
                  infrastructure.
                </p>
              </div>
            </div>
            <div
              className="fade-in news-card"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--primary-green)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  textAlign: "center",
                  minWidth: "80px",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 700,
                    lineHeight: 1,
                    display: "block",
                  }}
                >
                  07
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    opacity: 0.9,
                  }}
                >
                  Mar 2026
                </span>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>
                  Pre-Primary Graduation Day &amp; Grandparents Day 2K26
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "var(--text-body)",
                    lineHeight: 1.7,
                  }}
                >
                  A heartwarming celebration where our little graduates donned
                  their caps and gowns, and grandparents were honored with
                  special performances by the children. The event highlighted
                  the strong bond between generations and the school&apos;s
                  family-oriented culture.
                </p>
              </div>
            </div>
            <div
              className="fade-in news-card"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--primary-green)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  textAlign: "center",
                  minWidth: "80px",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 700,
                    lineHeight: 1,
                    display: "block",
                  }}
                >
                  14
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    opacity: 0.9,
                  }}
                >
                  Feb 2026
                </span>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>
                  Website Launch: A Leap into Digital Innovation
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "var(--text-body)",
                    lineHeight: 1.7,
                  }}
                >
                  St. Dominic&apos;s School officially launched its new digital
                  platform, marking a significant step toward modern
                  communication with parents, students, and the broader
                  community. The website features online admissions, event
                  updates, and a parent portal.
                </p>
              </div>
            </div>
            <div
              className="fade-in news-card"
              style={{
                background: "var(--white)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
                boxShadow: "var(--shadow-md)",
                borderLeft: "4px solid var(--primary-green)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  textAlign: "center",
                  minWidth: "80px",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 700,
                    lineHeight: 1,
                    display: "block",
                  }}
                >
                  13
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    opacity: 0.9,
                  }}
                >
                  Feb 2026
                </span>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>
                  Farewell: A Heartfelt Tribute to the Class of 2026
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "var(--text-body)",
                    lineHeight: 1.7,
                  }}
                >
                  An emotional farewell ceremony was held for our outgoing Grade
                  12 students. The event featured speeches, cultural
                  performances, and the traditional lamp-lighting ceremony. We
                  wish our graduates success in all their future endeavors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Mark Your Calendar</div>
            <h2>Upcoming Events</h2>
            <p>Exciting events and activities planned for the coming months.</p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            <div
              className="card fade-in"
              style={{
                textAlign: "center",
                borderTop: "4px solid var(--accent-gold)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "20px",
                  margin: "-32px -32px 20px -32px",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <span
                  style={{
                    fontSize: "36px",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  15
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  June 2026
                </span>
              </div>
              <h3>School Reopening Ceremony</h3>
              <p style={{ marginBottom: "16px" }}>
                Welcome back students for the new academic year 2026-27 with a
                grand opening ceremony and cultural program.
              </p>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--accent-gold-light)",
                  color: "var(--dark-green)",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                UPCOMING
              </span>
            </div>
            <div
              className="card fade-in"
              style={{
                textAlign: "center",
                borderTop: "4px solid var(--primary-green)",
              }}
            >
              <div
                style={{
                  background: "var(--dark-green)",
                  color: "var(--white)",
                  padding: "20px",
                  margin: "-32px -32px 20px -32px",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <span
                  style={{
                    fontSize: "36px",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  22
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  June 2026
                </span>
              </div>
              <h3>Parent-Teacher Meeting</h3>
              <p style={{ marginBottom: "16px" }}>
                First PTM of the academic year for all classes. Parents are
                encouraged to discuss their child&apos;s progress with teachers.
              </p>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--light-green)",
                  color: "var(--primary-green)",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                SCHEDULED
              </span>
            </div>
            <div
              className="card fade-in"
              style={{
                textAlign: "center",
                borderTop: "4px solid var(--accent-gold)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "20px",
                  margin: "-32px -32px 20px -32px",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <span
                  style={{
                    fontSize: "36px",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  05
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  July 2026
                </span>
              </div>
              <h3>Inter-House Sports Competition</h3>
              <p style={{ marginBottom: "16px" }}>
                Annual sports meet featuring track and field events, team
                sports, and athletic competitions between houses.
              </p>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--accent-gold-light)",
                  color: "var(--dark-green)",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                UPCOMING
              </span>
            </div>
            <div
              className="card fade-in"
              style={{
                textAlign: "center",
                borderTop: "4px solid var(--primary-green)",
              }}
            >
              <div
                style={{
                  background: "var(--dark-green)",
                  color: "var(--white)",
                  padding: "20px",
                  margin: "-32px -32px 20px -32px",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <span
                  style={{
                    fontSize: "36px",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  15
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  Aug 2026
                </span>
              </div>
              <h3>Independence Day Celebration</h3>
              <p style={{ marginBottom: "16px" }}>
                Patriotic cultural program, flag hoisting ceremony, and
                inter-house competitions to celebrate India&apos;s independence.
              </p>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--light-green)",
                  color: "var(--primary-green)",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                SCHEDULED
              </span>
            </div>
            <div
              className="card fade-in"
              style={{
                textAlign: "center",
                borderTop: "4px solid var(--accent-gold)",
              }}
            >
              <div
                style={{
                  background: "var(--primary-green)",
                  color: "var(--white)",
                  padding: "20px",
                  margin: "-32px -32px 20px -32px",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <span
                  style={{
                    fontSize: "36px",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  05
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  Sep 2026
                </span>
              </div>
              <h3>Teachers&apos; Day Celebration</h3>
              <p style={{ marginBottom: "16px" }}>
                Students express gratitude to their mentors through
                performances, speeches, and heartfelt tributes on Teachers&apos;
                Day.
              </p>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--accent-gold-light)",
                  color: "var(--dark-green)",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                UPCOMING
              </span>
            </div>
            <div
              className="card fade-in"
              style={{
                textAlign: "center",
                borderTop: "4px solid var(--primary-green)",
              }}
            >
              <div
                style={{
                  background: "var(--dark-green)",
                  color: "var(--white)",
                  padding: "20px",
                  margin: "-32px -32px 20px -32px",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <span
                  style={{
                    fontSize: "36px",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  15
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  Nov 2026
                </span>
              </div>
              <h3>Annual Day &amp; Prize Distribution</h3>
              <p style={{ marginBottom: "16px" }}>
                The grandest event of the year celebrating academic and
                co-curricular achievements with cultural performances.
              </p>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--light-green)",
                  color: "var(--primary-green)",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                SCHEDULED
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
