import React, { useState, useEffect } from "react";
import "./App.css";

function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    setLoading(true);
    Promise.all([
      fetch("http://127.0.0.1:8000/api/jobs/posts/", { headers })
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []),
      fetch("http://127.0.0.1:8000/api/workers/profiles/", { headers })
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []),
      fetch("http://127.0.0.1:8000/api/jobs/bookings/", { headers })
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []),
    ])
      .then(([jobsData, workersData, bookingsData]) => {
        const jobsList = Array.isArray(jobsData)
          ? jobsData
          : jobsData.results || [];
        const workersList = Array.isArray(workersData)
          ? workersData
          : workersData.results || [];
        const bookingsList = Array.isArray(bookingsData)
          ? bookingsData
          : bookingsData.results || [];

        const combined = [
          ...workersList.map((w) => ({
            id: `W-${w.id}`,
            admin: w.user_name || "System",
            action: "Verification",
            description: `Worker profile: ${w.user_name || "Partner"} (${
              w.is_verified ? "Verified" : "Pending"
            })`,
            date: (w.created_at || "").slice(0, 10) || "Recent",
          })),
          ...jobsList.map((j) => ({
            id: `J-${j.id}`,
            admin: j.customer_name || "User",
            action: "Create",
            description: `Job posted: ${j.title || "Untitled Job"}`,
            date: (j.created_at || "").slice(0, 10) || "Recent",
          })),
          ...bookingsList.map((b) => ({
            id: `B-${b.id}`,
            admin: b.customer_name || "User",
            action: "Update",
            description: `Booking #${b.id} status: ${b.status || "requested"}`,
            date: (b.created_at || "").slice(0, 10) || "Recent",
          })),
        ];

        setLogs(combined);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      `${log.admin} ${log.action} ${log.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter = filter === "All" || log.action === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="module-panel">
      <h2>Activity Logs Management</h2>
      <p>Monitor and review administrative activities on the MIC platform.</p>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search activity logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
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
        All Activity Logs ({filteredLogs.length}) {loading ? "Loading..." : ""}
      </h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Log ID</th>
              <th>Admin / User</th>
              <th>Activity</th>
              <th>Description</th>
              <th>Date</th>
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
                  {loading ? "Loading activity logs..." : "No activity logs found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ActivityLogs;