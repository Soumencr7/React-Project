import React from "react";
import "./JobApplication.css";

function JobApplication({ onSubmit }) {
  return (
    <form className="job-form" onSubmit={onSubmit}>
      <h2 className="job-form-title">Job application</h2>

      <div className="row">
        <input type="text" placeholder="First name" required />
        <input type="text" placeholder="Last name" required />
        <input type="email" placeholder="Email" required />

        <select required>
          <option value="">Select Job Role</option>
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      <div className="row">
        <input type="text" placeholder="Address" required className="full" />
      </div>

      <div className="row">
        <input type="text" placeholder="City" required />
        <input type="text" placeholder="Pincode" required />
        <input type="date" required />
        <input type="file" required />
      </div>

      <button type="submit" className="apply-now-btn">
        Apply now
      </button>
    </form>
  );
}

export default JobApplication;
