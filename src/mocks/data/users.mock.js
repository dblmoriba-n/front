// Mock data basé sur l'ERD - Entity: User
export const mockUsers = [
  {
    id: '1',
    username: 'Vendeur Test',
    email: 'vendeur@test.com',
    phone_number: '+229 97 00 00 00',
    role: 'seller',
    is_verified: true,
    is_email_verified: true,
    is_phone_verified: true,
    two_factor_enabled: false,
    avatar: 'https://ui-avatars.com/api/?name=Vendeur+Test&background=2563eb&color=fff',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-02-10T15:30:00Z',
    is_active: true,
  },
  {
    id: '2',
    username: 'Acheteur Test',
    email: 'acheteur@test.com',
    phone_number: '+229 96 11 22 33',
    role: 'buyer',
    is_verified: true,
    is_email_verified: true,
    is_phone_verified: false,
    two_factor_enabled: false,
    avatar: 'https://ui-avatars.com/api/?name=Acheteur+Test&background=10b981&color=fff',
    created_at: '2024-02-01T08:00:00Z',
    updated_at: '2024-02-14T12:00:00Z',
    is_active: true,
  },
];

// Mock data basé sur l'ERD - Entity: UserAddress
export const mockAddresses = [
  {
    id: '1',
    user_id: '2',
    address_type: 'home',
    lot: 'Lot 123, Quartier Gbegamey',
    city: 'Cotonou',
    state: 'Littoral',
    country: 'Bénin',
    zip_code: '00229',
    is_default: true,
  },
];

// Mock data basé sur l'ERD - Entity: SellerProfile
export const mockSellerProfiles = [
  {
    id: '1',
    user_id: '1',
    bio: 'Vendeur professionnel de produits électroniques et high-tech',
    shop_name: 'Tech Store Bénin',
    rating: 4.8,
    reviews_count: 156,
    social_links: {
      facebook: 'https://facebook.com/techstore',
      instagram: '@techstore_benin',
    },
  },
];

// Mock data basé sur l'ERD - Entity: Wallet
export const mockWallets = [
  {
    id: '1',
    user_id: '2',
    balance: 125000,
  },
];
