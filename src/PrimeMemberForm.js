import React, { useState } from "react";

function PrimeMemberForm() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page">
      <div className="form-card">
        <h2>Prime Member Registration</h2>
        <form onSubmit={handleSubmit}>
          {/* Personal Info */}
          <div className="form-grid">
            <div>
              <label>Full Name</label>
              <input type="text" name="fullName" placeholder="Enter full name" required />
            </div>
            <div>
              <label>Date of Birth</label>
              <input type="date" name="dateOfBirth" required />
            </div>
          </div>

          <div className="form-grid">
            <div>
              <label>Gender</label>
              <select name="gender" required>
                <option value="">-- Select Gender --</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label>Phone Number</label>
              <input type="tel" name="phoneNumber" placeholder="9876543210" required />
            </div>
          </div>

          {/* Emails */}
          <div className="form-grid">
            <div>
              <label>Personal Email</label>
              <input type="email" name="personalEmail" placeholder="example@email.com" required />
            </div>
            <div>
              <label>College Email</label>
              <input type="email" name="collegeEmail" placeholder="college@upes.ac.in" />
            </div>
          </div>

          {/* Education */}
          <div className="form-grid">
            <div>
              <label>Course</label>
              <input type="text" name="course" placeholder="B.Tech, MBA, etc." />
            </div>
            <div>
              <label>Department</label>
              <input type="text" name="department" placeholder="Enter department" />
            </div>
          </div>

          <div className="form-grid">
            <div>
              <label>Degree</label>
              <input type="text" name="degree" placeholder="Enter degree" />
            </div>
            <div>
              <label>SAP ID</label>
              <input type="text" name="sapId" placeholder="Enter SAP ID" />
            </div>
          </div>

          <div className="form-grid">
            <div>
              <label>Graduation Start Year</label>
              <input type="text" name="graduationStartYear" placeholder="2021" />
            </div>
            <div>
              <label>Graduation End Year</label>
              <input type="text" name="graduationEndYear" placeholder="2025" />
            </div>
          </div>

          <div>
            <label>Graduation Current Year</label>
            <input type="text" name="graduationCurrentYear" placeholder="2nd Year, 3rd Year..." />
          </div>

          {/* Membership */}
          <div className="form-grid">
            <div>
              <label>Membership Period</label>
              <input type="text" name="membershipPeriod" placeholder="1 Year, 2 Years" />
            </div>
            <div>
              <label>Membership Fee</label>
              <input type="number" name="membershipFee" placeholder="Enter fee amount" />
            </div>
          </div>

          <div className="form-grid">
            <div>
              <label>Coupon</label>
              <input type="text" name="coupon" placeholder="Enter coupon code" />
            </div>
            <div>
              <label>Transaction ID</label>
              <input type="text" name="transactionId" placeholder="Enter transaction ID" />
            </div>
          </div>

          {/* Ethics */}
          <div className="checkbox">
            <input type="checkbox" name="agreeToCodeOfEthics" required />
            <label>I agree to the Code of Ethics</label>
          </div>

          <button type="submit">Register</button>
        </form>

        {success && <div className="success">🎉 Registration Successful!</div>}
      </div>

      <style>{`
        .page {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
          padding: 30px;
        }

        .form-card {
          width: 100%;
          max-width: 800px;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          border-radius: 15px;
          padding: 30px 40px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
          color: #fff;
          z-index: 1;
          animation: fadeIn 1.5s ease-in-out;
        }

        h2 {
          text-align: center;
          margin-bottom: 25px;
          color: #00eaff;
          font-size: 26px;
          letter-spacing: 1px;
          text-shadow: 0 0 10px #00eaff;
        }

        label {
          display: block;
          margin: 8px 0 4px;
          font-weight: 600;
          color: #e0e0e0;
        }

        input, select {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          margin-bottom: 15px;
          font-size: 14px;
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        input:focus, select:focus {
          outline: none;
          box-shadow: 0 0 8px #00eaff;
          background: rgba(255, 255, 255, 0.15);
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .checkbox {
          display: flex;
          align-items: center;
          margin: 15px 0;
          color: #ddd;
        }

        .checkbox input {
          width: auto;
          margin-right: 10px;
        }

        button {
          width: 100%;
          padding: 14px;
          border: none;
          background: linear-gradient(90deg, #00eaff, #0077ff);
          color: white;
          font-size: 16px;
          font-weight: bold;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 10px;
        }

        button:hover {
          transform: scale(1.05);
          box-shadow: 0 0 15px rgba(0, 234, 255, 1);
        }

        .success {
          text-align: center;
          color: #00ffcc;
          font-size: 18px;
          margin-top: 15px;
        }
      `}</style>
    </div>
  );
}

export default PrimeMemberForm;
