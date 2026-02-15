import { useState } from 'react';
import { ItemCard } from '../components/marketplace/ItemCard';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';
import { getItemsWithImages } from '../mocks';

export const MarketplacePage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');

  // Données depuis les mocks centralisés
  const allItems = getItemsWithImages();
      id: 5,
      name: 'Sony WH-1000XM5',
      price: '185,000',
      condition: 'Comme neuf',
      is_promoted: false,
      images: [{ image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop' }],
      location: 'Abomey-Calavi',
      seller_rating: 4.6,
    },
    {
      id: 6,
      name: 'Canon EOS R6',
      price: '1,200,000',
      condition: 'Excellent',
      is_promoted: false,
      images: [{ image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop' }],
      location: 'Cotonou',
      seller_rating: 5.0,
    },
    {
      id: 7,
      name: 'Apple Watch Series 8',
      price: '290,000',
      condition: 'Comme neuf',
      is_promoted: false,
      images: [{ image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop' }],
      location: 'Porto-Novo',
      seller_rating: 4.7,
    },
    {
      id: 8,
      name: 'Nintendo Switch OLED',
      price: '220,000',
      condition: 'Très bon',
      is_promoted: true,
      images: [{ image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop' }],
      location: 'Parakou',
      seller_rating: 4.9,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Toutes les annonces</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <Filter className="h-5 w-5 mr-2 text-gray-700" />
                <h2 className="font-bold text-gray-900">Filtres</h2>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Catégorie</h3>
                <div className="space-y-2">
                  {['Électronique', 'Mode', 'Maison', 'Véhicules', 'Sports'].map((cat) => (
                    <label key={cat} className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 mr-2" />
                      <span className="text-sm text-gray-700">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Prix (FCFA)</h3>
                <div className="space-y-2">
                  <input type="number" placeholder="Min" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input type="number" placeholder="Max" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
              </div>

              {/* Condition */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">État</h3>
                <div className="space-y-2">
                  {['Neuf', 'Comme neuf', 'Très bon', 'Bon', 'Acceptable'].map((cond) => (
                    <label key={cond} className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 mr-2" />
                      <span className="text-sm text-gray-700">{cond}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Appliquer les filtres
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="recent">Plus récentes</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="popular">Plus populaires</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {allItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
