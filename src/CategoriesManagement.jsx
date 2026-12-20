import React, { useState, useEffect } from "react";
import "./App.css";

function CategoriesManagement() {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const getHeaders = () => {
    const token = localStorage.getItem("micAccessToken");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const loadCategories = () => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/workers/categories/", {
      headers: getHeaders(),
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || [];
        const mapped = list.map((c) => ({
          id: c.id,
          name: c.name || "Unnamed",
          description: c.description || "",
          status: c.is_active === false ? "Inactive" : "Active",
        }));
        setCategories(mapped);
      })
      .catch((err) => console.error("Categories load error:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const addCategory = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      alert("Please enter category name");
      return;
    }

    const token = localStorage.getItem("micAccessToken");
    if (!token) {
      alert("Category add karne ke liye pehle Login karein!");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/workers/categories/", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          name: categoryName.trim(),
          description: description.trim(),
        }),
      });

      if (!res.ok) {
        alert("Category add nahi hui. Admin/staff permission check karein.");
        return;
      }

      setCategoryName("");
      setDescription("");
      loadCategories();
    } catch (err) {
      console.error("Add category error:", err);
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    const token = localStorage.getItem("micAccessToken");
    if (!token) {
      alert("Delete karne ke liye pehle Login karein!");
      return;
    }

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/workers/categories/${id}/`,
        {
          method: "DELETE",
          headers: getHeaders(),
        }
      );

      if (res.ok || res.status === 204) {
        setCategories((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert("Delete nahi hua. Permission check karein.");
      }
    } catch (err) {
      console.error("Delete category error:", err);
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

      <div className="verification-panel">
        <div className="verification-toolbar">
          <h3>
            All Categories ({categories.length}) {loading ? "Loading..." : ""}
          </h3>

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
                      <span className="user-status">{category.status}</span>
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
                    {loading ? "Loading categories..." : "No categories found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CategoriesManagement;