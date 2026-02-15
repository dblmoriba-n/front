import apiClient from './api.js';
import { API_CONFIG } from '../config/api.config';

export const itemService = {
  // Obtenir tous les items avec filtres
  getItems: async (params = {}) => {
    const response = await apiClient.get(API_CONFIG.ENDPOINTS.ITEMS, { params });
    return response.data;
  },

  // Obtenir un item par ID
  getItemById: async (id) => {
    const response = await apiClient.get(`${API_CONFIG.ENDPOINTS.ITEMS}${id}/`);
    return response.data;
  },

  // Créer un item
  createItem: async (itemData) => {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.ITEMS, itemData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Mettre à jour un item
  updateItem: async (id, itemData) => {
    const response = await apiClient.patch(`${API_CONFIG.ENDPOINTS.ITEMS}${id}/`, itemData);
    return response.data;
  },

  // Supprimer un item
  deleteItem: async (id) => {
    const response = await apiClient.delete(`${API_CONFIG.ENDPOINTS.ITEMS}${id}/`);
    return response.data;
  },

  // Rechercher des items
  searchItems: async (query, filters = {}) => {
    const response = await apiClient.get(API_CONFIG.ENDPOINTS.SEARCH, {
      params: { q: query, ...filters },
    });
    return response.data;
  },

  // Obtenir les catégories
  getCategories: async () => {
    const response = await apiClient.get(API_CONFIG.ENDPOINTS.CATEGORIES);
    return response.data;
  },

  // Ajouter aux favoris
  addToFavorites: async (itemId) => {
    const response = await apiClient.post(`${API_CONFIG.ENDPOINTS.FAVORITES}`, { item_id: itemId });
    return response.data;
  },

  // Retirer des favoris
  removeFromFavorites: async (itemId) => {
    const response = await apiClient.delete(`${API_CONFIG.ENDPOINTS.FAVORITES}${itemId}/`);
    return response.data;
  },
};
