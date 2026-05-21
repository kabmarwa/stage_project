import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { PropertyDetailSkeleton } from '../components/LoadingSkeleton';
import { useAuth } from '../context/AuthContext';
import { Star, MapPin, Calendar, Heart, Shield, Sparkles, Check, Send } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [isFavorited, setIsFavorited] = useState(false);

  // Booking Widget State
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState({ type: '', text: '' });

  // Reviews submission state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    fetchProperty();
    if (user) {
      fetchFavorites();
    }
  }, [id, user]);

  const fetchProperty = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/properties/${id}`);
      if (response.data.status === 'success') {
        setProperty(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await axios.get('/favorites');
      if (response.data.status === 'success') {
        const favIds = response.data.data.map(p => p.id);
        setFavorites(favIds);
        setIsFavorited(favIds.includes(parseInt(id)));
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!user) {
      alert('Please log in to save properties to your favorites list.');
      return;
    }

    try {
      const response = await axios.post(`/favorites/${id}`);
      if (response.data.status === 'success') {
        setIsFavorited(response.data.is_favorite);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingMessage({ type: '', text: '' });

    if (!user) {
      alert('Please log in to make a reservation.');
      return;
    }

    if (!checkIn || !checkOut) {
      setBookingMessage({ type: 'error', text: 'Please select both check-in and check-out dates.' });
      return;
    }

    setBookingLoading(true);
    try {
      const response = await axios.post('/bookings', {
        property_id: property.id,
        check_in: checkIn,
        check_out: checkOut,
        guests
      });

      if (response.data.status === 'success') {
        setBookingMessage({
          type: 'success',
          text: 'Reservation confirmed! Redirecting to dashboard...'
        });
        setTimeout(() => {
          navigate('/dashboard?tab=bookings');
        }, 2000);
      }
    } catch (error) {
      setBookingMessage({
        type: 'error',
        text: error.response?.data?.message || 'Booking failed. Try different dates.'
      });
    } finally {
      setBookingLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');

    if (reviewComment.length < 10) {
      setReviewError('Review comment must be at least 10 characters long.');
      return;
    }

    setReviewLoading(true);
    try {
      const response = await axios.post('/reviews', {
        property_id: property.id,
        rating: reviewRating,
        comment: reviewComment
      });

      if (response.data.status === 'success') {
        setReviewComment('');
        setReviewRating(5);
        fetchProperty(); // Refresh reviews and average score instantly!
      }
    } catch (error) {
      setReviewError(error.response?.data?.message || 'Failed to submit review.');
    } finally {
      setReviewLoading(false);
    }
  };

  // Calculate booking total
  const calculateTotal = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
    return {
      nights,
      lodging: property.price_per_night * nights,
      cleaning: 50,
      service: 35,
      total: (property.price_per_night * nights) + 85
    };
  };

  const bookingCosts = calculateTotal();

  const getAmenityIcon = (iconName) => {
    let LucideIcon = Icons[iconName];
    if (!LucideIcon) LucideIcon = Icons.Check;
    return <LucideIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />;
  };

  if (loading) return <PropertyDetailSkeleton />;
  if (!property) return <div className="text-center py-24">Property not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-8">
        
        {/* Title & Info Bar */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white leading-tight">
              {property.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-gray-500 dark:text-gray-400 mt-2">
              <span className="flex items-center text-gray-900 dark:text-white">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                {property.average_rating ? `${property.average_rating} · ${property.reviews_count} reviews` : 'New'}
              </span>
              <span>·</span>
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                {property.address}, {property.city}, {property.country}
              </span>
            </div>
          </div>

          <button 
            onClick={handleFavoriteToggle}
            className={`flex items-center space-x-2 px-4 py-2 border rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition font-bold text-sm ${
              isFavorited ? 'border-primary text-primary' : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-primary text-primary' : ''}`} />
            <span>{isFavorited ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {/* Gallery grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[350px] md:h-[450px] rounded-3xl overflow-hidden mb-12 shadow-sm">
          <div className="md:col-span-2 h-full relative group overflow-hidden">
            <img src={property.images?.[0]?.image_path || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'} alt="Main" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'; }} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full col-span-1">
            <div className="h-1/2 overflow-hidden relative group">
              <img src={property.images?.[1]?.image_path || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'} alt="2" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'; }} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="h-1/2 overflow-hidden relative group">
              <img src={property.images?.[2]?.image_path || 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80'} alt="3" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80'; }} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full col-span-1">
            <div className="h-1/2 overflow-hidden relative group">
              <img src={property.images?.[3]?.image_path || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'} alt="4" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'; }} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="h-1/2 overflow-hidden relative group">
              <img src={property.images?.[4]?.image_path || 'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=1200&q=80'} alt="5" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=1200&q=80'; }} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
          </div>
        </div>

        {/* Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Host Section */}
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-6 transition-colors">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Hosted by {property.host?.name || 'Local Expert'}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-semibold">
                  {property.bedrooms} bedrooms · {property.bathrooms} bathrooms · {property.max_guests} guests max
                </p>
              </div>
              <img 
                src={property.host?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} 
                alt="Host" 
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" 
              />
            </div>

            {/* Rare Find Callout */}
            <div className="p-5 border border-primary/20 bg-primary-light/20 dark:bg-primary/5 rounded-3xl flex items-start space-x-4">
              <Sparkles className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm">This is a rare find</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Sarah Connor\'s place on vacationgo is usually fully booked. Secure your dates today.
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white">About this space</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-8 transition-colors">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-6">What this place offers</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.amenities?.map((amenity) => (
                  <div key={amenity.id} className="flex items-center space-x-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-xl">
                      {getAmenityIcon(amenity.icon)}
                    </div>
                    <span>{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mock Maps */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-8 transition-colors">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-4">Where you'll be</h3>
              <div className="h-[250px] w-full bg-gray-100 dark:bg-gray-800 rounded-3xl relative overflow-hidden flex items-center justify-center border border-gray-100 dark:border-gray-700">
                {/* Visual map design mockup */}
                <div className="absolute inset-0 opacity-40 dark:opacity-20 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="absolute w-[180px] h-[180px] bg-primary/10 rounded-full border border-primary/20 animate-pulse"></div>
                <div className="relative z-10 flex flex-col items-center bg-white dark:bg-gray-900 px-6 py-4 shadow-xl rounded-2xl border border-gray-100 dark:border-gray-800 text-center max-w-xs">
                  <MapPin className="w-8 h-8 text-primary mb-2 animate-bounce" />
                  <p className="font-bold text-sm text-gray-950 dark:text-white">{property.city}, {property.country}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Exact coordinates available after reservation.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Booking Widget Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xl rounded-3xl p-6 transition-colors">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <span className="text-2xl font-black text-gray-950 dark:text-white">${parseFloat(property.price_per_night).toLocaleString()}</span>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400"> / night</span>
                </div>
                <div className="flex items-center space-x-1 text-sm font-bold text-gray-800 dark:text-gray-200">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{property.average_rating ? property.average_rating : 'New'}</span>
                </div>
              </div>

              {bookingMessage.text && (
                <div className={`p-3 mb-4 rounded-xl text-xs font-semibold border ${
                  bookingMessage.type === 'success' 
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/10 dark:text-emerald-400 dark:border-emerald-900/20' 
                    : 'bg-red-50 text-red-500 border-red-100 dark:bg-red-900/10 dark:text-red-400 dark:border-red-900/20'
                }`}>
                  {bookingMessage.text}
                </div>
              )}

              <form onSubmit={handleBook} className="space-y-4">
                <div className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden grid grid-cols-2">
                  <div className="p-3 border-r border-b border-gray-200 dark:border-gray-700">
                    <label className="block text-[10px] font-black uppercase text-gray-500 dark:text-gray-400 tracking-wider">Check In</label>
                    <input 
                      type="date" 
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-transparent border-none text-xs font-semibold text-gray-900 dark:text-white focus:outline-none mt-1"
                    />
                  </div>
                  <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                    <label className="block text-[10px] font-black uppercase text-gray-500 dark:text-gray-400 tracking-wider">Check Out</label>
                    <input 
                      type="date" 
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-transparent border-none text-xs font-semibold text-gray-900 dark:text-white focus:outline-none mt-1"
                    />
                  </div>
                  <div className="col-span-2 p-3">
                    <label className="block text-[10px] font-black uppercase text-gray-500 dark:text-gray-400 tracking-wider">Guests</label>
                    <select 
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      className="w-full bg-transparent border-none text-xs font-semibold text-gray-900 dark:text-white focus:outline-none mt-1"
                    >
                      {Array.from({ length: property.max_guests }).map((_, i) => (
                        <option key={i+1} value={i+1}>{i+1} guest{i+1 > 1 && 's'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold shadow-lg shadow-primary/20 transform active:scale-95 transition disabled:opacity-50"
                >
                  {bookingLoading ? 'Reserving...' : 'Reserve'}
                </button>
              </form>

              {/* Price Calculation breakdown */}
              {bookingCosts !== 0 && (
                <div className="mt-6 space-y-3 text-sm border-t border-gray-100 dark:border-gray-700/50 pt-4 text-gray-500 dark:text-gray-400">
                  <div className="flex justify-between font-medium">
                    <span className="underline">${parseFloat(property.price_per_night).toLocaleString()} x {bookingCosts.nights} nights</span>
                    <span className="text-gray-900 dark:text-white font-semibold">${bookingCosts.lodging.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="underline">Cleaning fee</span>
                    <span className="text-gray-900 dark:text-white font-semibold">${bookingCosts.cleaning}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="underline">vacationgo service fee</span>
                    <span className="text-gray-900 dark:text-white font-semibold">${bookingCosts.service}</span>
                  </div>
                  <div className="flex justify-between font-black text-gray-950 dark:text-white text-base pt-3 border-t border-gray-50 dark:border-gray-700/50">
                    <span>Total before taxes</span>
                    <span>${bookingCosts.total.toLocaleString()}</span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Reviews Section */}
        <section className="border-t border-gray-100 dark:border-gray-800 mt-16 pt-12 max-w-4xl transition-colors">
          <h2 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-white flex items-center mb-8">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400 mr-2" />
            {property.average_rating ? `${property.average_rating} · ${property.reviews_count} reviews` : 'Reviews (New)'}
          </h2>

          {/* List of Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {property.reviews?.map((review) => (
              <div key={review.id} className="space-y-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/50 p-5 rounded-3xl">
                <div className="flex items-center space-x-3">
                  <img 
                    src={review.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} 
                    alt="Reviewer" 
                    className="w-10 h-10 rounded-full object-cover" 
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{review.user?.name}</h4>
                    <p className="text-xs text-gray-400 font-medium">
                      {new Date(review.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-amber-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>

          {/* Leave a review box if authenticated */}
          {user ? (
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-6 rounded-3xl shadow-sm">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-1">Leave a Review</h3>
              <p className="text-xs text-gray-400 font-semibold mb-6">Share your travel experiences with the community.</p>

              {reviewError && (
                <div className="p-3 mb-4 bg-red-50 text-red-500 rounded-xl text-xs font-semibold border border-red-100">
                  {reviewError}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 mr-2">Your Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 hover:scale-110 transition text-amber-400"
                    >
                      <Star className={`w-6 h-6 ${reviewRating >= star ? 'fill-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />
                    </button>
                  ))}
                </div>

                <div>
                  <textarea
                    rows="4"
                    required
                    placeholder="Describe your check-in, amenities, and details. What did you love, and how can the host improve?"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={reviewLoading}
                  className="flex items-center justify-center px-6 py-3 bg-gray-950 hover:bg-gray-900 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white rounded-2xl font-bold transition text-xs disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5 mr-2" />
                  {reviewLoading ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          ) : (
            <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-2xl text-center text-sm font-semibold text-gray-500 dark:text-gray-400">
              Please <Link to="/" className="text-primary hover:underline">log in</Link> to write a review.
            </div>
          )}
        </section>

      </main>
    </div>
  );
}
