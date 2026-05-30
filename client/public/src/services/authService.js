
const API_URL = "http://localhost:3000/users";

export async function registerUser(user) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });

  return response.json();
}

export async function loginUser(email, password) {
  const response = await fetch(
    `${API_URL}?email=${email}&password=${password}`
  );

  return response.json();
}

