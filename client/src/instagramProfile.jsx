import React, { useState, useRef, useEffect } from "react";
import { SOCIAL_API } from "./api";

const BACKEND_URL = "http://127.0.0.1:8000";

const getMediaUrl = (url) => {
  if (!url) return "";
  return url.startsWith("http") ? url : `${BACKEND_URL}${url}`;
};

export default function InstagramProfile() {
  const [theme, setTheme] = useState("dark");

  // User Profile State (Rahi Patel)
  const [profile, setProfile] = useState({
    name: "Rahi Patel",
    username: "@rahi_patel",
    bio: "Making memories & finding magic in the little things ✨ • Ahmedabad",
    followers: 1248,
    following: 248,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80",
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState(profile);

  // Left Sidebar Menu State
  const [activeMenu, setActiveMenu] = useState("Discover");
  const [sortLatest, setSortLatest] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Post / Reel Form State
  const [newPost, setNewPost] = useState({
    type: "post",
    caption: "",
    mediaUrl: "",
    isVideo: false,
    file: null,
  });

  // Live Camera Ref & State
  const videoRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [mutedReels, setMutedReels] = useState(true);

  // Messages State (for Messages tab)
  const [directMsgs, setDirectMsgs] = useState([
    {
      id: 1,
      from: "Sofia",
      text: "Hey Rahi! Loved your new studio reel ✨",
      time: "2m ago",
    },
    {
      id: 2,
      from: "Aman Verma",
      text: "Navrangpura site visit kal subah 10 baje done hai.",
      time: "15m ago",
    },
  ]);
  const [msgReply, setMsgReply] = useState("");

  // People to know State
  const [peopleToKnow, setPeopleToKnow] = useState([
    {
      id: 1,
      name: "Sunita Sharma",
      handle: "@sunita_creations",
      role: "Design & Lifestyle",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
      followed: false,
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      handle: "@rajesh_crafts",
      role: "Photography & Crafts",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
      followed: false,
    },
    {
      id: 3,
      name: "Aditi Patel",
      handle: "@aditi_p",
      role: "Travel & Culture",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
      followed: false,
    },
  ]);

  // Posts & Working Live Video Reels State (0 pre-filled likes)
  const [posts, setPosts] = useState([
    {
      id: 101,
      type: "post",
      isVideo: false,
      author: "Rahi Patel",
      handle: "@rahi_patel • Just now",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80",
      media: "",
      caption: "Jay Shree Krishna ✨ Building something new on My Indian Club!",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
    {
      id: 102,
      type: "reel",
      isVideo: true,
      isLive: true,
      author: "Rahi Patel • Live Studio",
      handle: "@rahi_patel • LIVE",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80",
      media:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      poster:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80",
      caption:
        "Live behind-the-scenes studio session in Ahmedabad! 🎨✨ #MICReels #Live",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
    {
      id: 103,
      type: "reel",
      isVideo: true,
      isLive: false,
      author: "Aman Verma • Electrician",
      handle: "@aman_wired • 18 min ago",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
      media:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      poster:
        "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700&q=80",
      caption:
        "Smart home MCB & inverter wiring walkthrough in Vastrapur ⚡ #MICSkills",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
    {
      id: 104,
      type: "post",
      isVideo: false,
      author: "Meera Patel",
      handle: "@meera_mehndi • 1 hr ago",
      avatar:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
      media:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80",
      caption:
        "Little moments, big memories. Collecting bridal designs and good energy lately. ✨",
      likes: 0,
      likedByMe: false,
      saved: false,
      comments: [],
    },
  ]);

  const [commentInputs, setCommentInputs] = useState({});
  const [openCommentBox, setOpenCommentBox] = useState({});

  const stories = [
    { name: "Your story", img: profile.avatar, isSelf: true },
    {
      name: "Sofia",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    },
    {
      name: "Noah",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    },
    {
      name: "Ava",
      img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&q=80",
    },
    {
      name: "Maya",
      img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
    },
    {
      name: "Leo",
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
    },
  ];

  const yourCircle = [
    {
      name: "Sofia",
      status: "Online",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    },
    {
      name: "Noah",
      status: "Online",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    },
    {
      name: "Ava",
      status: "Online",
      img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&q=80",
    },
    {
      name: "Maya",
      status: "Online",
      img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
    },
  ];

  const trendingTopics = [
    { tag: "#softlife", count: "2.4k posts" },
    { tag: "#weekendmood", count: "1.8k posts" },
    { tag: "#creativeflow", count: "986 posts" },
    { tag: "#littlejoys", count: "752 posts" },
  ];

  // Backend se Posts aur Reels load karein (Refresh par bhi data save rahega)
  useEffect(() => {
    const fetchSocialFeed = async () => {
      try {
        const [postsRes, reelsRes] = await Promise.all([
          SOCIAL_API.get("posts/"),
          SOCIAL_API.get("reels/"),
        ]);

        const postsData = Array.isArray(postsRes.data)
          ? postsRes.data
          : postsRes.data.results || [];
        const reelsData = Array.isArray(reelsRes.data)
          ? reelsRes.data
          : reelsRes.data.results || [];

        const formattedPosts = postsData.map((p) => ({
          id: `db-post-${p.id}`,
          dbId: p.id,
          type: "post",
          isVideo: false,
          isLive: false,
          author: p.user_name || profile.name,
          handle: `@${p.user_name || "mic_user"}`,
          avatar: profile.avatar,
          media: getMediaUrl(p.image),
          caption: p.caption || "",
          likes: p.total_likes || 0,
          likedByMe: false,
          saved: false,
          comments: [],
          createdAt: p.created_at,
        }));

        const formattedReels = reelsData.map((r) => ({
          id: `db-reel-${r.id}`,
          dbId: r.id,
          type: "reel",
          isVideo: true,
          isLive: false,
          author: r.user_name || profile.name,
          handle: `@${r.user_name || "mic_user"}`,
          avatar: profile.avatar,
          media: getMediaUrl(r.video),
          poster: getMediaUrl(r.thumbnail) || profile.avatar,
          caption: r.caption || "",
          likes: r.total_likes || 0,
          likedByMe: false,
          saved: false,
          comments: [],
          createdAt: r.created_at,
        }));

        const combined = [...formattedPosts, ...formattedReels].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        if (combined.length > 0) {
          setPosts((prev) => [
            ...combined,
            ...prev.filter((item) => !String(item.id).startsWith("db-")),
          ]);
        }
      } catch (err) {
        console.error("Social feed load error:", err);
      }
    };

    fetchSocialFeed();
  }, []);

  // Live Webcam Stream when "Camera" menu is active
  useEffect(() => {
    let stream = null;
    if (activeMenu === "Camera") {
      setCameraError("");
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ video: true, audio: false })
          .then((mediaStream) => {
            stream = mediaStream;
            setCameraActive(true);
            if (videoRef.current) {
              videoRef.current.srcObject = mediaStream;
            }
          })
          .catch(() => {
            setCameraActive(false);
            setCameraError(
              "Laptop camera allow nahi hai. Browser ke address bar (lock icon) se Camera 'Allow' karein."
            );
          });
      } else {
        setCameraError("Browser mein camera support available nahi hai.");
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      setCameraActive(false);
    };
  }, [activeMenu]);

  // Upload Photo or Video from Laptop/Phone
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const isVid = file.type.startsWith("video/");
    setNewPost((prev) => ({
      ...prev,
      mediaUrl: objectUrl,
      isVideo: isVid,
      type: isVid ? "reel" : "post",
      file: file,
    }));
  };

  // Capture Snapshot from Live Camera & Open Post Modal
  const handleCaptureSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const capturedFile = new File([blob], `camera-${Date.now()}.png`, {
        type: "image/png",
      });
      const dataUrl = URL.createObjectURL(capturedFile);

      setNewPost({
        type: "post",
        caption: "Live moment captured from MIC Studio Camera! 📸✨",
        mediaUrl: dataUrl,
        isVideo: false,
        file: capturedFile,
      });
      setShowCreateModal(true);
    }, "image/png");
  };

  const handleToggleFollowPerson = (id) => {
    setPeopleToKnow((prev) =>
      prev.map((person) => {
        if (person.id !== id) return person;
        const nextFollow = !person.followed;
        setProfile((p) => ({
          ...p,
          following: nextFollow ? p.following + 1 : p.following - 1,
        }));
        return { ...person, followed: nextFollow };
      })
    );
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
      prev.map((post) =>
        post.id === postId ? { ...post, saved: !post.saved } : post
      )
    );
  };

  const handleAddComment = (postId, e) => {
    e.preventDefault();
    const text = (commentInputs[postId] || "").trim();
    if (!text) return;

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, { user: profile.name, text }],
            }
          : post
      )
    );
    setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
  };

  const handleShare = (post) => {
    navigator.clipboard?.writeText(window.location.href);
    alert(`"${post.author}" ki post ka link copy ho gaya hai!`);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(editForm);
    setIsEditingProfile(false);
  };

  // Publish Post/Reel directly to Django Database
  const handlePublishPost = async (e) => {
    e.preventDefault();
    if (!newPost.caption.trim()) return;

    const isReel = newPost.type === "reel" || newPost.isVideo;
    const endpoint = isReel ? "reels/" : "posts/";

    const formData = new FormData();
    formData.append("caption", newPost.caption);

    if (newPost.file) {
      formData.append(isReel ? "video" : "image", newPost.file);
    }

    try {
      const res = await SOCIAL_API.post(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const saved = res.data;

      const created = {
        id: `db-${isReel ? "reel" : "post"}-${saved.id}`,
        dbId: saved.id,
        type: isReel ? "reel" : "post",
        isVideo: isReel,
        isLive: isReel,
        author: saved.user_name || profile.name,
        handle: `@${saved.user_name || "rahi_patel"} • Just now`,
        avatar: profile.avatar,
        media: isReel ? getMediaUrl(saved.video) : getMediaUrl(saved.image),
        poster: profile.avatar,
        caption: saved.caption || "",
        likes: saved.total_likes || 0,
        likedByMe: false,
        saved: false,
        comments: [],
        createdAt: saved.created_at,
      };

      setPosts((prev) => [created, ...prev]);
      setNewPost({
        type: "post",
        caption: "",
        mediaUrl: "",
        isVideo: false,
        file: null,
      });
      setShowCreateModal(false);
      setActiveMenu(created.type === "reel" ? "Reels" : "Discover");
    } catch (err) {
      console.error("Publish error:", err.response?.data || err.message);
      alert(
        "Post save nahi hui. Pehle Login check karein ya F12 Console mein error dekhein."
      );
    }
  };

  const filteredPosts = posts.filter((p) => {
    return (
      p.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.caption.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const displayedPosts = sortLatest
    ? filteredPosts
    : [...filteredPosts].reverse();

  const reelPosts = posts.filter((p) => p.type === "reel");

  return (
    <div
      className={`noir-social-shell ${
        theme === "dark" ? "noir-dark" : "noir-light"
      }`}
    >
      <style>{`
        .noir-social-shell.noir-dark {
          --bg-main: #1b191e;
          --bg-sidebar: #161419;
          --bg-card: #232027;
          --border-subtle: rgba(255, 255, 255, 0.08);
          --text-heading: #f5f2f7;
          --text-body: #d5d0dc;
          --text-muted: #938c9e;
          --accent-lilac: #d6c2df;
          --accent-lilac-text: #1c1721;
          --pill-bg: #2c2832;
        }

        .noir-social-shell.noir-light {
          --bg-main: #f6f3f8;
          --bg-sidebar: #ffffff;
          --bg-card: #ffffff;
          --border-subtle: rgba(35, 28, 44, 0.1);
          --text-heading: #1f1a24;
          --text-body: #383140;
          --text-muted: #766d80;
          --accent-lilac: #4a3556;
          --accent-lilac-text: #ffffff;
          --pill-bg: #efeaf3;
        }

        .noir-social-shell {
          display: grid;
          grid-template-columns: 235px 1fr 270px;
          min-height: 88vh;
          background: var(--bg-main);
          color: var(--text-body);
          font-family: "Poppins", sans-serif;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid var(--border-subtle);
          box-shadow: 0 18px 45px rgba(0, 0, 0, 0.35);
          margin-top: 12px;
        }

        .noir-social-shell * {
          box-sizing: border-box;
        }

        .noir-left-sidebar {
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border-subtle);
          padding: 20px 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 18px;
        }

        .noir-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .noir-logo-circle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--accent-lilac);
          color: var(--accent-lilac-text);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 14px;
        }

        .noir-brand span {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-heading);
        }

        .noir-create-something-btn {
          width: 100%;
          padding: 11px 14px;
          border-radius: 12px;
          border: none;
          background: var(--accent-lilac);
          color: var(--accent-lilac-text);
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 18px;
        }

        .noir-menu-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.3px;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 8px;
          padding-left: 8px;
        }

        .noir-menu-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .noir-menu-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 12px;
          border-radius: 11px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-family: inherit;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          text-align: left;
          transition: 0.2s;
        }

        .noir-menu-item:hover,
        .noir-menu-item.active {
          background: var(--pill-bg);
          color: var(--text-heading);
          font-weight: 600;
        }

        .noir-msg-badge {
          background: var(--accent-lilac);
          color: var(--accent-lilac-text);
          font-size: 10px;
          font-weight: 700;
          padding: 1px 7px;
          border-radius: 10px;
        }

        .noir-live-dot {
          background: #ef4444;
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 8px;
        }

        .noir-promo-box {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 14px;
          padding: 14px;
          margin-top: 14px;
        }

        .noir-promo-box p {
          font-size: 11.5px;
          line-height: 1.45;
          color: var(--text-body);
          margin: 6px 0 8px;
        }

        .noir-promo-box span {
          font-size: 11px;
          font-weight: 600;
          color: var(--accent-lilac);
          cursor: pointer;
        }

        .noir-bottom-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          border-radius: 12px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          cursor: pointer;
        }

        .noir-bottom-user img {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          object-fit: cover;
        }

        .noir-bottom-user strong {
          display: block;
          font-size: 12.5px;
          color: var(--text-heading);
        }

        .noir-bottom-user span {
          display: block;
          font-size: 11px;
          color: var(--text-muted);
        }

        .noir-center-main {
          padding: 18px 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          overflow-y: auto;
        }

        .noir-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .noir-breadcrumb {
          font-size: 12px;
          color: var(--text-muted);
        }

        .noir-breadcrumb strong {
          color: var(--text-heading);
        }

        .noir-top-controls {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .noir-search-box {
          display: flex;
          align-items: center;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 20px;
          padding: 6px 14px;
          width: 220px;
        }

        .noir-search-box input {
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-heading);
          font-family: inherit;
          font-size: 12px;
          width: 100%;
          margin-left: 6px;
        }

        .noir-theme-btn {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          padding: 6px 12px;
          border-radius: 18px;
          font-size: 11.5px;
          cursor: pointer;
        }

        .noir-hero-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .noir-date-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.4px;
          color: var(--text-muted);
          text-transform: uppercase;
          display: block;
          margin-bottom: 4px;
        }

        .noir-hero-header h1 {
          font-size: 26px;
          font-weight: 700;
          color: var(--text-heading);
          margin: 0 0 4px;
        }

        .noir-hero-header p {
          font-size: 12.5px;
          color: var(--text-muted);
          margin: 0;
        }

        .noir-create-post-pill {
          background: var(--accent-lilac);
          color: var(--accent-lilac-text);
          border: none;
          padding: 9px 16px;
          border-radius: 12px;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
        }

        .noir-stories-card {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 16px 18px;
        }

        .noir-stories-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .noir-stories-head h4 {
          font-size: 14px;
          color: var(--text-heading);
          margin: 0;
        }

        .noir-stories-head span {
          font-size: 11px;
          color: var(--text-muted);
        }

        .noir-stories-row {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .noir-story-item {
          text-align: center;
          min-width: 62px;
          cursor: pointer;
        }

        .noir-story-ring {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          padding: 2px;
          border: 2px solid var(--accent-lilac);
          margin: 0 auto 6px;
          position: relative;
        }

        .noir-story-ring img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .noir-story-plus {
          position: absolute;
          bottom: -2px;
          right: -2px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--accent-lilac);
          color: var(--accent-lilac-text);
          font-size: 12px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .noir-story-item p {
          font-size: 11px;
          color: var(--text-body);
          margin: 0;
        }

        /* VERTICAL SNAP REELS SCROLLER */
        .noir-reels-scroller {
          height: 74vh;
          overflow-y: scroll;
          scroll-snap-type: y mandatory;
          display: flex;
          flex-direction: column;
          gap: 18px;
          padding-right: 4px;
        }

        .noir-reel-snap-card {
          scroll-snap-align: start;
          min-height: 70vh;
          background: #0f0e12;
          border: 1px solid var(--border-subtle);
          border-radius: 20px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .noir-reel-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .noir-reel-overlay-top {
          position: absolute;
          top: 14px;
          left: 14px;
          right: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 2;
        }

        .noir-live-pill {
          background: #ef4444;
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 20px;
          letter-spacing: 0.6px;
        }

        .noir-mute-btn {
          background: rgba(0, 0, 0, 0.6);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.25);
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 11.5px;
          cursor: pointer;
        }

        .noir-reel-overlay-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
          color: #fff;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 14px;
        }

        .noir-reel-side-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: center;
        }

        .noir-reel-side-actions button {
          background: rgba(255, 255, 255, 0.18);
          border: none;
          color: #fff;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          font-size: 16px;
          cursor: pointer;
        }

        .noir-feed-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .noir-feed-header h4 {
          font-size: 15px;
          color: var(--text-heading);
          margin: 0;
        }

        .noir-feed-header span {
          font-size: 11.5px;
          color: var(--text-muted);
        }

        .noir-latest-btn {
          background: var(--pill-bg);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          padding: 6px 12px;
          border-radius: 10px;
          font-size: 11.5px;
          cursor: pointer;
        }

        .noir-post-card {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 16px;
        }

        .noir-post-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .noir-post-author {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .noir-post-author img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
        }

        .noir-post-author strong {
          display: block;
          font-size: 13px;
          color: var(--text-heading);
        }

        .noir-post-author span {
          display: block;
          font-size: 11px;
          color: var(--text-muted);
        }

        .noir-post-caption {
          font-size: 13px;
          color: var(--text-body);
          line-height: 1.55;
          margin: 6px 0 12px;
        }

        .noir-post-media {
          width: 100%;
          max-height: 320px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 12px;
          background: #121015;
        }

        .noir-post-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-subtle);
          padding-top: 10px;
        }

        .noir-post-actions {
          display: flex;
          gap: 16px;
        }

        .noir-action-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          font-family: inherit;
          font-size: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .noir-comment-box {
          display: flex;
          gap: 8px;
          margin-top: 10px;
        }

        .noir-comment-box input {
          flex: 1;
          background: var(--pill-bg);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          padding: 7px 12px;
          color: var(--text-heading);
          font-size: 12px;
          outline: none;
        }

        .noir-comment-box button {
          background: var(--accent-lilac);
          color: var(--accent-lilac-text);
          border: none;
          border-radius: 10px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .noir-right-sidebar {
          border-left: 1px solid var(--border-subtle);
          padding: 20px 16px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .noir-side-card {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 16px;
        }

        .noir-side-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.2px;
          color: var(--text-muted);
          text-transform: uppercase;
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .noir-profile-center {
          text-align: center;
        }

        .noir-profile-avatar-ring {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          padding: 3px;
          border: 2px solid var(--accent-lilac);
          margin: 0 auto 10px;
        }

        .noir-profile-avatar-ring img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .noir-profile-center h3 {
          font-size: 15px;
          color: var(--text-heading);
          margin: 0;
        }

        .noir-profile-center .sub-name {
          font-size: 11.5px;
          color: var(--text-muted);
          margin: 2px 0 8px;
        }

        .noir-profile-center .bio-text {
          font-size: 11.5px;
          color: var(--text-body);
          line-height: 1.45;
          margin-bottom: 14px;
        }

        .noir-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--border-subtle);
          border-bottom: 1px solid var(--border-subtle);
          padding: 10px 0;
          margin-bottom: 12px;
        }

        .noir-stats-grid strong {
          display: block;
          font-size: 13.5px;
          color: var(--text-heading);
        }

        .noir-stats-grid span {
          font-size: 10.5px;
          color: var(--text-muted);
        }

        .noir-view-profile-btn {
          width: 100%;
          padding: 8px;
          border-radius: 10px;
          border: 1px solid var(--border-subtle);
          background: var(--pill-bg);
          color: var(--text-heading);
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .noir-person-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 12px;
        }

        .noir-person-row:last-child {
          margin-bottom: 0;
        }

        .noir-person-left {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .noir-person-left img {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          object-fit: cover;
        }

        .noir-person-left strong {
          display: block;
          font-size: 12px;
          color: var(--text-heading);
        }

        .noir-person-left span {
          display: block;
          font-size: 10.5px;
          color: var(--text-muted);
        }

        .noir-plus-circle {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid var(--border-subtle);
          background: var(--pill-bg);
          color: var(--text-heading);
          cursor: pointer;
          font-weight: 700;
        }

        .noir-circle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .noir-circle-left {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .noir-circle-left img {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          object-fit: cover;
        }

        .noir-circle-left span {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-heading);
        }

        .noir-online-pill {
          font-size: 10px;
          color: #4ade80;
          font-weight: 600;
        }

        .noir-tag-row {
          margin-bottom: 10px;
        }

        .noir-tag-row strong {
          display: block;
          font-size: 12px;
          color: var(--text-heading);
        }

        .noir-tag-row span {
          font-size: 10.5px;
          color: var(--text-muted);
        }

        .noir-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(10, 8, 14, 0.72);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .noir-modal {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          padding: 22px;
          border-radius: 18px;
          width: 390px;
          max-width: 92vw;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .noir-modal input,
        .noir-modal textarea,
        .noir-modal select {
          background: var(--pill-bg);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          padding: 9px 12px;
          border-radius: 10px;
          font-family: inherit;
          font-size: 12.5px;
        }

        .noir-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 6px;
        }

        .noir-modal-actions button {
          padding: 8px 14px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }

        @media (max-width: 1050px) {
          .noir-social-shell {
            grid-template-columns: 1fr;
          }
          .noir-left-sidebar,
          .noir-right-sidebar {
            border: none;
          }
        }
      `}</style>

      {/* 1. LEFT SIDEBAR */}
      <aside className="noir-left-sidebar">
        <div>
          <div className="noir-brand">
            <div className="noir-logo-circle">M.</div>
            <span>mic.social</span>
          </div>

          <button
            className="noir-create-something-btn"
            onClick={() => setShowCreateModal(true)}
          >
            + Create post / reel
          </button>

          <div className="noir-menu-label">MENU</div>
          <div className="noir-menu-list">
            {[
              { name: "Discover", icon: "◎" },
              { name: "Reels", icon: "🎬", live: true },
              { name: "Camera", icon: "📹", live: true },
              { name: "Messages", icon: "💬", badge: directMsgs.length },
              { name: "Stories", icon: "✨" },
              { name: "My profile", icon: "👤" },
            ].map((item) => (
              <button
                key={item.name}
                className={`noir-menu-item ${
                  activeMenu === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveMenu(item.name);
                  if (item.name === "My profile") {
                    setEditForm(profile);
                    setIsEditingProfile(true);
                  }
                }}
              >
                <span>
                  {item.icon} &nbsp;{item.name}
                </span>
                {item.badge && (
                  <span className="noir-msg-badge">{item.badge}</span>
                )}
                {item.live && <span className="noir-live-dot">LIVE</span>}
              </button>
            ))}
          </div>

          <div className="noir-promo-box">
            <span>✨</span>
            <p>Your space, your vibe. Share live reels & moments.</p>
            <span onClick={() => setActiveMenu("Reels")}>
              Watch Live Reels ›
            </span>
          </div>
        </div>

        {/* Bottom Profile Pill (Rahi Patel) */}
        <div
          className="noir-bottom-user"
          onClick={() => {
            setEditForm(profile);
            setIsEditingProfile(true);
          }}
        >
          <img src={profile.avatar} alt={profile.name} />
          <div style={{ flex: 1 }}>
            <strong>{profile.name}</strong>
            <span>{profile.username}</span>
          </div>
          <span style={{ color: "var(--text-muted)" }}>•••</span>
        </div>
      </aside>

      {/* 2. CENTER MAIN AREA */}
      <main className="noir-center-main">
        <div className="noir-topbar">
          <div className="noir-breadcrumb">
            MIC &nbsp;›&nbsp; <strong>{activeMenu}</strong>
          </div>

          <div className="noir-top-controls">
            <div className="noir-search-box">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search posts, reels..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button
              className="noir-theme-btn"
              onClick={() =>
                setTheme((prev) => (prev === "dark" ? "light" : "dark"))
              }
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </div>

        {/* VIEW 1: LIVE VERTICAL SCROLL REELS */}
        {activeMenu === "Reels" && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <div>
                <h2 style={{ margin: 0, color: "var(--text-heading)" }}>
                  🎬 Live Reels Scroll
                </h2>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  Scroll up/down to watch auto-playing reels • Upload your own
                  video
                </span>
              </div>
              <button
                className="noir-create-post-pill"
                onClick={() => {
                  setNewPost({
                    type: "reel",
                    caption: "",
                    mediaUrl: "",
                    isVideo: true,
                    file: null,
                  });
                  setShowCreateModal(true);
                }}
              >
                + Upload Live Reel
              </button>
            </div>

            <div className="noir-reels-scroller">
              {reelPosts.map((reel) => (
                <div className="noir-reel-snap-card" key={reel.id}>
                  {reel.isVideo && reel.media ? (
                    <video
                      src={reel.media}
                      poster={reel.poster}
                      className="noir-reel-video"
                      autoPlay
                      loop
                      muted={mutedReels}
                      playsInline
                    />
                  ) : (
                    <img
                      src={
                        reel.media ||
                        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
                      }
                      alt={reel.caption}
                      className="noir-reel-video"
                    />
                  )}

                  <div className="noir-reel-overlay-top">
                    <span className="noir-live-pill">
                      {reel.isLive ? "● LIVE REEL" : "▶ REEL"}
                    </span>
                    <button
                      className="noir-mute-btn"
                      onClick={() => setMutedReels((prev) => !prev)}
                    >
                      {mutedReels ? "🔇 Unmute" : "🔊 Sound On"}
                    </button>
                  </div>

                  <div className="noir-reel-overlay-bottom">
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "6px",
                        }}
                      >
                        <img
                          src={reel.avatar}
                          alt={reel.author}
                          style={{
                            width: "34px",
                            height: "34px",
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                        />
                        <strong>{reel.author}</strong>
                      </div>
                      <p style={{ margin: 0, fontSize: "13px" }}>
                        {reel.caption}
                      </p>
                    </div>

                    <div className="noir-reel-side-actions">
                      <button onClick={() => handleToggleLike(reel.id)}>
                        {reel.likedByMe ? "❤️" : "🤍"}
                      </button>
                      <span style={{ fontSize: "11px" }}>{reel.likes}</span>
                      <button onClick={() => handleShare(reel)}>➢</button>
                      <button onClick={() => handleToggleSave(reel.id)}>
                        {reel.saved ? "🔖" : "📑"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 2: LIVE CAMERA STREAM */}
        {activeMenu === "Camera" && (
          <div className="noir-post-card" style={{ textAlign: "center" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <h3 style={{ margin: 0, color: "var(--text-heading)" }}>
                📹 Live Camera Studio ({profile.name})
              </h3>
              <span className="noir-live-pill">
                {cameraActive ? "● CAMERA LIVE" : "OFFLINE"}
              </span>
            </div>

            {cameraError ? (
              <p style={{ color: "#f87171", padding: "30px 10px" }}>
                {cameraError}
              </p>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{
                  width: "100%",
                  maxHeight: "380px",
                  borderRadius: "16px",
                  background: "#000",
                  objectFit: "cover",
                }}
              />
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
                marginTop: "14px",
              }}
            >
              <button
                className="noir-create-post-pill"
                onClick={handleCaptureSnapshot}
              >
                📸 Capture & Post Now
              </button>
              <button
                className="noir-latest-btn"
                onClick={() => setActiveMenu("Reels")}
              >
                🎬 Watch Live Reels
              </button>
            </div>
          </div>
        )}

        {/* VIEW 3: DIRECT MESSAGES */}
        {activeMenu === "Messages" && (
          <div className="noir-post-card">
            <h3 style={{ margin: "0 0 12px", color: "var(--text-heading)" }}>
              💬 Direct Messages ({profile.name})
            </h3>
            {directMsgs.map((m) => (
              <div
                key={m.id}
                style={{
                  padding: "10px 12px",
                  borderRadius: "12px",
                  background: "var(--pill-bg)",
                  marginBottom: "8px",
                }}
              >
                <strong>{m.from}</strong>{" "}
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                  • {m.time}
                </span>
                <p style={{ margin: "4px 0 0", fontSize: "13px" }}>{m.text}</p>
              </div>
            ))}
            <form
              className="noir-comment-box"
              onSubmit={(e) => {
                e.preventDefault();
                if (!msgReply.trim()) return;
                setDirectMsgs([
                  ...directMsgs,
                  {
                    id: Date.now(),
                    from: profile.name,
                    text: msgReply,
                    time: "Just now",
                  },
                ]);
                setMsgReply("");
              }}
            >
              <input
                type="text"
                placeholder="Write a message..."
                value={msgReply}
                onChange={(e) => setMsgReply(e.target.value)}
              />
              <button type="submit">Send</button>
            </form>
          </div>
        )}

        {/* VIEW 4: DISCOVER / STORIES FEED */}
        {activeMenu !== "Reels" &&
          activeMenu !== "Camera" &&
          activeMenu !== "Messages" && (
            <>
              <div className="noir-hero-header">
                <div>
                  <span className="noir-date-label">TUESDAY, DECEMBER 15</span>
                  <h1>Your world, your people.</h1>
                  <p>A little inspiration from your circle today.</p>
                </div>

                <button
                  className="noir-create-post-pill"
                  onClick={() => setShowCreateModal(true)}
                >
                  + Create post
                </button>
              </div>

              {/* Stories Row */}
              <section className="noir-stories-card">
                <div className="noir-stories-head">
                  <div>
                    <h4>Stories & Live Reels</h4>
                    <span>Tap any story to watch live reels</span>
                  </div>
                  <span
                    style={{ cursor: "pointer" }}
                    onClick={() => setActiveMenu("Reels")}
                  >
                    Watch Reels ›
                  </span>
                </div>

                <div className="noir-stories-row">
                  {stories.map((st, idx) => (
                    <div
                      className="noir-story-item"
                      key={idx}
                      onClick={() =>
                        st.isSelf
                          ? setShowCreateModal(true)
                          : setActiveMenu("Reels")
                      }
                    >
                      <div className="noir-story-ring">
                        <img src={st.img} alt={st.name} />
                        {st.isSelf && <div className="noir-story-plus">+</div>}
                      </div>
                      <p>{st.name}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* For You Feed */}
              <div className="noir-feed-header">
                <div>
                  <h4>For you</h4>
                  <span>Fresh from your community</span>
                </div>
                <button
                  className="noir-latest-btn"
                  onClick={() => setSortLatest((prev) => !prev)}
                >
                  ▽ {sortLatest ? "Latest" : "Oldest"}
                </button>
              </div>

              {displayedPosts.map((post) => (
                <article className="noir-post-card" key={post.id}>
                  <div className="noir-post-top">
                    <div className="noir-post-author">
                      <img src={post.avatar} alt={post.author} />
                      <div>
                        <strong>{post.author}</strong>
                        <span>{post.handle}</span>
                      </div>
                    </div>
                    {post.isLive && (
                      <span className="noir-live-pill">● LIVE</span>
                    )}
                  </div>

                  <p className="noir-post-caption">{post.caption}</p>

                  {post.media &&
                    (post.isVideo ? (
                      <video
                        src={post.media}
                        poster={post.poster}
                        controls
                        muted
                        loop
                        playsInline
                        className="noir-post-media"
                      />
                    ) : (
                      <img
                        src={post.media}
                        alt={post.caption}
                        className="noir-post-media"
                      />
                    ))}

                  <div className="noir-post-footer">
                    <div className="noir-post-actions">
                      <button
                        className="noir-action-btn"
                        onClick={() => handleToggleLike(post.id)}
                      >
                        {post.likedByMe ? "💜" : "🤍"} {post.likes}
                      </button>
                      <button
                        className="noir-action-btn"
                        onClick={() =>
                          setOpenCommentBox((prev) => ({
                            ...prev,
                            [post.id]: !prev[post.id],
                          }))
                        }
                      >
                        💬 {post.comments.length}
                      </button>
                      <button
                        className="noir-action-btn"
                        onClick={() => handleShare(post)}
                      >
                        ➢ Share
                      </button>
                    </div>

                    <button
                      className="noir-action-btn"
                      onClick={() => handleToggleSave(post.id)}
                    >
                      {post.saved ? "🔖" : "📑"}
                    </button>
                  </div>

                  {post.comments.length > 0 && (
                    <div style={{ marginTop: "10px", fontSize: "12px" }}>
                      {post.comments.map((c, i) => (
                        <p key={i} style={{ margin: "3px 0" }}>
                          <strong>{c.user}:</strong> {c.text}
                        </p>
                      ))}
                    </div>
                  )}

                  {openCommentBox[post.id] && (
                    <form
                      className="noir-comment-box"
                      onSubmit={(e) => handleAddComment(post.id, e)}
                    >
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentInputs[post.id] || ""}
                        onChange={(e) =>
                          setCommentInputs({
                            ...commentInputs,
                            [post.id]: e.target.value,
                          })
                        }
                      />
                      <button type="submit">Post</button>
                    </form>
                  )}
                </article>
              ))}
            </>
          )}
      </main>

      {/* 3. RIGHT SIDEBAR */}
      <aside className="noir-right-sidebar">
        <div className="noir-side-card">
          <div className="noir-side-label">
            <span>YOUR PROFILE</span>
            <span>•••</span>
          </div>

          <div className="noir-profile-center">
            <div className="noir-profile-avatar-ring">
              <img src={profile.avatar} alt={profile.name} />
            </div>
            <h3>{profile.name}</h3>
            <div className="sub-name">{profile.username}</div>
            <p className="bio-text">{profile.bio}</p>

            <div className="noir-stats-grid">
              <div>
                <strong>{profile.following}</strong>
                <span>Following</span>
              </div>
              <div>
                <strong>{profile.followers.toLocaleString()}</strong>
                <span>Followers</span>
              </div>
              <div>
                <strong>{posts.length}</strong>
                <span>Posts</span>
              </div>
            </div>

            <button
              className="noir-view-profile-btn"
              onClick={() => {
                setEditForm(profile);
                setIsEditingProfile(true);
              }}
            >
              Edit / View profile ›
            </button>
          </div>
        </div>

        {/* PEOPLE TO KNOW */}
        <div className="noir-side-card">
          <div style={{ marginBottom: "12px" }}>
            <strong style={{ fontSize: "13px", color: "var(--text-heading)" }}>
              People to know
            </strong>
            <span
              style={{
                display: "block",
                fontSize: "11px",
                color: "var(--text-muted)",
              }}
            >
              Find your next connection
            </span>
          </div>

          {peopleToKnow.map((person) => (
            <div className="noir-person-row" key={person.id}>
              <div className="noir-person-left">
                <img src={person.avatar} alt={person.name} />
                <div>
                  <strong>{person.name}</strong>
                  <span>{person.role}</span>
                </div>
              </div>
              <button
                className="noir-plus-circle"
                onClick={() => handleToggleFollowPerson(person.id)}
              >
                {person.followed ? "✓" : "+"}
              </button>
            </div>
          ))}
        </div>

        {/* YOUR CIRCLE */}
        <div className="noir-side-card">
          <div className="noir-side-label">
            <span>YOUR CIRCLE</span>
            <span>•••</span>
          </div>

          {yourCircle.map((c, idx) => (
            <div className="noir-circle-row" key={idx}>
              <div className="noir-circle-left">
                <img src={c.img} alt={c.name} />
                <span>{c.name}</span>
              </div>
              <span className="noir-online-pill">{c.status}</span>
            </div>
          ))}
        </div>

        {/* TRENDING TOPICS */}
        <div className="noir-side-card">
          <div className="noir-side-label">
            <span>TRENDING TOPICS</span>
            <span>#</span>
          </div>

          {trendingTopics.map((t, idx) => (
            <div className="noir-tag-row" key={idx}>
              <strong>{t.tag}</strong>
              <span>{t.count}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div className="noir-modal-backdrop">
          <form className="noir-modal" onSubmit={handleSaveProfile}>
            <h3 style={{ margin: 0 }}>Edit Profile — {profile.name}</h3>
            <input
              type="text"
              placeholder="Name"
              value={editForm.name}
              onChange={(e) =>
                setEditForm({ ...editForm, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Username"
              value={editForm.username}
              onChange={(e) =>
                setEditForm({ ...editForm, username: e.target.value })
              }
            />
            <textarea
              rows="3"
              placeholder="Bio"
              value={editForm.bio}
              onChange={(e) =>
                setEditForm({ ...editForm, bio: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Avatar Image URL"
              value={editForm.avatar}
              onChange={(e) =>
                setEditForm({ ...editForm, avatar: e.target.value })
              }
            />
            <div className="noir-modal-actions">
              <button
                type="button"
                onClick={() => setIsEditingProfile(false)}
                style={{
                  background: "var(--pill-bg)",
                  color: "var(--text-heading)",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  background: "var(--accent-lilac)",
                  color: "var(--accent-lilac-text)",
                }}
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Post / Upload Photo or Video Reel Modal */}
      {showCreateModal && (
        <div className="noir-modal-backdrop">
          <form className="noir-modal" onSubmit={handlePublishPost}>
            <h3 style={{ margin: 0 }}>
              Create Post / Live Reel ({profile.name})
            </h3>

            <label style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              Post Type
            </label>
            <select
              value={newPost.type}
              onChange={(e) => setNewPost({ ...newPost, type: e.target.value })}
            >
              <option value="post">Photo / Text Post</option>
              <option value="reel">Live Video Reel</option>
            </select>

            <label style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              Choose Photo or MP4 Video from Laptop
            </label>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleFileUpload}
            />

            <label style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              Or Paste Photo / Video URL
            </label>
            <input
              type="text"
              placeholder="https://..."
              value={newPost.mediaUrl}
              onChange={(e) =>
                setNewPost({ ...newPost, mediaUrl: e.target.value })
              }
            />

            <textarea
              rows="3"
              placeholder="Write your caption here..."
              value={newPost.caption}
              onChange={(e) =>
                setNewPost({ ...newPost, caption: e.target.value })
              }
              required
            />

            <div className="noir-modal-actions">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                style={{
                  background: "var(--pill-bg)",
                  color: "var(--text-heading)",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  background: "var(--accent-lilac)",
                  color: "var(--accent-lilac-text)",
                }}
              >
                Publish Now
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}