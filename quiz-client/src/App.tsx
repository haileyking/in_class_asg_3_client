import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import QuizPage from "./pages/QuizPage";
import SubmittedPage from "./pages/SubmittedPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/teacher" element={<TeacherDashboard />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/quiz/:id" element={<QuizPage />} />
      <Route
        path="/submitted/:name/:score/:total"
        element={<SubmittedPage />}
      />
    </Routes>
  );
}

export default App;