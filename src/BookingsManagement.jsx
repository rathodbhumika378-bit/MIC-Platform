
import React, { useState } from "react";
import "./App.css";

function BookingsManagement() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const updateStatus = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id
          ? { ...booking, status: newStatus }
          : booking
      )
    );
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      `${booking.customer} ${booking.worker} ${booking.job}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || booking.status === statusFilter;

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
          <option value="Posted">Posted</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <h3>Booking Records ({filteredBookings.length})</h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Worker</th>
              <th>Job / Service</th>
              <th>Required Date</th>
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
                    {booking.status === "Pending" ? (
                      <>
                        <button
                          className="verify-approve"
                          onClick={() =>
                            updateStatus(booking.id, "Accepted")
                          }
                        >
                          Accept
                        </button>

                        <button
                          className="verify-reject"
                          onClick={() =>
                            updateStatus(booking.id, "Cancelled")
                          }
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          updateStatus(booking.id, e.target.value)
                        }
                      >
                        <option value="Posted">Posted</option>
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="verification-empty">
                  No booking records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="verification-note">
        Note: Booking records will be loaded from the backend API
        after integration.
      </p>
    </div>
  );
}

export default BookingsManagement;
