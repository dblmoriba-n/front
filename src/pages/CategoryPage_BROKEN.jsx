import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ItemCard } from '../components/marketplace/ItemCard';
import { Filter } from 'lucide-react';
import { getItemsByCategory, mockCategories } from '../mocks';

export const CategoryPage = () => {
  const { category } = useParams();

  // Obtenir les données depuis les mocks centralisés
  const categoryInfo = mockCategories.find(c => c.slug === category);
  const items = getItemsByCategory(category);

  if (!categoryInfo) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-gray-600">Catégorie non trouvée</p>
      </div>
    );
  }
          seller_rating: 4.8,
        },
        {
          id: '5',
          name: 'Sony WH-1000XM5',
          price: '185,000',
          condition: 'Comme neuf',
          is_promoted: false,
          images: [{ image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop' }],
          location: 'Abomey-Calavi',
          seller_rating: 4.6,
        },
      ]
    },
    fashion: {
      name: 'Mode',
      items: [
        {
          id: '6',
          name: 'Nike Air Jordan 1 Retro',
          price: '95,000',
          condition: 'Neuf',
          is_promoted: true,
          images: [{ image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' }],
          location: 'Ouidah',
          seller_rating: 4.6,
        },
        {
          id: '7',
          name: 'Sac Louis Vuitton',
          price: '320,000',
          condition: 'Comme neuf',
          is_promoted: false,
          images: [{ image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop' }],
          location: 'Cotonou',
          seller_rating: 4.9,
        },
        {
          id: '8',
          name: 'Montre Rolex Submariner',
          price: '2,800,000',
          condition: 'Excellent',
          is_promoted: true,
          images: [{ image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop' }],
          location: 'Porto-Novo',
          seller_rating: 5.0,
        },
      ]
    },
    home: {
      name: 'Maison & Jardin',
      items: [
        {
          id: '9',
          name: 'Canapé 3 places en cuir',
          price: '180,000',
          condition: 'Très bon',
          is_promoted: false,
          images: [{ image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop' }],
          location: 'Cotonou',
          seller_rating: 4.7,
        },
        {
          id: '10',
          name: 'Table à manger 6 places',
          price: '95,000',
          condition: 'Bon',
          is_promoted: false,
          images: [{ image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=400&fit=crop' }],
          location: 'Parakou',
          seller_rating: 4.5,
        },
      ]
    },
    vehicles: {
      name: 'Véhicules',
      items: [
        {
          id: '11',
          name: 'Toyota Corolla 2020',
          price: '8,500,000',
          condition: 'Très bon',
          is_promoted: true,
          images: [{ image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=400&h=400&fit=crop' }],
          location: 'Cotonou',
          seller_rating: 4.9,
        },
        {
          id: '12',
          name: 'Yamaha MT-07 Moto',
          price: '3,200,000',
          condition: 'Excellent',
          is_promoted: false,
          images: [{ image: 'https://images.unsplash.com/photo-1558981852-426c6c22a060?w=400&h=400&fit=crop' }],
          location: 'Porto-Novo',
          seller_rating: 4.8,
        },
      ]
    },
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{categoryInfo.name}</h1>
          <p className="text-gray-600 mt-2">{items.length} articles trouvés</p>
        </div>

        {items.length === 0 ? (
          <p className="text-gray-600">Aucun article dans cette catégorie pour le moment.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
