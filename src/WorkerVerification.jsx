
import React, { useState } from "react";
import "./App.css";

function WorkerVerification() {
  const [activeTab, setActiveTab] = useState("Pending");
  const [search, setSearch] = useState("");

  const workers = [];

  const filteredWorkers = workers.filter((worker) => {
    const matchesStatus = worker.status === activeTab;
    const matchesSearch =
      worker.name.toLowerCase().includes(search.toLowerCase()) ||
      worker.email.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="worker-verification">
      <div className="verification-heading">
        <h2>Worker Verification</h2>
        <p>Review and manage worker verification requests on MIC platform.</p>
      </div>

      <div className="verification-tabs">
        {["Pending", "Approved", "Rejected"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "verification-active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="verification-panel">
        <div className="verification-toolbar">
          <h3>{activeTab} Workers</h3>

          <input
            type="text"
            placeholder="Search worker name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="verification-table-wrapper">
          <table className="verification-table">
            <thead>
              <tr>
                <th>Worker Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Verification Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredWorkers.length > 0 ? (
                filteredWorkers.map((worker) => (
                  <tr key={worker.id}>
                    <td>{worker.name}</td>
                    <td>{worker.email}</td>
                    <td>{worker.phone}</td>
                    <td>{worker.status}</td>
                    <td>
                      {worker.status === "Pending" && (
                        <>
                          <button className="verify-approve">
                            Approve
                          </button>
                          <button className="verify-reject">
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="verification-empty">
                    No {activeTab.toLowerCase()} verification requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="verification-note">
          Worker verification records and approval actions will be connected
          with Django APIs.
        </p>
      </div>
    </div>
  );
}

export default WorkerVerification;
