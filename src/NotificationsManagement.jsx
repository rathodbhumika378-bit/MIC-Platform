
import React, { useState } from "react";
import "./App.css";

function NotificationsManagement() {
  const [notifications, setNotifications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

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
    "Emergency Updates"
  ];

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch =
      `${notification.type} ${notification.message} ${notification.recipient}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || notification.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="module-panel">

      <h2>Notifications Management</h2>

      <p>
        Manage platform notifications and updates.
      </p>

      <div className="verification-toolbar">

        <input
          type="text"
          placeholder="Search notifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Notifications</option>

          {notificationTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

      </div>

      <h3>
        All Notifications ({filteredNotifications.length})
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
                  No notifications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      <p className="verification-note">
        Note: Notifications will be loaded from the backend API
        after integration.
      </p>

    </div>
  );
}

export default NotificationsManagement;
