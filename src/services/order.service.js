import apiClient from './api.js';
import { API_CONFIG } from '../config/api.config';

export const orderService = {
  // Créer une commande
  createOrder: async (orderData) => {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.ORDERS, orderData);
    return response.data;
  },

  // Obtenir toutes les commandes de l'utilisateur
  getUserOrders: async () => {
    const response = await apiClient.get(API_CONFIG.ENDPOINTS.ORDERS);
    return response.data;
  },

  // Obtenir une commande par ID
  getOrderById: async (id) => {
    const response = await apiClient.get(`${API_CONFIG.ENDPOINTS.ORDERS}${id}/`);
    return response.data;
  },

  // Faire une offre
  makeOffer: async (offerData) => {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.OFFERS, offerData);
    return response.data;
  },

  // Accepter une offre
  acceptOffer: async (offerId) => {
    const response = await apiClient.patch(`${API_CONFIG.ENDPOINTS.OFFERS}${offerId}/`, {
      status: 'accepted',
    });
    return response.data;
  },

  // Refuser une offre
  rejectOffer: async (offerId) => {
    const response = await apiClient.patch(`${API_CONFIG.ENDPOINTS.OFFERS}${offerId}/`, {
      status: 'rejected',
    });
    return response.data;
  },
};
