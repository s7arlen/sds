"use client";

import Link from "next/link";
import { useState } from "react";
import { withBasePath } from "@/lib/assets";
import styles from "./parent-login.module.css";

export default function ParentLoginNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <img
            src={withBasePath("/logo.png")}
            alt="St. Dominic's School logo"
            className={styles.logoImg}
          />
          <div className={styles.logoText}>
            <span className={styles.schoolName}>St. Dominic&apos;s School</span>
            <span className={styles.schoolTagline}>
              CBSE Affiliated · Mariashram
            </span>
          </div>
        </Link>
        <ul
          className={`${styles.navLinks}${
            menuOpen ? ` ${styles.navLinksOpen}` : ""
          }`}
        >
          <li>
            <Link href="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
          </li>
          <li>
            <Link href="/academics" onClick={() => setMenuOpen(false)}>
              Academics
            </Link>
          </li>
          <li>
            <Link href="/admissions" onClick={() => setMenuOpen(false)}>
              Admissions
            </Link>
          </li>
          <li>
            <Link href="/facilities" onClick={() => setMenuOpen(false)}>
              Facilities
            </Link>
          </li>
          <li>
            <Link href="/gallery" onClick={() => setMenuOpen(false)}>
              Gallery
            </Link>
          </li>
          <li>
            <Link
              href="/parent-login"
              className={styles.navCta}
              onClick={() => setMenuOpen(false)}
            >
              Parent Login
            </Link>
          </li>
        </ul>
        <button
          type="button"
          className={styles.mobileMenuBtn}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </nav>
  );
}
