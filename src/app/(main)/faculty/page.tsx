import type { Metadata } from "next";
import Link from "next/link";
import FacultyDirectory from "@/components/FacultyDirectory";
import { withBasePath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Faculty | St. Dominic's School CBSE - Mariashram",
};

export default function FacultyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Our Faculty &amp; Staff</h1>
          <p>
            The creative force that shapes our future — dedicated educators and
            support staff guiding every learner.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <Link href="/about">About Us</Link> <span>/</span>{" "}
            <span>Faculty</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Our Team</div>
            <h2>
              The Creative Force That Shapes Our Future &ndash; Our Teachers
            </h2>
            <p>
              The visionaries who inspire minds, spark creativity, and lead
              students toward excellence &mdash; our teachers make learning
              meaningful and memorable.
            </p>
          </div>

          <div
            className="fade-in"
            style={{
              marginBottom: "40px",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "var(--shadow-xl)",
              background: "var(--white)",
            }}
          >
            <img
              src={withBasePath("/uploads/faculty/staff-group.jpeg")}
              alt="St. Dominic's School Teaching & Non-Teaching Staff"
              style={{
                width: "100%",
                maxHeight: "460px",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          <FacultyDirectory />
        </div>
      </section>
    </>
  );
}
