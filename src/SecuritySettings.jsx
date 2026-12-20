import React, { useState, useEffect } from "react";
import "./App.css";

function SecuritySettings() {
  const [settings, setSettings] = useState({
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: true,
    strongPassword: true,
    fileValidation: true,
    adminAccess: true,
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("micSecuritySettings");
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const handleChange = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem("micSecuritySettings", JSON.stringify(settings));
    setSaved(true);
  };

  const securityOptions = [
    {
      key: "twoFactor",
      title: "Two-Factor Authentication",
      description: "Add an extra verification step for admin login.",
    },
    {
      key: "loginAlerts",
      title: "Login Alerts",
      description: "Enable alerts for login activities.",
    },
    {
      key: "sessionTimeout",
      title: "Session Timeout",
      description: "Automatically end inactive admin sessions.",
    },
    {
      key: "strongPassword",
      title: "Strong Password Policy",
      description: "Require strong passwords for user accounts.",
    },
    {
      key: "fileValidation",
      title: "File Upload Validation",
      description: "Validate uploaded files for security.",
    },
    {
      key: "adminAccess",
      title: "Admin Access Control",
      description: "Restrict administrative actions to authorized admins.",
    },
  ];

  return (
    <div className="module-panel">
      <h2>Security Settings</h2>
      <p>Manage platform security and administrative access settings.</p>

      <div className="card">
        <h3>Security Overview</h3>
        <p>
          Configure security preferences to help protect the MIC platform and
          its users.
        </p>
      </div>

      <h3>Security Controls</h3>

      <div className="settings-list">
        {securityOptions.map((option) => (
          <div className="card" key={option.key}>
            <div>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
            </div>

            <label>
              <input
                type="checkbox"
                checked={settings[option.key]}
                onChange={() => handleChange(option.key)}
              />
              {settings[option.key] ? "Enabled" : "Disabled"}
            </label>
          </div>
        ))}
      </div>

      <button type="button" onClick={handleSave}>
        Save Security Settings
      </button>

      {saved && (
        <p className="verification-note">
          Security settings saved successfully!
        </p>
      )}
    </div>
  );
}

export default SecuritySettings;