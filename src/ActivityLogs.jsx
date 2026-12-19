
import React, { useState } from "react";
import "./App.css";

function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      `${log.admin} ${log.action} ${log.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || log.action === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="module-panel">

      <h2>Activity Logs Management</h2>

      <p>
        Monitor and review administrative activities on the MIC platform.
      </p>

      <div className="verification-toolbar">

        <input
          type="text"
          placeholder="Search activity logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Activities</option>
          <option value="Login">Login</option>
          <option value="Logout">Logout</option>
          <option value="Create">Create</option>
          <option value="Update">Update</option>
          <option value="Delete">Delete</option>
          <option value="Verification">Verification</option>
          <option value="Moderation">Moderation</option>
        </select>

      </div>

      <h3>
        All Activity Logs ({filteredLogs.length})
      </h3>

      <div className="verification-table">

        <table>
          <thead>
            <tr>
              <th>Log ID</th>
              <th>Admin</th>
              <th>Activity</th>
              <th>Description</th>
              <th>Date & Time</th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>{log.id}</td>
                  <td>{log.admin}</td>
                  <td>{log.action}</td>
                  <td>{log.description}</td>
                  <td>{log.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="verification-empty">
                  No activity logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      <p className="verification-note">
        Note: Administrative activity logs will be loaded
        from the backend API after integration.
      </p>

    </div>
  );
}

export default ActivityLogs;
