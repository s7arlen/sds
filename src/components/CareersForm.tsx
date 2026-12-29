"use client";

export default function CareersForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert(
          "Thank you for your application! We will review and contact you shortly."
        );
      }}
      className="fade-in"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div className="form-group">
          <label>
            Full Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Your full name"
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
            required
          />
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div className="form-group">
          <label>
            Phone Number <span>*</span>
          </label>
          <input
            type="tel"
            className="form-control"
            placeholder="+91 _________"
            required
          />
        </div>
        <div className="form-group">
          <label>
            Position Applying For <span>*</span>
          </label>
          <select className="form-control" required defaultValue="">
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
          required
        />
      </div>
      <div className="form-group">
        <label>Cover Letter / Message</label>
        <textarea
          className="form-control"
          placeholder="Tell us about yourself and why you want to join St. Dominic's..."
        ></textarea>
      </div>
      <div className="form-group">
        <label>Upload Resume (PDF/DOC)</label>
        <input
          type="file"
          className="form-control"
          accept=".pdf,.doc,.docx"
          style={{ padding: "10px" }}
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
