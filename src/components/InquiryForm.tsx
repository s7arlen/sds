"use client";

export default function InquiryForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert(
          "Thank you for your inquiry! Our admissions team will contact you shortly."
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
            Student&apos;s Full Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter full name"
            required
          />
        </div>
        <div className="form-group">
          <label>
            Date of Birth <span>*</span>
          </label>
          <input type="date" className="form-control" required />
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
            Parent/Guardian Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter parent name"
            required
          />
        </div>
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
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div className="form-group">
          <label>
            Grade Applying For <span>*</span>
          </label>
          <select className="form-control" required defaultValue="">
            <option value="">Select Grade</option>
            <option>LKG</option>
            <option>UKG</option>
            <option>Grade 1</option>
            <option>Grade 2</option>
            <option>Grade 3</option>
            <option>Grade 4</option>
            <option>Grade 5</option>
            <option>Grade 6</option>
            <option>Grade 7</option>
            <option>Grade 8</option>
            <option>Grade 9</option>
            <option>Grade 10</option>
            <option>Grade 11</option>
            <option>Grade 12</option>
          </select>
        </div>
        <div className="form-group">
          <label>Previous School (if any)</label>
          <input type="text" className="form-control" placeholder="School name" />
        </div>
      </div>
      <div className="form-group">
        <label>Message / Additional Information</label>
        <textarea
          className="form-control"
          placeholder="Any specific queries or information..."
        ></textarea>
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        style={{ width: "100%", justifyContent: "center", padding: "16px" }}
      >
        <i className="fas fa-paper-plane"></i> Submit Inquiry
      </button>
    </form>
  );
}
