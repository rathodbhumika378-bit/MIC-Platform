import React, { useState, useEffect } from "react";
import "./App.css";

function LearningCertificates() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "",
    type: "Course",
    description: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("micLearningRecords");
    if (saved) {
      setCourses(JSON.parse(saved));
    } else {
      const defaults = [
        {
          id: 1,
          title: "Electrical Safety & Wiring",
          category: "Electrician",
          type: "Course",
          description: "Basic wiring, earthing and safety standards.",
        },
        {
          id: 2,
          title: "Modern Plumbing & Fittings",
          category: "Plumber",
          type: "Course",
          description: "Bathroom fittings, pipe leakage and maintenance.",
        },
        {
          id: 3,
          title: "Digital QR ID & Online Growth",
          category: "General",
          type: "Certificate",
          description: "How to grow bookings using MIC Digital Skill ID.",
        },
      ];
      setCourses(defaults);
      localStorage.setItem("micLearningRecords", JSON.stringify(defaults));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addContent = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.category.trim() || !form.description.trim()) {
      alert("Please fill all fields.");
      return;
    }

    const updated = [...courses, { ...form, id: Date.now() }];
    setCourses(updated);
    localStorage.setItem("micLearningRecords", JSON.stringify(updated));

    setForm({
      title: "",
      category: "",
      type: "Course",
      description: "",
    });

    alert("Learning content added successfully!");
  };

  const deleteContent = (id) => {
    if (window.confirm("Are you sure you want to delete this content?")) {
      const updated = courses.filter((item) => item.id !== id);
      setCourses(updated);
      localStorage.setItem("micLearningRecords", JSON.stringify(updated));
    }
  };

  const filteredCourses = courses.filter((item) =>
    `${item.title} ${item.category} ${item.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="module-panel">
      <h2>Learning & Certificates</h2>
      <p>Manage learning courses, quizzes and certificates.</p>

      <form className="category-form" onSubmit={addContent}>
        <h3>Add Learning Content</h3>

        <input
          type="text"
          name="title"
          placeholder="Course / Quiz Title"
          value={form.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Course Category"
          value={form.category}
          onChange={handleChange}
        />

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Course">Course</option>
          <option value="Quiz">Quiz</option>
          <option value="Certificate">Certificate</option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          rows="3"
        />

        <button type="submit">Add Content</button>
      </form>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search learning content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h3>Learning Records ({filteredCourses.length})</h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCourses.length > 0 ? (
              filteredCourses.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.type}</td>
                  <td>{item.description}</td>
                  <td>
                    <button
                      className="verify-reject"
                      onClick={() => deleteContent(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="verification-empty">
                  No learning records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LearningCertificates;