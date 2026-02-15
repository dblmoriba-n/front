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
