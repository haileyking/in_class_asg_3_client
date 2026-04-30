import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = () => {
    if (!username || !password) return;

    // ✅ Get stored user from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    if (!storedUser) {
      alert("No user found. Please register first.");
      return;
    }

    // ✅ Optional: check username match (basic validation)
    if (storedUser.username !== username) {
      alert("Username does not match registered user.");
      return;
    }

    // ✅ Log in using stored user (keeps correct role)
    login(storedUser, "fake-token");

    // ✅ Navigate based on REAL role
    if (storedUser.role === "teacher") {
      navigate("/teacher");
    } else {
      navigate("/student");
    }
  };

  return (
    <div>
      <h1>Login</h1>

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

      <button onClick={handleLogin}>Login</button>

      <button onClick={() => navigate("/register")}>
        Register
      </button>
    </div>
  );
};

export default Login;