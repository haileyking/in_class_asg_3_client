import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: "student" | "teacher") => {
    login({ id: 1, name: "User", role });
    navigate(role === "teacher" ? "/teacher" : "/student");
  };

  return (
    <div>
      <h1>Login</h1>
      <button onClick={() => handleLogin("teacher")}>Teacher</button>
      <button onClick={() => handleLogin("student")}>Student</button>
    </div>
  );
};

export default Login;
