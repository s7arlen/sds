import type { Metadata } from "next";
import Link from "next/link";
import styles from "./parent-login.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Parent Login | St. Dominic's School",
};

export default function ParentLoginPage() {
  return (
    <div className={styles.pageRoot}>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            <img
              src={`${basePath}/logo.png`}
              alt="St. Dominic's School logo"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <div className={styles.logoText}>
              <span className={styles.schoolName}>
                St. Dominic&apos;s School
              </span>
              <span className={styles.schoolTagline}>
                CBSE Affiliated · Mariashram
              </span>
            </div>
          </Link>
          <ul className={styles.navLinks}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/academics">Academics</Link>
            </li>
            <li>
              <Link href="/admissions">Admissions</Link>
            </li>
            <li>
              <Link href="/facilities">Facilities</Link>
            </li>
            <li>
              <Link href="/gallery">Gallery</Link>
            </li>
            <li>
              <Link href="/parent-login" className={styles.navCta}>
                Parent Login
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <section className={styles.hero}>
        <div className={styles.card}>
          <h1>Parent Login</h1>
          <p>
            Access the parent portal to track attendance, view announcements,
            and stay updated on your child&rsquo;s academic progress.
          </p>
          <form>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className={styles.formControl}
                placeholder="Enter your email"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className={styles.formControl}
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" className={styles.btnPrimary}>
              Login
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
