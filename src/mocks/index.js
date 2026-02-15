// Point d'entrée centralisé pour toutes les données mock
// Permet de changer facilement entre mock et API réelle

import { mockUsers, mockAddresses, mockSellerProfiles, mockWallets } from './data/users.mock';
import { mockItems, mockItemImages, mockCategories } from './data/items.mock';
import { mockOrders, mockOrderItems, mockDeliveries, mockOffers } from './data/orders.mock';
import { mockReviews, mockReviewImages } from './data/reviews.mock';

// Configuration pour activer/désactiver les mocks
export const USE_MOCK_DATA = true; // Mettre à false pour utiliser l'API réelle

// Fonction helper pour obtenir les items avec leurs images
export const getItemsWithImages = () => {
  return mockItems.map(item => ({
    ...item,
    images: mockItemImages
      .filter(img => img.item_id === item.id)
      .map(img => ({ image: img.image })),
    // Ajouter seller_rating depuis le seller profile
    seller_rating: mockSellerProfiles.find(p => p.user_id === item.user_id)?.rating || 0,
    // Formater le prix pour l'affichage
    displayPrice: new Intl.NumberFormat('fr-FR').format(item.price),
    // Ajouter location depuis metadata
    location: item.metadata?.location || 'Non spécifié',
    views: item.metadata?.views || 0,
  }));
};

// Fonction helper pour obtenir les items par catégorie
export const getItemsByCategory = (categorySlug) => {
  const category = mockCategories.find(c => c.slug === categorySlug);
  if (!category) return [];
  
  const categoryItems = mockItems.filter(item => item.category_id === category.id);
  return categoryItems.map(item => ({
    ...item,
    images: mockItemImages
      .filter(img => img.item_id === item.id)
      .map(img => ({ image: img.image })),
    seller_rating: mockSellerProfiles.find(p => p.user_id === item.user_id)?.rating || 0,
    displayPrice: new Intl.NumberFormat('fr-FR').format(item.price),
    location: item.metadata?.location || 'Non spécifié',
    views: item.metadata?.views || 0,
  }));
};

// Fonction helper pour obtenir un item par ID
export const getItemById = (itemId) => {
  const item = mockItems.find(i => i.id === itemId);
  if (!item) return null;
  
  return {
    ...item,
    images: mockItemImages
      .filter(img => img.item_id === item.id)
      .map(img => ({ image: img.image })),
    seller: mockUsers.find(u => u.id === item.user_id),
    seller_profile: mockSellerProfiles.find(p => p.user_id === item.user_id),
    displayPrice: new Intl.NumberFormat('fr-FR').format(item.price),
    location: item.metadata?.location || 'Non spécifié',
    views: item.metadata?.views || 0,
  };
};

// Fonction helper pour obtenir les commandes d'un utilisateur avec leurs détails
export const getOrdersWithDetails = (userId) => {
  return mockOrders
    .filter(order => order.user_id === userId)
    .map(order => ({
      ...order,
      items: mockOrderItems
        .filter(oi => oi.order_id === order.id)
        .map(oi => ({
          ...oi,
          item: getItemById(oi.item_id),
        })),
      delivery: mockDeliveries.find(d => d.order_id === order.id),
      displayTotal: new Intl.NumberFormat('fr-FR').format(order.total_price),
    }));
};

// Fonction helper pour obtenir les catégories avec leur nombre d'items
export const getCategoriesWithCount = () => {
  return mockCategories.map(category => ({
    ...category,
    count: mockItems.filter(item => item.category_id === category.id).length,
  }));
};

// Export de toutes les données pour un accès direct si nécessaire
export {
  mockUsers,
  mockAddresses,
  mockSellerProfiles,
  mockWallets,
  mockItems,
  mockItemImages,
  mockCategories,
  mockOrders,
  mockOrderItems,
  mockDeliveries,
  mockOffers,
  mockReviews,
  mockReviewImages,
};
