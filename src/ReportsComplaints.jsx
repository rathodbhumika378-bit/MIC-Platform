
import React, { useState } from "react";
import "./App.css";

function ReportsComplaints() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const updateStatus = (id, status) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === id ? { ...report, status } : report
      )
    );
  };

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      `${report.type} ${report.reportedBy} ${report.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || report.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="module-panel">
      <h2>Reports & Complaints</h2>
      <p>Review user reports and manage complaints.</p>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search reports or complaints..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <h3>Report Records ({filteredReports.length})</h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Report Type</th>
              <th>Reported By</th>
              <th>Description</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => (
                <tr key={report.id}>
                  <td>{report.type}</td>
                  <td>{report.reportedBy}</td>
                  <td>{report.description}</td>
                  <td>{report.date}</td>
                  <td>{report.status}</td>
                  <td>
                    <select
                      value={report.status}
                      onChange={(e) =>
                        updateStatus(report.id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Investigating">Investigating</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="verification-empty">
                  No reports or complaints found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="verification-note">
        Note: Report and complaint records will be loaded from
        the backend API after integration.
      </p>
    </div>
  );
}

export default ReportsComplaints;
