import Link from "next/link";
import { schoolInfo } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export default function Footer() {
  return (
    <footer className="footer-main" id="footer">
      <div className="footer-pattern"></div>
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link href="/" className="logo">
                <img
                  src={withBasePath("/logo.png")}
                  alt="St. Dominic's School logo"
                  className="logo-icon"
                />
                <div className="logo-text">
                  <span className="school-name">St. Dominic&apos;s School</span>
                  <span className="school-tagline">
                    CBSE Affiliated · Mariashram
                  </span>
                </div>
              </Link>
              <p className="footer-brand-desc">
                Managed by the Dominican Fathers ({schoolInfo.trust}), St.
                Dominic&apos;s School is a minority-run Catholic institution
                committed to excellence in education, moral values, and holistic
                development.
              </p>
              <div className="footer-social">
                <a
                  href={schoolInfo.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href={schoolInfo.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href={schoolInfo.social.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                >
                  <i className="fab fa-youtube"></i>
                </a>
                <a
                  href={schoolInfo.social.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link href="/about">
                    <i className="fas fa-chevron-right"></i> About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about/manager">
                    <i className="fas fa-chevron-right"></i> Manager&apos;s
                    Message
                  </Link>
                </li>
                <li>
                  <Link href="/about/principal">
                    <i className="fas fa-chevron-right"></i> Principal&apos;s
                    Message
                  </Link>
                </li>
                <li>
                  <Link href="/faculty">
                    <i className="fas fa-chevron-right"></i> Faculty
                  </Link>
                </li>
                <li>
                  <Link href="/admissions">
                    <i className="fas fa-chevron-right"></i> Admissions
                  </Link>
                </li>
                <li>
                  <Link href="/facilities">
                    <i className="fas fa-chevron-right"></i> Facilities
                  </Link>
                </li>
                <li>
                  <Link href="/gallery">
                    <i className="fas fa-chevron-right"></i> Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/videos">
                    <i className="fas fa-chevron-right"></i> Videos
                  </Link>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Mandatory &amp; Info</h4>
              <ul>
                <li>
                  <Link href="/mandatory-details">
                    <i className="fas fa-chevron-right"></i> Mandatory Details
                  </Link>
                </li>
                <li>
                  <Link href="/mandatory-details/school-calendar-2026-27">
                    <i className="fas fa-chevron-right"></i> Academic Calendar
                  </Link>
                </li>
                <li>
                  <Link href="/mandatory-details/board-examination-result">
                    <i className="fas fa-chevron-right"></i> Exam Results
                  </Link>
                </li>
                <li>
                  <Link href="/mandatory-details/fee-structure">
                    <i className="fas fa-chevron-right"></i> Fee Structure
                  </Link>
                </li>
                <li>
                  <Link href="/news">
                    <i className="fas fa-chevron-right"></i> News &amp; Events
                  </Link>
                </li>
                <li>
                  <Link href="/contact">
                    <i className="fas fa-chevron-right"></i> Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Get In Touch</h4>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="footer-contact-text">
                    <span className="footer-contact-label">Address</span>
                    <span className="footer-contact-value">
                      {schoolInfo.fullAddress}
                    </span>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div className="footer-contact-text">
                    <span className="footer-contact-label">Phone</span>
                    <a
                      href={`tel:${schoolInfo.phoneRaw}`}
                      className="footer-contact-value"
                    >
                      {schoolInfo.phone}
                    </a>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="footer-contact-text">
                    <span className="footer-contact-label">Email</span>
                    <a
                      href={`mailto:${schoolInfo.email}`}
                      className="footer-contact-value"
                    >
                      {schoolInfo.email}
                    </a>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="footer-contact-text">
                    <span className="footer-contact-label">Office Hours</span>
                    <span className="footer-contact-value">
                      {schoolInfo.officeHours}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <p>
                &copy; St. Dominic&apos;s School, Mariashram. All rights
                reserved.
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "13px",
                  margin: 0,
                }}
              >
                Developed by AppVertex. Built by Leston &amp; Lenstar.
              </p>
            </div>
            <div className="footer-bottom-links">
              <Link href="/mandatory-details">Mandatory Disclosure</Link>
              <Link href="/admissions">Admissions</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
