import type { Metadata } from "next";
import Link from "next/link";
import { alumniTestimonials, parentTestimonials } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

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
            St. Dominic&apos;s spirit.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Testimonials</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Our Happy Students</div>
            <h2>What Our Alumni Say</h2>
            <p>
              Our students thrive in a supportive and engaging learning
              environment where curiosity is encouraged and confidence is built
              every day.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "30px",
            }}
          >
            {alumniTestimonials.map((item) => (
              <div
                key={item.name}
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
                    fontSize: "16px",
                    lineHeight: 1.8,
                    color: "var(--text-body)",
                    fontStyle: "italic",
                    marginBottom: "28px",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {item.quote}
                </p>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <img
                    src={withBasePath(item.image)}
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "3px solid var(--accent-gold)",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <h4 style={{ fontSize: "18px", marginBottom: "2px" }}>
                      {item.name}
                    </h4>
                    <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Our Happy Parents</div>
            <h2>What Parents Say</h2>
            <p>
              Parents trust our school for its nurturing atmosphere, strong
              values, and dedication to each child&apos;s success.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            {parentTestimonials.map((item) => (
              <div
                key={item.name}
                className="card fade-in"
                style={{ textAlign: "center" }}
              >
                <img
                  src={withBasePath(item.image)}
                  alt={item.name}
                  style={{
                    width: "76px",
                    height: "76px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "3px solid var(--accent-gold)",
                    margin: "0 auto 16px",
                    display: "block",
                  }}
                />
                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: 1.7,
                    color: "var(--text-body)",
                    fontStyle: "italic",
                    marginBottom: "20px",
                  }}
                >
                  {item.quote}
                </p>
                <h4 style={{ fontSize: "16px" }}>{item.name}</h4>
                <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
                  {item.role}
                </p>
              </div>
            ))}
          </div>

          <div
            className="fade-in"
            style={{
              marginTop: "56px",
              background: "var(--bg-warm)",
              borderRadius: "20px",
              padding: "40px",
              textAlign: "center",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <h3 style={{ fontSize: "26px", marginBottom: "10px" }}>
              We Love to Hear From You
            </h3>
            <p
              style={{
                color: "var(--text-light)",
                maxWidth: "560px",
                margin: "0 auto 24px",
              }}
            >
              Share your feedback and testimonials with us and help us continue
              to grow.
            </p>
            <Link href="/contact" className="btn btn-primary">
              <i className="fas fa-pen"></i> Write to Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
