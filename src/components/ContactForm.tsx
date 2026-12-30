"use client";

import { useState } from "react";
import { schoolInfo } from "@/data/schoolContent";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !subject || !message.trim()) {
      setError("Please fill in your name, email, subject, and message.");
      return;
    }
    const summary = [
      `Contact Inquiry — St. Dominic's School`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Subject: ${subject}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    setSubmittedText(summary);
  };

  if (submittedText) {
    const waUrl = `https://wa.me/919686005158?text=${encodeURIComponent(submittedText)}`;
    const mailUrl = `mailto:${schoolInfo.email}?subject=${encodeURIComponent(
      `${subject} — ${name}`
    )}&body=${encodeURIComponent(submittedText)}`;

    return (
      <div className="form-alert form-alert-success">
        <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--dark-green)" }}>
          <i className="fas fa-check-circle" style={{ marginRight: "8px", color: "var(--primary-green)" }}></i>
          Message Ready to Send!
        </h3>
        <p style={{ fontSize: "14px", lineHeight: 1.7 }}>
          Thank you for reaching out, <strong>{name}</strong>! Click below to deliver your message instantly via WhatsApp or Email to our school office.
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
              setName("");
              setEmail("");
              setPhone("");
              setSubject("");
              setMessage("");
            }}
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="form-alert-error">{error}</div>}
      <div className="form-row-2-sm">
        <div className="form-group">
          <label>
            Your Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Email <span>*</span>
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
      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="tel"
          className="form-control"
          placeholder="+91 _________"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>
          Subject <span>*</span>
        </label>
        <select
          className="form-control"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        >
          <option value="">Select a subject</option>
          <option>Admission Inquiry</option>
          <option>General Inquiry</option>
          <option>Feedback</option>
          <option>Complaint</option>
          <option>Career Opportunity</option>
          <option>Other</option>
        </select>
      </div>
      <div className="form-group">
        <label>
          Message <span>*</span>
        </label>
        <textarea
          className="form-control"
          placeholder="Write your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        style={{ width: "100%", justifyContent: "center", padding: "16px" }}
      >
        <i className="fas fa-paper-plane"></i> Send Message
      </button>
    </form>
  );
}
