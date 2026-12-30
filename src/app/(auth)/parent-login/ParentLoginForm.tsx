"use client";

import { useState } from "react";
import styles from "./parent-login.module.css";

export default function ParentLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "info";
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please enter both your registered parent email and password.",
      });
      return;
    }
    setStatusMessage({
      type: "info",
      text: "Parent portal credentials are managed by the school office. Please contact +91 9686005158 or dominicguzman688@gmail.com to activate or reset your portal account.",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {statusMessage && (
        <div
          className={
            statusMessage.type === "error"
              ? styles.alertError
              : styles.alertInfo
          }
        >
          {statusMessage.text}
        </div>
      )}
      <div className={styles.formGroup}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          className={styles.formControl}
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="password">Password</label>
        <div className={styles.passwordWrap}>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            className={styles.formControl}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className={styles.togglePwdBtn}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </button>
        </div>
      </div>
      <button type="submit" className={styles.btnPrimary}>
        Login
      </button>
    </form>
  );
}
