
import React, { useState } from "react";
import "./App.css";

function CategoriesManagement() {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");

  const addCategory = (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      alert("Please enter category name");
      return;
    }

    const newCategory = {
      id: Date.now(),
      name: categoryName.trim(),
      description: description.trim(),
      status: "Active",
    };

    setCategories((prev) => [...prev, newCategory]);
    setCategoryName("");
    setDescription("");
  };

  const deleteCategory = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmDelete) {
      setCategories((prev) =>
        prev.filter((category) => category.id !== id)
      );
    }
  };

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="users-management categories-management">
      <div className="users-heading">
        <h2>Categories Management</h2>
        <p>Manage service categories on the MIC platform.</p>
      </div>

      {/* Add Category - Without Outer Box */}
      <div className="category-add-section">
        <h3>Add New Category</h3>

        <form onSubmit={addCategory} className="category-form">
          <input
            type="text"
            placeholder="Enter category name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit" className="verify-approve">
            Add Category
          </button>
        </form>
      </div>

      {/* All Categories - Existing Box Kept */}
      <div className="verification-panel">
        <div className="verification-toolbar">
          <h3>All Categories ({categories.length})</h3>

          <input
            id="category-search"
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="verification-table-wrapper">
          <table className="verification-table">
            <thead>
              <tr>
                <th>Category Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.name}</td>
                    <td>{category.description || "-"}</td>
                    <td>
                      <span className="user-status">
                        {category.status}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="verify-reject"
                        onClick={() => deleteCategory(category.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="verification-empty">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="verification-note">
          Category data will be connected with Django APIs.
        </p>
      </div>
    </div>
  );
}

export default CategoriesManagement;
