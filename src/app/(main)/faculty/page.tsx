import type { Metadata } from "next";
import Link from "next/link";
import { facultyMembers } from "@/data/faculty";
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
              marginBottom: "48px",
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

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "24px",
            }}
          >
            {facultyMembers.map((member, idx) => (
              <div
                key={`${member.name}-${idx}`}
                className="card fade-in"
                style={{ padding: "0", overflow: "hidden", textAlign: "center" }}
              >
                <div style={{ height: "240px", overflow: "hidden" }}>
                  <img
                    src={withBasePath(member.image)}
                    alt={member.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                      display: "block",
                    }}
                  />
                </div>
                <div style={{ padding: "18px 16px" }}>
                  <h3 style={{ fontSize: "17px", marginBottom: "4px" }}>
                    {member.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--primary-green)",
                      fontWeight: 600,
                    }}
                  >
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
