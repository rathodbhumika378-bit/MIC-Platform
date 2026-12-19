import React, { useState } from "react";
import "./App.css";

function JobsManagement() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "",
    company: "",
    location: "",
    salary: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addJob = (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.category ||
      !form.company ||
      !form.location ||
      !form.salary
    ) {
      alert("Please fill all fields");
      return;
    }

    setJobs([...jobs, { ...form, id: Date.now() }]);

    setForm({
      title: "",
      category: "",
      company: "",
      location: "",
      salary: "",
      status: "Active",
    });

    alert("Job added successfully!");
  };

  const deleteJob = (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      setJobs(jobs.filter((job) => job.id !== id));
    }
  };

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.category} ${job.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="module-panel">
      <h2>Jobs Management</h2>
      <p>Manage and monitor all job listings.</p>

      <form className="category-form" onSubmit={addJob}>
        <h3>Add New Job</h3>

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={form.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Job Category"
          value={form.category}
          onChange={handleChange}
        />

        <input
          type="text"
          name="company"
          placeholder="Company / Business Name"
          value={form.company}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Job Location"
          value={form.location}
          onChange={handleChange}
        />

        <input
          type="text"
          name="salary"
          placeholder="Salary / Budget"
          value={form.salary}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit">Add Job</button>
      </form>

      <div className="verification-toolbar">
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h3>Job Listings ({filteredJobs.length})</h3>

      <div className="verification-table">
        <table>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Category</th>
              <th>Company</th>
              <th>Location</th>
              <th>Salary / Budget</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <tr key={job.id}>
                  <td>{job.title}</td>
                  <td>{job.category}</td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.salary}</td>
                  <td>{job.status}</td>
                  <td>
                    <button
                      className="verify-reject"
                      onClick={() => deleteJob(job.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="verification-empty">
                  No jobs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="verification-note">
        Note: Job data is currently stored temporarily in the frontend.
        Backend API integration will be done later.
      </p>
    </div>
  );
}

export default JobsManagement;