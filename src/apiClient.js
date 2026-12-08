const BASE_URL = process.env.BASE_URL || "https://restful-booker.herokuapp.com";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const bodyText = await response.text();
  let body = null;

  if (bodyText) {
    try {
      body = JSON.parse(bodyText);
    } catch {
      body = bodyText;
    }
  }

  return { status: response.status, body, headers: response.headers };
}

async function createBooking(booking) {
  return request("/booking", {
    method: "POST",
    body: JSON.stringify(booking)
  });
}

async function getBooking(id) {
  return request(`/booking/${id}`, { method: "GET" });
}

async function authenticate(username = "admin", password = "password123") {
  return request("/auth", {
    method: "POST",
    body: JSON.stringify({ username, password })
  });
}

async function patchBooking(id, updates, token) {
  const headers = token ? { Cookie: `token=${token}` } : {};
  return request(`/booking/${id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(updates)
  });
}

module.exports = {
  BASE_URL,
  request,
  createBooking,
  getBooking,
  authenticate,
  patchBooking
};
