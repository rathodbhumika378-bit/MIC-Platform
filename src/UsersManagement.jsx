
import React, { useState } from "react";
import "./App.css";

function UsersManagement() {
  const [activeTab, setActiveTab] = useState("Users");
  const [search, setSearch] = useState("");

  const [users] = useState([]);
  const [businesses] = useState([]);

  const data = activeTab === "Users" ? users : businesses;

  const filteredData = data.filter((item) =>
    Object.values(item).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="users-management">
      <div className="users-heading">
        <div>
          <h2>Users & Businesses</h2>
          <p>Manage registered users and businesses on MIC platform.</p>
        </div>
      </div>

      <div className="users-summary">
        <div className="user-summary-card">
          <span>👥</span>
          <div>
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="user-summary-card">
          <span>🏢</span>
          <div>
            <p>Total Businesses</p>
            <h2>{businesses.length}</h2>
          </div>
        </div>
      </div>

      <div className="users-panel">
        <div className="users-tabs">
          <button
            className={activeTab === "Users" ? "selected" : ""}
            onClick={() => setActiveTab("Users")}
          >
            Users
          </button>

          <button
            className={activeTab === "Businesses" ? "selected" : ""}
            onClick={() => setActiveTab("Businesses")}
          >
            Businesses
          </button>
        </div>

        <div className="users-toolbar">
          <input
            type="text"
            placeholder={`Search ${activeTab.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
              {activeTab === "Users" ? (
                <tr>
                  <th>User Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              ) : (
                <tr>
                  <th>Business Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              )}
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <tr key={item.id || index}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>
                      <span className="user-status">
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="view-user-button"
                        onClick={() =>
                          alert(JSON.stringify(item, null, 2))
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-users">
                    No {activeTab.toLowerCase()} records found.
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

export default UsersManagement;
