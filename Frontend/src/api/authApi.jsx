
const API = "http://localhost:5000/api/auth";


export const registerUser = async (form) => {
  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    return await res.json();
  } catch (err) {
    return { error: "Server error during register" };
  }
};


export const loginUser = async (form) => {
  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    return await res.json();
  } catch (err) {
    return { error: "Server error during login" };
  }
};


export const getProfile = async () => {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch(`${API}/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await res.json();
  } catch (err) {
    return { error: "Unauthorized" };
  }
};
