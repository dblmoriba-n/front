import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, MoreVertical } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export const MyItemsPage = () => {
  const [activeTab, setActiveTab] = useState('active');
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

  const items = [
    {
      id: 1,
      name: 'iPhone 14 Pro Max 256GB',
      price: '650,000',
      status: 'active',
      views: 245,
      image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=200&h=200&fit=crop',
      posted: 'Il y a 2 jours',
    },
    {
      id: 2,
      name: 'MacBook Pro M2 16"',
      price: '1,450,000',
      status: 'active',
      views: 189,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop',
      posted: 'Il y a 5 jours',
    },
    {
      id: 3,
      name: 'Samsung Galaxy S23 Ultra',
      price: '480,000',
      status: 'sold',
      views: 312,
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&h=200&fit=crop',
      posted: 'Il y a 1 semaine',
    },
    {
      id: 4,
      name: 'iPad Air 5 256GB',
      price: '420,000',
      status: 'active',
      views: 156,
      image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=200&h=200&fit=crop',
      posted: 'Il y a 3 jours',
    },
    {
      id: 5,
      name: 'Sony WH-1000XM5',
      price: '185,000',
      status: 'pending',
      views: 78,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&h=200&fit=crop',
      posted: 'Il y a 1 jour',
    },
  ];

  const filteredItems = items.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return item.status === 'active';
    if (activeTab === 'sold') return item.status === 'sold';
    if (activeTab === 'pending') return item.status === 'pending';
    return true;
  });

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      sold: 'bg-gray-100 text-gray-700',
      pending: 'bg-yellow-100 text-yellow-700',
    };
    const labels = {
      active: 'Actif',
      sold: 'Vendu',
      pending: 'En attente',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes annonces</h1>
            <p className="text-gray-600">{items.length} annonces au total</p>
          </div>
          <Link
            to="/sell"
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouvelle annonce
          </Link>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-4 font-medium text-sm ${
                activeTab === 'all'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Toutes ({items.length})
            </button>
            <button
              onClick={() => setActiveTab('active')}
              className={`px-6 py-4 font-medium text-sm ${
                activeTab === 'active'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Actives ({items.filter(i => i.status === 'active').length})
            </button>
            <button
              onClick={() => setActiveTab('sold')}
              className={`px-6 py-4 font-medium text-sm ${
                activeTab === 'sold'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Vendues ({items.filter(i => i.status === 'sold').length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-6 py-4 font-medium text-sm ${
                activeTab === 'pending'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              En attente ({items.filter(i => i.status === 'pending').length})
            </button>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                      {getStatusBadge(item.status)}
                    </div>
                    <p className="text-2xl font-bold text-blue-600 mb-2">{item.price} FCFA</p>
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {item.views} vues
                      </span>
                      <span>{item.posted}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Link
                    to={`/item/${item.id}`}
                    className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium"
                  >
                    Voir
                  </Link>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Edit className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <p className="text-gray-600 mb-4">Aucune annonce dans cette catégorie</p>
            <Link
              to="/sell"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="h-5 w-5 mr-2" />
              Créer une annonce
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
