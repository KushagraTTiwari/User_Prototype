// src/services/userService.jsx
import api from './api.jsx';

// Optional: To fetch user list
export const getUserList = async (pageNum = 1, pageSize = 20, filters = {}) => {
  const response = await api.post('/api/v1/user/list', { pageNum, pageSize, filters });
  return response.data;
};