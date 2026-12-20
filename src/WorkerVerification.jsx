import React, { useState, useEffect } from "react";
import "./App.css";

function WorkerVerification() {
  const [activeTab, setActiveTab] = useState("Pending");
  const [search, setSearch] = useState("");
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(false);

  const getHeaders = () => {
    const token = localStorage.getItem("micAccessToken");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const loadWorkers = () => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/workers/profiles/", {
      headers: getHeaders(),
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        const mapped = list.map((w) => ({
          id: w.id,
          name: w.user_name || w.username || w.full_name || "MIC Partner",
          email: w.email || "—",
          phone: w.phone || "—",
          status: w.is_verified ? "Approved" : "Pending",
        }));
        setWorkers(mapped);
      })
      .catch((err) => console.error("Workers load error:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadWorkers();
  }, []);

  const handleVerify = async (id, isApproved) => {
    const token = localStorage.getItem("micAccessToken");
    if (!token) {
      alert("Approve/Reject karne ke liye pehle Login karein!");
      return;
    }

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/workers/profiles/${id}/`,
        {
          method: "PATCH",
          headers: getHeaders(),
          body: JSON.stringify({ is_verified: isApproved }),
        }
      );

      if (res.ok) {
        setWorkers((prev) =>
          prev.map((w) =>
            w.id === id
              ? { ...w, status: isApproved ? "Approved" : "Rejected" }
              : w
          )
        );
      } else {
        alert("Update nahi hua. Admin/staff permission check karein.");
      }
    } catch (err) {
      console.error("Verify update error:", err);
    }
  };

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
          <h3>
            {activeTab} Workers {loading ? "(Loading...)" : ""}
          </h3>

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
                          <button
                            className="verify-approve"
                            onClick={() => handleVerify(worker.id, true)}
                          >
                            Approve
                          </button>
                          <button
                            className="verify-reject"
                            onClick={() => handleVerify(worker.id, false)}
                          >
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
                    {loading
                      ? "Loading workers..."
                      : `No ${activeTab.toLowerCase()} verification requests found.`}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default WorkerVerification;