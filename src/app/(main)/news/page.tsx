import type { Metadata } from "next";
import Link from "next/link";
import { recentNewsItems } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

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
            <h2>Recent News &amp; School Programmes</h2>
            <p>
              Important announcements, awareness sessions, and celebrations from
              our school community.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              maxWidth: "960px",
              margin: "0 auto",
            }}
          >
            {recentNewsItems.map((item) => (
              <div
                key={item.title}
                className="fade-in news-card"
                style={{
                  background: "var(--white)",
                  borderRadius: "16px",
                  padding: "24px",
                  display: "flex",
                  gap: "24px",
                  alignItems: "center",
                  boxShadow: "var(--shadow-md)",
                  borderLeft: `4px solid ${
                    item.isNew ? "var(--accent-gold)" : "var(--primary-green)"
                  }`,
                }}
              >
                <div
                  style={{
                    width: "160px",
                    height: "120px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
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
                <div
                  style={{
                    background: "var(--primary-green)",
                    color: "var(--white)",
                    padding: "14px 18px",
                    borderRadius: "12px",
                    textAlign: "center",
                    minWidth: "84px",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: "26px",
                      fontWeight: 700,
                      lineHeight: 1,
                      display: "block",
                    }}
                  >
                    {item.day}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      opacity: 0.9,
                    }}
                  >
                    {item.monthYear}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "8px",
                      flexWrap: "wrap",
                    }}
                  >
                    {item.isNew && (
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
                    )}
                    <h3 style={{ fontSize: "20px" }}>{item.title}</h3>
                  </div>
                  <p
                    style={{
                      fontSize: "15px",
                      color: "var(--text-body)",
                      lineHeight: 1.7,
                    }}
                  >
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Mark Your Calendar</div>
            <h2>Annual Events &amp; Calendar</h2>
            <p>
              Key milestones and celebrations across our academic year. You can
              also download the official 2026-27 School Calendar.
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
                  26
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  January
                </span>
              </div>
              <h3>Republic Day Celebration</h3>
              <p style={{ marginBottom: "16px" }}>
                Celebrating the spirit of democracy with flag hoisting, march
                past, and patriotic cultural presentations.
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
                  08
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  August
                </span>
              </div>
              <h3>Feast of St. Dominic &amp; Manager&apos;s Day</h3>
              <p style={{ marginBottom: "16px" }}>
                Honouring our patron St. Dominic de Guzman and celebrating
                Manager&apos;s Day with gratitude and fellowship.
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
                ANNUAL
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
                  2026-27
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  Calendar
                </span>
              </div>
              <h3>Full Academic Calendar</h3>
              <p style={{ marginBottom: "16px" }}>
                View all scheduled exams, holidays, PTA interfaces, and
                celebrations for 2026-27.
              </p>
              <Link
                href="/mandatory-details/school-calendar-2026-27"
                className="btn btn-outline"
              >
                View Calendar PDF
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
