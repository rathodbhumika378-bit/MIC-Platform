import React, { useState, useEffect } from "react";
import "./App.css";

function NotificationsManagement() {
  const [notifications, setNotifications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  const notificationTypes = [
    "Job Requests",
    "Booking Updates",
    "Messages",
    "Likes",
    "Comments",
    "Followers",
    "Mentions",
    "Business Enquiries",
    "Learning",
    "Community",
    "Emergency Updates",
    "General",
  ];

  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    setLoading(true);
    fetch("http://127.0.0.1:8000/api/communications/notifications/", {
      headers,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        const mapped = list.map((n) => ({
          id: n.id,
          type: n.notification_type || n.title || "General",
          message: n.message || n.title || "—",
          recipient: n.recipient_name || n.user_name || n.user || "MIC User",
          date: (n.created_at || "").slice(0, 10) || "—",
        }));
        setNotifications(mapped);
      })
      .catch((err) => console.error("Notifications load error:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch =
      `${notification.type} ${notification.message} ${notification.recipient}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      notification.type.toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="module-panel">
      <h2>Notifications Management</h2>
      <p>Manage platform notifications and updates.</p>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search notifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Notifications</option>
          {notificationTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <h3>
        All Notifications ({filteredNotifications.length}){" "}
        {loading ? "Loading..." : ""}
      </h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Notification Type</th>
              <th>Message</th>
              <th>Recipient</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => (
                <tr key={notification.id}>
                  <td>{notification.type}</td>
                  <td>{notification.message}</td>
                  <td>{notification.recipient}</td>
                  <td>{notification.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="verification-empty">
                  {loading
                    ? "Loading notifications..."
                    : "No notifications found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default NotificationsManagement;