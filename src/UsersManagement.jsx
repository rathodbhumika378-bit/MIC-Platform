import React, { useState, useEffect } from "react";
import "./App.css";

function UsersManagement() {
  const [activeTab, setActiveTab] = useState("Users");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);
  const [businesses, setBusinesses] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    const fetchWithFallback = async (url) => {
      try {
        let res = await fetch(url, { headers });
        // Agar token expire ho gaya ho (401), to bina token ke try karein
        if (res.status === 401 && token) {
          res = await fetch(url);
        }
        return res.ok ? await res.json() : [];
      } catch (err) {
        console.error("Fetch error:", url, err);
        return [];
      }
    };

    setLoading(true);
    Promise.all([
      fetchWithFallback("http://127.0.0.1:8000/api/workers/profiles/"),
      fetchWithFallback("http://127.0.0.1:8000/api/workers/businesses/"),
    ])
      .then(([usersData, businessData]) => {
        console.log("API DATA:", usersData, businessData);

        const userList = Array.isArray(usersData)
          ? usersData
          : usersData?.results || [];
        const businessList = Array.isArray(businessData)
          ? businessData
          : businessData?.results || [];

        const mappedUsers = userList.map((w) => ({
          id: w.id,
          name: w.user_name || w.username || w.full_name || "MIC Partner",
          email: w.email || "—",
          phone: w.phone || "—",
          city: w.city || "Ahmedabad",
          skills: w.category_name || w.skills || "Service Partner",
          status: w.is_verified ? "Verified" : "Pending",
        }));

        const mappedBusinesses = businessList.map((b) => ({
          id: b.id,
          name: b.business_name || b.name || "MIC Business",
          email: b.email || b.user_email || "—",
          phone: b.phone || b.contact_phone || "—",
          city: b.city || "Ahmedabad",
          status: b.is_verified ? "Verified" : "Active",
        }));

        setUsers(mappedUsers);
        setBusinesses(mappedBusinesses);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Data load error:", err);
        setLoading(false);
      });
  }, []);

  const data = activeTab === "Users" ? users : businesses;

  const filteredData = search.trim()
    ? data.filter((item) =>
        Object.values(item).some((value) =>
          String(value || "").toLowerCase().includes(search.toLowerCase())
        )
      )
    : data;

  return (
    <div className="users-management">
      <div className="users-heading">
        <div>
          <h2>Users & Businesses LIVE</h2>
          <p>Manage registered users and businesses on MIC platform.</p>
        </div>
      </div>

      <div className="users-summary">
        <div className="user-summary-card">
          <span>👥</span>
          <div>
            <p>Total Users</p>
            <h2>{loading ? "..." : users.length}</h2>
          </div>
        </div>

        <div className="user-summary-card">
          <span>🏢</span>
          <div>
            <p>Total Businesses</p>
            <h2>{loading ? "..." : businesses.length}</h2>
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
                      <span className="user-status">{item.status}</span>
                    </td>
                    <td>
                      <button
                        className="view-user-button"
                        onClick={() => alert(JSON.stringify(item, null, 2))}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-users">
                    {loading
                      ? "Loading..."
                      : `No ${activeTab.toLowerCase()} records found.`}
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