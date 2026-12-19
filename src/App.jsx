
import React, { useState, useEffect } from "react";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";
import DigitalSkillID from "./DigitalSkillID";
import BeforeAfterGallery from "./BeforeAfterGallery";
import LearningAcademy from "./LearningAcademy";
import ReferralManagement from "./ReferralManagement";
import CommunityHelp from "./CommunityHelp";
import LostAndFound from "./LostAndFound";
import FamilyAccount from "./FamilyAccount";
import WorkerSafetyCheckIn from "./WorkerSafetyCheckIn";

function getCurrentPage() {
  const path = window.location.pathname;

  if (path === "/digital-skills") return "DigitalSkillID";
  if (path === "/before-after-gallery") return "BeforeAfterGallery";
  if (path === "/learning-academy") return "LearningAcademy";
  if (path === "/referral-management") return "ReferralManagement";
  if (path === "/community-help") return "CommunityHelp";
  if (path === "/lost-and-found") return "LostAndFound";
  if (path === "/family-account") return "FamilyAccount";
  if (path === "/worker-safety-check-in") return "WorkerSafetyCheckIn";

  return "Dashboard";
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState(getCurrentPage);

  useEffect(() => {
    const handleBack = () => {
      setCurrentPage(getCurrentPage());
    };

    window.addEventListener("popstate", handleBack);

    return () => {
      window.removeEventListener("popstate", handleBack);
    };
  }, []);

  const navigate = (path, page) => {
    window.history.pushState({}, "", path);
    setCurrentPage(page);
  };

  const goToDashboard = () => {
    navigate("/", "Dashboard");
  };

  if (!isLoggedIn) {
    return (
      <AdminLogin onLogin={() => setIsLoggedIn(true)} />
    );
  }

  if (currentPage === "DigitalSkillID") {
    return <DigitalSkillID onBack={goToDashboard} />;
  }

  if (currentPage === "BeforeAfterGallery") {
    return (
      <div>
        <BeforeAfterGallery />

        <div className="gallery-dashboard-wrapper">
          <button
            onClick={goToDashboard}
            className="gallery-back-btn"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (currentPage === "LearningAcademy") {
    return <LearningAcademy onBack={goToDashboard} />;
  }

  if (currentPage === "ReferralManagement") {
    return <ReferralManagement onBack={goToDashboard} />;
  }

  if (currentPage === "CommunityHelp") {
    return <CommunityHelp onBack={goToDashboard} />;
  }

  if (currentPage === "LostAndFound") {
    return <LostAndFound onBack={goToDashboard} />;
  }

  if (currentPage === "FamilyAccount") {
    return <FamilyAccount onBack={goToDashboard} />;
  }

  if (currentPage === "WorkerSafetyCheckIn") {
    return <WorkerSafetyCheckIn onBack={goToDashboard} />;
  }

  return (
    <AdminDashboard
      onLogout={() => {
        setIsLoggedIn(false);
        goToDashboard();
      }}
      onOpenDigitalSkill={() =>
        navigate("/digital-skills", "DigitalSkillID")
      }
      onOpenGallery={() =>
        navigate("/before-after-gallery", "BeforeAfterGallery")
      }
      onOpenLearningAcademy={() =>
        navigate("/learning-academy", "LearningAcademy")
      }
      onOpenReferral={() =>
        navigate("/referral-management", "ReferralManagement")
      }
      onOpenCommunityHelp={() =>
        navigate("/community-help", "CommunityHelp")
      }
      onOpenLostAndFound={() =>
        navigate("/lost-and-found", "LostAndFound")
      }
      onOpenFamilyAccount={() =>
        navigate("/family-account", "FamilyAccount")
      }
      onOpenWorkerSafety={() =>
        navigate("/worker-safety-check-in", "WorkerSafetyCheckIn")
      }
    />
  );
}

export default App;
