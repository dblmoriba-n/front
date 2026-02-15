import { Heart, MapPin, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export const ItemCard = ({ item }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <Link to={`/item/${item.id}`} className="block">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          {item.is_promoted && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10 shadow-lg">
              ⭐ VEDETTE
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-3 right-3 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all z-10"
          >
            <Heart 
              className={`h-5 w-5 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-700'
              }`}
            />
          </button>
          <img 
            src={item.images?.[0]?.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'} 
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h3 className="text-sm font-semibold text-gray-800 mb-2.5 line-clamp-2 leading-snug min-h-[2.5rem]">
            {item.name}
          </h3>

          {/* Price */}
          <div className="mb-3">
            <span className="text-xl font-bold text-blue-600">
              {item.price} <span className="text-sm font-normal">FCFA</span>
            </span>
          </div>

          {/* Footer Info */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <div className="flex items-center text-xs text-gray-500">
              <MapPin className="h-3.5 w-3.5 mr-1.5 flex-shrink-0" />
              <span className="truncate">{item.location}</span>
            </div>
            {item.seller_rating && (
              <div className="flex items-center justify-between">
                <div className="flex items-center text-xs">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="font-semibold text-gray-700">{item.seller_rating}</span>
                </div>
                <span className="text-xs text-gray-400 font-medium">{item.condition}</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};
