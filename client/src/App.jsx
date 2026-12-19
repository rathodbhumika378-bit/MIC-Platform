import API, { SOCIAL_API } from "./api";
import React, { useState, useEffect } from "react";
import LocationMap from "./LocationMap.jsx";
import InstagramProfile from "./instagramProfile.jsx";
import "./App.css";

const fallbackImage =
  "https://placehold.co/600x400/FCE8EF/A96780?text=MIC+Service+Partner";

const translations = {
  en: {
    langName: "English",
    tagline: "MY INDIAN CLUB",
    navHome: "Home",
    navWorkers: "Find Service Partners",
    navLocation: "📍 Live Location",
    navCommunity: "Community Feed",
    navReels: "Skill Reels",
    navLearning: "Learning",
    navProfile: "My Profile",
    navAdmin: "Admin",
    heroEyebrow: "WELCOME TO MIC",
    heroTitle1: "Skills That Connect,",
    heroTitle2: "Opportunities That Grow.",
    heroDesc:
      "Discover trusted local services, connect directly with skilled service partners and grow together with your community.",
    exploreServices: "Explore Services",
    nearbyRadar: "📍 Nearby Map Radar",
  },
  hi: {
    langName: "हिंदी",
    tagline: "माय इंडियन क्लब",
    navHome: "होम",
    navWorkers: "सर्विस पार्टनर्स",
    navLocation: "📍 लाइव लोकेशन",
    navCommunity: "कम्युनिटी फीड",
    navReels: "स्किल रील्स",
    navLearning: "लर्निंग",
    navProfile: "मेरी प्रोफ़ाइल",
    navAdmin: "एडमिन",
    heroEyebrow: "MIC में आपका स्वागत है",
    heroTitle1: "हुनर जो जोड़े,",
    heroTitle2: "अवसर जो आगे बढ़ाएं।",
    heroDesc:
      "विश्वसनीय स्थानीय सेवाएं खोजें, सीधे कुशल कारीगरों से जुड़ें और अपने समुदाय के साथ आगे बढ़ें।",
    exploreServices: "सेवाएं देखें",
    nearbyRadar: "📍 नजदीकी मैप रडार",
  },
  gu: {
    langName: "ગુજરાતી",
    tagline: "માય ઇન્ડિયન ક્લબ",
    navHome: "હોમ",
    navWorkers: "સર્વિસ પાર્ટનર્સ",
    navLocation: "📍 લાઇવ લોકેશન",
    navCommunity: "કોમ્યુનિટી ફીડ",
    navReels: "સ્કિલ રીલ્સ",
    navLearning: "લર્નિંગ",
    navProfile: "મારી પ્રોફાઇલ",
    navAdmin: "એડમિન",
    heroEyebrow: "MIC માં આપનું સ્વાગત છે",
    heroTitle1: "કૌશલ્ય જે જોડે,",
    heroTitle2: "તકો જે આગળ વધારે.",
    heroDesc:
      "વિશ્વસનીય સ્થાનિક સેવાઓ શોધો, કુશળ કારીગરો સાથે સીધા જોડાઓ અને તમારા સમુદાય સાથે આગળ વધો.",
    exploreServices: "સેવાઓ જુઓ",
    nearbyRadar: "📍 નજીકનું મેપ રડાર",
  },
};

const serviceCategories = [
  {
    name: "Electrician",
    rate: 300,
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&q=80",
  },
  {
    name: "Plumber",
    rate: 250,
    img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500&q=80",
  },
  {
    name: "Carpenter",
    rate: 500,
    img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&q=80",
  },
  {
    name: "Painter",
    rate: 400,
    img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=80",
  },
  {
    name: "Tailor",
    rate: 150,
    img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&q=80",
  },
  {
    name: "Beautician",
    rate: 500,
    img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&q=80",
  },
];

const initialPartners = [
  {
    id: 1,
    name: "Rahul Sharma",
    category: "Electrician",
    city: "Ahmedabad",
    area: "Navrangpura",
    exp: "6 Years",
    rating: 4.9,
    reviews: 184,
    price: 300,
    phone: "+91 98250 11223",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&q=80",
  },
  {
    id: 2,
    name: "Amit Patel",
    category: "Plumber",
    city: "Ahmedabad",
    area: "Satellite",
    exp: "4 Years",
    rating: 4.7,
    reviews: 142,
    price: 250,
    phone: "+91 98250 22334",
    img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500&q=80",
  },
  {
    id: 3,
    name: "Karan Shah",
    category: "Carpenter",
    city: "Ahmedabad",
    area: "Gandhinagar Rd",
    exp: "7 Years",
    rating: 4.8,
    reviews: 96,
    price: 500,
    phone: "+91 98250 33445",
    img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&q=80",
  },
  {
    id: 4,
    name: "Ravi Kumar",
    category: "Painter",
    city: "Ahmedabad",
    area: "Vastrapur",
    exp: "5 Years",
    rating: 4.6,
    reviews: 112,
    price: 400,
    phone: "+91 98250 44556",
    img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=80",
  },
  {
    id: 5,
    name: "Neha Patel",
    category: "Tailor",
    city: "Ahmedabad",
    area: "Maninagar",
    exp: "8 Years",
    rating: 4.9,
    reviews: 210,
    price: 150,
    phone: "+91 98250 55667",
    img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&q=80",
  },
  {
    id: 6,
    name: "Pooja Verma",
    category: "Beautician",
    city: "Ahmedabad",
    area: "Bodakdev",
    exp: "5 Years",
    rating: 4.8,
    reviews: 165,
    price: 500,
    phone: "+91 98250 66778",
    img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&q=80",
  },
];

