import { useState } from 'react';
import { ItemCard } from '../components/marketplace/ItemCard';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';
import { getItemsWithImages } from '../mocks';

export const MarketplacePage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');

  // Données depuis les mocks centralisés
  const allItems = getItemsWithImages();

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

              {/* Location */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Localisation</h3>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Toutes les villes</option>
                  <option>Cotonou</option>
                  <option>Porto-Novo</option>
                  <option>Parakou</option>
                  <option>Abomey-Calavi</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-gray-600">{allItems.length} annonces trouvées</span>
              
              <div className="flex items-center gap-4">
                {/* Sort */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Trier par:</span>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  >
                    <option value="recent">Plus récent</option>
                    <option value="price-asc">Prix croissant</option>
                    <option value="price-desc">Prix décroissant</option>
                    <option value="popular">Plus populaires</option>
                  </select>
                </div>

                {/* View Mode */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Items Grid */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
              : "space-y-4"
            }>
              {allItems.map((item) => (
                <ItemCard key={item.id} item={item} viewMode={viewMode} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
