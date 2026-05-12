import { useNavigate } from "react-router-dom";
import "./addviewcat.css";
import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../../../Context/AuthContext";
import api from "../../../../api/axios";

export const AddViewCategory = () => {
  const navigate = useNavigate();

  const authContext = useContext(AuthContext);

  const [categories, setCategories] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [parentId, setParentId] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [image, setImage] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories", {
          headers: {
            Authorization: `Bearer ${authContext?.token}`,
          },
        });

        setCategories(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);

  const handleAddCategory = async () => {
    try {
      setLoading(true);
      setMessage("");
      setError("");

      const formData = new FormData();

      formData.append("name", name);

      if (parentId) {
        formData.append("parent_id", parentId);
      }

      if (description) {
        formData.append("description", description);
      }

      formData.append("is_active", isActive ? "1" : "0");

      if (image) {
        formData.append("category_image", image);
      }

      const response = await api.post("/categories", formData, {
        headers: {
          Authorization: `Bearer ${authContext?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response.data);

      setMessage("Category added successfully");

      setName("");
      setDescription("");
      setParentId("");
      setIsActive(true);
      setImage(null);
    } catch (error) {
      console.log(error);
      setError("Failed to add category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="advc-container">
      <h1 className="advc-title">Add View Category</h1>

      <div className="advc-add-section">
        <input
          type="text"
          placeholder="Category Name"
          className="advc-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          className="advc-input"
          value={parentId}
          onChange={(e) => setParentId(e.target.value)}
        >
          <option value="">Select Parent Category</option>

          {categories.map((cat: any) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <textarea
          placeholder="Description"
          className="advc-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="advc-checkbox">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          Active
        </label>

        <input
          type="file"
          className="advc-input"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              setImage(e.target.files[0]);
            }
          }}
        />

        <button
          className="advc-btn"
          onClick={handleAddCategory}
          disabled={loading}
        >
          {loading ? "Adding..." : "Add"}
        </button>

        {message && <p className="advc-success">{message}</p>}

        {error && <p className="advc-error">{error}</p>}
      </div>

      <div className="advc-list-section">
        <div className="advc-header">
          <h2>Categories</h2>

          <span
            className="advc-view-all"
            onClick={() => navigate("/dashboard/view-category")}
          >
            View All →
          </span>
        </div>
      </div>
    </div>
  );
};