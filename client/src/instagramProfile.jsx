import React, { useState } from "react";

export default function InstagramProfile() {
  // Theme State: "light" ya "dark"
  const [theme, setTheme] = useState("light");

  // User Profile State (Editable)
  const [profile, setProfile] = useState({
    name: "Rahi Patel",
    username: "@rahi_patel",
    bio: "Creator & Community Member • Ahmedabad | Visual Storyteller & Designer ✨",
    followers: 1428,
    following: 682,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80",
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState(profile);

  // Follow Requests State
  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "Sunita Sharma",
      handle: "@sunita_creations",
      role: "Ahmedabad",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      handle: "@rajesh_crafts",
      role: "Carpentry",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    },
    {
      id: 3,
      name: "Aditi Patel",
      handle: "@aditi_p",
      role: "Bridal Art",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    },
  ]);

  const [activeTab, setActiveTab] = useState("feed");
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPost, setNewPost] = useState({
    type: "post",
    caption: "",
    imageUrl: "",
  });

  // Posts & Reels State (Sab par 0 pre-filled likes)
  const [posts, setPosts] = useState([
    {
      id: 101,
      type: "reel",
      author: "Meera Patel • Mehndi Artist",
      handle: "@meera_mehndi",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
      media: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80",
      title: "Bridal Mehndi Masterclass",
      duration: "0:45",
      views: "724 views",
      caption: "Traditional bridal intricate patterns step-by-step ✨ #MICReels #BridalArt",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
    {
      id: 102,
      type: "post",
      author: "Aman Verma • Electrician Specialist",
      handle: "@aman_wired",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
      media: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80",
      caption: "Completed smart automation setup today in Vastrapur! ⚡ #MICSkills #Electrician #Ahmedabad",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
    {
      id: 103,
      type: "post",
      author: "Sneha Joshi • Artisan Crafts",
      handle: "@sneha_crafts",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
      media: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",
      caption: "New traditional pottery collection ready for the weekend bazaar! 🏺",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
    {
      id: 104,
      type: "reel",
      author: "Vikram Rathore • Decorative Painting",
      handle: "@vikram_paint",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
      media: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80",
      title: "Mural Process • 0:30",
      duration: "0:30",
      views: "510 views",
      caption: "Wall texture & hand-painted mural art in Ahmedabad 🎨",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
  ]);

  const [commentInputs, setCommentInputs] = useState({});

  const stories = [
    { name: "Your Story", img: profile.avatar, isSelf: true },
    { name: "Aarav S.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80" },
    { name: "Priya S.", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80" },
    { name: "Karan M.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80" },
    { name: "Ananya V.", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&q=80" },
    { name: "Vikram R.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80" },
  ];

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const handleAcceptRequest = (id) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
    setProfile((prev) => ({ ...prev, followers: prev.followers + 1 }));
  };

  const handleDeclineRequest = (id) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
  };

  const handleToggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const liked = !post.likedByMe;
        return {
          ...post,
          likedByMe: liked,
          likes: liked ? post.likes + 1 : Math.max(0, post.likes - 1),
        };
      })
    );
  };

  const handleToggleSave = (postId) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, saved: !post.saved } : post))
    );
  };

  const handleAddComment = (postId, e) => {
    e.preventDefault();
    const text = (commentInputs[postId] || "").trim();
    if (!text) return;

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, { user: profile.name, text }] }
          : post
      )
    );
    setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
  };

  const handleShare = (post) => {
    navigator.clipboard?.writeText(window.location.href);
    alert(`"${post.author}" ki post ka link copy ho gaya hai! Ab aap share kar sakte hain.`);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(editForm);
    setIsEditingProfile(false);
  };

  const handlePublishPost = (e) => {
    e.preventDefault();
    if (!newPost.caption.trim()) return;

    const created = {
      id: Date.now(),
      type: newPost.type,
      author: `${profile.name} • MIC Member`,
      handle: profile.username,
      avatar: profile.avatar,
      media:
        newPost.imageUrl.trim() ||
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
      title: newPost.type === "reel" ? "New Skill Reel" : undefined,
      duration: newPost.type === "reel" ? "0:30" : undefined,
      views: newPost.type === "reel" ? "1 view" : undefined,
      caption: newPost.caption,
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    };

    setPosts([created, ...posts]);
    setNewPost({ type: "post", caption: "", imageUrl: "" });
    setShowCreateModal(false);
  };

  const filteredPosts = posts.filter((p) => {
    const matchesTab = activeTab === "reels" ? p.type === "reel" : true;
    const matchesSearch =
      p.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.caption.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className={`mic-social-wrapper ${theme === "dark" ? "dark-mode" : "light-mode"}`}>
      <style>{`
        .mic-social-wrapper.light-mode {
          --bg-gradient: linear-gradient(135deg, #f8f5f0 0%, #f1ece4 100%);
          --nav-bg: rgba(255, 255, 255, 0.94);
          --card-bg: rgba(255, 255, 255, 0.96);
          --border-color: rgba(15, 76, 92, 0.14);
          --text-primary: #0f4c5c;
          --text-body: #162b32;
          --text-muted: #6b7f86;
          --input-bg: #f8f5f0;
          --pill-active-bg: #fff0ec;
          --pill-active-text: #e85535;
          --accent-coral: #ff6b4a;
          --decline-bg: #eef2f3;
          --shadow-soft: 0 8px 24px rgba(15, 76, 92, 0.08);
        }

        .mic-social-wrapper.dark-mode {
          --bg-gradient: linear-gradient(135deg, #0d1518 0%, #132026 100%);
          --nav-bg: rgba(23, 36, 42, 0.95);
          --card-bg: rgba(26, 40, 47, 0.96);
          --border-color: rgba(255, 255, 255, 0.1);
          --text-primary: #f3f7f8;
          --text-body: #dce5e8;
          --text-muted: #93a6ad;
          --input-bg: #121d22;
          --pill-active-bg: rgba(255, 107, 74, 0.2);
          --pill-active-text: #ff8266;
          --accent-coral: #ff6b4a;
          --decline-bg: #243740;
          --shadow-soft: 0 8px 28px rgba(0, 0, 0, 0.4);
        }

        .mic-social-wrapper {
          min-height: 100vh;
          background: var(--bg-gradient);
          color: var(--text-body);
          font-family: "Poppins", sans-serif;
          padding: 20px 28px;
          border-radius: 20px;
          margin-top: 16px;
          box-sizing: border-box;
        }

        .mic-social-wrapper * {
          box-sizing: border-box;
        }

        .mic-pill-navbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--nav-bg);
          border: 1px solid var(--border-color);
          border-radius: 50px;
          padding: 10px 20px;
          box-shadow: var(--shadow-soft);
          margin-bottom: 22px;
          flex-wrap: wrap;
          gap: 10px;
        }

        .mic-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .mic-badge {
          background: linear-gradient(135deg, #ff6b4a, #f25430);
          color: #fff;
          font-weight: 700;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
        }

        .mic-title {
          font-weight: 700;
          font-size: 17px;
          color: var(--text-primary);
        }

        .mic-nav-pills {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .mic-nav-pills button {
          border: none;
          background: transparent;
          padding: 7px 14px;
          border-radius: 24px;
          font-weight: 500;
          font-size: 13px;
          color: var(--text-muted);
          cursor: pointer;
        }

        .mic-nav-pills button.active {
          background: var(--pill-active-bg);
          color: var(--pill-active-text);
          font-weight: 600;
        }

        .req-count {
          background: var(--accent-coral);
          color: #fff;
          font-size: 11px;
          padding: 1px 6px;
          border-radius: 12px;
          margin-left: 4px;
        }

        .mic-nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .mic-search-input {
          border: 1px solid var(--border-color);
          background: var(--input-bg);
          color: var(--text-body);
          padding: 7px 14px;
          border-radius: 24px;
          outline: none;
          width: 190px;
          font-size: 12.5px;
        }

        .theme-toggle-btn {
          border: 1px solid var(--border-color);
          background: var(--input-bg);
          color: var(--text-primary);
          padding: 7px 13px;
          border-radius: 24px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .mic-create-btn {
          background: linear-gradient(135deg, #ff6b4a, #e85535);
          color: #fff;
          border: none;
          padding: 8px 16px;
          border-radius: 24px;
          font-weight: 600;
          font-size: 12.5px;
          cursor: pointer;
        }

        .mic-user-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          font-size: 13px;
          color: var(--text-primary);
        }

        .mic-user-chip img {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }

        .mic-workspace {
          display: grid;
          grid-template-columns: 330px 1fr;
          gap: 22px;
          align-items: start;
        }

        .glass-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 18px;
          padding: 16px;
          box-shadow: var(--shadow-soft);
        }

        .mic-left-panel {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .profile-top {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .profile-pic {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid var(--accent-coral);
          flex-shrink: 0;
        }

        .profile-top h3 {
          margin: 0;
          font-size: 16px;
          color: var(--text-primary);
        }

        .profile-top .handle {
          margin: 2px 0;
          font-size: 12px;
          color: var(--text-muted);
        }

        .profile-top .bio {
          margin: 4px 0 0;
          font-size: 12px;
          color: var(--text-body);
          line-height: 1.4;
        }

        .follow-stats {
          display: flex;
          justify-content: center;
          gap: 16px;
          margin: 12px 0;
          font-size: 13px;
          color: var(--text-primary);
        }

        .edit-profile-btn {
          width: 100%;
          padding: 8px;
          border-radius: 10px;
          border: 1.5px solid var(--accent-coral);
          background: transparent;
          color: var(--pill-active-text);
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
        }

        .requests-card h4,
        .stories-card h4 {
          margin: 0 0 12px;
          font-size: 14.5px;
          color: var(--text-primary);
        }

        .request-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .request-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .request-item img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }

        .req-info {
          flex: 1;
          min-width: 0;
        }

        .req-info strong {
          display: block;
          font-size: 12.5px;
          color: var(--text-primary);
        }

        .req-info span {
          display: block;
          font-size: 11px;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .req-buttons {
          display: flex;
          gap: 5px;
        }

        .accept-btn {
          background: var(--accent-coral);
          color: #fff;
          border: none;
          padding: 5px 9px;
          border-radius: 7px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }

        .decline-btn {
          background: var(--decline-bg);
          color: var(--text-body);
          border: none;
          padding: 5px 9px;
          border-radius: 7px;
          font-size: 11px;
          cursor: pointer;
        }

        .stories-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          text-align: center;
        }

        .story-ring {
          width: 52px;
          height: 52px;
          margin: 0 auto 4px;
          border-radius: 50%;
          padding: 2px;
          background: linear-gradient(135deg, #ff6b4a, #0f4c5c);
        }

        .story-ring img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--card-bg);
        }

        .story-item span {
          font-size: 11px;
          color: var(--text-muted);
        }

        .mic-masonry-feed {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 18px;
          align-items: start;
        }

        .feed-card {
          padding: 14px;
        }

        .post-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .post-header img {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          object-fit: cover;
        }

        .post-header h5 {
          margin: 0;
          font-size: 13px;
          color: var(--text-primary);
        }

        .post-header span {
          font-size: 11px;
          color: var(--text-muted);
        }

        .media-box {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
        }

        .media-box img {
          width: 100%;
          display: block;
          object-fit: cover;
        }

        .feed-card.reel .media-box img {
          height: 310px;
        }

        .feed-card.post .media-box img {
          height: 210px;
        }

        .reel-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15, 35, 42, 0.85), transparent 55%);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 10px;
          color: #fff;
        }

        .reel-badge {
          align-self: flex-start;
          background: rgba(255, 107, 74, 0.92);
          padding: 3px 9px;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 600;
        }

        .reel-bottom-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
        }

        .post-actions {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
        }

        .left-icons {
          display: flex;
          gap: 8px;
        }

        .icon-btn {
          background: none;
          border: none;
          font-size: 17px;
          cursor: pointer;
          padding: 2px;
        }

        .like-status {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-primary);
          margin-top: 3px;
        }

        .post-caption {
          font-size: 12.5px;
          color: var(--text-body);
          margin: 6px 0 10px;
          line-height: 1.4;
        }

        .comments-list {
          background: var(--input-bg);
          padding: 7px 10px;
          border-radius: 10px;
          margin-bottom: 8px;
          font-size: 12px;
        }

        .comments-list p {
          margin: 2px 0;
        }

        .comment-form {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--input-bg);
          padding: 5px 10px;
          border-radius: 20px;
          border: 1px solid var(--border-color);
        }

        .comment-form img {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          object-fit: cover;
        }

        .comment-form input {
          flex: 1;
          border: none;
          background: transparent;
          color: var(--text-body);
          outline: none;
          font-size: 12px;
        }

        .comment-form button {
          border: none;
          background: transparent;
          color: var(--accent-coral);
          font-weight: 600;
          font-size: 12px;
          cursor: pointer;
        }

        .mic-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(10, 20, 24, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .mic-modal {
          background: var(--card-bg);
          color: var(--text-body);
          border: 1px solid var(--border-color);
          padding: 22px;
          border-radius: 18px;
          width: 360px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .mic-modal h3 {
          margin: 0 0 4px;
          color: var(--text-primary);
        }

        .mic-modal label {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
        }

        .mic-modal input,
        .mic-modal textarea,
        .mic-modal select {
          padding: 8px 11px;
          border-radius: 9px;
          border: 1px solid var(--border-color);
          background: var(--input-bg);
          color: var(--text-body);
          font-family: inherit;
          font-size: 13px;
        }

        .modal-btns {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 6px;
        }

        .modal-btns button {
          padding: 7px 14px;
          border-radius: 9px;
          border: none;
          background: var(--decline-bg);
          color: var(--text-body);
          cursor: pointer;
        }

        .modal-btns .primary-btn {
          background: var(--accent-coral);
          color: #fff;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .mic-workspace {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Floating Top Pill Navbar */}
      <header className="mic-pill-navbar">
        <div className="mic-brand">
          <div className="mic-badge">MIC</div>
          <span className="mic-title">My Indian Club</span>
        </div>

        <nav className="mic-nav-pills">
          <button
            className={activeTab === "feed" ? "active" : ""}
            onClick={() => setActiveTab("feed")}
          >
            📰 Feed
          </button>
          <button
            className={activeTab === "reels" ? "active" : ""}
            onClick={() => setActiveTab("reels")}
          >
            🎬 Reels
          </button>
          <button
            className={activeTab === "explore" ? "active" : ""}
            onClick={() => setActiveTab("explore")}
          >
            🧭 Explore
          </button>
          <button
            className={activeTab === "requests" ? "active" : ""}
            onClick={() => setActiveTab("requests")}
          >
            👥 Requests <span className="req-count">{requests.length}</span>
          </button>
        </nav>

        <div className="mic-nav-actions">
          <input
            type="text"
            className="mic-search-input"
            placeholder="Search skills, creators, reels..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button className="theme-toggle-btn" onClick={toggleTheme} title="Switch Theme">
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

          <button className="mic-create-btn" onClick={() => setShowCreateModal(true)}>
            + Create Post / Reel
          </button>

          <div className="mic-user-chip">
            <img src={profile.avatar} alt={profile.name} />
            <span>{profile.name}</span>
          </div>
        </div>
      </header>

      {/* Asymmetrical 2-Panel Workspace */}
      <div className="mic-workspace">
        {/* Left Pinned Panel */}
        <aside className="mic-left-panel">
          <div className="glass-card profile-studio-card">
            <div className="profile-top">
              <img src={profile.avatar} alt={profile.name} className="profile-pic" />
              <div>
                <h3>{profile.name} ✓</h3>
                <p className="handle">{profile.username}</p>
                <p className="bio">{profile.bio}</p>
              </div>
            </div>

            <div className="follow-stats">
              <div>
                <strong>{profile.followers.toLocaleString()}</strong> <span>Followers</span>
              </div>
              <span>•</span>
              <div>
                <strong>{profile.following.toLocaleString()}</strong> <span>Following</span>
              </div>
            </div>

            <button
              className="edit-profile-btn"
              onClick={() => {
                setEditForm(profile);
                setIsEditingProfile(true);
              }}
            >
              Edit Profile
            </button>
          </div>

          <div className="glass-card requests-card">
            <h4>Follow Requests ({requests.length})</h4>
            {requests.length === 0 ? (
              <p style={{ fontSize: "12.5px", color: "var(--text-muted)" }}>
                Abhi koi pending request nahi hai.
              </p>
            ) : (
              <div className="request-list">
                {requests.map((req) => (
                  <div className="request-item" key={req.id}>
                    <img src={req.avatar} alt={req.name} />
                    <div className="req-info">
                      <strong>{req.name}</strong>
                      <span>
                        {req.handle} • {req.role}
                      </span>
                    </div>
                    <div className="req-buttons">
                      <button className="accept-btn" onClick={() => handleAcceptRequest(req.id)}>
                        Accept
                      </button>
                      <button className="decline-btn" onClick={() => handleDeclineRequest(req.id)}>
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass-card stories-card">
            <h4>Active Stories</h4>
            <div className="stories-grid">
              {stories.map((st, idx) => (
                <div className="story-item" key={idx}>
                  <div className="story-ring">
                    <img src={st.img} alt={st.name} />
                  </div>
                  <span>{st.name}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Masonry Feed */}
        <main className="mic-masonry-feed">
          {filteredPosts.map((post) => (
            <article className={`glass-card feed-card ${post.type}`} key={post.id}>
              <div className="post-header">
                <img src={post.avatar} alt={post.author} />
                <div>
                  <h5>{post.author}</h5>
                  <span>{post.handle}</span>
                </div>
              </div>

              <div className="media-box">
                <img src={post.media} alt={post.caption} />
                {post.type === "reel" && (
                  <div className="reel-overlay">
                    <span className="reel-badge">▶ REEL • {post.duration}</span>
                    <div className="reel-bottom-meta">
                      <strong>{post.title}</strong>
                      <span>{post.views}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="post-actions">
                <div className="left-icons">
                  <button className="icon-btn" onClick={() => handleToggleLike(post.id)}>
                    {post.likedByMe ? "❤️" : "🤍"}
                  </button>
                  <button className="icon-btn">💬</button>
                  <button className="icon-btn" onClick={() => handleShare(post)}>
                    📤
                  </button>
                </div>
                <button className="icon-btn" onClick={() => handleToggleSave(post.id)}>
                  {post.saved ? "🔖" : "📑"}
                </button>
              </div>

              <div className="like-status">
                {post.likes === 0
                  ? "Be the first to like this"
                  : `${post.likes} ${post.likes === 1 ? "like" : "likes"}`}
              </div>

              <p className="post-caption">{post.caption}</p>

              {post.comments.length > 0 && (
                <div className="comments-list">
                  {post.comments.map((c, i) => (
                    <p key={i}>
                      <strong>{c.user}:</strong> {c.text}
                    </p>
                  ))}
                </div>
              )}

              <form className="comment-form" onSubmit={(e) => handleAddComment(post.id, e)}>
                <img src={profile.avatar} alt="me" />
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentInputs[post.id] || ""}
                  onChange={(e) =>
                    setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                  }
                />
                <button type="submit">Post</button>
              </form>
            </article>
          ))}
        </main>
      </div>

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div className="mic-modal-backdrop">
          <form className="mic-modal" onSubmit={handleSaveProfile}>
            <h3>Edit Profile</h3>
            <label>Name</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            />
            <label>Username</label>
            <input
              type="text"
              value={editForm.username}
              onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
            />
            <label>Bio</label>
            <textarea
              rows="3"
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
            />
            <label>Profile Photo URL</label>
            <input
              type="text"
              value={editForm.avatar}
              onChange={(e) => setEditForm({ ...editForm, avatar: e.target.value })}
            />
            <div className="modal-btns">
              <button type="button" onClick={() => setIsEditingProfile(false)}>
                Cancel
              </button>
              <button type="submit" className="primary-btn">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Post / Reel Modal */}
      {showCreateModal && (
        <div className="mic-modal-backdrop">
          <form className="mic-modal" onSubmit={handlePublishPost}>
            <h3>Create New Post or Reel</h3>
            <label>Select Type</label>
            <select
              value={newPost.type}
              onChange={(e) => setNewPost({ ...newPost, type: e.target.value })}
            >
              <option value="post">Photo Post</option>
              <option value="reel">Skill Reel</option>
            </select>
            <label>Photo / Reel Cover URL</label>
            <input
              type="text"
              placeholder="https://..."
              value={newPost.imageUrl}
              onChange={(e) => setNewPost({ ...newPost, imageUrl: e.target.value })}
            />
            <label>Caption</label>
            <textarea
              rows="3"
              placeholder="Write something about your work..."
              value={newPost.caption}
              onChange={(e) => setNewPost({ ...newPost, caption: e.target.value })}
              required
            />
            <div className="modal-btns">
              <button type="button" onClick={() => setShowCreateModal(false)}>
                Cancel
              </button>
              <button type="submit" className="primary-btn">
                Publish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}