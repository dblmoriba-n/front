// Mock data basé sur l'ERD - Entity: Review
export const mockReviews = [
  {
    id: '1',
    user_id: '2',
    item_id: '1',
    seller_id: '1',
    rating: 5,
    comment: 'Excellent produit, conforme à la description. Vendeur très professionnel !',
    created_at: '2024-02-11T16:00:00Z',
    updated_at: '2024-02-11T16:00:00Z',
  },
];

// Mock data basé sur l'ERD - Entity: ReviewImage
export const mockReviewImages = [
  {
    id: '1',
    review_id: '1',
    image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=600&h=600&fit=crop',
  },
];
