import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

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
                  src={`${basePath}/logo.png`}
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
                Managed by the Dominican Fathers, St. Dominic&apos;s School is a
                minority-run Catholic institution committed to excellence in
                education, moral values, and holistic development.
              </p>
              <div className="footer-social">
                <a href="#" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" aria-label="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="#" aria-label="WhatsApp">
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
                  <Link href="/academics">
                    <i className="fas fa-chevron-right"></i> Academics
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
                  <Link href="/careers">
                    <i className="fas fa-chevron-right"></i> Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Important</h4>
              <ul>
                <li>
                  <a href="#">
                    <i className="fas fa-chevron-right"></i> CBSE Guidelines
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-chevron-right"></i> Academic Calendar
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-chevron-right"></i> Exam Results
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-chevron-right"></i> Fee Structure
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-chevron-right"></i> Transport Routes
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-chevron-right"></i> Privacy Policy
                  </a>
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
                      Mariashram, Badakabail, Bantwal, Karnataka
                    </span>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div className="footer-contact-text">
                    <span className="footer-contact-label">Phone</span>
                    <a href="tel:+919686005158" className="footer-contact-value">
                      +91 9686005158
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
                      href="mailto:dominicguzman688@gmail.com"
                      className="footer-contact-value"
                    >
                      dominicguzman688@gmail.com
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
                      Mon - Sat: 8:00 AM - 4:00 PM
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
              <a href="#">Terms of Use</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
