// @ts-nocheck
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5001/api";

// Class TODO:
// 1) Explain one reusable request function
// 2) Show JWT token in Authorization header
// 3) Show how CRUD functions call this helper
async function request(path, options = {}, token) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  let data = null;

  try {
    data = await response.json();
  } catch (error) {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || "Something went wrong");
  }

  return data;
}

export async function registerUser(payload) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function loginUser(payload) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getMe(token) {
  return request("/auth/me", {}, token);
}

export async function getTodos(token) {
  return request("/todos", {}, token);
}

export async function createTodo(token, title) {
  return request(
    "/todos",
    {
      method: "POST",
      body: JSON.stringify({ title }),
    },
    token,
  );
}

export async function toggleTodoDone(token, id) {
  return request(
    `/todos/${id}/done`,
    {
      method: "PATCH",
    },
    token,
  );
}

export async function editTodo(token, id, title) {
  return request(
    `/todos/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify({ title }),
    },
    token,
  );
}

export async function deleteTodo(token, id) {
  return request(
    `/todos/${id}`,
    {
      method: "DELETE",
    },
    token,
  );
}
