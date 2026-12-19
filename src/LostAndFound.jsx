
import React, { useState } from "react";
import "./LostAndFound.css";

function LostAndFound({ onBack }) {
  const [activeTab, setActiveTab] = useState("Create Post");
  const [posts, setPosts] = useState([]);

  const [formData, setFormData] = useState({
    type: "Lost Item",
    itemName: "",
    photo: null,
    description: "",
    location: "",
    date: "",
    contactName: "",
    contactNumber: "",
    email: ""
  });

  const [photoPreview, setPhotoPreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFormData({
        ...formData,
        photo: file
      });

      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      ...formData,
      photoPreview,
      postedOn: new Date().toLocaleDateString()
    };

    setPosts([newPost, ...posts]);

    setFormData({
      type: "Lost Item",
      itemName: "",
      photo: null,
      description: "",
      location: "",
      date: "",
      contactName: "",
      contactNumber: "",
      email: ""
    });

    setPhotoPreview("");
    e.target.reset();
    setActiveTab("Post History");
  };

  return (
    <div className="lost-found-page">

      <div className="lost-found-header">
        <div>
          <h1>Lost and Found</h1>
          <p>Manage lost and found item posts</p>
        </div>
      </div>

      <div className="lost-found-stats">
        <div className="lost-found-stat-card">
          <h3>{posts.length}</h3>
          <p>Total Posts</p>
        </div>

        <div className="lost-found-stat-card">
          <h3>{posts.filter(post => post.type === "Lost Item").length}</h3>
          <p>Lost Items</p>
        </div>

        <div className="lost-found-stat-card">
          <h3>{posts.filter(post => post.type === "Found Item").length}</h3>
          <p>Found Items</p>
        </div>
      </div>

      <div className="lost-found-tabs">
        <button
          className={activeTab === "Create Post" ? "active" : ""}
          onClick={() => setActiveTab("Create Post")}
        >
          Create Post
        </button>

        <button
          className={activeTab === "Post History" ? "active" : ""}
          onClick={() => setActiveTab("Post History")}
        >
          Post History
        </button>
      </div>

      {activeTab === "Create Post" && (
        <div className="lost-found-form-container">
          <h2>Create Lost / Found Post</h2>

          <form onSubmit={handleSubmit} className="lost-found-form">

            <div className="lost-found-form-group">
              <label>Post Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Lost Item">Lost Item</option>
                <option value="Found Item">Found Item</option>
              </select>
            </div>

            <div className="lost-found-form-group">
              <label>Item Name</label>
              <input
                type="text"
                name="itemName"
                placeholder="Enter item name"
                value={formData.itemName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lost-found-form-group">
              <label>Item Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhoto}
              />

              {photoPreview && (
                <img
                  src={photoPreview}
                  alt="Item Preview"
                  className="lost-found-photo-preview"
                />
              )}
            </div>

            <div className="lost-found-form-group">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Enter item description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lost-found-form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lost-found-form-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lost-found-form-group">
              <label>Contact Name</label>
              <input
                type="text"
                name="contactName"
                placeholder="Enter contact name"
                value={formData.contactName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lost-found-form-group">
              <label>Contact Number</label>
              <input
                type="tel"
                name="contactNumber"
                placeholder="Enter contact number"
                value={formData.contactNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="lost-found-form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="lost-found-submit-btn">
              Publish Post
            </button>

          </form>
        </div>
      )}

      {activeTab === "Post History" && (
        <div className="lost-found-history">
          <h2>Post History</h2>

          {posts.length === 0 ? (
            <p className="lost-found-empty">No posts available yet.</p>
          ) : (
            <div className="lost-found-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Photo</th>
                    <th>Post Type</th>
                    <th>Item Name</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Contact</th>
                    <th>Posted On</th>
                  </tr>
                </thead>

                <tbody>
                  {posts.map((post, index) => (
                    <tr key={post.id}>
                      <td>{index + 1}</td>
                      <td>
                        {post.photoPreview ? (
                          <img
                            src={post.photoPreview}
                            alt={post.itemName}
                            className="lost-found-table-photo"
                          />
                        ) : (
                          "No Photo"
                        )}
                      </td>
                      <td>{post.type}</td>
                      <td>{post.itemName}</td>
                      <td>{post.location}</td>
                      <td>{post.date}</td>
                      <td>
                        {post.contactName}
                        <br />
                        {post.contactNumber}
                        <br />
                        {post.email}
                      </td>
                      <td>{post.postedOn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {posts.map((post) => (
                <div className="lost-found-description" key={post.id}>
                  <strong>{post.itemName} - Description:</strong>
                  <p>{post.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <button className="lost-found-back-btn" onClick={onBack}>
        Back to Dashboard
      </button>

    </div>
  );
}

export default LostAndFound;
