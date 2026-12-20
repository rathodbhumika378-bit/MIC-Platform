import React, { useState, useEffect } from "react";
import "./App.css";

function CommunityManagement() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    setLoading(true);
    fetch("http://127.0.0.1:8000/api/social/posts/", { headers })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        const mapped = list.map((p) => ({
          id: p.id,
          category: "Community Post",
          name: p.user_name || "MIC User",
          description: p.caption || "—",
          location: p.city || "Ahmedabad",
          status: "Pending",
        }));
        setRequests(mapped);
      })
      .catch((err) => console.error("Community load error:", err))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = (id, status) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
  };

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      `${request.category} ${request.name} ${request.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter = filter === "All" || request.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="module-panel">
      <h2>Community Management</h2>
      <p>Manage community help requests and posts.</p>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search community requests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <h3>
        Community Help Requests ({filteredRequests.length}){" "}
        {loading ? "Loading..." : ""}
      </h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Help Category</th>
              <th>Requested By</th>
              <th>Description</th>
              <th>Location</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.category}</td>
                  <td>{request.name}</td>
                  <td>{request.description}</td>
                  <td>{request.location}</td>
                  <td>{request.status}</td>
                  <td>
                    <select
                      value={request.status}
                      onChange={(e) =>
                        updateStatus(request.id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="verification-empty">
                  {loading
                    ? "Loading community requests..."
                    : "No community help requests found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CommunityManagement;