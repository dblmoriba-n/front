import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Share2, MapPin, Star, Phone, MessageCircle, Shield, Eye, ShoppingCart, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getItemById } from '../mocks';

export const ItemDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  // Récupérer l'item depuis les mocks centralisés
  const mockItem = getItemById(id);

  if (!mockItem) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-gray-600">Article non trouvé</p>
      </div>
    );
  }

  // Convertir le format pour affichage
  const item = {
    id: mockItem.id,
    name: mockItem.name,
    price: mockItem.displayPrice,
    condition: mockItem.condition,
    description: mockItem.description,
    images: mockItem.images.map(img => img.image),
    location: mockItem.location,
    views: mockItem.views,
    posted: 'Il y a 2 jours',
    seller: {
      name: mockItem.seller?.username || 'Vendeur',
      rating: mockItem.seller_profile?.rating || 4.5,
      reviews: mockItem.seller_profile?.reviews_count || 0,
      verified: mockItem.seller?.is_verified || false,
      joined: `Membre depuis ${new Date(mockItem.seller?.created_at || Date.now()).getFullYear()}`,
    },
  };

  const handleAddToCart = () => {
    addToCart({
      id: mockItem.id,
      name: mockItem.name,
      price: mockItem.price, // Prix numérique pour le panier
      image: item.images[0],
      condition: mockItem.condition,
    });
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      {/* Message de confirmation */}
      {showMessage && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl flex items-center space-x-3 animate-slide-in">
          <CheckCircle className="h-6 w-6" />
          <span className="font-medium">Article ajouté au panier !</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Image */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="aspect-square bg-gray-100">
                <img
                  src={item.images[selectedImage]}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Thumbnails */}
              <div className="p-4 flex gap-2">
                {item.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{item.description}</p>
            </div>

            {/* Details */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Détails</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-500">État</span>
                  <p className="font-semibold text-gray-900">{item.condition}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Localisation</span>
                  <p className="font-semibold text-gray-900 flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {item.location}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Publié</span>
                  <p className="font-semibold text-gray-900">{item.posted}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Vues</span>
                  <p className="font-semibold text-gray-900 flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {item.views}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Price & Seller */}
          <div className="space-y-6">
            {/* Price Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-4">
              <div className="mb-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {item.price} <span className="text-lg">FCFA</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h1>
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="h-4 w-4 mr-1" />
                  {item.location} · {item.posted}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Ajouter au panier
                </button>
                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Contacter le vendeur
                </button>
              </div>

              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`flex-1 py-2 rounded-lg border-2 transition-colors flex items-center justify-center ${
                    isFavorite
                      ? 'border-red-500 text-red-500 bg-red-50'
                      : 'border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button className="flex-1 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 flex items-start">
                <Shield className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">Achat sécurisé</p>
                  <p className="text-xs text-blue-700 mt-1">Utilisez nos moyens de paiement sécurisés pour protéger votre transaction</p>
                </div>
              </div>
            </div>

            {/* Seller Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">À propos du vendeur</h3>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold text-lg">{item.seller.name[0]}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center">
                    <h4 className="font-semibold text-gray-900 mr-2">{item.seller.name}</h4>
                    {item.seller.verified && (
                      <Shield className="h-4 w-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span>{item.seller.rating} ({item.seller.reviews} avis)</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">{item.seller.joined}</p>
              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm">
                Voir le profil
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
