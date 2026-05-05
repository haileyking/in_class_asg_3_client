const API_URL = "http://localhost:5000";

type HttpBody = Record<string, unknown> | null;

const getHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const api = {
  get: async <T>(url: string): Promise<T> => {
    const res = await fetch(API_URL + url, {
      method: "GET",
      headers: getHeaders(),
    });
    return res.json();
  },

  post: async <T>(url: string, body: HttpBody): Promise<T> => {
    const res = await fetch(API_URL + url, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(body ?? {}),
    });
    return res.json();
  },

  put: async <T>(url: string, body: HttpBody): Promise<T> => {
    const res = await fetch(API_URL + url, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(body ?? {}),
    });
    return res.json();
  },

  delete: async <T>(url: string): Promise<T> => {
    const res = await fetch(API_URL + url, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },
};