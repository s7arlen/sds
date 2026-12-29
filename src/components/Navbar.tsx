"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [openDropdownPath, setOpenDropdownPath] = useState<string | null>(null);

  const mobileMenuOpen = openMenuPath === pathname;
  const dropdownOpen = openDropdownPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDropdownClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.innerWidth <= 768) {
      setOpenDropdownPath((prev) => (prev === pathname ? null : pathname));
    }
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
      <div className="container">
        <Link href="/" className="logo">
          <img
            src={`${basePath}/logo.png`}
            alt="St. Dominic's School logo"
            className="logo-icon"
          />
          <div className="logo-text">
            <span className="school-name">St. Dominic&apos;s School</span>
            <span className="school-tagline">CBSE Affiliated · Mariashram</span>
          </div>
        </Link>
        <ul
          className={`nav-links${mobileMenuOpen ? " active" : ""}`}
          id="navLinks"
        >
          <li>
            <Link href="/" className={pathname === "/" ? "active" : ""}>
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={pathname === "/about" ? "active" : ""}
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="/academics"
              className={pathname === "/academics" ? "active" : ""}
            >
              Academics
            </Link>
          </li>
          <li>
            <Link
              href="/admissions"
              className={pathname === "/admissions" ? "active" : ""}
            >
              Admissions
            </Link>
          </li>
          <li>
            <Link
              href="/facilities"
              className={pathname === "/facilities" ? "active" : ""}
            >
              Facilities
            </Link>
          </li>
          <li>
            <Link
              href="/gallery"
              className={pathname === "/gallery" ? "active" : ""}
            >
              Gallery
            </Link>
          </li>
          <li className={`dropdown${dropdownOpen ? " open" : ""}`}>
            <a href="#" onClick={handleDropdownClick}>
              More
            </a>
            <ul className="dropdown-menu">
              <li>
                <Link href="/news">
                  <i className="fas fa-newspaper"></i> News &amp; Events
                </Link>
              </li>
              <li>
                <Link href="/testimonials">
                  <i className="fas fa-comments"></i> Testimonials
                </Link>
              </li>
              <li>
                <Link href="/careers">
                  <i className="fas fa-briefcase"></i> Careers
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <i className="fas fa-envelope"></i> Contact Us
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link href="/parent-login" className="nav-cta">
              Parent Login
            </Link>
          </li>
        </ul>
        <button
          className="mobile-menu-btn"
          id="mobileMenuBtn"
          aria-label="Toggle menu"
          onClick={() =>
            setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
          }
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </nav>
  );
}
