import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [idCode, setIdCode] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async () => {
    if (!username || !password) return;

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, idCode }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      // ✅ DEBUG (optional but helpful)
      console.log("REGISTER RESPONSE:", data);

      // ✅ STORE REAL TOKEN
      login(data.user, data.token);
      localStorage.setItem("token", data.token);

      // route based on role
      if (data.user.role === "teacher") {
        navigate("/teacher");
      } else {
        navigate("/student");
      }
    } catch (err) {
      console.error("Register error:", err);
      alert("Server error during registration");
    }
  };

  return (
    <div>
      <h1>Register</h1>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        placeholder="ID Code (MSJ for teacher)"
        value={idCode}
        onChange={(e) => setIdCode(e.target.value)}
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;