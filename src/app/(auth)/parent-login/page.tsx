import type { Metadata } from "next";
import ParentLoginNav from "./ParentLoginNav";
import styles from "./parent-login.module.css";

export const metadata: Metadata = {
  title: "Parent Login | St. Dominic's School",
};

export default function ParentLoginPage() {
  return (
    <div className={styles.pageRoot}>
      <ParentLoginNav />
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
