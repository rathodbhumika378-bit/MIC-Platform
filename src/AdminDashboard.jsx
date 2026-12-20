import React, { useState, useEffect } from "react";
import "./App.css";
import "./MICHome.css";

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
  onOpenFamilyAccount,
  onOpenWorkerSafety
}) {
  const [activePage, setActivePage] = useState("Home");
  const [searchText, setSearchText] = useState("");

  const adminFeatures = [
    { name: "Users & Businesses", icon: "👥", description: "Manage users and businesses" },
    { name: "Worker Verification", icon: "🛡️", description: "Verify worker details" },
    { name: "Categories", icon: "📂", description: "Manage service categories" },
    { name: "Jobs", icon: "💼", description: "Manage job listings" },
    { name: "Bookings", icon: "📅", description: "Manage service bookings" },
    { name: "Content Moderation", icon: "🎬", description: "Manage platform content" },
    { name: "Reports & Complaints", icon: "📋", description: "Manage complaints and reports" },
    { name: "Learning & Certificates", icon: "🏆", description: "Manage certificates" },
    { name: "Community", icon: "🤝", description: "Manage community activities" },
    { name: "Notifications", icon: "🔔", description: "Manage notifications" },
    { name: "Activity Logs", icon: "📊", description: "View platform activities" },
    { name: "Security Settings", icon: "⚙️", description: "Manage security settings" }
  ];

  const micFeatures = [
    { name: "Digital Skills", icon: "📚", description: "Digital skills and worker information", action: onOpenDigitalSkill },
    { name: "Before & After Gallery", icon: "🖼️", description: "Showcase completed projects", action: onOpenGallery },
    { name: "Learning Academy", icon: "🎓", description: "Courses, lessons and quizzes", action: onOpenLearningAcademy },
    { name: "Referral Management", icon: "🎁", description: "Manage referrals and invitations", action: onOpenReferral },
    { name: "Community Help", icon: "🤝", description: "Community support and assistance", action: onOpenCommunityHelp },
    { name: "Lost and Found", icon: "🔍", description: "Manage lost and found items", action: onOpenLostAndFound },
    { name: "Family Account", icon: "👨‍👩‍👧", description: "Manage family members and services", action: onOpenFamilyAccount },
    { name: "Worker Safety Check-in", icon: "🛡️", description: "Worker safety and check-ins", action: onOpenWorkerSafety }
  ];

  const allFeatures = [...adminFeatures, ...micFeatures];

  const [counts, setCounts] = useState({
    users: 0,
    businesses: 0,
    pending: 0,
    jobs: 0,
  });

  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    const fetchWithFallback = async (url) => {
      try {
        let res = await fetch(url, { headers });
        if (res.status === 401 && token) {
          res = await fetch(url);
        }
        return res.ok ? await res.json() : [];
      } catch {
        return [];
      }
    };

    Promise.all([
      fetchWithFallback("http://127.0.0.1:8000/api/workers/profiles/"),
      fetchWithFallback("http://127.0.0.1:8000/api/jobs/posts/"),
      fetchWithFallback("http://127.0.0.1:8000/api/jobs/bookings/"),
    ]).then(([workersData, jobsData, bookingsData]) => {
      const workersList = Array.isArray(workersData)
        ? workersData
        : workersData.results || [];
      const jobsList = Array.isArray(jobsData)
        ? jobsData
        : jobsData.results || [];
      const bookingsList = Array.isArray(bookingsData)
        ? bookingsData
        : bookingsData.results || [];

      setCounts({
        users: workersList.length,
        businesses: bookingsList.length,
        pending: workersList.filter((w) => !w.is_verified).length,
        jobs: jobsList.length,
      });
    });
  }, []);

  const stats = [
    { title: "Total Users", value: String(counts.users), icon: "👥" },
    { title: "Total Bookings", value: String(counts.businesses), icon: "📅" },
    { title: "Pending Verification", value: String(counts.pending), icon: "🛡️" },
    { title: "Total Jobs", value: String(counts.jobs), icon: "💼" },
  ];

  const openFeature = (feature) => {
    if (feature.action) {
      feature.action();
    } else {
      setActivePage(feature.name);
    }
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    setActivePage("Explore");
  };

  const renderAdminModule = () => {
    switch (activePage) {
      case "Users & Businesses":
        return <UsersManagement />;
      case "Worker Verification":
        return <WorkerVerification />;
      case "Categories":
        return <CategoriesManagement />;
      case "Jobs":
        return <JobsManagement />;
      case "Bookings":
        return <BookingsManagement />;
      case "Content Moderation":
        return <ContentModeration />;
      case "Reports & Complaints":
        return <ReportsComplaints />;
      case "Learning & Certificates":
        return <LearningCertificates />;
      case "Community":
        return <CommunityManagement />;
      case "Notifications":
        return <NotificationsManagement />;
      case "Activity Logs":
        return <ActivityLogs />;
      case "Security Settings":
        return <SecuritySettings />;
      default:
        return null;
    }
  };

  const renderFeatureCards = (features) => {
    const filteredFeatures = features.filter(feature =>
      feature.name.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
      <section className="mic-feature-grid">
        {filteredFeatures.map((feature) => (
          <button
            className="mic-feature-card"
            key={feature.name}
            onClick={() => openFeature(feature)}
          >
            <span className="mic-feature-icon">{feature.icon}</span>
            <strong>{feature.name}</strong>
            <p>{feature.description}</p>
            <span className="feature-open">Open →</span>
          </button>
        ))}
      </section>
    );
  };

  return (
    <div className="mic-home">

      {/* SIDEBAR */}

      <aside className="mic-sidebar">

        <div className="mic-logo">
          MIC
          <small>MY INDIAN CLUB</small>
        </div>

        <nav className="mic-nav">

          {[
            { name: "Home", icon: "🏠" },
            { name: "Quick Access", icon: "⚡" },
            { name: "Platform Overview", icon: "📊" },
            { name: "Admin Management", icon: "⚙️" },
            { name: "Explore", icon: "🔍" }
          ].map((item) => (
            <button
              key={item.name}
              className={activePage === item.name ? "active" : ""}
              onClick={() => {
                setActivePage(item.name);
                setSearchText("");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}

          <button
            onClick={() => setActivePage("Notifications")}
            className={activePage === "Notifications" ? "active" : ""}
          >
            <span className="nav-icon">🔔</span>
            <span>Notifications</span>
          </button>

          <button onClick={onLogout}>
            <span className="nav-icon">🚪</span>
            <span>Logout</span>
          </button>

        </nav>

        <div className="mic-sidebar-bottom">
          <strong>MIC Administration</strong>
          <p>Manage your platform</p>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="mic-content">

        {/* TOPBAR */}

        <header className="mic-topbar">

          <div>
            <h2>{activePage === "Home" ? "MIC" : activePage}</h2>
            <p>My Indian Club</p>
          </div>

          <input
            type="text"
            className="mic-search"
            placeholder="Search MIC features..."
            value={searchText}
            onChange={handleSearch}
          />

          <div className="mic-top-icons">
            <span
              title="Notifications"
              onClick={() => setActivePage("Notifications")}
            >
              🔔
            </span>
            <span title="Administrator">👤</span>
          </div>

        </header>

        {/* HOME */}

        {activePage === "Home" && (
          <>
            <section className="mic-welcome">
              <h1>Welcome to MIC! 👋</h1>
              <p>
                Your My Indian Club platform. Manage services,
                workers, businesses and community activities.
              </p>
            </section>

            <section className="mic-activity">
              <h2>Recent Activity</h2>

              <div className="mic-empty-state">
                <span>📂</span>
                <h3>No activity available</h3>
                <p>
                  Platform activities will appear here after
                  backend API integration.
                </p>
              </div>
            </section>
          </>
        )}

        {/* QUICK ACCESS */}

        {activePage === "Quick Access" && (
          <>
            <section className="mic-welcome">
              <h1>Quick Access</h1>
              <p>Access MIC additional modules.</p>
            </section>

            {renderFeatureCards(micFeatures)}
          </>
        )}

        {/* PLATFORM OVERVIEW */}

        {activePage === "Platform Overview" && (
          <>
            <section className="mic-welcome">
              <h1>Platform Overview</h1>
              <p>Overview of MIC platform statistics.</p>
            </section>

            <section className="mic-stats-grid">
              {stats.map((stat) => (
                <div className="mic-stat-card" key={stat.title}>
                  <span>{stat.icon}</span>
                  <div>
                    <p>{stat.title}</p>
                    <h2>{stat.value}</h2>
                  </div>
                </div>
              ))}
            </section>
          </>
        )}

        {/* ADMIN MANAGEMENT */}

        {activePage === "Admin Management" && (
          <>
            <section className="mic-welcome">
              <h1>Admin Management</h1>
              <p>Manage MIC platform administration modules.</p>
            </section>

            {renderFeatureCards(adminFeatures)}
          </>
        )}

        {/* EXPLORE */}

        {activePage === "Explore" && (
          <>
            <section className="mic-welcome">
              <h1>Explore MIC ✨</h1>
              <p>Discover MIC features and administration modules.</p>
            </section>

            <h2 className="mic-section-title">MIC Features</h2>
            {renderFeatureCards(micFeatures)}

            <h2 className="mic-section-title">Admin Management</h2>
            {renderFeatureCards(adminFeatures)}
          </>
        )}

        {/* SEARCH RESULTS */}

        {searchText && activePage === "Explore" && (
          <section className="mic-search-results">
            <h2>Search Results</h2>
            {renderFeatureCards(allFeatures)}
          </section>
        )}

        {/* ADMIN MODULE PAGES */}

        {adminFeatures.some(feature => feature.name === activePage) && (
          <section className="mic-module-content">

            {renderAdminModule()}

            <div className="module-back-wrapper">
              <button
                className="module-back-btn"
                onClick={() => setActivePage("Admin Management")}
              >
                ← Back to Admin Management
              </button>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;