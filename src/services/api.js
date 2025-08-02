import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  register: async (email, password) => {
    try {
      const response = await api.post('/auth/register', { email, password });
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Registration failed' };
    }
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Login failed' };
    }
  },
};

// Tasks API
export const tasksAPI = {
  getTasks: async (userId) => {
    try {
      const response = await api.get(`/tasks/user/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch tasks' };
    }
  },

  createTask: async (userId, title, description) => {
    try {
      const response = await api.post('/tasks', {
        userId,
        title,
        description,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to create task' };
    }
  },

  updateTask: async (taskId, userId, title, description, completed) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, {
        userId,
        title,
        description,
        completed,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to update task' };
    }
  },

  deleteTask: async (taskId, userId) => {
    try {
      const response = await api.delete(`/tasks/${taskId}?userId=${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to delete task' };
    }
  },

  getTaskStats: async (userId) => {
    try {
      const response = await api.get(`/tasks/stats/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch task stats' };
    }
  },
};