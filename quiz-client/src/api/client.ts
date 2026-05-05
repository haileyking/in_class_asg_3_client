const API_URL = "http://localhost:5000";

export const api = {
  get: async (url: string) => {
    const res = await fetch(`${API_URL}${url}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return res.json();
  },

  post: async (url: string, body: unknown) => {
    const res = await fetch(`${API_URL}${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(body),
    });
    return res.json();
  },
};