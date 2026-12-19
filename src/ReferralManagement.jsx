
import React, { useState } from "react";
import "./ReferralManagement.css";

function ReferralManagement({ onBack }) {
  const [referrals, setReferrals] = useState([
    {
      id: 1,
      name: "Rahul Patel",
      email: "rahul@gmail.com",
      date: "10-12-2026",
      status: "Completed"
    },
    {
      id: 2,
      name: "Amit Shah",
      email: "amit@gmail.com",
      date: "09-12-2026",
      status: "Pending"
    },
    {
      id: 3,
      name: "Priya Shah",
      email: "priya@gmail.com",
      date: "08-12-2026",
      status: "Completed"
    }
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const referralCode = "MIC2026ABC";
  const referralLink = "https://mic.com/ref/MIC2026ABC";

  const completed = referrals.filter(
    (item) => item.status === "Completed"
  ).length;

  const pending = referrals.filter(
    (item) => item.status === "Pending"
  ).length;

  const sendInvitation = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please enter name and email!");
      return;
    }

    setReferrals([
      ...referrals,
      {
        id: Date.now(),
        name: name,
        email: email,
        date: new Date().toLocaleDateString("en-GB"),
        status: "Pending"
      }
    ]);

    setName("");
    setEmail("");
    alert("Invitation added successfully!");
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => alert("Copied successfully!"))
      .catch(() => alert("Unable to copy. Please copy manually."));
  };

  return (
    <div className="referral-page">

      {/* Header */}
      <div className="referral-header">
        <div>
          <h1>Referral Management</h1>
          <p>Invite people and grow your community.</p>
        </div>
      </div>

      {/* Unique Referral Code / Link */}
      <div className="referral-card">
        <h2>Unique Referral Code / Link</h2>

        <div className="referral-code-box">
          <div>
            <p>Your Referral Code</p>
            <h3>{referralCode}</h3>
          </div>

          <button onClick={() => copyText(referralCode)}>
            Copy Code
          </button>
        </div>

        <div className="referral-link-box">
          <p>Referral Link</p>

          <input
            value={referralLink}
            readOnly
          />

          <button onClick={() => copyText(referralLink)}>
            Copy Link
          </button>
        </div>
      </div>

      {/* Invitations */}
      <div className="referral-card">
        <h2>Send Invitations</h2>

        <div className="referral-form">
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={sendInvitation}>
            Send Invitation
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="referral-stats">

        <div className="referral-stat-card">
          <h3>Total Referrals</h3>
          <h1>{referrals.length}</h1>
        </div>

        <div className="referral-stat-card">
          <h3>Completed Referrals</h3>
          <h1>{completed}</h1>
        </div>

        <div className="referral-stat-card">
          <h3>Pending Referrals</h3>
          <h1>{pending}</h1>
        </div>

      </div>

      {/* Referral History & Status */}
      <div className="referral-card">
        <h2>Referral History</h2>

        <div className="referral-table-wrapper">
          <table className="referral-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {referrals.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.date}</td>

                  <td>
                    <span
                      className={
                        item.status === "Completed"
                          ? "referral-completed"
                          : "referral-pending"
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* Back to Dashboard - Bottom */}
      <div className="referral-bottom-back">
        <button
          className="referral-back"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>
      </div>

    </div>
  );
}

export default ReferralManagement;
