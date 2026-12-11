
import React, { useState } from "react";
import "./CommunityHelp.css";

function CommunityHelp({ onBack }) {
  const [activeTab, setActiveTab] = useState("Help Requests");

  const [requests, setRequests] = useState([
    {
      id: 1,
      category: "Medical Help",
      name: "Rahul Patel",
      location: "Ahmedabad",
      description: "Need medical assistance for an elderly person.",
      photo: "medical-help.jpg",
      date: "10-12-2026",
      status: "Pending",
      responses: ["We are ready to help."]
    },
    {
      id: 2,
      category: "Education Help",
      name: "Amit Shah",
      location: "Surat",
      description: "Looking for educational support for children.",
      photo: "education.jpg",
      date: "09-12-2026",
      status: "In Progress",
      responses: ["Please share more details."]
    }
  ]);

  const [category, setCategory] = useState("Medical Help");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);
  const [responseText, setResponseText] = useState({});
  
  const categories = [
    "Medical Help",
    "Education Help",
    "Food Help",
    "Financial Help",
    "Emergency Help",
    "Other"
  ];

  const addRequest = () => {
    if (!name.trim() || !location.trim() || !description.trim()) {
      alert("Please fill all required fields!");
      return;
    }

    const newRequest = {
      id: Date.now(),
      category,
      name,
      location,
      description,
      photo: photo ? photo.name : "No Photo",
      date: new Date().toLocaleDateString("en-GB"),
      status: "Pending",
      responses: []
    };

    setRequests([...requests, newRequest]);

    setName("");
    setLocation("");
    setDescription("");
    setPhoto(null);

    alert("Help request added successfully!");
    setActiveTab("Help Requests");
  };

  const addResponse = (id) => {
    const response = responseText[id];

    if (!response || !response.trim()) {
      alert("Please enter a response!");
      return;
    }

    setRequests(
      requests.map((item) =>
        item.id === id
          ? {
              ...item,
              responses: [...item.responses, response]
            }
          : item
      )
    );

    setResponseText({
      ...responseText,
      [id]: ""
    });
  };

  const updateStatus = (id, status) => {
    setRequests(
      requests.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const pending = requests.filter(
    (item) => item.status === "Pending"
  ).length;

  const inProgress = requests.filter(
    (item) => item.status === "In Progress"
  ).length;

  const completed = requests.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div className="community-help-page">

      {/* Header */}
      <div className="community-help-header">
        <div>
          <h1>Community Help</h1>
          <p>Manage community assistance and help requests.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="community-help-stats">
        <div className="community-help-stat-card">
          <h3>{requests.length}</h3>
          <p>Total Requests</p>
        </div>

        <div className="community-help-stat-card">
          <h3>{pending}</h3>
          <p>Pending Requests</p>
        </div>

        <div className="community-help-stat-card">
          <h3>{inProgress}</h3>
          <p>In Progress</p>
        </div>

        <div className="community-help-stat-card">
          <h3>{completed}</h3>
          <p>Completed</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="community-help-content">

        {/* Tabs */}
        <div className="community-help-tabs">
          {[
            "Help Requests",
            "Create Request",
            "Community Feed",
            "Request History"
          ].map((tab) => (
            <button
              key={tab}
              className={
                activeTab === tab
                  ? "community-help-tab active"
                  : "community-help-tab"
              }
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Help Requests */}
        {activeTab === "Help Requests" && (
          <div className="community-help-panel">
            <h2>Help Requests</h2>

            <div className="community-help-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.category}</td>
                      <td>{item.location}</td>
                      <td>{item.date}</td>
                      <td>
                        <select
                          value={item.status}
                          onChange={(e) =>
                            updateStatus(item.id, e.target.value)
                          }
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create Request */}
        {activeTab === "Create Request" && (
          <div className="community-help-panel">
            <h2>Create Help Request</h2>

            <div className="community-help-form">

              <label>Help Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <label>Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label>Location</label>
              <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

              <label>Description</label>
              <textarea
                placeholder="Describe your help request"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
              />

              <label>Upload Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setPhoto(e.target.files[0] || null)
                }
              />

              <button onClick={addRequest}>
                Submit Help Request
              </button>
            </div>
          </div>
        )}

        {/* Community Feed */}
        {activeTab === "Community Feed" && (
          <div className="community-help-panel">
            <h2>Community Feed</h2>

            {requests.map((item) => (
              <div className="community-feed-card" key={item.id}>
                <h3>{item.category}</h3>

                <p><strong>Name:</strong> {item.name}</p>
                <p><strong>Location:</strong> {item.location}</p>
                <p><strong>Description:</strong> {item.description}</p>
                <p><strong>Photo:</strong> {item.photo}</p>
                <p><strong>Status:</strong> {item.status}</p>

                <div className="community-responses">
                  <h4>Responses ({item.responses.length})</h4>

                  {item.responses.map((response, index) => (
                    <p key={index}>{response}</p>
                  ))}

                  <div className="community-response-form">
                    <input
                      type="text"
                      placeholder="Write a response..."
                      value={responseText[item.id] || ""}
                      onChange={(e) =>
                        setResponseText({
                          ...responseText,
                          [item.id]: e.target.value
                        })
                      }
                    />

                    <button onClick={() => addResponse(item.id)}>
                      Add Response
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Request History */}
        {activeTab === "Request History" && (
          <div className="community-help-panel">
            <h2>Request History</h2>

            <div className="community-help-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.category}</td>
                      <td>{item.location}</td>
                      <td>{item.date}</td>
                      <td>{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Back Button */}
      <div className="community-help-bottom-back">
        <button onClick={onBack}>
          ← Back to Dashboard
        </button>
      </div>

    </div>
  );
}

export default CommunityHelp;
