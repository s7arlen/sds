import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Academics | St. Dominic's School CBSE - Mariashram",
};

export default function AcademicsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Academics</h1>
          <p>
            A comprehensive curriculum designed to inspire curiosity, critical
            thinking, and lifelong learning.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Academics</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Curriculum</div>
            <h2>CBSE Curriculum Framework</h2>
            <p>
              Aligned with the Central Board of Secondary Education standards
              for holistic student development.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "30px",
            }}
          >
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--accent-gold)" }}
            >
              <div className="card-icon">
                <i className="fas fa-child"></i>
              </div>
              <h3>Pre-Primary (LKG &amp; UKG)</h3>
              <p>
                Play-way method focusing on motor skills, language development,
                social interaction, and creative expression through activities,
                rhymes, and storytelling.
              </p>
              <ul
                style={{
                  marginTop: "12px",
                  paddingLeft: "18px",
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.8,
                }}
              >
                <li>Montessori-inspired learning</li>
                <li>Phonics-based reading</li>
                <li>Indoor play zone access</li>
                <li>Art, music &amp; movement</li>
              </ul>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--primary-green)" }}
            >
              <div className="card-icon">
                <i className="fas fa-book-open"></i>
              </div>
              <h3>Primary (Grades 1-5)</h3>
              <p>
                Foundation building in core subjects with emphasis on
                experiential learning, project-based activities, and developing
                strong study habits.
              </p>
              <ul
                style={{
                  marginTop: "12px",
                  paddingLeft: "18px",
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.8,
                }}
              >
                <li>English, Kannada, Hindi languages</li>
                <li>Mathematics with manipulatives</li>
                <li>EVS through nature walks</li>
                <li>Computer literacy from Grade 1</li>
              </ul>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--accent-gold)" }}
            >
              <div className="card-icon">
                <i className="fas fa-school"></i>
              </div>
              <h3>Middle School (Grades 6-8)</h3>
              <p>
                Strengthening conceptual understanding across all subjects while
                introducing specialized areas and fostering independent learning
                skills.
              </p>
              <ul
                style={{
                  marginTop: "12px",
                  paddingLeft: "18px",
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.8,
                }}
              >
                <li>Science split into Physics, Chemistry, Biology</li>
                <li>Social Studies with field trips</li>
                <li>Third language options</li>
                <li>Introduction to coding</li>
              </ul>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--primary-green)" }}
            >
              <div className="card-icon">
                <i className="fas fa-flask"></i>
              </div>
              <h3>Secondary (Grades 9-10)</h3>
              <p>
                Intensive preparation for CBSE board examinations with a focus
                on application, analytical skills, and time management.
              </p>
              <ul
                style={{
                  marginTop: "12px",
                  paddingLeft: "18px",
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.8,
                }}
              >
                <li>NCERT-based curriculum</li>
                <li>Regular mock examinations</li>
                <li>Remedial classes for weak students</li>
                <li>Career counseling sessions</li>
              </ul>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--accent-gold)" }}
            >
              <div className="card-icon">
                <i className="fas fa-university"></i>
              </div>
              <h3>Senior Secondary (Grades 11-12)</h3>
              <p>
                Specialized streams with expert faculty guiding students toward
                their chosen career paths in Science, Commerce, or Humanities.
              </p>
              <ul
                style={{
                  marginTop: "12px",
                  paddingLeft: "18px",
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.8,
                }}
              >
                <li>Science: PCM / PCB combinations</li>
                <li>Commerce: Accountancy, Business, Economics</li>
                <li>Humanities: History, Political Science, Sociology</li>
                <li>JEE/NEET/CET coaching support</li>
              </ul>
            </div>
            <div
              className="card fade-in"
              style={{ borderTop: "4px solid var(--primary-green)" }}
            >
              <div className="card-icon">
                <i className="fas fa-laptop"></i>
              </div>
              <h3>Digital Learning</h3>
              <p>
                Smart classrooms, digital content, and online resources
                integrated into daily teaching to make learning interactive and
                engaging.
              </p>
              <ul
                style={{
                  marginTop: "12px",
                  paddingLeft: "18px",
                  fontSize: "14px",
                  color: "var(--text-light)",
                  lineHeight: 1.8,
                }}
              >
                <li>Interactive smart boards</li>
                <li>Digital library &amp; e-books</li>
                <li>Online assessment portals</li>
                <li>Parent-teacher app integration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Teaching Methodology</div>
            <h2>How We Teach</h2>
            <p>Modern pedagogical approaches that go beyond rote learning.</p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "24px",
            }}
          >
            <div
              className="fade-in"
              style={{ textAlign: "center", padding: "32px 20px" }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  background: "var(--light-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  fontSize: "28px",
                  color: "var(--primary-green)",
                }}
              >
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                Inquiry-Based
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Students learn by asking questions, investigating, and
                discovering answers.
              </p>
            </div>
            <div
              className="fade-in"
              style={{ textAlign: "center", padding: "32px 20px" }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  background: "var(--light-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  fontSize: "28px",
                  color: "var(--primary-green)",
                }}
              >
                <i className="fas fa-project-diagram"></i>
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                Project-Based
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Real-world projects that develop problem-solving and
                collaboration skills.
              </p>
            </div>
            <div
              className="fade-in"
              style={{ textAlign: "center", padding: "32px 20px" }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  background: "var(--light-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  fontSize: "28px",
                  color: "var(--primary-green)",
                }}
              >
                <i className="fas fa-brain"></i>
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                Experiential
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Learning by doing through labs, field trips, and hands-on
                activities.
              </p>
            </div>
            <div
              className="fade-in"
              style={{ textAlign: "center", padding: "32px 20px" }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  background: "var(--light-green)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  fontSize: "28px",
                  color: "var(--primary-green)",
                }}
              >
                <i className="fas fa-users-cog"></i>
              </div>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                Collaborative
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
                Group work and peer learning that build communication and
                teamwork.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background:
            "linear-gradient(180deg, var(--dark-green) 0%, var(--primary-green) 100%)",
          color: "var(--white)",
        }}
      >
        <div className="container">
          <div className="section-header fade-in">
            <div
              className="section-label"
              style={{ color: "var(--accent-gold)" }}
            >
              <span style={{ background: "var(--accent-gold)" }}></span>{" "}
              Assessment{" "}
              <span style={{ background: "var(--accent-gold)" }}></span>
            </div>
            <h2 style={{ color: "var(--white)" }}>
              Examination &amp; Evaluation
            </h2>
            <p style={{ color: "rgba(255,255,255,0.8)" }}>
              Continuous and comprehensive evaluation for holistic student
              growth.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "30px",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                padding: "32px",
              }}
            >
              <h3
                style={{
                  color: "var(--accent-gold)",
                  fontSize: "22px",
                  marginBottom: "16px",
                }}
              >
                <i
                  className="fas fa-clipboard-check"
                  style={{ marginRight: "10px" }}
                ></i>
                Continuous Assessment
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.7,
                  marginBottom: "16px",
                }}
              >
                Regular unit tests, quizzes, assignments, and projects
                throughout the academic year ensure consistent learning progress
                tracking.
              </p>
              <ul
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  paddingLeft: "20px",
                }}
              >
                <li>Weekly unit tests</li>
                <li>Monthly assessments</li>
                <li>Project evaluations</li>
                <li>Practical examinations</li>
              </ul>
            </div>
            <div
              className="fade-in"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                padding: "32px",
              }}
            >
              <h3
                style={{
                  color: "var(--accent-gold)",
                  fontSize: "22px",
                  marginBottom: "16px",
                }}
              >
                <i
                  className="fas fa-chart-line"
                  style={{ marginRight: "10px" }}
                ></i>
                Term Examinations
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.7,
                  marginBottom: "16px",
                }}
              >
                Two major term examinations (Mid-Term and Annual) following CBSE
                guidelines with comprehensive syllabus coverage.
              </p>
              <ul
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  paddingLeft: "20px",
                }}
              >
                <li>Pre-mid term examinations</li>
                <li>Mid-term examinations</li>
                <li>Pre-annual examinations</li>
                <li>Annual / Board examinations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
