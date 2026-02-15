// Mock data basé sur l'ERD - Entity: Order
export const mockOrders = [
  {
    id: '1',
    user_id: '2',
    total_price: 650000,
    status: 'delivered',
    escrow_status: 'released',
    created_at: '2024-02-01T10:00:00Z',
    updated_at: '2024-02-10T15:30:00Z',
  },
  {
    id: '2',
    user_id: '2',
    total_price: 145000,
    status: 'in_transit',
    escrow_status: 'held',
    created_at: '2024-02-12T14:20:00Z',
    updated_at: '2024-02-14T09:15:00Z',
  },
  {
    id: '3',
    user_id: '2',
    total_price: 380000,
    status: 'processing',
    escrow_status: 'held',
    created_at: '2024-02-14T08:00:00Z',
    updated_at: '2024-02-14T12:30:00Z',
  },
];

// Mock data basé sur l'ERD - Entity: OrderItem
export const mockOrderItems = [
  {
    id: '1',
    order_id: '1',
    item_id: '1',
    quantity: 1,
    price: 650000,
  },
  {
    id: '2',
    order_id: '2',
    item_id: '4',
    quantity: 1,
    price: 145000,
  },
  {
    id: '3',
    order_id: '3',
    item_id: '5',
    quantity: 1,
    price: 380000,
  },
];

// Mock data basé sur l'ERD - Entity: Delivery
export const mockDeliveries = [
  {
    id: '1',
    order_id: '1',
    status: 'delivered',
    tracking_number: 'BJ2024020100123',
    courier_name: 'DHL Express',
    estimated_delivery: '2024-02-10T00:00:00Z',
    created_at: '2024-02-02T10:00:00Z',
    updated_at: '2024-02-10T15:30:00Z',
  },
  {
    id: '2',
    order_id: '2',
    status: 'in_transit',
    tracking_number: 'BJ2024021200456',
    courier_name: 'Chronopost Bénin',
    estimated_delivery: '2024-02-16T00:00:00Z',
    created_at: '2024-02-13T09:00:00Z',
    updated_at: '2024-02-14T11:20:00Z',
  },
];

// Mock data basé sur l'ERD - Entity: Offer
export const mockOffers = [
  {
    id: '1',
    user_id: '2',
    item_id: '2',
    offered_price: 1300000,
    message: 'Bonjour, je suis très intéressé. Pouvez-vous accepter 1.3M FCFA ?',
    status: 'pending',
    attempt_count: 1,
    created_at: '2024-02-13T10:30:00Z',
    updated_at: '2024-02-13T10:30:00Z',
  },
];
