
import React, { useState } from "react";
import "./App.css";

function ContentModeration() {
  const [contents, setContents] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const removeContent = (id) => {
    if (window.confirm("Are you sure you want to remove this content?")) {
      setContents((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredContents = contents.filter((item) => {
    const matchesSearch =
      `${item.type} ${item.owner} ${item.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="module-panel">
      <h2>Content Moderation</h2>
      <p>Review and manage social networking content.</p>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Content</option>
          <option value="Post">Posts</option>
          <option value="Photo">Photos</option>
          <option value="Reel">Reels</option>
          <option value="Story">Stories</option>
        </select>
      </div>

      <h3>Content Records ({filteredContents.length})</h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Content Type</th>
              <th>Posted By</th>
              <th>Description</th>
              <th>Likes</th>
              <th>Comments</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredContents.length > 0 ? (
              filteredContents.map((item) => (
                <tr key={item.id}>
                  <td>{item.type}</td>
                  <td>{item.owner}</td>
                  <td>{item.description}</td>
                  <td>{item.likes}</td>
                  <td>{item.comments}</td>
                  <td>
                    <button
                      className="verify-reject"
                      onClick={() => removeContent(item.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="verification-empty">
                  No content records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="verification-note">
        Note: Content records will be loaded from the backend API
        after integration.
      </p>
    </div>
  );
}

export default ContentModeration;
