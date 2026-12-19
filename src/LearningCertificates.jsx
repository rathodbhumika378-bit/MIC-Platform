
import React, { useState } from "react";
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addContent = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.category.trim() || !form.description.trim()) {
      alert("Please fill all fields.");
      return;
    }

    setCourses((prev) => [
      ...prev,
      { ...form, id: Date.now() },
    ]);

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
      setCourses((prev) => prev.filter((item) => item.id !== id));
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

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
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

      <p className="verification-note">
        Note: Learning content and certificate records will be
        connected to the backend API after integration.
      </p>
    </div>
  );
}

export default LearningCertificates;
