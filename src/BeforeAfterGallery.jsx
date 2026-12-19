
import React, { useState } from "react";
import "./BeforeAfterGallery.css";

function BeforeAfterGallery() {
  const [projects, setProjects] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [beforePhoto, setBeforePhoto] = useState(null);
  const [afterPhoto, setAfterPhoto] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleUpload = (e, type) => {
    const file = e.target.files[0];

    if (file && !file.type.startsWith("image/")) {
      alert("Please upload a valid image.");
      e.target.value = "";
      return;
    }

    if (file) {
      const imageURL = URL.createObjectURL(file);

      if (type === "before") {
        setBeforePhoto({ file, url: imageURL });
      } else {
        setAfterPhoto({ file, url: imageURL });
      }
    }
  };

  const addProject = (e) => {
    e.preventDefault();

    if (!title || !description || !category || !beforePhoto || !afterPhoto) {
      alert("Please fill all fields and upload both photos.");
      return;
    }

    const newProject = {
      id: Date.now(),
      title,
      description,
      category,
      beforePhoto: beforePhoto.url,
      afterPhoto: afterPhoto.url,
      date: new Date().toLocaleDateString()
    };

    setProjects([...projects, newProject]);

    setTitle("");
    setDescription("");
    setCategory("");
    setBeforePhoto(null);
    setAfterPhoto(null);

    e.target.reset();
    alert("Project added successfully!");
  };

  const addToPortfolio = (project) => {
    if (portfolio.some((item) => item.id === project.id)) {
      alert("This project is already in your portfolio.");
      return;
    }

    setPortfolio([...portfolio, project]);
    alert("Project added to Portfolio!");
  };

  return (
    <div className="gallery-page">

      <div className="gallery-header">
        <div>
          <h1>Before & After Work Gallery</h1>
          <p>Upload, manage and showcase your completed work.</p>
        </div>
        <div className="gallery-icon">🖼️</div>
      </div>

      <div className="gallery-stats">
        <div className="gallery-stat">
          <h3>{projects.length}</h3>
          <p>Total Projects</p>
        </div>

        <div className="gallery-stat">
          <h3>{portfolio.length}</h3>
          <p>Portfolio Items</p>
        </div>

        <div className="gallery-stat">
          <h3>{new Set(projects.map(p => p.category)).size}</h3>
          <p>Categories</p>
        </div>
      </div>

      <div className="gallery-form-card">
        <h2>+ Add New Work</h2>

        <form onSubmit={addProject}>
          <div className="gallery-form-group">
            <label>Project Title</label>
            <input
              type="text"
              placeholder="Enter project title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="gallery-form-group">
            <label>Work Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              <option value="Electrician">Electrician</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Carpentry">Carpentry</option>
              <option value="Painting">Painting</option>
              <option value="Construction">Construction</option>
              <option value="Beautician">Beautician</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="gallery-form-group">
            <label>Work Description</label>
            <textarea
              placeholder="Describe your completed work..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="gallery-upload-grid">
            <div className="gallery-upload-box">
              <h3>Before Work Photo</h3>
              <label className="gallery-upload-label">
                📷 Upload Before Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload(e, "before")}
                  hidden
                />
              </label>

              {beforePhoto && (
                <img src={beforePhoto.url} alt="Before work" />
              )}
            </div>

            <div className="gallery-upload-box">
              <h3>After Work Photo</h3>
              <label className="gallery-upload-label">
                📷 Upload After Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload(e, "after")}
                  hidden
                />
              </label>

              {afterPhoto && (
                <img src={afterPhoto.url} alt="After work" />
              )}
            </div>
          </div>

          <button type="submit" className="gallery-add-btn">
            Add Work to Gallery
          </button>
        </form>
      </div>

      <div className="gallery-section">
        <h2>Work Gallery</h2>

        {projects.length === 0 ? (
          <p className="gallery-empty">No projects uploaded yet.</p>
        ) : (
          <div className="gallery-project-grid">
            {projects.map((project) => (
              <div className="gallery-project-card" key={project.id}>
                <h3>{project.title}</h3>
                <span className="gallery-category">
                  {project.category}
                </span>

                <div className="gallery-photo-grid">
                  <div>
                    <p>Before</p>
                    <img src={project.beforePhoto} alt="Before work" />
                  </div>
                  <div>
                    <p>After</p>
                    <img src={project.afterPhoto} alt="After work" />
                  </div>
                </div>

                <p className="gallery-description">
                  {project.description}
                </p>

                <div className="gallery-card-actions">
                  <button
                    onClick={() => setSelectedProject(project)}
                  >
                    Compare
                  </button>

                  <button
                    onClick={() => addToPortfolio(project)}
                  >
                    {portfolio.some(item => item.id === project.id)
                      ? "Added to Portfolio"
                      : "Add to Portfolio"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div className="gallery-modal-overlay">
          <div className="gallery-modal">
            <button
              className="gallery-modal-close"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>

            <h2>Before & After Comparison</h2>
            <h3>{selectedProject.title}</h3>

            <div className="gallery-comparison">
              <div>
                <h3>Before</h3>
                <img src={selectedProject.beforePhoto} alt="Before" />
              </div>

              <div>
                <h3>After</h3>
                <img src={selectedProject.afterPhoto} alt="After" />
              </div>
            </div>

            <p>{selectedProject.description}</p>
          </div>
        </div>
      )}

      <div className="gallery-section">
        <h2>My Portfolio ({portfolio.length})</h2>

        {portfolio.length === 0 ? (
          <p className="gallery-empty">
            No items added to portfolio yet.
          </p>
        ) : (
          <div className="gallery-project-grid">
            {portfolio.map((item) => (
              <div className="gallery-project-card" key={item.id}>
                <h3>{item.title}</h3>
                <span className="gallery-category">{item.category}</span>

                <div className="gallery-photo-grid">
                  <img src={item.beforePhoto} alt="Before" />
                  <img src={item.afterPhoto} alt="After" />
                </div>

                <p>{item.description}</p>
                <span className="portfolio-badge">
                  ✓ In Portfolio
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default BeforeAfterGallery;
