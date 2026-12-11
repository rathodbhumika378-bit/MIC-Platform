
import React, { useState } from "react";
import "./DigitalSkillID.css";

function DigitalSkillID({ onBack }) {
  const [workers, setWorkers] = useState([
    {
      id: "MIC2026001",
      name: "Rahul Patel",
      skill: "Electrician",
      location: "Ahmedabad",
      status: "Verified"
    },
    {
      id: "MIC2026002",
      name: "Amit Shah",
      skill: "Plumber",
      location: "Surat",
      status: "Pending"
    },
    {
      id: "MIC2026003",
      name: "Neha Patel",
      skill: "Beautician",
      location: "Vadodara",
      status: "Verified"
    }
  ]);

  const [selectedWorker, setSelectedWorker] = useState(null);
  const [search, setSearch] = useState("");

  const filteredWorkers = workers.filter((worker) =>
    worker.name.toLowerCase().includes(search.toLowerCase()) ||
    worker.id.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id, status) => {
    setWorkers(workers.map((worker) =>
      worker.id === id ? { ...worker, status } : worker
    ));

    if (selectedWorker?.id === id) {
      setSelectedWorker({ ...selectedWorker, status });
    }
  };

  const downloadID = (worker) => {
    const content = `
MIC - MY INDIAN CLUB
DIGITAL SKILL ID

MIC ID: ${worker.id}
Name: ${worker.name}
Skill: ${worker.skill}
Location: ${worker.location}
Verification: ${worker.status}

Har Hunar Ki Pehchaan, Har Worker Ko Samman.
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${worker.id}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="skill-page">

      <div className="skill-header">
        <div>
          <h1>Digital Skill ID Management</h1>
          <p>Manage worker digital identity and skill verification.</p>
        </div>
        <div className="skill-icon">🪪</div>
      </div>

      <div className="skill-stats">
        <div className="skill-stat">
          <h3>{workers.length}</h3>
          <p>Total Workers</p>
        </div>

        <div className="skill-stat">
          <h3>
            {workers.filter(w => w.status === "Verified").length}
          </h3>
          <p>Verified Workers</p>
        </div>

        <div className="skill-stat">
          <h3>
            {workers.filter(w => w.status === "Pending").length}
          </h3>
          <p>Pending Verification</p>
        </div>
      </div>

      <div className="skill-toolbar">
        <h2>Worker Digital IDs</h2>

        <input
          type="text"
          placeholder="Search by name or MIC ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="skill-table-wrapper">
        <table className="skill-table">
          <thead>
            <tr>
              <th>MIC ID</th>
              <th>Worker Name</th>
              <th>Skill</th>
              <th>Location</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredWorkers.map((worker) => (
              <tr key={worker.id}>
                <td>{worker.id}</td>
                <td>{worker.name}</td>
                <td>{worker.skill}</td>
                <td>{worker.location}</td>

                <td>
                  <span className={`skill-status ${worker.status.toLowerCase()}`}>
                    {worker.status}
                  </span>
                </td>

                <td>
                  <button
                    className="skill-view-btn"
                    onClick={() => setSelectedWorker(worker)}
                  >
                    View ID
                  </button>
                </td>
              </tr>
            ))}

            {filteredWorkers.length === 0 && (
              <tr>
                <td colSpan="6">No workers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedWorker && (
        <div className="skill-modal-overlay">
          <div className="skill-modal">

            <button
              className="skill-close"
              onClick={() => setSelectedWorker(null)}
            >
              ×
            </button>

            <h2>MIC Digital Skill ID</h2>

            <div className="digital-card">
              <h3>MIC – MY INDIAN CLUB</h3>

              <div className="digital-avatar">👤</div>

              <h2>{selectedWorker.name}</h2>
              <p>{selectedWorker.skill}</p>

              <div className="digital-details">
                <p><b>MIC ID:</b> {selectedWorker.id}</p>
                <p><b>Location:</b> {selectedWorker.location}</p>
                <p><b>Status:</b> {selectedWorker.status}</p>
              </div>

              <div className="qr-placeholder">
                QR CODE
                <br />
                <small>QR generation integration pending</small>
              </div>

              <p className="digital-tagline">
                Har Hunar Ki Pehchaan, Har Worker Ko Samman.
              </p>
            </div>

            <div className="skill-modal-actions">

              <button
                onClick={() => downloadID(selectedWorker)}
                className="skill-download-btn"
              >
                Download ID
              </button>

              <button
                onClick={() => updateStatus(selectedWorker.id, "Verified")}
                className="skill-approve-btn"
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(selectedWorker.id, "Rejected")}
                className="skill-reject-btn"
              >
                Reject
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Back to Dashboard at Bottom */}
      <button
        className="skill-back-btn"
        onClick={onBack}
      >
        ← Back to Dashboard
      </button>

    </div>
  );
}

export default DigitalSkillID;
