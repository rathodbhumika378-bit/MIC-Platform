
import React, { useState } from "react";
import "./App.css";

import UsersManagement from "./UsersManagement";
import WorkerVerification from "./WorkerVerification";
import CategoriesManagement from "./CategoriesManagement";
import JobsManagement from "./JobsManagement";
import BookingsManagement from "./BookingsManagement";
import ContentModeration from "./ContentModeration";
import ReportsComplaints from "./ReportsComplaints";
import LearningCertificates from "./LearningCertificates";
import CommunityManagement from "./CommunityManagement";
import NotificationsManagement from "./NotificationsManagement";
import ActivityLogs from "./ActivityLogs";
import SecuritySettings from "./SecuritySettings";

function AdminDashboard({
  onLogout,
  onOpenDigitalSkill,
  onOpenGallery,
  onOpenLearningAcademy,
  onOpenReferral,
  onOpenCommunityHelp,
  onOpenLostAndFound,
  onOpenFamilyAccount
}) {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    "Dashboard",
    "Users & Businesses",
    "Worker Verification",
    "Categories",
    "Jobs",
    "Bookings",
    "Content Moderation",
    "Reports & Complaints",
    "Learning & Certificates",
    "Community",
    "Notifications",
    "Activity Logs",
    "Security Settings",
  ];

  const stats = [
    { title: "Total Users", value: "0", icon: "👥" },
    { title: "Total Businesses", value: "0", icon: "🏢" },
    { title: "Pending Verification", value: "0", icon: "🛡️" },
    { title: "Total Jobs", value: "0", icon: "💼" },
    { title: "Total Bookings", value: "0", icon: "📅" },
    { title: "Reports & Complaints", value: "0", icon: "📋" },
  ];

  const handleNavigation = (item) => {
    setActivePage(item);
  };

  return (
    <div className="mic-admin">

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <h2>MIC</h2>
          <p>My Indian Club</p>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="admin-nav">
          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activePage === item ? "nav-item active" : "nav-item"
              }
              onClick={() => handleNavigation(item)}
            >
              {item === "Dashboard" ? "▦" : "›"}
              <span>{item}</span>
            </button>
          ))}
        </nav>

        {/* Separate Digital Skills Page */}
        <button
          className="nav-item"
          onClick={onOpenDigitalSkill}
        >
          <span>📚</span>
          <span>Digital Skills</span>
        </button>

        {/* Separate Before & After Gallery Page */}
        <button
          className="nav-item"
          onClick={onOpenGallery}
        >
          <span>🖼️</span>
          <span>Before & After Gallery</span>
        </button>

        {/* Separate Learning Academy Page */}
        <button
          className="nav-item"
          onClick={onOpenLearningAcademy}
        >
          <span>🎓</span>
          <span>Learning Academy</span>
        </button>

        {/* Separate Referral Management Page */}
        <button
          className="nav-item"
          onClick={onOpenReferral}
        >
          <span>🎁</span>
          <span>Referral Management</span>
        </button>

        {/* Separate Community Help Page */}
        <button
          className="nav-item"
          onClick={onOpenCommunityHelp}
        >
          <span>🤝</span>
          <span>Community Help</span>
        </button>

        {/* Separate Lost and Found Page */}
        <button
          className="nav-item"
          onClick={onOpenLostAndFound}
        >
          <span>🔍</span>
          <span>Lost and Found</span>
        </button>

        {/* Separate Family Account Page */}
        <button
          className="nav-item"
          onClick={onOpenFamilyAccount}
        >
          <span>👨‍👩‍👧‍👦</span>
          <span>Family Account</span>
        </button>

        <button className="logout-button" onClick={onLogout}>
          ⇥ <span>Logout</span>
        </button>

      </aside>

      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <h1>{activePage}</h1>
            <p>MIC Administration Panel</p>
          </div>

          <div className="admin-profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Admin</small>
            </div>
          </div>
        </header>

        {activePage === "Dashboard" ? (
          <>
            <section className="welcome-section">
              <div>
                <h2>Welcome to MIC Admin Panel!</h2>
                <p>
                  Manage users, workers, businesses and platform activities
                  from one place.
                </p>
              </div>
              <span className="welcome-icon">✦</span>
            </section>

            <h2 className="section-heading">Platform Overview</h2>

            <section className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-icon">{stat.icon}</div>
                  <div>
                    <p>{stat.title}</p>
                    <h2>{stat.value}</h2>
                  </div>
                </div>
              ))}
            </section>

            <h2 className="section-heading">Admin Management</h2>

            <section className="management-grid">
              {menuItems.slice(1).map((item, index) => (
                <button
                  className="management-card"
                  key={item}
                  onClick={() => handleNavigation(item)}
                >
                  <span className="management-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{item}</strong>
                  <span className="management-arrow">→</span>
                </button>
              ))}
            </section>

            <section className="activity-panel">
              <div className="panel-heading">
                <h2>Recent Activity</h2>
                <span>Activity Logs</span>
              </div>

              <div className="empty-state">
                <span>📂</span>
                <h3>No activity available</h3>
                <p>
                  Platform activity records will appear here after backend
                  integration.
                </p>
              </div>
            </section>
          </>

        ) : activePage === "Users & Businesses" ? (
          <UsersManagement />

        ) : activePage === "Worker Verification" ? (
          <WorkerVerification />

        ) : activePage === "Categories" ? (
          <CategoriesManagement />

        ) : activePage === "Jobs" ? (
          <JobsManagement />

        ) : activePage === "Bookings" ? (
          <BookingsManagement />

        ) : activePage === "Content Moderation" ? (
          <ContentModeration />

        ) : activePage === "Reports & Complaints" ? (
          <ReportsComplaints />

        ) : activePage === "Learning & Certificates" ? (
          <LearningCertificates />

        ) : activePage === "Community" ? (
          <CommunityManagement />

        ) : activePage === "Notifications" ? (
          <NotificationsManagement />

        ) : activePage === "Activity Logs" ? (
          <ActivityLogs />

        ) : activePage === "Security Settings" ? (
          <SecuritySettings />

        ) : (
          <section className="module-panel">
            <div className="module-icon">✦</div>
            <h2>{activePage}</h2>
            <p>
              Manage {activePage.toLowerCase()} according to the MIC
              requirements.
            </p>
            <p className="module-note">
              This module's data and actions will be connected with Django
              APIs.
            </p>
          </section>
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;
