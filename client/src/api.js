const API_URL = import.meta.env.VITE_API_URL || '';

const request = async (path, options = {}) => {
  const token = localStorage.getItem('ns_token');

  const res = await fetch(`${API_URL}/api${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.message || 'Request failed');

  return data;
};

export const api = {
  register: (body) => request('/auth/register', { method: 'POST', body }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  me: () => request('/auth/me'),
  getNotes: (params = {}) =>
    request(`/notes?${new URLSearchParams(Object.entries(params).filter(([, v]) => v))}`),
  getNote: (id) => request(`/notes/${id}`),
  createNote: (body) => request('/notes', { method: 'POST', body }),
  updateNote: (id, body) => request(`/notes/${id}`, { method: 'PUT', body }),
  deleteNote: (id) => request(`/notes/${id}`, { method: 'DELETE' }),
  getCategories: () => request('/categories'),
  createCategory: (body) => request('/categories', { method: 'POST', body }),
  deleteCategory: (id) => request(`/categories/${id}`, { method: 'DELETE' }),
};
