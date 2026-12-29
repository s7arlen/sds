"use client";

export default function ContactForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Thank you for your message! We will respond shortly.");
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        <div className="form-group">
          <label>
            Your Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Full name"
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
        />
      </div>
      <div className="form-group">
        <label>
          Subject <span>*</span>
        </label>
        <select className="form-control" required defaultValue="">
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
