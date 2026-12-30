import type { Metadata } from "next";
import Link from "next/link";
import NewsFilterList from "@/components/NewsFilterList";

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
              Click any story to read full event details, or filter by category.
            </p>
          </div>
          <NewsFilterList />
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
          <div className="grid-3">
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
