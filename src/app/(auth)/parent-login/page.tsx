import type { Metadata } from "next";
import ParentLoginForm from "./ParentLoginForm";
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
          <ParentLoginForm />
        </div>
      </section>
    </div>
  );
}
