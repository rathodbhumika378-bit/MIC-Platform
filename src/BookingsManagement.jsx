import React, { useState, useEffect } from "react";
import "./App.css";

function BookingsManagement() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  const getHeaders = () => {
    const token = localStorage.getItem("micAccessToken");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  useEffect(() => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/jobs/bookings/", {
      headers: getHeaders(),
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        const mapped = list.map((b) => ({
          id: b.id,
          customer: b.customer_name || b.customer || "Customer",
          worker: b.worker_name || `Worker #${b.worker}`,
          job: b.job_title || `Job #${b.job}`,
          date: (b.created_at || "").slice(0, 10) || "—",
          status: b.status || "requested",
        }));
        setBookings(mapped);
      })
      .catch((err) => console.error("Bookings load error:", err))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, newStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, status: newStatus } : booking
      )
    );

    const token = localStorage.getItem("micAccessToken");
    if (!token) return;

    try {
      await fetch(`http://127.0.0.1:8000/api/jobs/bookings/${id}/`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (err) {
      console.error("Booking status update error:", err);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      `${booking.customer} ${booking.worker} ${booking.job}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      booking.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="module-panel">
      <h2>Bookings Management</h2>
      <p>Manage customer bookings and monitor booking status.</p>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search customer, worker or job..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="requested">Requested</option>
          <option value="accepted">Accepted</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <h3>
        Booking Records ({filteredBookings.length}){" "}
        {loading ? "Loading..." : ""}
      </h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Worker</th>
              <th>Job / Service</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.customer}</td>
                  <td>{booking.worker}</td>
                  <td>{booking.job}</td>
                  <td>{booking.date}</td>
                  <td>{booking.status}</td>
                  <td>
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        updateStatus(booking.id, e.target.value)
                      }
                    >
                      <option value="requested">requested</option>
                      <option value="accepted">accepted</option>
                      <option value="completed">completed</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="verification-empty">
                  {loading
                    ? "Loading bookings..."
                    : "No booking records found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookingsManagement;