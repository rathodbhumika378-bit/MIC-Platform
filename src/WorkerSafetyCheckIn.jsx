
import React, { useState } from "react";
import "./WorkerSafetyCheckIn.css";

function WorkerSafetyCheckIn({ onBack }) {
  const [workerName, setWorkerName] = useState("");
  const [jobId, setJobId] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [currentLocation, setCurrentLocation] = useState("");
  const [jobDetails, setJobDetails] = useState("");

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const [safetyRecords, setSafetyRecords] = useState([]);

  const addHistory = (record, message) => {
    return {
      ...record,
      history: [
        ...record.history,
        {
          message,
          date: new Date().toLocaleString()
        }
      ]
    };
  };

  // 1. Job Check-in
  const handleCheckIn = (e) => {
    e.preventDefault();

    if (!workerName || !jobId || !jobTitle || !jobLocation || !currentLocation) {
      alert("Please fill all required job and location details.");
      return;
    }

    const newRecord = {
      id: Date.now(),
      workerName,
      jobId,
      jobTitle,
      jobLocation,
      currentLocation,
      jobDetails,
      contactName,
      contactPhone,
      arrivalConfirmed: false,
      workStatus: "Not Started",
      checkInTime: new Date().toLocaleString(),
      history: [
        {
          message: "Job Check-in completed",
          date: new Date().toLocaleString()
        }
      ]
    };

    setSafetyRecords((prev) => [...prev, newRecord]);

    setWorkerName("");
    setJobId("");
    setJobTitle("");
    setJobLocation("");
    setCurrentLocation("");
    setJobDetails("");
    setContactName("");
    setContactPhone("");

    alert("Job Check-in successful!");
  };

  // 3. Arrival Confirmation
  const confirmArrival = (id) => {
    setSafetyRecords((prev) =>
      prev.map((record) => {
        if (record.id !== id || record.arrivalConfirmed) {
          return record;
        }

        return addHistory(
          {
            ...record,
            arrivalConfirmed: true
          },
          "Worker Arrival Confirmed"
        );
      })
    );
  };

  // 4. Work Started / Completed Status
  const updateWorkStatus = (id, status) => {
    setSafetyRecords((prev) =>
      prev.map((record) => {
        if (record.id !== id) return record;

        if (
          record.workStatus === "Completed" ||
          (status === "Completed" && record.workStatus !== "Started") ||
          (status === "Started" && !record.arrivalConfirmed)
        ) {
          return record;
        }

        return addHistory(
          {
            ...record,
            workStatus: status
          },
          `Work ${status}`
        );
      })
    );
  };

  return (
    <div className="safety-container">

      <div className="safety-header">
        <div>
          <h1>Worker Safety Check-in</h1>
          <p>Manage worker check-ins, arrival confirmation and safety history.</p>
        </div>
      </div>

      {/* 1. JOB CHECK-IN */}
      <div className="safety-card">
        <h2>Job Check-in</h2>

        <form onSubmit={handleCheckIn}>
          <div className="safety-form-grid">

            <div className="safety-form-group">
              <label>Worker Name *</label>
              <input
                type="text"
                value={workerName}
                onChange={(e) => setWorkerName(e.target.value)}
                placeholder="Enter worker name"
                required
              />
            </div>

            <div className="safety-form-group">
              <label>Job ID *</label>
              <input
                type="text"
                value={jobId}
                onChange={(e) => setJobId(e.target.value)}
                placeholder="Enter job ID"
                required
              />
            </div>

            <div className="safety-form-group">
              <label>Job Title *</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Enter job title"
                required
              />
            </div>

            {/* 2. LOCATION AND DETAILS */}
            <div className="safety-form-group">
              <label>Job Location *</label>
              <input
                type="text"
                value={jobLocation}
                onChange={(e) => setJobLocation(e.target.value)}
                placeholder="Enter job location"
                required
              />
            </div>

            <div className="safety-form-group">
              <label>Current Worker Location *</label>
              <input
                type="text"
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value)}
                placeholder="Enter current location"
                required
              />
            </div>

            <div className="safety-form-group full-width">
              <label>Job Details</label>
              <textarea
                value={jobDetails}
                onChange={(e) => setJobDetails(e.target.value)}
                placeholder="Enter job details"
                rows="3"
              />
            </div>

          </div>

          {/* 5. OPTIONAL TRUSTED CONTACT */}
          <div className="safety-section-divider">
            <h3>Optional Trusted Contact</h3>
            <p>Add a trusted contact for safety purposes (Optional).</p>
          </div>

          <div className="safety-form-grid">
            <div className="safety-form-group">
              <label>Trusted Contact Name</label>
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Enter contact name"
              />
            </div>

            <div className="safety-form-group">
              <label>Trusted Contact Phone</label>
              <input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="Enter contact number"
              />
            </div>
          </div>

          <button type="submit" className="safety-primary-btn">
            Job Check-in
          </button>
        </form>
      </div>

      {/* 3 & 4. ARRIVAL AND WORK STATUS */}
      <div className="safety-card">
        <h2>Arrival Confirmation & Work Status</h2>

        {safetyRecords.length === 0 ? (
          <p className="safety-empty">
            No job check-ins available.
          </p>
        ) : (
          <div className="safety-record-list">
            {safetyRecords.map((record) => (
              <div className="safety-record" key={record.id}>

                <div className="safety-record-header">
                  <h3>{record.jobTitle}</h3>
                  <span className="safety-job-id">
                    {record.jobId}
                  </span>
                </div>

                <p><strong>Worker:</strong> {record.workerName}</p>
                <p><strong>Job Location:</strong> {record.jobLocation}</p>
                <p><strong>Current Location:</strong> {record.currentLocation}</p>
                <p><strong>Job Details:</strong> {record.jobDetails || "Not provided"}</p>
                <p><strong>Check-in Time:</strong> {record.checkInTime}</p>

                {record.contactName && (
                  <>
                    <p><strong>Trusted Contact:</strong> {record.contactName}</p>
                    <p><strong>Contact Phone:</strong> {record.contactPhone || "Not provided"}</p>
                  </>
                )}

                <div className="safety-status-row">
                  <div>
                    <strong>Arrival Status:</strong>
                    <span className={record.arrivalConfirmed ? "status-confirmed" : "status-pending"}>
                      {record.arrivalConfirmed ? "Confirmed" : "Pending"}
                    </span>
                  </div>

                  <div>
                    <strong>Work Status:</strong>
                    <span className="status-work">
                      {record.workStatus}
                    </span>
                  </div>
                </div>

                <div className="safety-action-buttons">

                  <button
                    type="button"
                    className="safety-confirm-btn"
                    onClick={() => confirmArrival(record.id)}
                    disabled={record.arrivalConfirmed}
                  >
                    {record.arrivalConfirmed
                      ? "Arrival Confirmed"
                      : "Confirm Arrival"}
                  </button>

                  <button
                    type="button"
                    className="safety-start-btn"
                    onClick={() => updateWorkStatus(record.id, "Started")}
                    disabled={
                      !record.arrivalConfirmed ||
                      record.workStatus !== "Not Started"
                    }
                  >
                    Work Started
                  </button>

                  <button
                    type="button"
                    className="safety-complete-btn"
                    onClick={() => updateWorkStatus(record.id, "Completed")}
                    disabled={record.workStatus !== "Started"}
                  >
                    Work Completed
                  </button>

                </div>

                {!record.arrivalConfirmed && (
                  <p className="safety-note">
                    Confirm arrival before starting work.
                  </p>
                )}

              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6. SAFETY HISTORY */}
      <div className="safety-card">
        <h2>Safety History</h2>

        {safetyRecords.length === 0 ? (
          <p className="safety-empty">
            No safety history available.
          </p>
        ) : (
          <div className="safety-history-list">
            {safetyRecords.map((record) => (
              <div className="safety-history-record" key={record.id}>
                <h3>{record.workerName} - {record.jobTitle}</h3>
                <p><strong>Job ID:</strong> {record.jobId}</p>

                {record.history.map((item, index) => (
                  <div className="safety-history-item" key={index}>
                    <span className="history-dot"></span>
                    <div>
                      <strong>{item.message}</strong>
                      <p>{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BACK TO DASHBOARD */}
      <div className="safety-back-wrapper">
        <button
          type="button"
          className="safety-back-btn"
          onClick={onBack}
        >
          Back to Dashboard
        </button>
      </div>

    </div>
  );
}

export default WorkerSafetyCheckIn;
