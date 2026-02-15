// Configuration de l'API
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  TIMEOUT: 30000,
  ENDPOINTS: {
    // Auth
    LOGIN: '/accounts/login/',
    REGISTER: '/accounts/register/',
    LOGOUT: '/accounts/logout/',
    REFRESH_TOKEN: '/accounts/token/refresh/',
    VERIFY_EMAIL: '/accounts/verify-email/',
    VERIFY_PHONE: '/accounts/verify-phone/',
    RESET_PASSWORD: '/accounts/password-reset/',
    
    // User
    USER_PROFILE: '/accounts/profile/',
    USER_ADDRESSES: '/accounts/addresses/',
    USER_WALLET: '/accounts/wallet/',
    
    // Market
    ITEMS: '/market/items/',
    CATEGORIES: '/market/categories/',
    ORDERS: '/market/orders/',
    OFFERS: '/market/offers/',
    REVIEWS: '/market/reviews/',
    FAVORITES: '/market/favorites/',
    SEARCH: '/market/search/',
    
    // Shop
    SHOPS: '/shop/shops/',
    COLLECTIONS: '/shop/collections/',
    ANALYTICS: '/shop/analytics/',
  }
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  CART: 'cart',
};
