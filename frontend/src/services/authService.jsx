// src/services/authService.jsx
import api from './api.jsx';

export const register = async (name, email, password) => {
  return api.post('/api/v1/user/new', { user: { name, email, password } });
};

export const login = async (email, password) => {
    const response = await api.post('/api/v1/user/login', { user: { email, password } });
    localStorage.setItem('jwtToken', response.data.data.user.token);
    localStorage.setItem('user', JSON.stringify(response.data.data.user.user));
  return response;
};