import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { useState } from 'react';

export const OrdersPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const orders = [
    {
      id: 'CMD-001',
      date: '15 Feb 2026',
      items: [
        {
          name: 'iPhone 14 Pro Max 256GB',
          price: 650000,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=100&h=100&fit=crop',
        },
      ],
      status: 'delivered',
      total: 650000,
      seller: 'Tech Store',
    },
    {
      id: 'CMD-002',
      date: '12 Feb 2026',
      items: [
        {
          name: 'Nike Air Jordan 1',
          price: 95000,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
        },
      ],
      status: 'in_transit',
      total: 95000,
      seller: 'Fashion Hub',
    },
    {
      id: 'CMD-003',
      date: '10 Feb 2026',
      items: [
        {
          name: 'MacBook Pro M2 16"',
          price: 1450000,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop',
        },
      ],
      status: 'pending',
      total: 1450000,
      seller: 'Laptop World',
    },
    {
      id: 'CMD-004',
      date: '5 Feb 2026',
      items: [
        {
          name: 'Samsung Galaxy S23 Ultra',
          price: 480000,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=100&h=100&fit=crop',
        },
      ],
      status: 'cancelled',
      total: 480000,
      seller: 'Mobile Center',
    },
  ];

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'all') return true;
    return order.status === activeTab;
  });

  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        label: 'En attente',
        color: 'bg-yellow-100 text-yellow-700',
        icon: Clock,
      },
      in_transit: {
        label: 'En livraison',
        color: 'bg-blue-100 text-blue-700',
        icon: Package,
      },
      delivered: {
        label: 'Livré',
        color: 'bg-green-100 text-green-700',
        icon: CheckCircle,
      },
      cancelled: {
        label: 'Annulé',
        color: 'bg-red-100 text-red-700',
        icon: XCircle,
      },
    };
    return configs[status];
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes commandes</h1>
          <p className="text-gray-600">{orders.length} commandes au total</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-4 font-medium text-sm whitespace-nowrap ${
                activeTab === 'all'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Toutes ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-6 py-4 font-medium text-sm whitespace-nowrap ${
                activeTab === 'pending'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              En attente ({orders.filter(o => o.status === 'pending').length})
            </button>
            <button
              onClick={() => setActiveTab('in_transit')}
              className={`px-6 py-4 font-medium text-sm whitespace-nowrap ${
                activeTab === 'in_transit'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              En livraison ({orders.filter(o => o.status === 'in_transit').length})
            </button>
            <button
              onClick={() => setActiveTab('delivered')}
              className={`px-6 py-4 font-medium text-sm whitespace-nowrap ${
                activeTab === 'delivered'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Livrées ({orders.filter(o => o.status === 'delivered').length})
            </button>
            <button
              onClick={() => setActiveTab('cancelled')}
              className={`px-6 py-4 font-medium text-sm whitespace-nowrap ${
                activeTab === 'cancelled'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annulées ({orders.filter(o => o.status === 'cancelled').length})
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const statusConfig = getStatusConfig(order.status);
            const StatusIcon = statusConfig.icon;
            
            return (
              <div key={order.id} className="bg-white rounded-xl border border-gray-200 p-6">
                {/* Order Header */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center space-x-4">
                    <div>
                      <p className="text-sm text-gray-600">Commande</p>
                      <p className="font-bold text-gray-900">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-medium text-gray-900">{order.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${statusConfig.color}`}>
                      <StatusIcon className="h-4 w-4" />
                      <span>{statusConfig.label}</span>
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3 mb-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-gray-900">{item.price.toLocaleString()} FCFA</p>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Vendeur: <span className="font-medium text-gray-900">{order.seller}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total</p>
                      <p className="text-xl font-bold text-blue-600">{order.total.toLocaleString()} FCFA</p>
                    </div>
                    <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium">
                      Voir détails
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Aucune commande dans cette catégorie</p>
            <Link
              to="/marketplace"
              className="inline-block text-blue-600 hover:text-blue-700 font-medium"
            >
              Découvrir les produits →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
