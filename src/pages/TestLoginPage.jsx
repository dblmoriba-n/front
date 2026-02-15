import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Store } from 'lucide-react';

export const TestLoginPage = () => {
  const { mockLogin } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (accountType) => {
    mockLogin(accountType);
    if (accountType === 'seller') {
      navigate('/dashboard');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Mode Test</h1>
          <p className="text-gray-600 text-lg">
            Choisissez un type de compte pour tester l'interface
          </p>
          <p className="text-sm text-gray-500 mt-2">
            (Ceci est une connexion de test sans backend)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Buyer Card */}
          <button
            onClick={() => handleLogin('buyer')}
            className="bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-500 p-8 transition-all hover:shadow-xl group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                <ShoppingBag className="h-10 w-10 text-blue-600 group-hover:text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Acheteur</h2>
              <p className="text-gray-600 mb-6">
                Parcourez les annonces, ajoutez au panier et achetez des produits
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>✓ Voir toutes les annonces</p>
                <p>✓ Ajouter au panier</p>
                <p>✓ Contacter les vendeurs</p>
                <p>✓ Gérer les commandes</p>
              </div>
              <div className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium group-hover:bg-blue-700">
                Se connecter comme Acheteur
              </div>
            </div>
          </button>

          {/* Seller Card */}
          <button
            onClick={() => handleLogin('seller')}
            className="bg-white rounded-2xl border-2 border-gray-200 hover:border-purple-500 p-8 transition-all hover:shadow-xl group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-500 transition-colors">
                <Store className="h-10 w-10 text-purple-600 group-hover:text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Vendeur</h2>
              <p className="text-gray-600 mb-6">
                Gérez vos annonces, suivez vos ventes et votre tableau de bord
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>✓ Dashboard vendeur</p>
                <p>✓ Créer des annonces</p>
                <p>✓ Gérer mes produits</p>
                <p>✓ Statistiques de ventes</p>
              </div>
              <div className="mt-8 px-6 py-3 bg-purple-600 text-white rounded-lg font-medium group-hover:bg-purple-700">
                Se connecter comme Vendeur
              </div>
            </div>
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            💡 Vous pouvez vous déconnecter et changer de type de compte à tout moment
          </p>
        </div>
      </div>
    </div>
  );
};
