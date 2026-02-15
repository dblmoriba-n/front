import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useState } from 'react';

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { getItemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto">
        {/* Main Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-gray-900">AnyMarket</div>
              <div className="text-xs text-gray-500 -mt-1">Bénin</div>
            </div>
          </Link>

          {/* Center: Search */}
          <div className="flex-1 max-w-2xl mx-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher des produits, marques ou boutiques..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 pr-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
              />
              <button className="absolute right-0 top-0 h-full px-5 bg-blue-600 hover:bg-blue-700 rounded-r-lg transition-colors">
                <Search className="h-5 w-5 text-white" />
              </button>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-4 flex-shrink-0">
            <Link 
              to="/sell" 
              className="hidden md:flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm"
            >
              <span className="mr-1.5 text-lg">+</span> Vendre
            </Link>

            <Link to="/cart" className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {getItemCount()}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative">
                <button 
                  onClick={() => setShowMenu(!showMenu)}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-gray-600" />
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-700">
                    {user?.username}
                  </span>
                </button>
                
                {showMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowMenu(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                      <Link 
                        to="/account" 
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setShowMenu(false)}
                      >
                        Mon compte
                      </Link>
                      <Link 
                        to="/orders" 
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setShowMenu(false)}
                      >
                        Mes commandes
                      </Link>
                      <Link 
                        to="/my-items" 
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setShowMenu(false)}
                      >
                        Mes annonces
                      </Link>
                      <div className="border-t border-gray-100 my-1"></div>
                      <button 
                        onClick={() => {
                          logout();
                          setShowMenu(false);
                        }}
                        className="block w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-gray-50"
                      >
                        Déconnexion
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600">
                  Connexion
                </Link>
                <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                  S'inscrire
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
          <div className="flex items-center space-x-6 text-sm overflow-x-auto">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium whitespace-nowrap">
              Accueil
            </Link>
            <Link to="/category/electronics" className="text-gray-600 hover:text-blue-600 whitespace-nowrap">
              Électronique
            </Link>
            <Link to="/category/fashion" className="text-gray-600 hover:text-blue-600 whitespace-nowrap">
              Mode
            </Link>
            <Link to="/category/home" className="text-gray-600 hover:text-blue-600 whitespace-nowrap">
              Maison
            </Link>
            <Link to="/category/vehicles" className="text-gray-600 hover:text-blue-600 whitespace-nowrap">
              Véhicules
            </Link>
            <Link to="/deals" className="text-red-600 hover:text-red-700 font-medium whitespace-nowrap">
              🔥 Promotions
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
