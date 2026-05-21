import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PropertyCard from '../components/PropertyCard';
import { User, Calendar, Heart, Shield, LogOut, Camera, Trash2, Settings, Check, Award, MapPin, Mail, Phone } from 'lucide-react';

export default function UserDashboard() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';

  // Profile forms
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });
  const [profileLoading, setProfileLoading] = useState(false);

  // Bookings state
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);

  // Favorites state
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setAvatarPreview(user.avatar || '');
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      if (activeTab === 'bookings') {
        fetchBookings();
      } else if (activeTab === 'favorites') {
        fetchFavorites();
      }
    }
  }, [activeTab, user]);

  const fetchBookings = async () => {
    setBookingsLoading(true);
    try {
      const response = await axios.get('/bookings');
      if (response.data.status === 'success') {
        setBookings(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setBookingsLoading(false);
    }
  };

  const fetchFavorites = async () => {
    setFavoritesLoading(true);
    try {
      const response = await axios.get('/favorites');
      if (response.data.status === 'success') {
        setFavorites(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setFavoritesLoading(false);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMessage({ type: '', text: '' });
    setProfileLoading(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    if (phone) formData.append('phone', phone);
    if (avatar) formData.append('avatar', avatar);

    const res = await updateProfile(formData);
    if (res.success) {
      setProfileMessage({ type: 'success', text: 'Profil mis à jour avec succès !' });
    } else {
      setProfileMessage({ type: 'error', text: res.message });
    }
    setProfileLoading(false);
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Voulez-vous vraiment annuler cette réservation ?')) return;

    try {
      const response = await axios.put(`/bookings/${bookingId}/cancel`);
      if (response.data.status === 'success') {
        alert('Réservation annulée avec succès.');
        fetchBookings();
      }
    } catch (error) {
      alert(error.response?.data?.message || 'L\'annulation a échoué.');
    }
  };

  const handleToggleFavoriteSuccess = (propertyId, isFav) => {
    if (!isFav) {
      setFavorites(prev => prev.filter(p => p.id !== propertyId));
    }
  };

  const switchTab = (tabName) => {
    navigate(`/dashboard?tab=${tabName}`);
  };

  const handleLogout = async () => {
    if (window.confirm('Voulez-vous vraiment vous déconnecter ?')) {
      await logout();
      navigate('/');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-sm bg-white dark:bg-gray-800 p-8 rounded-3xl border shadow-md">
          <User className="w-12 h-12 text-primary mx-auto" />
          <h3 className="text-xl font-bold">Accès refusé</h3>
          <p className="text-gray-500 text-sm">Veuillez vous connecter pour accéder à votre tableau de bord.</p>
          <button onClick={() => navigate('/')} className="px-6 py-2.5 bg-primary text-white rounded-2xl font-bold">Retour à l'accueil</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10">
        
        {/* Modern Airbnb-inspired Page Title / Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-200/60 dark:border-gray-800 pb-8">
          <div>
            <div className="flex items-center space-x-2.5 mb-1.5">
              <span className="px-3 py-1 bg-primary/10 text-primary dark:bg-primary/20 rounded-full text-xs font-bold uppercase tracking-wider">
                Espace Personnel
              </span>
              {user.role === 'admin' && (
                <span className="px-3 py-1 bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 rounded-full text-xs font-bold uppercase tracking-wider flex items-center">
                  <Shield className="w-3.5 h-3.5 mr-1" /> Admin
                </span>
              )}
            </div>
            <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight">
              Bonjour, {user.name} 👋
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
              Gérez vos réservations, vos hébergements favoris et mettez à jour les détails de votre profil.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {user.role === 'admin' && (
              <button 
                onClick={() => navigate('/admin')}
                className="px-5 py-2.5 bg-gray-900 text-white dark:bg-white dark:text-gray-950 rounded-2xl text-xs font-bold shadow-sm hover:shadow-md transition duration-200 flex items-center space-x-1.5"
              >
                <Shield className="w-4 h-4" />
                <span>Espace Administrateur</span>
              </button>
            )}
            <button 
              onClick={handleLogout}
              className="px-5 py-2.5 bg-white text-gray-700 dark:bg-gray-850 dark:text-gray-200 border border-gray-200 dark:border-gray-800 rounded-2xl text-xs font-bold shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition duration-200 flex items-center space-x-1.5"
            >
              <LogOut className="w-4 h-4 text-gray-400" />
              <span>Se déconnecter</span>
            </button>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Left Navigation Card & Profile Summary */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Profile Avatar Card */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-850 rounded-3xl p-6 text-center shadow-sm">
              <div className="relative w-28 h-28 mx-auto mb-4 group">
                <img 
                  src={avatarPreview || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} 
                  alt="Avatar" 
                  className="w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-md" 
                />
                <label className="absolute inset-0 bg-black/50 text-white rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition duration-200">
                  <Camera className="w-5 h-5" />
                  <input type="file" onChange={handleAvatarChange} className="hidden" accept="image/*" />
                </label>
              </div>
              <h2 className="font-bold text-xl text-gray-900 dark:text-white tracking-tight">{user.name}</h2>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mt-0.5">{user.email}</p>
              
              <div className="mt-5 pt-5 border-t border-gray-150 dark:border-gray-800 space-y-3.5 text-left text-xs font-medium">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 dark:text-gray-500">Statut de membre</span>
                  <span className="font-bold text-primary flex items-center">
                    <Award className="w-3.5 h-3.5 mr-1" /> Voyageur Vérifié
                  </span>
                </div>
                {user.phone && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 dark:text-gray-500">Téléphone</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">{user.phone}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 dark:text-gray-500">Compte créé</span>
                  <span className="font-bold text-gray-700 dark:text-gray-300">Mai 2026</span>
                </div>
              </div>
            </div>

            {/* Airbnb-style Navigation Sidebar Menu */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-850 rounded-3xl p-3.5 shadow-sm space-y-1">
              
              {/* Profile Tab */}
              <button 
                onClick={() => switchTab('profile')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === 'profile'
                    ? 'bg-primary text-white shadow-sm shadow-primary/20'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850'
                }`}
              >
                <Settings className="w-4 h-4 flex-shrink-0" />
                <span>Mes Informations</span>
              </button>

              {/* Bookings Tab */}
              <button 
                onClick={() => switchTab('bookings')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === 'bookings'
                    ? 'bg-primary text-white shadow-sm shadow-primary/20'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850'
                }`}
              >
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span>Mes Réservations</span>
              </button>

              {/* Favorites Tab */}
              <button 
                onClick={() => switchTab('favorites')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === 'favorites'
                    ? 'bg-primary text-white shadow-sm shadow-primary/20'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850'
                }`}
              >
                <Heart className="w-4 h-4 flex-shrink-0" />
                <span>Mes Favoris</span>
              </button>

            </div>
          </div>

          {/* Right Content Panels */}
          <div className="lg:col-span-3">
            
            {/* PROFILE PANEL */}
            {activeTab === 'profile' && (
              <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-850 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center space-x-3 mb-1">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary">
                    <Settings className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Détails du profil</h3>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mb-6">Mettez à jour vos informations personnelles de sécurité et vos coordonnées.</p>

                {profileMessage.text && (
                  <div className={`p-4 mb-6 border rounded-2xl text-sm font-semibold flex items-center space-x-2 ${
                    profileMessage.type === 'success' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30' 
                      : 'bg-red-50 text-red-500 border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30'
                  }`}>
                    {profileMessage.type === 'success' && <Check className="w-4 h-4 flex-shrink-0" />}
                    <span>{profileMessage.text}</span>
                  </div>
                )}

                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Nom complet</label>
                      <input 
                        type="text" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/45 transition text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Adresse e-mail</label>
                      <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/45 transition text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Numéro de téléphone</label>
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+212 (0) 600-000000"
                      className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/45 transition text-sm font-semibold"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={profileLoading}
                    className="px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold shadow-md hover:shadow-lg transform active:scale-95 transition-all duration-200 text-sm"
                  >
                    {profileLoading ? 'Enregistrement en cours...' : 'Sauvegarder les modifications'}
                  </button>
                </form>
              </div>
            )}

            {/* BOOKINGS PANEL */}
            {activeTab === 'bookings' && (
              <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-850 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center space-x-3 mb-1">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Vos réservations</h3>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mb-6">Consultez et gérez l'historique complet de vos voyages et réservations.</p>

                {bookingsLoading ? (
                  <div className="text-center py-12 text-gray-400 font-medium">Chargement des séjours...</div>
                ) : bookings.length > 0 ? (
                  <div className="space-y-6">
                    {bookings.map((booking) => {
                      const propImg = booking.property?.images?.find(i => i.is_primary)?.image_path 
                        || booking.property?.images?.[0]?.image_path;

                      return (
                        <div 
                          key={booking.id} 
                          className="flex flex-col md:flex-row items-center gap-6 border border-gray-150 dark:border-gray-800 p-5 rounded-3xl bg-gray-50/50 dark:bg-gray-950/20 hover:border-gray-200 dark:hover:border-gray-750 transition"
                        >
                          <img 
                            src={propImg} 
                            alt="Logement" 
                            className="w-full md:w-44 h-32 object-cover rounded-2xl border border-gray-100 dark:border-gray-800" 
                          />
                          <div className="flex-grow space-y-2 w-full text-center md:text-left">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                              <h4 className="font-extrabold text-lg text-gray-950 dark:text-white tracking-tight">{booking.property?.title}</h4>
                              <span className={`self-center md:self-start px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                                booking.status === 'confirmed' 
                                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' 
                                  : 'bg-red-50 text-red-500 dark:bg-red-950/20 dark:text-red-400'
                              }`}>
                                {booking.status === 'confirmed' ? 'Confirmé' : 'Annulé'}
                              </span>
                            </div>
                            
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold flex items-center justify-center md:justify-start">
                              <MapPin className="w-3.5 h-3.5 mr-1 text-gray-400" />
                              {booking.property?.city}, {booking.property?.country}
                            </p>

                            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
                              Dates de séjour : {new Date(booking.check_in).toLocaleDateString('fr-FR')} - {new Date(booking.check_out).toLocaleDateString('fr-FR')}
                            </p>
                            
                            <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold">
                              Nombre de voyageurs : {booking.guests} · Montant total : <span className="font-black text-gray-900 dark:text-white text-sm">{parseFloat(booking.total_price).toLocaleString()} MAD</span>
                            </p>
                            
                            {booking.status === 'confirmed' && (
                              <div className="pt-2 flex justify-center md:justify-start">
                                <button
                                  onClick={() => handleCancelBooking(booking.id)}
                                  className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center space-x-1 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-xl transition"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Annuler la réservation</span>
                                </button>
                              </div>
                            )}

                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400 font-semibold border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                    Aucune réservation n'a encore été effectuée.
                  </div>
                )}
              </div>
            )}

            {/* FAVORITES PANEL */}
            {activeTab === 'favorites' && (
              <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-850 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center space-x-3 mb-1">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary">
                    <Heart className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Hébergements favoris</h3>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mb-6">Vos coups de cœur enregistrés pour vos prochains séjours.</p>

                {favoritesLoading ? (
                  <div className="text-center py-12 text-gray-400 font-medium">Chargement de vos favoris...</div>
                ) : favorites.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {favorites.map((prop) => (
                      <PropertyCard 
                        key={prop.id} 
                        property={prop} 
                        isInitiallyFavorited={true}
                        onToggleFavoriteSuccess={handleToggleFavoriteSuccess}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400 font-semibold border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                    Votre liste de favoris est vide.
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </main>
    </div>
  );
}

