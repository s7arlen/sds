"use client";

import { useState } from "react";
import { schoolInfo } from "@/data/schoolContent";

export default function CareersForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [qualification, setQualification] = useState("");
  const [experience, setExperience] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || !email.trim() || !phone.trim() || !position) {
      setError("Please complete all required application fields.");
      return;
    }
    const summary = [
      `Career Application — St. Dominic's School`,
      `Name: ${fullName.trim()}`,
      `Position: ${position}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Qualification: ${qualification.trim()}`,
      `Experience: ${experience.trim()}`,
      resumeName ? `Selected Resume File: ${resumeName} (attach when emailing)` : null,
      coverLetter.trim() ? `Message: ${coverLetter.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    setSubmittedText(summary);
  };

  if (submittedText) {
    const waUrl = `https://wa.me/919686005158?text=${encodeURIComponent(submittedText)}`;
    const mailUrl = `mailto:${schoolInfo.email}?subject=${encodeURIComponent(
      `Job Application: ${position} — ${fullName}`
    )}&body=${encodeURIComponent(submittedText)}`;

    return (
      <div className="form-alert form-alert-success">
        <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--dark-green)" }}>
          <i className="fas fa-check-circle" style={{ marginRight: "8px", color: "var(--primary-green)" }}></i>
          Application Prepared!
        </h3>
        <p style={{ fontSize: "14px", lineHeight: 1.7 }}>
          Thank you, <strong>{fullName}</strong>! Send your application details via Email (you can attach your resume PDF/DOC directly) or WhatsApp below.
        </p>
        <div className="form-alert-actions">
          <a href={mailUrl} className="btn btn-primary">
            <i className="fas fa-envelope"></i> Email Application &amp; Resume
          </a>
          <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
            <i className="fab fa-whatsapp"></i> Send via WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-white"
            onClick={() => {
              setSubmittedText(null);
              setFullName("");
              setEmail("");
              setPhone("");
              setPosition("");
              setQualification("");
              setExperience("");
              setCoverLetter("");
              setResumeName("");
            }}
          >
            New Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="fade-in visible">
      {error && <div className="form-alert-error">{error}</div>}
      <div className="form-row-2">
        <div className="form-group">
          <label>
            Full Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Email Address <span>*</span>
          </label>
          <input
            type="email"
            className="form-control"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="form-row-2">
        <div className="form-group">
          <label>
            Phone Number <span>*</span>
          </label>
          <input
            type="tel"
            className="form-control"
            placeholder="+91 _________"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Position Applying For <span>*</span>
          </label>
          <select
            className="form-control"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          >
            <option value="">Select Position</option>
            <option>PGT Mathematics</option>
            <option>TGT Science</option>
            <option>PRT English</option>
            <option>Physical Education Instructor</option>
            <option>Administrative Staff</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>
          Highest Qualification <span>*</span>
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="e.g., M.Sc + B.Ed"
          value={qualification}
          onChange={(e) => setQualification(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>
          Years of Experience <span>*</span>
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="e.g., 5 years"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Cover Letter / Message</label>
        <textarea
          className="form-control"
          placeholder="Tell us about yourself and why you want to join St. Dominic's..."
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
        ></textarea>
      </div>
      <div className="form-group">
        <label>Upload Resume (PDF/DOC)</label>
        <input
          type="file"
          className="form-control"
          accept=".pdf,.doc,.docx"
          style={{ padding: "10px" }}
          onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? "")}
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        style={{ width: "100%", justifyContent: "center", padding: "16px" }}
      >
        <i className="fas fa-paper-plane"></i> Submit Application
      </button>
    </form>
  );
}