export default function App() {
  const [lang, setLang] = useState("en");
  const t = translations[lang] || translations.en;

  // Navigation
  const [activeTab, setActiveTab] = useState("home");

  // Authentication
  const [currentUser, setCurrentUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    role: "customer",
  });

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  // Restore login after page refresh
  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    if (!token) return;

    API.get("me/")
      .then((response) => {
        const user = response.data;
        setCurrentUser({
          name: user.username,
          handle: user.username,
          role: user.role,
          city: user.city,
          email: user.email,
          phone: user.phone,
        });
      })
      .catch(() => {
        localStorage.removeItem("micAccessToken");
        localStorage.removeItem("micRefreshToken");
        setCurrentUser(null);
      });
  }, []);

  // Login and Registration API
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    setAuthSuccess("");

    try {
      if (authMode === "register") {
        await API.post("register/", {
          username: authForm.name.trim().replace(/\s+/g, "_"),
          email: authForm.email.trim().toLowerCase(),
          password: authForm.password,
          phone: authForm.phone.trim(),
          city: authForm.city.trim(),
          role: authForm.role,
        });

        setAuthSuccess("Registration successful! Please login.");
        setAuthMode("login");
        setAuthForm({
          name: "",
          email: authForm.email,
          password: "",
          phone: "",
          city: "",
          role: "customer",
        });
      } else {
        const response = await API.post("login/", {
          email: authForm.email.trim().toLowerCase(),
          password: authForm.password,
        });

        localStorage.setItem("micAccessToken", response.data.access);
        localStorage.setItem("micRefreshToken", response.data.refresh);

        const user = response.data.user;
        setCurrentUser({
          name: user.username,
          handle: user.username,
          role: user.role,
          city: user.city,
          email: user.email,
          phone: user.phone,
        });

        setAuthSuccess("Login successful!");
        setAuthForm({
          name: "",
          email: "",
          password: "",
          phone: "",
          city: "",
          role: "customer",
        });
        setActiveTab("home");
      }
    } catch (error) {
      const data = error.response?.data;
      if (data) {
        const message = Object.entries(data)
          .map(([key, value]) => {
            const errorText = Array.isArray(value)
              ? value.join(", ")
              : typeof value === "object"
              ? JSON.stringify(value)
              : value;
            return `${key}: ${errorText}`;
          })
          .join("\n");
        setAuthError(message);
      } else {
        setAuthError(
          "Server connection failed. Please check whether Django server is running."
        );
      }
    } finally {
      setAuthLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("micAccessToken");
    localStorage.removeItem("micRefreshToken");
    setCurrentUser(null);
    setActiveTab("home");
    setAuthMode("login");
    setAuthError("");
    setAuthSuccess("");
  };

  // Service Partners Filters & Estimator
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [estimatorService, setEstimatorService] = useState("Electrician");
  const [savedPartners, setSavedPartners] = useState([1, 5]);
  const [teamList, setTeamList] = useState([]);

  // Live Service Partners from Django MySQL (mic_db)
  const [livePartners, setLivePartners] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/workers/profiles/nearby/?city=Ahmedabad")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        if (list.length === 0) return;

        const mapped = list.map((w) => ({
          id: `db-worker-${w.id}`,
          dbId: w.id,
          name: w.user_name || w.username || w.full_name || "MIC Partner",
          category: w.category_name || w.skills || "Electrician",
          city: w.city || "Ahmedabad",
          area: w.pincode ? `Pin: ${w.pincode}` : w.city || "Ahmedabad",
          exp: w.experience_years ? `${w.experience_years} Years` : "Verified",
          rating: w.rating || 4.8,
          reviews: w.total_reviews || 12,
          price: w.hourly_rate || w.price || 300,
          phone: w.phone || "+91 98250 11223",
          img: w.profile_photo
            ? w.profile_photo.startsWith("http")
              ? w.profile_photo
              : `http://127.0.0.1:8000${w.profile_photo}`
            : fallbackImage,
        }));

        setLivePartners(mapped);
      })
      .catch((err) => console.error("Workers load error:", err));
  }, []);

  // Live Admin Dashboard Stats from MySQL (mic_db)
  const [adminStats, setAdminStats] = useState({
    partners: 0,
    bookings: 0,
    loading: false,
  });

  useEffect(() => {
    if (activeTab !== "admin") return;

    const token = localStorage.getItem("micAccessToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    setAdminStats((prev) => ({ ...prev, loading: true }));

    Promise.all([
      fetch("http://127.0.0.1:8000/api/workers/profiles/", { headers })
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []),
      fetch("http://127.0.0.1:8000/api/jobs/bookings/", { headers })
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []),
    ]).then(([workersData, bookingsData]) => {
      const workersCount = Array.isArray(workersData)
        ? workersData.length
        : workersData.count ?? workersData.results?.length ?? 0;

      const bookingsCount = Array.isArray(bookingsData)
        ? bookingsData.length
        : bookingsData.count ?? bookingsData.results?.length ?? 0;

      setAdminStats({
        partners: workersCount,
        bookings: bookingsCount,
        loading: false,
      });
    });
  }, [activeTab]);

  const [bookings, setBookings] = useState([
    {
      id: 1,
      partner: "Rahul Sharma",
      service: "Electrician",
      date: "2026-12-16",
      status: "Confirmed",
    },
  ]);

  // Load logged-in user's real bookings from Django DB
  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    if (!token) return;

    fetch("http://127.0.0.1:8000/api/jobs/bookings/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        if (list.length === 0) return;

        setBookings(
          list.map((b) => ({
            id: b.id,
            partner: b.worker_name || `Worker #${b.worker}`,
            service: b.job_title || "Service Booking",
            date: (b.created_at || new Date().toISOString()).slice(0, 10),
            status: b.status || "requested",
          }))
        );
      })
      .catch((err) => console.error("Bookings load error:", err));
  }, [currentUser]);

  // Community Feed
  const [feedCategory, setFeedCategory] = useState("Electrician");
  const [feedTag, setFeedTag] = useState("Community Update");
  const [feedText, setFeedText] = useState("");

  const [communityPosts, setCommunityPosts] = useState([
    {
      id: 1,
      author: "rahip742",
      role: "Service Partner",
      tag: "Community Update",
      text: "Looking for an experienced plumber near Navrangpura for bathroom fitting work.",
      likes: 0,
      liked: false,
      likeId: null,
      comments: [],
    },
  ]);

  // Load Community Feed posts from Django DB
  useEffect(() => {
    if (activeTab !== "community") return;

    SOCIAL_API.get("posts/")
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];
        if (list.length === 0) return;

        const dbPosts = list.map((p) => ({
          id: `db-post-${p.id}`,
          dbId: p.id,
          author: p.user_name || "MIC User",
          role: "Community Member",
          tag: "Community Update",
          text: p.caption || "",
          likes: p.total_likes || 0,
          liked: false,
          likeId: null,
          comments: [],
        }));

        setCommunityPosts((prev) => [
          ...dbPosts,
          ...prev.filter((item) => !String(item.id).startsWith("db-")),
        ]);
      })
      .catch((err) => console.error("Community posts load error:", err));
  }, [activeTab]);

  // Community Feed Like / Unlike API
  const handleToggleCommunityLike = async (postId) => {
    const target = communityPosts.find((p) => p.id === postId);
    if (!target) return;

    if (!target.dbId) {
      setCommunityPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                liked: !p.liked,
                likes: p.liked ? Math.max(0, p.likes - 1) : p.likes + 1,
              }
            : p
        )
      );
      return;
    }

    const token = localStorage.getItem("micAccessToken");
    if (!token) {
      alert("Like karne ke liye pehle Login karein!");
      return;
    }

    try {
      if (target.liked && target.likeId) {
        await SOCIAL_API.delete(`likes/${target.likeId}/`);
        setCommunityPosts((prev) =>
          prev.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  liked: false,
                  likeId: null,
                  likes: Math.max(0, p.likes - 1),
                }
              : p
          )
        );
      } else {
        const res = await SOCIAL_API.post("likes/", { post: target.dbId });
        setCommunityPosts((prev) =>
          prev.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  liked: true,
                  likeId: res.data.id,
                  likes: p.likes + 1,
                }
              : p
          )
        );
      }
    } catch (err) {
      console.error("Community like error:", err.response?.data || err.message);
      alert("Like save nahi hua. F12 Console me error check karein.");
    }
  };

  // Skill Reels
  const [reels] = useState([
    {
      id: 1,
      creator: "Rahul Sharma",
      title: "Safe MCB & Inverter Wiring Demo",
      views: "1.4K",
      img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&q=80",
    },
    {
      id: 2,
      creator: "Pooja Verma",
      title: "Bridal HD Makeup & Hair Styling",
      views: "2.8K",
      img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&q=80",
    },
    {
      id: 3,
      creator: "Karan Shah",
      title: "Modular Wardrobe Wood Finishing",
      views: "980",
      img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&q=80",
    },
  ]);

  // Learning Academy
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Electrical Safety & Wiring",
      duration: "4 Weeks",
      level: "Beginner",
      enrolled: true,
    },
    {
      id: 2,
      title: "Modern Plumbing & Fittings",
      duration: "3 Weeks",
      level: "Intermediate",
      enrolled: false,
    },
    {
      id: 3,
      title: "Bridal & Studio Makeup",
      duration: "6 Weeks",
      level: "Pro",
      enrolled: false,
    },
    {
      id: 4,
      title: "Digital QR ID & Online Growth",
      duration: "2 Weeks",
      level: "All",
      enrolled: true,
    },
  ]);

  // Modals
  const [activeModal, setActiveModal] = useState(null);

  // Live Notifications & Chat from Django API
  const [notifications, setNotifications] = useState([
    "Rahul Sharma accepted your service inquiry.",
    "New follow request from Sunita Sharma in My Profile.",
    "Your Digital Skill QR ID is verified.",
  ]);

  const [chatMessages, setChatMessages] = useState([
    {
      sender: "Rahul Sharma",
      text: "Namaste! Bataiye kya electrical kaam hai?",
    },
  ]);

  const [chatInput, setChatInput] = useState("");
  const [chatReceiverId, setChatReceiverId] = useState("");

  // Load real Notifications & Messages from Django DB when logged in
  useEffect(() => {
    const token = localStorage.getItem("micAccessToken");
    if (!token) return;

    const headers = { Authorization: `Bearer ${token}` };

    // 1. Notifications
    fetch("http://127.0.0.1:8000/api/communications/notifications/", {
      headers,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        if (list.length === 0) return;

        setNotifications(
          list.map((n) => `${n.title ? n.title + ": " : ""}${n.message || ""}`)
        );
      })
      .catch((err) => console.error("Notifications load error:", err));

    // 2. Messages
    const msgUrl = chatReceiverId
      ? `http://127.0.0.1:8000/api/communications/messages/?with=${chatReceiverId}`
      : "http://127.0.0.1:8000/api/communications/messages/";

    fetch(msgUrl, { headers })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        if (list.length === 0) return;

        setChatMessages(
          list.map((m) => ({
            sender: m.sender_name || m.sender || "MIC User",
            text: m.content || m.message || m.text || "",
          }))
        );
      })
      .catch((err) => console.error("Messages load error:", err));
  }, [currentUser, activeModal, chatReceiverId]);

  // Mark all notifications as read
  const handleMarkAllRead = async () => {
    const token = localStorage.getItem("micAccessToken");
    if (!token) return;

    try {
      await fetch(
        "http://127.0.0.1:8000/api/communications/notifications/mark-all-read/",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Saari notifications read mark ho gayi!");
    } catch (err) {
      console.error("Mark all read error:", err);
    }
  };

  // Send Chat Message (Saves to Django DB with receiver ID)
  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const textToSend = chatInput.trim();
    const token = localStorage.getItem("micAccessToken");

    setChatMessages((prev) => [...prev, { sender: "You", text: textToSend }]);
    setChatInput("");

    if (!token) return;

    if (!chatReceiverId) {
      console.warn("Chat receiver ID nahi diya gaya.");
      return;
    }

    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/communications/messages/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            receiver: Number(chatReceiverId),
            content: textToSend,
          }),
        }
      );

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        console.error("Send message error:", errData);
      }
    } catch (err) {
      console.error("Send message error:", err);
    }
  };

  // Booking (Connected to Django API)
  const handleBookPartner = async (partner) => {
    const token = localStorage.getItem("micAccessToken");

    if (!partner.dbId || !token) {
      setBookings((prev) => [
        {
          id: Date.now(),
          partner: partner.name,
          service: partner.category,
          date: new Date().toISOString().slice(0, 10),
          status: "Confirmed",
        },
        ...prev,
      ]);
      alert(
        `${partner.name} (${partner.category}) ki booking confirm ho gayi hai!`
      );
      return;
    }

    try {
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      const jobsRes = await fetch("http://127.0.0.1:8000/api/jobs/posts/", {
        headers,
      });
      const jobsData = jobsRes.ok ? await jobsRes.json() : [];
      const jobsList = Array.isArray(jobsData)
        ? jobsData
        : jobsData.results || [];
      let jobId = jobsList.find((j) => j.status === "open")?.id;

      if (!jobId) {
        const createJobRes = await fetch(
          "http://127.0.0.1:8000/api/jobs/posts/",
          {
            method: "POST",
            headers,
            body: JSON.stringify({
              title: `${partner.category} service request`,
              description: `Direct booking request for ${partner.name}`,
              city: partner.city || "Ahmedabad",
            }),
          }
        );
        if (createJobRes.ok) {
          const newJob = await createJobRes.json();
          jobId = newJob.id;
        }
      }

      if (!jobId) {
        alert(
          "Booking create karne ke liye Customer account se login karein aur pehle ek Job post karein."
        );
        return;
      }

      const bookRes = await fetch("http://127.0.0.1:8000/api/jobs/bookings/", {
        method: "POST",
        headers,
        body: JSON.stringify({
          job: jobId,
          worker: partner.dbId,
        }),
      });

      if (!bookRes.ok) {
        const errData = await bookRes.json().catch(() => ({}));
        console.error("Booking error:", errData);
        alert("Booking save nahi hui. F12 Console check karein.");
        return;
      }

      const saved = await bookRes.json();
      setBookings((prev) => [
        {
          id: saved.id,
          partner: partner.name,
          service: partner.category,
          date: new Date().toISOString().slice(0, 10),
          status: saved.status || "requested",
        },
        ...prev,
      ]);

      alert(
        `${partner.name} (${partner.category}) ki booking database me save ho gayi hai!`
      );
    } catch (err) {
      console.error("Booking API error:", err);
      alert("Server error: Django server check karein.");
    }
  };

  // Team
  const handleToggleTeam = (partner) => {
    setTeamList((prev) =>
      prev.some((p) => p.id === partner.id)
        ? prev.filter((p) => p.id !== partner.id)
        : [...prev, partner]
    );
  };

  // Save Partner
  const handleToggleSavePartner = (id) => {
    setSavedPartners((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Community Post (Saves to DB if logged in)
  const handlePostCommunity = async (e) => {
    e.preventDefault();
    if (!feedText.trim()) return;

    const fullText = `[${feedCategory}] ${feedText}`;
    const token = localStorage.getItem("micAccessToken");

    if (token) {
      try {
        const res = await SOCIAL_API.post("posts/", { caption: fullText });
        const saved = res.data;
        setCommunityPosts((prev) => [
          {
            id: `db-post-${saved.id}`,
            dbId: saved.id,
            author: saved.user_name || currentUser?.handle || "MIC User",
            role: currentUser?.role || "Member",
            tag: feedTag,
            text: saved.caption,
            likes: 0,
            liked: false,
            likeId: null,
            comments: [],
          },
          ...prev,
        ]);
        setFeedText("");
        return;
      } catch (err) {
        console.error("Community post error:", err);
      }
    }

    setCommunityPosts((prev) => [
      {
        id: Date.now(),
        author: currentUser?.handle || "Guest",
        role: currentUser?.role || "Visitor",
        tag: feedTag,
        text: fullText,
        likes: 0,
        liked: false,
        likeId: null,
        comments: [],
      },
      ...prev,
    ]);
    setFeedText("");
  };

  // Voice Post
  const handleVoicePost = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Aapke browser mein voice typing support nahi hai. Kripya type karein."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang =
      lang === "hi" ? "hi-IN" : lang === "gu" ? "gu-IN" : "en-IN";

    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      setFeedText((prev) => (prev ? `${prev} ${spoken}` : spoken));
    };

    recognition.start();
  };

  // Combine Live DB Workers + Initial Demo Partners
  const allPartners = [...livePartners, ...initialPartners];

  // Filter Partners
  const filteredPartners = allPartners.filter((p) => {
    const matchCat =
      selectedCategory === "All" || p.category === selectedCategory;

    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.area.toLowerCase().includes(searchQuery.toLowerCase());

    return matchCat && matchSearch;
  });

  const estimatedPrice =
    serviceCategories.find((c) => c.name === estimatorService)?.rate || 300;

  return (
    <div className="app-container">
      {/* TOP HEADER / NAVBAR */}
      <header className="top-navbar">
        <div
          className="brand-box"
          onClick={() => setActiveTab("home")}
          style={{ cursor: "pointer" }}
        >
          <div className="brand-logo">M</div>
          <div>
            <h2 style={{ margin: 0, fontSize: "18px" }}>MIC</h2>
            <span style={{ fontSize: "10px", letterSpacing: "1px" }}>
              {t.tagline}
            </span>
          </div>
        </div>

        <nav className="nav-links">
          <button
            className={activeTab === "home" ? "active" : ""}
            onClick={() => setActiveTab("home")}
          >
            {t.navHome}
          </button>
          <button
            className={activeTab === "workers" ? "active" : ""}
            onClick={() => setActiveTab("workers")}
          >
            {t.navWorkers}
          </button>
          <button
            className={activeTab === "location" ? "active" : ""}
            onClick={() => setActiveTab("location")}
          >
            {t.navLocation}
          </button>
          <button
            className={activeTab === "community" ? "active" : ""}
            onClick={() => setActiveTab("community")}
          >
            {t.navCommunity}
          </button>
          <button
            className={activeTab === "reels" ? "active" : ""}
            onClick={() => setActiveTab("reels")}
          >
            {t.navReels}
          </button>
          <button
            className={activeTab === "learning" ? "active" : ""}
            onClick={() => setActiveTab("learning")}
          >
            {t.navLearning}
          </button>
          <button
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            {t.navProfile}
          </button>
          <button
            className={activeTab === "admin" ? "active" : ""}
            onClick={() => setActiveTab("admin")}
          >
            {t.navAdmin}
          </button>
        </nav>

        <div className="header-controls">
          <div className="lang-switcher">
            <button
              onClick={() => setLang("en")}
              className={lang === "en" ? "active" : ""}
            >
              EN
            </button>
            <button
              onClick={() => setLang("hi")}
              className={lang === "hi" ? "active" : ""}
            >
              हिं
            </button>
            <button
              onClick={() => setLang("gu")}
              className={lang === "gu" ? "active" : ""}
            >
              ગુ
            </button>
          </div>

          <button className="sos-btn" onClick={() => setActiveModal("sos")}>
            🚨 SOS
          </button>

          <button
            className="icon-pill"
            onClick={() => setActiveModal("notifications")}
          >
            🔔 ({notifications.length})
          </button>

          <button className="icon-pill" onClick={() => setActiveModal("chat")}>
            💬 Chat
          </button>

          {currentUser ? (
            <button className="auth-btn" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button className="auth-btn" onClick={() => setActiveTab("auth")}>
              Login / Register
            </button>
          )}
        </div>
      </header>

      {/* 1. HOME PAGE */}
      {activeTab === "home" && (
        <main className="home-section">
          <section className="hero-banner">
            <div className="hero-text">
              <span className="eyebrow">{t.heroEyebrow}</span>
              <h1>
                {t.heroTitle1}
                <br />
                <span>{t.heroTitle2}</span>
              </h1>
              <p>{t.heroDesc}</p>

              <div className="hero-btns">
                <button
                  className="primary-cta"
                  onClick={() => setActiveTab("workers")}
                >
                  {t.exploreServices}
                </button>
                <button
                  className="secondary-cta"
                  onClick={() => setActiveTab("location")}
                >
                  {t.nearbyRadar}
                </button>
              </div>

              <div className="hero-badges">
                <span>✓ Direct Connection</span>
                <span>✓ Local Services</span>
                <span>✓ Community Growth</span>
              </div>
            </div>

            <div className="hero-visual">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700&q=80"
                alt="Skilled Professional"
                onError={(e) => {
                  e.target.src = fallbackImage;
                }}
              />
              <div className="floating-badge">
                <strong>Every Skill Matters</strong>
                <span>Find the right service partner</span>
              </div>
            </div>
          </section>

          <section className="categories-section">
            <div className="section-head">
              <div>
                <span className="eyebrow">WHAT DO YOU NEED?</span>
                <h2>Explore Service Categories</h2>
                <p>Find the right professional for your everyday needs.</p>
              </div>
              <button
                className="link-btn"
                onClick={() => setActiveTab("workers")}
              >
                View All Services →
              </button>
            </div>

            <div className="category-grid">
              {serviceCategories.map((cat) => (
                <div
                  key={cat.name}
                  className="category-card"
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setActiveTab("workers");
                  }}
                >
                  <img
                    src={cat.img}
                    alt={cat.name}
                    onError={(e) => {
                      e.target.src = fallbackImage;
                    }}
                  />
                  <h4>{cat.name}</h4>
                  <span>₹{cat.rate} onwards</span>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* 2. FIND SERVICE PARTNERS */}
      {activeTab === "workers" && (
        <main className="workers-section" style={{ padding: "24px 5%" }}>
          <div className="search-panel">
            <input
              type="text"
              placeholder="Search Electrician, Plumber, Rahul..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {serviceCategories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <input type="text" value="Ahmedabad" readOnly />
          </div>

          <div
            className="estimator-bar"
            style={{
              margin: "16px 0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 18px",
              borderRadius: "12px",
              background: "#fce8ef",
            }}
          >
            <span>
              ⚡ <strong>Smart Price Estimator:</strong> {estimatorService}{" "}
              starting estimate: <strong>₹{estimatedPrice} onwards</strong>
            </span>
            <select
              value={estimatorService}
              onChange={(e) => setEstimatorService(e.target.value)}
            >
              {serviceCategories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="worker-grid">
            {filteredPartners.map((partner) => (
              <div className="worker-card" key={partner.id}>
                <div
                  className="worker-img-wrap"
                  style={{ position: "relative" }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "10px",
                      left: "10px",
                      background: "#16a34a",
                      color: "#fff",
                      fontSize: "10px",
                      padding: "3px 8px",
                      borderRadius: "12px",
                      fontWeight: 700,
                    }}
                  >
                    • LIVE
                  </span>
                  <button
                    onClick={() => handleToggleSavePartner(partner.id)}
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      background: "#fff",
                      border: "none",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      cursor: "pointer",
                    }}
                  >
                    {savedPartners.includes(partner.id) ? "❤️" : "🤍"}
                  </button>
                  <img
                    src={partner.img}
                    alt={partner.name}
                    onError={(e) => {
                      e.target.src = fallbackImage;
                    }}
                  />
                </div>

                <div className="worker-info" style={{ padding: "14px" }}>
                  <div
                    style={{ display: "flex", gap: "6px", marginBottom: "6px" }}
                  >
                    <span className="badge">{partner.category}</span>
                    <span className="badge verified">✓ Work Assured</span>
                  </div>
                  <h3 style={{ margin: "4px 0" }}>{partner.name}</h3>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#666",
                      margin: "2px 0",
                    }}
                  >
                    📍 {partner.city} • {partner.exp}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      margin: "8px 0",
                      fontSize: "13px",
                    }}
                  >
                    <span>
                      ⭐ {partner.rating} ({partner.reviews})
                    </span>
                    <strong>₹{partner.price} onwards</strong>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      marginTop: "10px",
                    }}
                  >
                    <a
                      href={`tel:${partner.phone}`}
                      style={{
                        flex: 1,
                        textAlign: "center",
                        padding: "7px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        textDecoration: "none",
                        color: "#333",
                        fontSize: "12px",
                      }}
                    >
                      📞 Call
                    </a>
                    <button
                      onClick={() => handleToggleTeam(partner)}
                      style={{
                        flex: 1,
                        padding: "7px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        background: "#fff",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                    >
                      {teamList.some((p) => p.id === partner.id)
                        ? "✓ Team"
                        : "+ Team"}
                    </button>
                    <button
                      onClick={() => handleBookPartner(partner)}
                      className="primary-cta"
                      style={{
                        flex: 1,
                        padding: "7px",
                        fontSize: "12px",
                      }}
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredPartners.length === 0 && <p>No service partners found.</p>}
          </div>
        </main>
      )}

      {/* 3. LIVE LOCATION */}
      {activeTab === "location" && (
        <main style={{ padding: "20px 5%" }}>
          <LocationMap partners={allPartners} onBook={handleBookPartner} />
        </main>
      )}

      {/* 4. COMMUNITY FEED */}
      {activeTab === "community" && (
        <main
          style={{
            padding: "24px 8%",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <div
            className="glass-box"
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "16px",
              marginBottom: "20px",
            }}
          >
            <h4>
              Share Work Update, Promotion or Requirement (
              {currentUser?.handle || "Guest"})
            </h4>
            <form onSubmit={handlePostCommunity}>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginBottom: "10px",
                }}
              >
                <select
                  value={feedCategory}
                  onChange={(e) => setFeedCategory(e.target.value)}
                >
                  {serviceCategories.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={feedTag}
                  onChange={(e) => setFeedTag(e.target.value)}
                >
                  <option>Community Update</option>
                  <option>Before & After Work</option>
                  <option>Local Business Promotion</option>
                  <option>Urgent Job Requirement</option>
                </select>
              </div>

              <textarea
                rows="3"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                }}
                placeholder="Write your work update, offer, or job requirement here (or tap Voice)..."
                value={feedText}
                onChange={(e) => setFeedText(e.target.value)}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "10px",
                }}
              >
                <button
                  type="button"
                  onClick={handleVoicePost}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                >
                  🎤 Voice
                </button>
                <button type="submit" className="primary-cta">
                  Post to Feed
                </button>
              </div>
            </form>
          </div>

          {communityPosts.map((post) => (
            <div
              key={post.id}
              style={{
                background: "#fff",
                padding: "18px",
                borderRadius: "14px",
                marginBottom: "14px",
                border: "1px solid #eee",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <strong>
                  {post.author} • {post.role}
                </strong>
                <span
                  style={{
                    fontSize: "11px",
                    background: "#fce8ef",
                    padding: "3px 10px",
                    borderRadius: "12px",
                  }}
                >
                  {post.tag}
                </span>
              </div>

              <p style={{ margin: "12px 0" }}>{post.text}</p>

              <div style={{ display: "flex", gap: "14px", fontSize: "13px" }}>
                <button
                  onClick={() => handleToggleCommunityLike(post.id)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {post.liked ? "❤️" : "🤍"} Like ({post.likes})
                </button>
                <button
                  onClick={() => setActiveTab("workers")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  📅 Book Service
                </button>
                <button
                  onClick={() => setActiveModal("chat")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  💬 Direct Message
                </button>
              </div>
            </div>
          ))}
        </main>
      )}

      {/* 5. SKILL REELS */}
      {activeTab === "reels" && (
        <main style={{ padding: "24px 5%" }}>
          <h2>🎬 MIC Skill Reels</h2>
          <div
            className="reel-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "18px",
            }}
          >
            {reels.map((r) => (
              <div
                key={r.id}
                style={{
                  background: "#fff",
                  borderRadius: "14px",
                  overflow: "hidden",
                  border: "1px solid #eee",
                }}
              >
                <img
                  src={r.img}
                  alt={r.title}
                  style={{
                    width: "100%",
                    height: "280px",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.src = fallbackImage;
                  }}
                />
                <div style={{ padding: "12px" }}>
                  <strong>{r.title}</strong>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#666",
                      margin: "4px 0",
                    }}
                  >
                    {r.creator} • {r.views} views
                  </p>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* 6. LEARNING ACADEMY */}
      {activeTab === "learning" && (
        <main style={{ padding: "24px 5%" }}>
          <h2>🎓 MIC Learning Academy</h2>
          <div
            className="learning-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "18px",
            }}
          >
            {courses.map((c) => (
              <div
                key={c.id}
                style={{
                  background: "#fff",
                  padding: "18px",
                  borderRadius: "14px",
                  border: "1px solid #eee",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    background: "#fce8ef",
                    padding: "3px 8px",
                    borderRadius: "8px",
                  }}
                >
                  {c.level}
                </span>
                <h4 style={{ margin: "10px 0 6px" }}>{c.title}</h4>
                <p style={{ fontSize: "12px", color: "#666" }}>
                  Duration: {c.duration}
                </p>
                <button
                  className="primary-cta"
                  onClick={() =>
                    setCourses((prev) =>
                      prev.map((item) =>
                        item.id === c.id
                          ? { ...item, enrolled: !item.enrolled }
                          : item
                      )
                    )
                  }
                >
                  {c.enrolled ? "✓ Enrolled" : "Enroll Now"}
                </button>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* 7. MY PROFILE */}
      {activeTab === "profile" && (
        <main style={{ padding: "10px 3%" }}>
          <InstagramProfile />
        </main>
      )}

      {/* 8. ADMIN PANEL */}
      {activeTab === "admin" && (
        <main style={{ padding: "24px 5%" }}>
          <h2>🛠️ MIC Admin Dashboard</h2>
          <div
            className="admin-stats"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "16px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "18px",
                borderRadius: "12px",
              }}
            >
              <h3>{adminStats.loading ? "..." : adminStats.partners}</h3>
              <span>Verified Partners (DB)</span>
            </div>
            <div
              style={{
                background: "#fff",
                padding: "18px",
                borderRadius: "12px",
              }}
            >
              <h3>{adminStats.loading ? "..." : adminStats.bookings}</h3>
              <span>Total Bookings (DB)</span>
            </div>
            <div
              style={{
                background: "#fff",
                padding: "18px",
                borderRadius: "12px",
              }}
            >
              <h3>{teamList.length}</h3>
              <span>Selected Team</span>
            </div>
          </div>
        </main>
      )}

      {/* 9. LOGIN / REGISTER */}
      {activeTab === "auth" && (
        <main
          style={{
            padding: "40px 5%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <form
            onSubmit={handleAuthSubmit}
            style={{
              background: "#fff",
              padding: "28px",
              borderRadius: "16px",
              width: "360px",
              maxWidth: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
            }}
          >
            <h3>
              {authMode === "login" ? "Login to MIC" : "Create MIC Account"}
            </h3>

            {authError && (
              <div
                style={{
                  background: "#fee2e2",
                  color: "#991b1b",
                  padding: "10px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  whiteSpace: "pre-wrap",
                }}
              >
                {authError}
              </div>
            )}

            {authSuccess && (
              <div
                style={{
                  background: "#dcfce7",
                  color: "#166534",
                  padding: "10px",
                  borderRadius: "8px",
                  fontSize: "13px",
                }}
              >
                {authSuccess}
              </div>
            )}

            {authMode === "register" && (
              <>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={authForm.name}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, name: e.target.value })
                  }
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={authForm.phone}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, phone: e.target.value })
                  }
                  required
                />
                <input
                  type="text"
                  placeholder="City"
                  value={authForm.city}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, city: e.target.value })
                  }
                  required
                />
                <select
                  value={authForm.role}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, role: e.target.value })
                  }
                  required
                >
                  <option value="customer">Customer</option>
                  <option value="worker">Worker</option>
                  <option value="business">Business Owner</option>
                </select>
              </>
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={authForm.email}
              onChange={(e) =>
                setAuthForm({ ...authForm, email: e.target.value })
              }
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({ ...authForm, password: e.target.value })
              }
              required
            />

            <button
              type="submit"
              className="primary-cta"
              disabled={authLoading}
              style={{
                opacity: authLoading ? 0.7 : 1,
                cursor: authLoading ? "not-allowed" : "pointer",
              }}
            >
              {authLoading
                ? "Please wait..."
                : authMode === "login"
                ? "Login"
                : "Register"}
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode(authMode === "login" ? "register" : "login");
                setAuthError("");
                setAuthSuccess("");
              }}
              style={{
                background: "none",
                border: "none",
                color: "#a96780",
                cursor: "pointer",
              }}
            >
              {authMode === "login"
                ? "New here? Create Account"
                : "Already have an account? Login"}
            </button>
          </form>
        </main>
      )}

      {/* MODALS */}
      {activeModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "22px",
              borderRadius: "16px",
              width: "380px",
              maxWidth: "92vw",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <h3 style={{ margin: 0 }}>
                {activeModal === "sos"
                  ? "🚨 Emergency SOS"
                  : activeModal === "notifications"
                  ? "🔔 Notifications"
                  : "💬 Direct Chat"}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {activeModal === "sos" && (
              <div>
                <p>
                  Emergency Police / Ambulance: <strong>112</strong>
                </p>
                <p>
                  For emergencies, contact the appropriate local emergency
                  service.
                </p>
              </div>
            )}

            {activeModal === "notifications" && (
              <div>
                <ul style={{ paddingLeft: "18px" }}>
                  {notifications.map((n, i) => (
                    <li
                      key={i}
                      style={{ marginBottom: "8px", fontSize: "13px" }}
                    >
                      {n}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={handleMarkAllRead}
                  className="primary-cta"
                  style={{ width: "100%", marginTop: "8px", fontSize: "12px" }}
                >
                  ✓ Mark all as read
                </button>
              </div>
            )}

            {activeModal === "chat" && (
              <div>
                <input
                  type="number"
                  placeholder="Receiver User ID (e.g., 2)"
                  value={chatReceiverId}
                  onChange={(e) => setChatReceiverId(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "6px 10px",
                    marginBottom: "8px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    fontSize: "12px",
                  }}
                />
                <div
                  style={{
                    maxHeight: "200px",
                    overflowY: "auto",
                    marginBottom: "10px",
                    background: "#f9f9f9",
                    padding: "10px",
                    borderRadius: "10px",
                  }}
                >
                  {chatMessages.map((m, i) => (
                    <p key={i} style={{ margin: "4px 0", fontSize: "13px" }}>
                      <strong>{m.sender}:</strong> {m.text}
                    </p>
                  ))}
                </div>
                <form
                  onSubmit={handleSendChat}
                  style={{ display: "flex", gap: "8px" }}
                >
                  <input
                    type="text"
                    placeholder="Type message..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                    }}
                  />
                  <button type="submit" className="primary-cta">
                    Send
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}