import apiClient from './api.js';
import { API_CONFIG, STORAGE_KEYS } from '../config/api.config';

export const authService = {
  // Connexion
  login: async (credentials) => {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.LOGIN, credentials);
    if (response.data.access) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.data.access);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, response.data.refresh);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.user));
    }
    return response.data;
  },

  // Inscription
  register: async (userData) => {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.REGISTER, userData);
    return response.data;
  },

  // Déconnexion
  logout: async () => {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.LOGOUT);
    } finally {
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  },

  // Vérifier email
  verifyEmail: async (token) => {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.VERIFY_EMAIL, { token });
    return response.data;
  },

  // Réinitialiser mot de passe
  resetPassword: async (email) => {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.RESET_PASSWORD, { email });
    return response.data;
  },

  // Obtenir l'utilisateur actuel
  getCurrentUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  // Vérifier si connecté
  isAuthenticated: () => {
    return !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },
};
