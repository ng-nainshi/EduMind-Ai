
const API_BASE = 'http://localhost:5000';

export const getToken = () => {
  return localStorage.getItem('token') || '';
};

export const authHeaders = () => ({
  Authorization: `Bearer ${getToken()}`
});

export const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...authHeaders(),
      ...options.headers
    }
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Something went wrong');
  }

  return response;
};

export default API_BASE;
