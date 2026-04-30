import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import QuizPage from "./pages/QuizPage";
import SubmittedPage from "./pages/SubmittedPage";

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/teacher"
        element={
          user?.role === "teacher" ? (
            <TeacherDashboard />
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route
        path="/student"
        element={
          user?.role === "student" ? (
            <StudentDashboard />
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route path="/quiz/:id" element={<QuizPage />} />
      <Route path="/submitted/:name/:score/:total" element={<SubmittedPage />} />
    </Routes>
  );
}

export default App;