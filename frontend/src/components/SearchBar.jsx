import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Calendar, User, ChevronDown, Minus, Plus } from 'lucide-react';

const MOROCCAN_CITIES = [
  'Casablanca', 'Marrakech', 'Agadir', 'Tanger', 'Essaouira', 
  'Rabat', 'Fès', 'Dakhla', 'Chefchaouen', 'Ouarzazate', 
  'Tetouan', 'Ifrane', 'Meknès', 'El Jadida', 'Asilah', 'Taghazout'
];

export default function SearchBar({ onSearch, compact = false }) {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  
  const searchBarRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target)) {
        setShowCityDropdown(false);
        setShowGuestDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch({
      search: destination,
      check_in: checkIn,
      check_out: checkOut,
      guests: guests > 1 ? guests : ''
    });
  };

  const adjustGuests = (amount) => {
    setGuests((prev) => Math.max(1, prev + amount));
  };

  const filteredCities = MOROCCAN_CITIES.filter(city => 
    city.toLowerCase().includes(destination.toLowerCase())
  );

  const Divider = () => (
    <div className="hidden md:block h-8 w-px bg-gray-200 relative mx-0.5 self-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[#D2BCA0] rounded-full"></div>
    </div>
  );

  const IconWrapper = ({ children }) => (
    <div className="w-9 h-9 bg-[#FAF7F2] rounded-full flex items-center justify-center text-[#A68F6B] flex-shrink-0 group-hover:bg-white transition-colors shadow-sm">
      {children}
    </div>
  );

  if (compact) {
    return (
      <div 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="flex items-center justify-between bg-white dark:bg-[#1A1A1A] rounded-full border border-gray-200 dark:border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.05)] px-4 py-1.5 cursor-pointer hover:shadow-md transition-all duration-300 w-full max-w-[340px] sm:max-w-[420px] mx-auto h-11"
      >
        <div className="flex items-center gap-2 divide-x divide-gray-200 dark:divide-white/10 text-[12px] sm:text-[13px] font-bold text-gray-800 dark:text-gray-200 flex-grow overflow-hidden">
          <span className="px-2 truncate text-primary">{destination || "Où allez-vous ?"}</span>
          <span className="px-2 text-gray-500 dark:text-gray-400 whitespace-nowrap">
            {checkIn ? `${checkIn.split('-')[2]}/${checkIn.split('-')[1]}` : "Dates"}
          </span>
          <span className="px-2 text-gray-500 dark:text-gray-400 whitespace-nowrap">
            {guests > 1 ? `${guests} voy.` : "Voyageurs"}
          </span>
        </div>
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[#0D0D0D] flex-shrink-0 ml-2 shadow-sm">
          <Search className="w-3.5 h-3.5" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1050px] mx-auto relative z-50 px-4" ref={searchBarRef}>
      <form 
        onSubmit={handleSearchSubmit} 
        className="bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-1.5 flex flex-col md:flex-row items-stretch justify-between border border-gray-100"
      >
        
        {/* Destination input */}
        <div className="flex items-center px-5 py-2 w-full md:w-auto flex-[1.6] cursor-pointer group rounded-full border border-transparent hover:border-gray-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:bg-white transition-all duration-300 relative">
          <IconWrapper>
            <MapPin className="w-[18px] h-[18px]" />
          </IconWrapper>
          <div className="ml-3 flex flex-col justify-center h-full flex-grow">
            <label className="block text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-0.5 cursor-pointer">Destination</label>
            <div className="flex items-center">
              <input 
                type="text" 
                value={destination}
                placeholder="Où allez-vous ?"
                onChange={(e) => {
                  setDestination(e.target.value);
                  setShowCityDropdown(e.target.value.length > 0);
                  setShowGuestDropdown(false);
                }}
                onFocus={() => {
                  if (destination.length > 0) setShowCityDropdown(true);
                  setShowGuestDropdown(false);
                }}
                className="w-full bg-transparent border-none text-gray-800 placeholder-gray-400 focus:outline-none text-[14px] font-semibold leading-none p-0 m-0 h-full"
              />
            </div>

            {/* City Autocomplete Dropdown */}
            {showCityDropdown && (
              <div 
                className="absolute left-0 top-full mt-4 w-64 md:w-80 bg-white border border-gray-100 rounded-3xl shadow-[0_15px_50px_rgb(0,0,0,0.12)] p-3 z-50 animate-fade-in max-h-72 overflow-y-auto"
              >
                {filteredCities.length > 0 ? (
                  filteredCities.map((city) => (
                    <div 
                      key={city}
                      onClick={() => {
                        setDestination(city);
                        setShowCityDropdown(false);
                      }}
                      className="flex items-center px-4 py-3 hover:bg-gray-50 rounded-2xl cursor-pointer transition-colors"
                    >
                      <div className="w-10 h-10 bg-[#FAF7F2] rounded-full flex items-center justify-center mr-3 text-[#A68F6B] flex-shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span className="text-[15px] font-semibold text-gray-800">{city}</span>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-3 text-[14px] text-gray-500 font-medium">
                    Aucune ville trouvée
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <Divider />

        {/* Check-In input */}
        <div className="flex items-center px-4 py-2 w-full md:w-auto flex-1 cursor-pointer group rounded-full border border-transparent hover:border-gray-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:bg-white transition-all duration-300">
          <IconWrapper>
            <Calendar className="w-[18px] h-[18px]" />
          </IconWrapper>
          <div className="ml-3 flex flex-col justify-center h-full flex-grow relative">
            <label className="block text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-0.5 cursor-pointer">Date d'arrivée</label>
            <div className="flex items-center relative h-5">
              {!checkIn && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 text-[14px] font-semibold pointer-events-none leading-none">
                  Ajouter
                </span>
              )}
              <input 
                type="date" 
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                onFocus={() => { setShowCityDropdown(false); setShowGuestDropdown(false); }}
                className={`w-full bg-transparent border-none focus:outline-none text-[14px] font-semibold leading-none p-0 m-0 h-full cursor-pointer ${!checkIn ? 'text-transparent' : 'text-gray-800'}`}
                style={{ colorScheme: 'light' }}
              />
            </div>
          </div>
        </div>

        <Divider />

        {/* Check-Out input */}
        <div className="flex items-center px-4 py-2 w-full md:w-auto flex-1 cursor-pointer group rounded-full border border-transparent hover:border-gray-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:bg-white transition-all duration-300">
          <IconWrapper>
            <Calendar className="w-[18px] h-[18px]" />
          </IconWrapper>
          <div className="ml-3 flex flex-col justify-center h-full flex-grow relative">
            <label className="block text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-0.5 cursor-pointer">Date de départ</label>
            <div className="flex items-center relative h-5">
              {!checkOut && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 text-[14px] font-semibold pointer-events-none leading-none">
                  Ajouter
                </span>
              )}
              <input 
                type="date" 
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                onFocus={() => { setShowCityDropdown(false); setShowGuestDropdown(false); }}
                className={`w-full bg-transparent border-none focus:outline-none text-[14px] font-semibold leading-none p-0 m-0 h-full cursor-pointer ${!checkOut ? 'text-transparent' : 'text-gray-800'}`}
                style={{ colorScheme: 'light' }}
              />
            </div>
          </div>
        </div>

        <Divider />

        {/* Guests Picker */}
        <div 
          className="flex items-center px-4 py-2 w-full md:w-auto flex-1 cursor-pointer group rounded-full border border-transparent hover:border-gray-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:bg-white transition-all duration-300 relative"
          onClick={() => {
            setShowGuestDropdown(!showGuestDropdown);
            setShowCityDropdown(false);
          }}
        >
          <IconWrapper>
            <User className="w-[18px] h-[18px]" />
          </IconWrapper>
          <div className="ml-3 flex flex-col justify-center h-full flex-grow">
            <label className="block text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-0.5 cursor-pointer">Voyageurs</label>
            <div className="flex items-center justify-between h-5">
              <span className="text-[14px] font-semibold text-gray-800 leading-none">
                {guests}
              </span>
              <ChevronDown className="w-4 h-4 text-[#A68F6B] group-hover:text-gray-800 transition-colors" />
            </div>
          </div>

          {/* Guest Dropdown */}
          {showGuestDropdown && (
            <div 
              className="absolute left-0 md:left-auto md:right-0 bottom-full md:bottom-auto md:top-full mt-4 w-64 bg-white border border-gray-100 rounded-3xl shadow-[0_15px_50px_rgb(0,0,0,0.12)] p-5 z-50 animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-[15px] text-gray-900">Voyageurs</p>
                  <p className="text-sm text-gray-500">Nombre de personnes</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button 
                    type="button" 
                    onClick={() => adjustGuests(-1)}
                    className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#A68F6B] hover:text-[#A68F6B] transition-colors text-gray-500 bg-gray-50 hover:bg-white"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-[15px] text-gray-900 w-4 text-center">{guests}</span>
                  <button 
                    type="button" 
                    onClick={() => adjustGuests(1)}
                    className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#A68F6B] hover:text-[#A68F6B] transition-colors text-gray-500 bg-gray-50 hover:bg-white"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Search Button */}
        <div className="px-1 w-full md:w-auto self-center">
          <button 
            type="submit" 
            className="w-full md:w-auto flex items-center justify-center px-6 py-3.5 bg-[#AA8E60] hover:bg-[#927A52] text-white rounded-full font-bold transition-all duration-300 shadow-[0_4px_15px_rgba(170,142,96,0.3)] hover:shadow-[0_6px_20px_rgba(170,142,96,0.4)] hover:-translate-y-0.5"
          >
            <Search className="w-[18px] h-[18px] md:mr-2" />
            <span className="hidden md:inline text-[14px]">Rechercher</span>
          </button>
        </div>

      </form>
    </div>
  );
}
