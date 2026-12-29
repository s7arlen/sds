import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery | St. Dominic's School CBSE - Mariashram",
};

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80",
    tall: false,
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Photo Gallery</h1>
          <p>
            Capturing moments of learning, celebration, and growth at St.
            Dominic&apos;s.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Gallery</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              marginBottom: "40px",
              flexWrap: "wrap",
            }}
            className="fade-in"
          >
            <button
              className="btn btn-primary"
              style={{ padding: "10px 24px", fontSize: "14px" }}
            >
              All
            </button>
            <button
              className="btn btn-outline"
              style={{ padding: "10px 24px", fontSize: "14px" }}
            >
              Campus
            </button>
            <button
              className="btn btn-outline"
              style={{ padding: "10px 24px", fontSize: "14px" }}
            >
              Events
            </button>
            <button
              className="btn btn-outline"
              style={{ padding: "10px 24px", fontSize: "14px" }}
            >
              Sports
            </button>
            <button
              className="btn btn-outline"
              style={{ padding: "10px 24px", fontSize: "14px" }}
            >
              Activities
            </button>
            <button
              className="btn btn-outline"
              style={{ padding: "10px 24px", fontSize: "14px" }}
            >
              Achievements
            </button>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "16px",
            }}
          >
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className="fade-in gallery-item"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  ...(item.tall ? { gridRow: "span 2" } : {}),
                }}
              >
                <img
                  src={item.src}
                  alt=""
                  style={
                    item.tall
                      ? {
                          width: "100%",
                          height: "100%",
                          minHeight: "416px",
                          objectFit: "cover",
                          display: "block",
                        }
                      : {
                          width: "100%",
                          height: "200px",
                          objectFit: "cover",
                          display: "block",
                        }
                  }
                />
                <div
                  className="overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(15,61,38,0.7)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <i
                    className="fas fa-search-plus"
                    style={{ color: "var(--accent-gold)", fontSize: "24px" }}
                  ></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
