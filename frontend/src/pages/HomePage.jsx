import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import PropertyCard from '../components/PropertyCard';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { useAuth } from '../context/AuthContext';
import { Compass, Calendar } from 'lucide-react';

export default function HomePage() {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  const heroImages = [
    '/new-hero-1.jpg',
    '/new-hero-2.jpg',
    '/new-hero-3.jpg',
    '/new-hero-4.jpg',
    '/new-hero-5.jpg'
  ];
  
  // States for filter and search
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchParams, setSearchParams] = useState({
    search: '',
    check_in: '',
    check_out: '',
    guests: ''
  });
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1
  });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProperties(1);
    if (user) {
      fetchFavorites();
    }
  }, [activeCategory, searchParams, user]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/categories');
      if (response.data.status === 'success') {
        setCategories(response.data.categories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await axios.get('/favorites');
      if (response.data.status === 'success') {
        setFavorites(response.data.data.map(p => p.id));
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const fetchProperties = async (page = 1) => {
    setLoading(true);
    try {
      const params = {
        page,
        ...searchParams
      };
      if (activeCategory) {
        params.category_id = activeCategory;
      }

      const response = await axios.get('/properties', { params });
      if (response.data.status === 'success') {
        const { data, current_page, last_page } = response.data.data;
        setProperties(data);
        const limitedLastPage = Math.min(last_page, 4);
        setPagination({ current_page, last_page: limitedLastPage });
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (newParams) => {
    setSearchParams(newParams);
  };

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
  };

  const handleToggleFavoriteSuccess = (propertyId, isFavorite) => {
    setFavorites(prev => 
      isFavorite ? [...prev, propertyId] : prev.filter(id => id !== propertyId)
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar transparent={!scrolled} compactSearch={scrolled} onSearch={handleSearch} />

      {/* Hero Section */}
      <div className="relative w-full min-h-[85vh] flex flex-col overflow-hidden">
        {/* Background Images with Crossfade */}
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              index === currentHeroIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url("${img}")` }}
          >
            <div className="absolute inset-0 bg-[#0D0D0D]/40 backdrop-brightness-75"></div>
          </div>
        ))}

        {/* Top Gradient for extra Navbar Readability */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/60 to-transparent z-0 pointer-events-none"></div>

        {/* Content over hero image */}
        <div className="relative z-10 flex-grow flex flex-col pt-32 pb-16 justify-center">
          <div className="flex-grow flex flex-col items-center justify-center px-4 w-full">
            <div className="max-w-3xl mx-auto space-y-4 text-center mb-8">
              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[110%] drop-shadow-md">
                Find your next <span className="text-primary">adventure</span>
              </h1>
              <p className="text-lg text-gray-200 font-medium drop-shadow-md">
                Discover beautiful cabins, beachfront mansions, and scenic stays around the world.
              </p>
            </div>

            {/* Premium Full Search Bar - Under Text */}
            <div className={`w-full max-w-[1050px] mx-auto transition-all duration-[600ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] transform z-20 ${
              scrolled ? 'opacity-0 scale-95 pointer-events-none -translate-y-6' : 'opacity-100 scale-100 translate-y-0'
            }`}>
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </div>


      {/* Properties Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 mt-8 pb-24">
        
        {loading ? (
          <GridSkeleton count={8} />
        ) : properties.length > 0 ? (
          <div className="space-y-12">
            
            {/* Grid layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {properties.map((property) => (
                <PropertyCard 
                  key={property.id} 
                  property={property} 
                  isInitiallyFavorited={favorites.includes(property.id)}
                  onToggleFavoriteSuccess={handleToggleFavoriteSuccess}
                />
              ))}
            </div>

            {/* Pagination controls */}
            {pagination.last_page > 1 && (
              <div className="flex items-center justify-center space-x-2 pt-6">
                {Array.from({ length: pagination.last_page }).map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => fetchProperties(pageNum)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition transform active:scale-90 ${
                        pagination.current_page === pageNum
                          ? 'bg-primary text-white shadow-md shadow-primary/20'
                          : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
            )}

          </div>
        ) : (
          /* Empty Search/Filter State */
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-800 p-8 shadow-sm max-w-lg mx-auto">
            <Compass className="w-12 h-12 text-primary mx-auto mb-4 animate-spin-slow" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No properties found</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              Try adjusting your search filters, dates, or browse all categories to find matching accommodations.
            </p>
            <button 
              onClick={() => {
                setActiveCategory(null);
                setSearchParams({ search: '', check_in: '', check_out: '', guests: '' });
              }}
              className="px-6 py-3 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white rounded-2xl font-bold transition text-sm"
            >
              Clear all filters
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
