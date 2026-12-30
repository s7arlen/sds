"use client";

import { useState } from "react";
import { schoolInfo } from "@/data/schoolContent";

export default function InquiryForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");
  const [prevSchool, setPrevSchool] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !grade) {
      setError("Please fill in all required fields.");
      return;
    }
    const summary = [
      `Admission Inquiry — St. Dominic's School`,
      `Student Name: ${firstName.trim()} ${lastName.trim()}`,
      `Class Applying For: ${grade}`,
      `Email: ${email.trim()}`,
      `Mobile: ${phone.trim()}`,
      prevSchool.trim() ? `Previous School: ${prevSchool.trim()}` : null,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    setSubmittedText(summary);
  };

  if (submittedText) {
    const waUrl = `https://wa.me/919686005158?text=${encodeURIComponent(submittedText)}`;
    const mailUrl = `mailto:${schoolInfo.email}?subject=${encodeURIComponent(
      `Admission Inquiry: ${firstName} ${lastName} (${grade})`
    )}&body=${encodeURIComponent(submittedText)}`;

    return (
      <div className="form-alert form-alert-success">
        <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--dark-green)" }}>
          <i className="fas fa-check-circle" style={{ marginRight: "8px", color: "var(--primary-green)" }}></i>
          Admission Inquiry Ready!
        </h3>
        <p style={{ fontSize: "14px", lineHeight: 1.7 }}>
          Thank you, <strong>{firstName} {lastName}</strong>! Choose WhatsApp or Email below to send your completed inquiry directly to our admissions office, or reset to submit another inquiry.
        </p>
        <div className="form-alert-actions">
          <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            <i className="fab fa-whatsapp"></i> Send via WhatsApp
          </a>
          <a href={mailUrl} className="btn btn-outline">
            <i className="fas fa-envelope"></i> Send via Email
          </a>
          <button
            type="button"
            className="btn btn-white"
            onClick={() => {
              setSubmittedText(null);
              setFirstName("");
              setLastName("");
              setEmail("");
              setPhone("");
              setGrade("");
              setPrevSchool("");
              setMessage("");
            }}
          >
            Submit Another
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
            Student&apos;s First Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Last Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="form-row-2">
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
        <div className="form-group">
          <label>
            Mobile Number <span>*</span>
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
      </div>
      <div className="form-row-2">
        <div className="form-group">
          <label>
            Choose Class <span>*</span>
          </label>
          <select
            className="form-control"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            required
          >
            <option value="">- Please select -</option>
            <option>Nursery</option>
            <option>LKG</option>
            <option>UKG</option>
            <option>First Standard</option>
            <option>Second Standard</option>
            <option>Third Standard</option>
            <option>Fourth Standard</option>
            <option>Fifth Standard</option>
            <option>Sixth Standard</option>
            <option>Seventh Standard</option>
            <option>Eighth Standard</option>
            <option>Ninth Standard</option>
            <option>Tenth Standard</option>
          </select>
        </div>
        <div className="form-group">
          <label>Previous School (if any)</label>
          <input
            type="text"
            className="form-control"
            placeholder="School name"
            value={prevSchool}
            onChange={(e) => setPrevSchool(e.target.value)}
          />
        </div>
      </div>
      <div className="form-group">
        <label>Message / Additional Information</label>
        <textarea
          className="form-control"
          placeholder="Any specific queries or information..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        style={{ width: "100%", justifyContent: "center", padding: "16px" }}
      >
        <i className="fas fa-paper-plane"></i> Submit Admission Form
      </button>
    </form>
  );
}
