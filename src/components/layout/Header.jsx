import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { getItemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    setShowMenu(false);
    logout();
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
              <div className="w-8 h-8 bg-primary-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-bold text-gray-900">AnyMarket</span>
            </Link>

            {/* Cacher la recherche pour les vendeurs */}
            {!(isAuthenticated && user?.account_type === 'seller') && (
              <div className="flex-1 max-w-xl mx-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-3 pr-20 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-primary-500 text-sm"
                  />
                  <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary-600 text-white px-4 py-1 rounded text-sm hover:bg-primary-700">
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {isAuthenticated && user?.account_type === 'seller' && (
              <div className="flex-1"></div>
            )}

            <div className="flex items-center space-x-4 flex-shrink-0">
              {/* Bouton Vendre seulement pour les non-vendeurs */}
              {!isAuthenticated && (
                <Link 
                  to="/register" 
                  className="hidden md:flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm"
                >
                  <span className="mr-1.5 text-lg">+</span> Vendre
                </Link>
              )}

              {isAuthenticated && user?.account_type === 'buyer' && (
                <Link 
                  to="/register" 
                  className="hidden md:flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm"
                >
                  <span className="mr-1.5 text-lg">+</span> Vendre
                </Link>
              )}

              {/* Panier seulement pour les acheteurs */}
              {!(isAuthenticated && user?.account_type === 'seller') && (
                <Link to="/cart" className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <ShoppingCart className="h-6 w-6 text-gray-700" />
                  {getItemCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {getItemCount()}
                    </span>
                  )}
                </Link>
              )}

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
                    <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {showMenu && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                      {user?.account_type === 'seller' && (
                        <Link to="/dashboard" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 font-medium">
                          Dashboard
                        </Link>
                      )}
                      <Link to="/account" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                        Mon compte
                      </Link>
                      <Link to="/orders" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                        Mes commandes
                      </Link>
                      {user?.account_type === 'seller' && (
                        <Link to="/my-items" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                          Mes annonces
                        </Link>
                      )}
                      <div className="border-t border-gray-100 my-1"></div>
                      <button 
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-gray-50"
                      >
                        Déconnexion
                      </button>
                    </div>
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
        </div>

        <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
          <div className="flex items-center space-x-6 text-sm">
            {isAuthenticated && user?.account_type === 'seller' ? (
              <>
                <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  Dashboard
                </Link>
                <Link to="/my-items" className="text-gray-600 hover:text-blue-600">
                  Mes annonces
                </Link>
                <Link to="/orders" className="text-gray-600 hover:text-blue-600">
                  Commandes
                </Link>
                <Link to="/marketplace" className="text-gray-600 hover:text-blue-600">
                  Explorer
                </Link>
              </>
            ) : (
              <>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
                  Accueil
                </Link>
                <Link to="/category/electronics" className="text-gray-600 hover:text-blue-600">
                  Électronique
                </Link>
                <Link to="/category/fashion" className="text-gray-600 hover:text-blue-600">
                  Mode
                </Link>
                <Link to="/category/home" className="text-gray-600 hover:text-blue-600">
                  Maison
                </Link>
                <Link to="/category/vehicles" className="text-gray-600 hover:text-blue-600">
                  Véhicules
                </Link>
                <Link to="/deals" className="text-red-600 hover:text-red-700 font-medium">
                  Promotions
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
