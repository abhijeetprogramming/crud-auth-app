import "../styles/app.css";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    const res = await api.get("/users");
    setUsers(res.data.users);
  };

  const deleteUser = (id) => {
    alert("Delete API demo only (dummyjson)");
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="dashboard">
      <div className="top-bar">
        <button onClick={() => navigate("/add")}>+ Add</button>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="table">
        <div className="table-header">
          <div>Name</div>
          <div>Edit</div>
          <div>Delete</div>
        </div>

        {users.map((user) => (
          <div className="table-row" key={user.id}>
            <div>{user.firstName}</div>

            <div>
              <button
                className="edit"
                onClick={() => navigate(`/edit/${user.id}`)}
              >
                Edit
              </button>
            </div>

            <div>
              <button className="delete" onClick={() => deleteUser(user.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
