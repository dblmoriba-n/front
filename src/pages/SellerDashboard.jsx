import { Link, useNavigate } from 'react-router-dom';
import { Package, DollarSign, Eye, TrendingUp, ShoppingBag, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

export const SellerDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user?.account_type !== 'seller') {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated || user?.account_type !== 'seller') {
    return null;
  }

  const stats = [
    { label: 'Annonces actives', value: '12', icon: Package, color: 'blue' },
    { label: 'Ventes ce mois', value: '8', icon: ShoppingBag, color: 'green' },
    { label: 'Revenus totaux', value: '2,450,000 FCFA', icon: DollarSign, color: 'purple' },
    { label: 'Vues totales', value: '1,234', icon: Eye, color: 'orange' },
  ];

  const myItems = [
    {
      id: 1,
      name: 'iPhone 14 Pro Max 256GB',
      price: '650,000',
      views: 245,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=200&h=200&fit=crop',
    },
    {
      id: 2,
      name: 'MacBook Pro M2 16"',
      price: '1,450,000',
      views: 189,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop',
    },
    {
      id: 3,
      name: 'Samsung Galaxy S23 Ultra',
      price: '480,000',
      views: 156,
      status: 'vendu',
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&h=200&fit=crop',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Vendeur</h1>
            <p className="text-gray-600">Gérez vos annonces et suivez vos ventes</p>
          </div>
          <Link
            to="/sell"
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouvelle annonce
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colors = {
              blue: 'bg-blue-100 text-blue-600',
              green: 'bg-green-100 text-green-600',
              purple: 'bg-purple-100 text-purple-600',
              orange: 'bg-orange-100 text-orange-600',
            };
            return (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${colors[stat.color]}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* My Items */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Mes annonces récentes</h2>
          <div className="space-y-4">
            {myItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div className="flex items-center space-x-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.price} FCFA</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Vues</p>
                    <p className="font-bold text-gray-900">{item.views}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {item.status === 'active' ? 'Actif' : 'Vendu'}
                  </span>
                  <Link
                    to={`/item/${item.id}`}
                    className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    Voir
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/my-items"
            className="block text-center mt-6 text-blue-600 hover:text-blue-700 font-medium"
          >
            Voir toutes mes annonces →
          </Link>
        </div>
      </div>
    </div>
  );
};
