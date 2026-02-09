import "../styles/app.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AddEdit = () => {
  const [name, setName] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setName("Demo User");
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Name required");
      return;
    }

    alert(id ? "Updated (Demo)" : "Created (Demo)");
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>{id ? "Edit User" : "Add User"}</h2>

        <input
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button>{id ? "Update" : "Create"}</button>

        <button
          type="button"
          style={{ marginTop: "10px", background: "#6b7280" }}
          onClick={() => navigate("/dashboard")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddEdit;
