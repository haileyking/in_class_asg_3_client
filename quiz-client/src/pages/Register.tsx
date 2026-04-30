import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [idCode, setIdCode] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = () => {
    if (!username || !password) return;

    const role = idCode === "MSJ" ? "teacher" : "student";

    const newUser = {
      id: Date.now(),
      username,
      role,
    };

    // ✅ LOG USER IN RIGHT AWAY
    login(newUser, "fake-token");

    // ✅ ROUTE BASED ON ROLE
    if (role === "teacher") {
      navigate("/teacher");
    } else {
      navigate("/student");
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
        placeholder="ID Code (optional)"
        value={idCode}
        onChange={(e) => setIdCode(e.target.value)}
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;