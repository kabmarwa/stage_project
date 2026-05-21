import React, { useState } from 'react';
import { Star, Heart, MapPin, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function PropertyCard({ property, isInitiallyFavorited, onToggleFavoriteSuccess }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isFavorited, setIsFavorited] = useState(isInitiallyFavorited);
  const [loadingFavorite, setLoadingFavorite] = useState(false);

  const fallbackImages = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=600&q=80'
  ];

  const primaryImg = property.images?.find((img) => img.is_primary)?.image_path 
    || (property.images && property.images.length > 0 ? property.images[0].image_path : null)
    || fallbackImages[(property.id || 1) % fallbackImages.length];

  const handleFavoriteToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      alert('Veuillez vous connecter pour ajouter des favoris.');
      return;
    }

    setLoadingFavorite(true);
    try {
      const response = await axios.post(`/favorites/${property.id}`);
      if (response.data.status === 'success') {
        setIsFavorited(response.data.is_favorite);
        if (onToggleFavoriteSuccess) {
          onToggleFavoriteSuccess(property.id, response.data.is_favorite);
        }
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setLoadingFavorite(false);
    }
  };

  const handleNavigate = () => {
    navigate(`/properties/${property.id}`);
  };

  return (
    <div 
      onClick={handleNavigate}
      className="group relative flex flex-col h-[400px] sm:h-[450px] rounded-[28px] overflow-hidden cursor-pointer transition-all duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)] border border-gray-200/50 dark:border-white/5 bg-[#121212] shadow-md select-none will-change-transform hover:shadow-[0_20px_40px_rgba(170,142,96,0.15)] hover:-translate-y-1.5"
    >
      {/* ── IMAGE SECTION (GPU Optimized with opacity overlays, avoiding expensive filters) ── */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <img 
          src={primaryImg} 
          alt={property.title} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallbackImages[(property.id || 1) % fallbackImages.length];
          }}
          className="w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 will-change-transform"
        />
        {/* Ambient top and bottom luxury gradients (pure opacity renders, lightweight on GPU) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/35 z-1"></div>
        {/* Soft extra hover overlay for cinematic dark transition without CSS contrast/saturate filters */}
        <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-[500ms] z-1 pointer-events-none will-change-opacity"></div>
      </div>

      {/* ── TOP LAYER: Floating Lightweight Capsules (No backdrop-blur to prevent scroll-paint lag) ── */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        {/* Category & City Tag */}
        <span className="bg-black/60 dark:bg-black/80 text-white text-[9.5px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-white/10 shadow-sm">
          {property.category?.name || 'Séjour'} • {property.city}
        </span>
        
        {/* Heart icon button */}
        <button
          onClick={handleFavoriteToggle}
          disabled={loadingFavorite}
          className="p-2 rounded-full bg-black/60 dark:bg-black/80 text-white hover:text-[#AA8E60] border border-white/10 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-sm"
        >
          <Heart 
            className={`w-3.5 h-3.5 transition-all duration-300 ${isFavorited ? 'fill-[#AA8E60] text-[#AA8E60] scale-105' : ''}`} 
          />
        </button>
      </div>

      {/* ── BOTTOM LAYER: Solid Clean Info Box (Ditched heavy backdrop-blurs for 60fps scrolling) ── */}
      <div className="absolute bottom-3 inset-x-3 p-4 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-white/5 rounded-[20px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] z-10 transition-all duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-y-[-2px] group-hover:shadow-[0_12px_35px_rgba(170,142,96,0.12)] will-change-transform">
        
        {/* Top line: City map pin + Rating */}
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center text-gray-500 dark:text-gray-400">
            <MapPin className="w-3 h-3 mr-1 text-[#AA8E60]" />
            <span className="text-[11px] font-semibold tracking-wide truncate max-w-[130px]">
              {property.city}, Maroc
            </span>
          </div>
          <div className="flex items-center space-x-1 text-[11px] font-bold text-gray-800 dark:text-white bg-gray-50 dark:bg-white/5 px-2 py-0.5 rounded-md border border-gray-100 dark:border-white/5">
            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
            <span>{property.average_rating ? Number(property.average_rating).toFixed(1) : 'Neuf'}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-extrabold text-[14px] sm:text-[15px] text-gray-950 dark:text-white line-clamp-1 group-hover:text-[#AA8E60] transition-colors duration-300 mb-2">
          {property.title}
        </h3>

        {/* ── GPU Accelerated Divider Animation (Replaced left-offset with translate-x) ── */}
        <div className="w-full h-[1px] bg-gray-100 dark:bg-white/5 my-2.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1/3 h-full bg-[#AA8E60] transition-transform duration-[600ms] ease-[cubic-bezier(0.25,1,0.5,1)] translate-x-0 group-hover:translate-x-[200%] will-change-transform"></div>
        </div>

        {/* Price & CTA Button */}
        <div className="flex items-center justify-between pt-0.5">
          <div>
            <span className="block text-[8px] text-gray-400 dark:text-gray-500 font-extrabold uppercase tracking-widest mb-0.5">Tarif</span>
            <div className="text-gray-950 dark:text-white font-black text-base tracking-tight">
              {parseFloat(property.price_per_night).toLocaleString()} Dhs
              <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500"> / nuit</span>
            </div>
          </div>

          {/* Luxury Arrow CTA Button */}
          <div className="pointer-events-auto">
            <div 
              className="w-8.5 h-8.5 rounded-full bg-[#AA8E60] text-white flex items-center justify-center transition-all duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:bg-[#1A1A1A] dark:group-hover:bg-white group-hover:text-[#AA8E60] group-hover:rotate-45 shadow-sm border border-[#AA8E60]/10 hover:scale-105 will-change-transform"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
