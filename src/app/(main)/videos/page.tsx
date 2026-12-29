import type { Metadata } from "next";
import Link from "next/link";
import { schoolInfo, schoolVideos } from "@/data/schoolContent";

export const metadata: Metadata = {
  title: "Videos | St. Dominic's School CBSE - Mariashram",
};

export default function VideosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>School Videos</h1>
          <p>
            Watch highlights of celebrations, campus life, student talents, and
            school events.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Videos</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">YouTube Gallery</div>
            <h2>Moments in Motion</h2>
            <p>
              Featured videos from the official St. Dominic&apos;s School CBSE
              Bantwal YouTube channel.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "28px",
            }}
          >
            {schoolVideos.map((video) => (
              <div
                key={video.id}
                className="card fade-in"
                style={{ padding: "0", overflow: "hidden" }}
              >
                <div
                  style={{
                    position: "relative",
                    paddingBottom: "56.25%",
                    height: 0,
                    background: "#000",
                  }}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: "none",
                    }}
                  />
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <h3 style={{ fontSize: "19px" }}>{video.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <a
              href={schoolInfo.social.youtube}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <i className="fab fa-youtube"></i> Visit Our YouTube Channel
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
