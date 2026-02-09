import "../styles/app.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const cleanIdentifier = identifier.trim();
    if (!cleanIdentifier) {
      alert("Enter mobile number or email");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/login", {
        identifier: cleanIdentifier,
      });

      if (res.data?.status === true) {
        localStorage.setItem("user_id", res.data.data.user_id);
        navigate("/otp");
        return;
      }

      alert(res.data?.message || "Failed to send OTP");
    } catch (error) {
      alert(error.response?.data?.message || "OTP send failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Login (OTP)</h2>

        <input
          type="text"
          placeholder="Mobile or Email"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>

        <p style={{ marginTop: "10px", fontSize: "12px" }}>
          Test: <b>7509273241</b>
        </p>
      </form>
    </div>
  );
};

export default Login;
