import { Link } from 'react-router-dom';
import { Search, Smartphone, Home, Shirt, Book, Gem, TrendingUp, Shield, Zap, Star, ChevronRight } from 'lucide-react';
import { ItemCard } from '../components/marketplace/ItemCard';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getItemsWithImages, getCategoriesWithCount } from '../mocks';

export const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();

  // Données depuis les mocks centralisés
  const categories = getCategoriesWithCount().map(cat => ({
    name: cat.name,
    slug: cat.slug,
    icon: cat.icon === 'Smartphone' ? Smartphone : 
          cat.icon === 'Home' ? Home :
          cat.icon === 'Shirt' ? Shirt : TrendingUp,
    color: cat.slug === 'electronics' ? 'bg-blue-500' :
           cat.slug === 'home' ? 'bg-green-500' :
           cat.slug === 'fashion' ? 'bg-pink-500' : 'bg-yellow-500',
    count: `${cat.count}`,
  }));

  const featuredItems = getItemsWithImages().slice(0, 6);

  return (
    <div className="bg-gray-50">
      {/* Test Mode Banner - Only show if not logged in */}
      {!user && (
        <div className="bg-yellow-50 border-b border-yellow-200 py-3">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-center gap-3 text-sm">
              <span className="text-yellow-800">🧪 Mode Test activé</span>
              <Link 
                to="/test-login" 
                className="px-4 py-1.5 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors font-medium"
              >
                Se connecter (Test)
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="max-w-3xl">
            {user ? (
              <>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Bonjour {user.username} ! 👋
                </h1>
                <p className="text-lg text-blue-100 mb-8">
                  Découvrez les nouvelles annonces qui pourraient vous intéresser
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link 
                    to="/marketplace" 
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-lg"
                  >
                    Continuer mes achats
                  </Link>
                  <Link 
                    to="/orders" 
                    className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-400 transition-colors font-semibold border-2 border-blue-300"
                  >
                    Mes commandes ({user.account_type === 'buyer' ? '3' : '0'})
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Achetez et vendez en toute confiance
                </h1>
                <p className="text-lg text-blue-100 mb-8">
                  Des milliers d'annonces au Bénin - Trouvez ce que vous cherchez près de chez vous
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link 
                    to="/marketplace" 
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-lg"
                  >
                    Explorer les annonces
                  </Link>
                  <Link 
                    to="/login" 
                    className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-400 transition-colors font-semibold border-2 border-blue-300"
                  >
                    Commencer à vendre
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-gray-50 border-y border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 text-xs">
            <div className="flex items-center space-x-1.5 text-gray-700">
              <Shield className="h-4 w-4 text-primary-600" />
              <span>Paiement sécurisé</span>
            </div>
            <div className="flex items-center space-x-1.5 text-gray-700">
              <TrendingUp className="h-4 w-4 text-primary-600" />
              <span>+10,000 articles</span>
            </div>
            <div className="flex items-center space-x-1.5 text-gray-700">
              <Zap className="h-4 w-4 text-primary-600" />
              <span>Livraison rapide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Catégories</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="group bg-white border border-gray-200 rounded-md p-3 hover:shadow-md transition-shadow hover:border-primary-500"
                >
                  <div className={`${category.color} w-10 h-10 rounded-md flex items-center justify-center mb-2`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-medium text-gray-900 text-xs mb-0.5">{category.name}</h3>
                  <p className="text-xs text-gray-500">{category.count}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {user ? 'Recommandations pour vous' : 'Annonces récentes'}
            </h2>
            <Link to="/marketplace" className="text-primary-600 hover:text-primary-700 text-sm flex items-center space-x-1">
              <span>Voir tout</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {featuredItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-6 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1 text-sm">Achat sécurisé</h3>
              <p className="text-gray-600 text-xs">Protection de l'acheteur garantie</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1 text-sm">Vendeurs vérifiés</h3>
              <p className="text-gray-600 text-xs">Avis et évaluations certifiés</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1 text-sm">Livraison rapide</h3>
              <p className="text-gray-600 text-xs">Expédition partout au Bénin</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-8 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Vendez vos articles facilement
          </h2>
          <p className="text-sm text-white/90 mb-4">
            Créez votre annonce en quelques minutes
          </p>
          <Link
            to="/sell"
            className="inline-block bg-white text-primary-600 px-6 py-2 rounded-md font-semibold text-sm hover:bg-gray-100"
          >  
            Commencer à vendre
          </Link>
        </div>
      </section>
    </div>
  );
};
