import React, { useState, useEffect } from "react";
import "./App.css";

function ContentModeration() {
  const [contents, setContents] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  const getHeaders = () => {
    const token = localStorage.getItem("micAccessToken");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  useEffect(() => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/social/posts/", {
      headers: getHeaders(),
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        const mapped = list.map((p) => ({
          id: p.id,
          type: p.post_type || "Post",
          owner: p.user_name || "MIC User",
          description: p.caption || "—",
          likes: p.total_likes || 0,
          comments: p.total_comments || 0,
        }));
        setContents(mapped);
      })
      .catch((err) => console.error("Content load error:", err))
      .finally(() => setLoading(false));
  }, []);

  const removeContent = async (id) => {
    if (!window.confirm("Are you sure you want to remove this content?")) {
      return;
    }

    const token = localStorage.getItem("micAccessToken");
    if (!token) {
      alert("Remove karne ke liye pehle Login karein!");
      return;
    }

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/social/posts/${id}/`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      if (res.ok || res.status === 204) {
        setContents((prev) => prev.filter((item) => item.id !== id));
      } else {
        alert("Remove nahi hua. Permission check karein.");
      }
    } catch (err) {
      console.error("Remove content error:", err);
    }
  };

  const filteredContents = contents.filter((item) => {
    const matchesSearch =
      `${item.type} ${item.owner} ${item.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.type.toLowerCase() === filter.toLowerCase();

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

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Content</option>
          <option value="Post">Posts</option>
          <option value="Photo">Photos</option>
          <option value="Reel">Reels</option>
          <option value="Story">Stories</option>
        </select>
      </div>

      <h3>
        Content Records ({filteredContents.length}){" "}
        {loading ? "Loading..." : ""}
      </h3>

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
                  {loading
                    ? "Loading content..."
                    : "No content records found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ContentModeration;