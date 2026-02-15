import { ItemCard } from '../components/marketplace/ItemCard';
import { Tag } from 'lucide-react';

export const DealsPage = () => {
  const promotionalItems = [
    {
      id: '1',
      name: 'iPhone 14 Pro Max 256GB',
      price: '650,000',
      originalPrice: '780,000',
      discount: '-17%',
      condition: 'Comme neuf',
      is_promoted: true,
      images: [{ image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=400&h=400&fit=crop' }],
      location: 'Cotonou',
      seller_rating: 4.9,
    },
    {
      id: '4',
      name: 'iPad Air 5 256GB',
      price: '420,000',
      originalPrice: '520,000',
      discount: '-19%',
      condition: 'Neuf',
      is_promoted: true,
      images: [{ image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop' }],
      location: 'Cotonou',
      seller_rating: 4.8,
    },
    {
      id: '6',
      name: 'Nike Air Jordan 1 Retro',
      price: '95,000',
      originalPrice: '125,000',
      discount: '-24%',
      condition: 'Neuf',
      is_promoted: true,
      images: [{ image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' }],
      location: 'Ouidah',
      seller_rating: 4.6,
    },
    {
      id: '8',
      name: 'Montre Rolex Submariner',
      price: '2,800,000',
      originalPrice: '3,200,000',
      discount: '-13%',
      condition: 'Excellent',
      is_promoted: true,
      images: [{ image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop' }],
      location: 'Porto-Novo',
      seller_rating: 5.0,
    },
    {
      id: '10',
      name: 'PlayStation 5 + 2 Manettes',
      price: '380,000',
      originalPrice: '450,000',
      discount: '-16%',
      condition: 'Comme neuf',
      is_promoted: true,
      images: [{ image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop' }],
      location: 'Cotonou',
      seller_rating: 4.7,
    },
    {
      id: '11',
      name: 'Canon EOS R6',
      price: '1,200,000',
      originalPrice: '1,450,000',
      discount: '-17%',
      condition: 'Excellent',
      is_promoted: true,
      images: [{ image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop' }],
      location: 'Cotonou',
      seller_rating: 5.0,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-2">
            <Tag className="h-8 w-8 text-red-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Promotions</h1>
          </div>
          <p className="text-gray-600">Les meilleures offres du moment</p>
        </div>

        {/* Promotional Banner */}
        <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-xl p-8 mb-8 text-white">
          <h2 className="text-2xl font-bold mb-2">🔥 Ventes Flash</h2>
          <p className="text-lg">Jusqu'à -30% sur une sélection d'articles</p>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {promotionalItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
