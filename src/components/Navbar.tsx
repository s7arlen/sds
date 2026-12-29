"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/assets";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<{
    path: string;
    key: "about" | "more";
  } | null>(null);

  const mobileMenuOpen = openMenuPath === pathname;
  const aboutDropdownOpen =
    openDropdown?.path === pathname && openDropdown?.key === "about";
  const moreDropdownOpen =
    openDropdown?.path === pathname && openDropdown?.key === "more";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDropdownClick =
    (key: "about" | "more") => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (key === "more") {
        e.preventDefault();
      }
      if (window.innerWidth <= 960) {
        e.preventDefault();
        setOpenDropdown((prev) =>
          prev?.path === pathname && prev?.key === key
            ? null
            : { path: pathname, key }
        );
      }
    };

  const isAboutActive =
    pathname.startsWith("/about") ||
    pathname.startsWith("/faculty") ||
    pathname.startsWith("/mandatory-details");

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
      <div className="container">
        <Link href="/" className="logo">
          <img
            src={withBasePath("/logo.png")}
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
          <li className={`dropdown${aboutDropdownOpen ? " open" : ""}`}>
            <Link
              href="/about"
              className={isAboutActive ? "active" : ""}
              onClick={handleDropdownClick("about")}
            >
              About Us
            </Link>
            <ul className="dropdown-menu">
              <li>
                <Link href="/about">
                  <i className="fas fa-school"></i> About Us
                </Link>
              </li>
              <li>
                <Link href="/about/manager">
                  <i className="fas fa-user-tie"></i> Manager
                </Link>
              </li>
              <li>
                <Link href="/about/principal">
                  <i className="fas fa-user-graduate"></i> Principal
                </Link>
              </li>
              <li>
                <Link href="/about/chairman">
                  <i className="fas fa-landmark"></i> Chairman
                </Link>
              </li>
              <li>
                <Link href="/faculty">
                  <i className="fas fa-chalkboard-teacher"></i> Faculty
                </Link>
              </li>
              <li>
                <Link href="/mandatory-details">
                  <i className="fas fa-file-contract"></i> Mandatory Details
                </Link>
              </li>
            </ul>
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
          <li className={`dropdown${moreDropdownOpen ? " open" : ""}`}>
            <a href="#" onClick={handleDropdownClick("more")}>
              More
            </a>
            <ul className="dropdown-menu">
              <li>
                <Link href="/news">
                  <i className="fas fa-newspaper"></i> News &amp; Events
                </Link>
              </li>
              <li>
                <Link href="/videos">
                  <i className="fas fa-video"></i> Videos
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
