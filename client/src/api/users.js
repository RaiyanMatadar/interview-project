const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const REQUEST_TIMEOUT_MS = 10000;

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    throw new Error('Network error. Unable to reach the server.');
  } finally {
    clearTimeout(timeoutId);
  }
}

async function parseApiResponse(response) {
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    const text = await response.text();
    if (!response.ok) {
      throw new Error(text || `Request failed with status ${response.status}`);
    }
    throw new Error('Unexpected response format from server.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Received invalid JSON from server.');
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.errors = data?.errors || null;
    throw error;
  }

  return data;
}

export async function fetchUsers() {
  const response = await fetchWithTimeout(`${BASE_URL}/api/users`);
  return parseApiResponse(response);
}

export async function createUser(userData) {
  const response = await fetchWithTimeout(`${BASE_URL}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return parseApiResponse(response);
}

export async function updateUser(id, userData) {
  const response = await fetchWithTimeout(`${BASE_URL}/api/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return parseApiResponse(response);
}

export async function deleteUser(id) {
  const response = await fetchWithTimeout(`${BASE_URL}/api/users/${id}`, {
    method: 'DELETE',
  });
  return parseApiResponse(response);
}
