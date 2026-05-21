import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu, User, LogOut, Heart, Calendar, Shield,
  Bed, Plane, Car, Compass, ChevronDown, Home, Bell
} from 'lucide-react';
import AuthModal from './AuthModal';
import SearchBar from './SearchBar';

export default function Navbar({ transparent = false, compactSearch = false, onSearch }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';
  const isFlightsPage = location.pathname === '/vols';
  const showTabs = (isHomePage && transparent) || (isFlightsPage && !scrolled);

  const handleLogout = async () => {
    await logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const triggerToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const navTextColor = transparent ? 'text-white drop-shadow-md' : 'text-gray-900 dark:text-white';
  const navTextMuted = transparent ? 'text-white/80 drop-shadow-md font-semibold' : 'text-gray-600 dark:text-white/70 font-semibold';
  const navTabColor = transparent ? 'text-white/70 font-medium drop-shadow-md' : 'text-gray-500 dark:text-white/50 font-medium';
  const navTabHover = transparent ? 'hover:text-white' : 'hover:text-gray-900 dark:hover:text-white/80';
  const navTabBorderHover = transparent ? 'hover:border-white' : 'hover:border-gray-900 dark:hover:border-white/20';

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${transparent ? 'bg-transparent border-b border-white/10 pt-2' : 'bg-white dark:bg-[#0D0D0D] border-b border-gray-100 dark:border-white/10 shadow-lg pt-1'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── ROW 1: Brand + Auth + Compact Search Bar ── */}
        <div className="h-16 sm:h-20 flex items-center justify-between gap-4 relative">

          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition flex-shrink-0 z-50">
            <Home className="w-5 h-5 text-primary drop-shadow-sm" />
            <span
              className={`font-bold text-lg sm:text-xl tracking-widest uppercase ${navTextColor} transition-colors`}
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.15em' }}
            >
              Darna Stay
            </span>
          </Link>

          {/* Centered Compact Search Bar - Synced with Scroll */}
          <div className={`absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-40 w-full max-w-[340px] sm:max-w-[420px] transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
            compactSearch 
              ? 'opacity-100 scale-100 pointer-events-auto' 
              : 'opacity-0 scale-90 translate-y-[-30px] pointer-events-none'
          } will-change-transform`}>
            <SearchBar compact={true} onSearch={onSearch} />
          </div>

          {/* Spacer to push Right-side Auth when SearchBar is hidden */}
          <div className="hidden md:block flex-grow"></div>

          {/* Right-side Auth */}
          <div className="flex items-center space-x-2 z-50">
            {!user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className={`${navTextMuted} hover:opacity-80 text-sm transition px-3 py-1.5`}
                >
                  Créer un compte
                </button>
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="bg-primary text-[#0D0D0D] hover:bg-primary-dark px-5 py-2 text-sm font-bold tracking-wide uppercase transition active:scale-95 shadow-lg shadow-primary/20 rounded-full"
                  style={{ letterSpacing: '0.08em' }}
                >
                  Connexion
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`flex items-center space-x-2 px-3 py-2 border ${transparent ? 'border-gray-800' : 'border-gray-200 dark:border-white/10'} rounded-full hover:border-primary/60 ${transparent ? 'bg-black/10' : 'bg-gray-50 dark:bg-white/5'} ${navTextColor} transition`}
                >
                  <Menu className="w-4 h-4" />
                  {user.avatar ? (
                    <img src={user.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover border border-primary/40" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold uppercase border border-primary/40">
                      {user.name ? user.name.charAt(0) : 'U'}
                    </div>
                  )}
                  <span className={`hidden md:inline text-sm font-semibold ${navTextColor}`}>{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70 hidden md:inline" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-60 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-white/10 rounded-2xl shadow-2xl py-2 z-50 text-sm text-gray-800 dark:text-gray-200 animate-fade-in">
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-white/10">
                      <p className="font-bold truncate text-gray-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                    </div>

                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={() => setDropdownOpen(false)} className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 font-semibold text-primary transition">
                        <Shield className="w-4 h-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}

                    <Link to="/dashboard" onClick={() => setDropdownOpen(false)} className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition">
                      <User className="w-4 h-4 text-gray-500" />
                      <span>Gérer mon profil</span>
                    </Link>

                    <Link to="/dashboard?tab=bookings" onClick={() => setDropdownOpen(false)} className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span>Mes Réservations</span>
                    </Link>

                    <Link to="/dashboard?tab=favorites" onClick={() => setDropdownOpen(false)} className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition">
                      <Heart className="w-4 h-4 text-gray-500" />
                      <span>Mes Favoris</span>
                    </Link>

                    <hr className="my-1 border-gray-100 dark:border-white/10" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-white/5 text-red-500 dark:text-red-400 transition"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Se déconnecter</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── ROW 2: Category Tabs (Booking.com Style) ── */}
        <div className={`flex items-center justify-start gap-2 overflow-x-auto no-scrollbar transition-all duration-500 ease-in-out ${
          showTabs ? 'opacity-100 max-h-[100px] pt-4 pb-4' : 'opacity-0 max-h-0 overflow-hidden py-0 border-none'
        } will-change-[max-height,opacity]`}>
          <Link
            to="/"
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-[14px] font-bold whitespace-nowrap transition-all flex-shrink-0 ${
              location.pathname === '/' || location.pathname.startsWith('/properties')
                ? `border border-current ${transparent ? 'bg-white/10 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white'}`
                : `border border-transparent ${transparent ? 'text-white hover:bg-white/10' : 'text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10'}`
            }`}
          >
            <Bed className="w-[20px] h-[20px]" />
            <span>Séjours</span>
          </Link>
          <Link
            to="/vols"
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-[14px] font-bold whitespace-nowrap transition-all flex-shrink-0 ${
              location.pathname === '/vols'
                ? `border border-current ${transparent ? 'bg-white/10 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white'}`
                : `border border-transparent ${transparent ? 'text-white hover:bg-white/10' : 'text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10'}`
            }`}
          >
            <Plane className="w-[20px] h-[20px]" />
            <span>Vols</span>
          </Link>
          <button
            onClick={() => triggerToast("🚗 Les voitures de location arrivent très bientôt !")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-[14px] font-bold whitespace-nowrap transition-all flex-shrink-0 border border-transparent ${transparent ? 'text-white hover:bg-white/10' : 'text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10'}`}
          >
            <Car className="w-[20px] h-[20px]" />
            <span>Voitures de location</span>
          </button>
          <button
            onClick={() => triggerToast("🎡 Les attractions arrivent très bientôt !")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-[14px] font-bold whitespace-nowrap transition-all flex-shrink-0 border border-transparent ${transparent ? 'text-white hover:bg-white/10' : 'text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10'}`}
          >
            <Compass className="w-[20px] h-[20px]" />
            <span>Attractions</span>
          </button>
          <button
            onClick={() => triggerToast("🚕 Les taxis aéroport arrivent très bientôt !")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-[14px] font-bold whitespace-nowrap transition-all flex-shrink-0 border border-transparent ${transparent ? 'text-white hover:bg-white/10' : 'text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10'}`}
          >
            <Car className="w-[20px] h-[20px]" />
            <span>Taxis aéroport</span>
          </button>
        </div>

      </div>

      {/* ── Animated Toast ── */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] border border-primary/30 px-5 py-4 rounded shadow-2xl flex items-center space-x-3 animate-slide-in max-w-sm">
          <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
            <Bell className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-primary/70">Information</p>
            <p className="text-sm font-medium text-white mt-0.5">{toastMessage}</p>
          </div>
        </div>
      )}

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </header>
  );
}
