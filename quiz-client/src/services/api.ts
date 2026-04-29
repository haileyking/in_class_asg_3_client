const API_URL = "http://localhost:5000";

export const getQuizzes = async () => {
  const res = await fetch(`${API_URL}/quizzes`);
  if (!res.ok) throw new Error("Failed to fetch quizzes");
  return res.json();
};
