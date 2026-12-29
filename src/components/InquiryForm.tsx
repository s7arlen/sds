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
            Student&apos;s First Name <span>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="First name"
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
            Email Address <span>*</span>
          </label>
          <input
            type="email"
            className="form-control"
            placeholder="your@email.com"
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
            Choose Class <span>*</span>
          </label>
          <select className="form-control" required defaultValue="">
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
        <i className="fas fa-paper-plane"></i> Submit Admission Form
      </button>
    </form>
  );
}
