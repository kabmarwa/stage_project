import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import { 
  ChevronDown, ArrowRightLeft, Calendar, Sparkles, 
  Info, SlidersHorizontal, Share, Plane, MapPin, Search, Loader2
} from 'lucide-react';

const CITY_GROUPS = [
  {
    label: "Morocco",
    cities: [
      { label: "Marrakech", code: "RAK", airport: "Aéroport Ménara" },
      { label: "Casablanca", code: "CMN", airport: "Aéroport Mohammed V" },
      { label: "Agadir", code: "AGA", airport: "Aéroport Al Massira" },
      { label: "Tanger", code: "TNG", airport: "Aéroport Ibn Battouta" },
      { label: "Fès", code: "FEZ", airport: "Aéroport Fès-Saïss" },
      { label: "Rabat", code: "RBA", airport: "Aéroport Rabat-Salé" }
    ]
  },
  {
    label: "Europe",
    cities: [
      { label: "Paris", code: "CDG", airport: "Aéroport Charles de Gaulle" },
      { label: "Paris", code: "ORY", airport: "Aéroport de Orly" },
      { label: "Londres", code: "LHR", airport: "Aéroport de Heathrow" },
      { label: "Madrid", code: "MAD", airport: "Aéroport de Barajas" },
      { label: "Barcelone", code: "BCN", airport: "Aéroport de El Prat" },
      { label: "Bruxelles", code: "BRU", airport: "Aéroport de Zaventem" },
      { label: "Bruxelles", code: "CRL", airport: "Aéroport de Charleroi" },
      { label: "Amsterdam", code: "AMS", airport: "Aéroport de Schiphol" },
      { label: "Rome", code: "FCO", airport: "Aéroport de Fiumicino" }
    ]
  },
  {
    label: "Middle East & Americas",
    cities: [
      { label: "Dubaï", code: "DXB", airport: "Aéroport de Dubaï" },
      { label: "Istanbul", code: "IST", airport: "Aéroport d'Istanbul" },
      { label: "New York", code: "JFK", airport: "Aéroport JFK" },
      { label: "Montréal", code: "YUL", airport: "Aéroport Trudeau" }
    ]
  }
];

// Helpers to generate realistic dynamic flight offers per category
const getCheapFlights = (fromCode, toCode) => [
  {
    id: 101,
    airline: "Ryanair",
    from: fromCode,
    to: toCode,
    depTime: "06:00",
    arrTime: "09:20",
    duration: "3h 20min",
    price: 620,
    direct: true,
    badge: "Le moins cher",
    refund: "Non remboursable"
  },
  {
    id: 102,
    airline: "EasyJet",
    from: fromCode,
    to: toCode,
    depTime: "21:30",
    arrTime: "00:45",
    duration: "3h 15min",
    price: 780,
    direct: true,
    refund: "Non remboursable"
  },
  {
    id: 103,
    airline: "Air Arabia",
    from: fromCode,
    to: toCode,
    depTime: "14:10",
    arrTime: "17:25",
    duration: "3h 15min",
    price: 890,
    direct: true,
    refund: "Échangeable sous frais"
  }
];

const getFastFlights = (fromCode, toCode) => [
  {
    id: 201,
    airline: "TAP Air Portugal",
    from: fromCode,
    to: toCode,
    depTime: "16:05",
    arrTime: "17:50",
    duration: "1h 45min",
    price: 1850,
    direct: true,
    badge: "Le plus rapide",
    refund: "Remboursable"
  },
  {
    id: 202,
    airline: "Royal Air Maroc",
    from: fromCode,
    to: toCode,
    depTime: "08:15",
    arrTime: "11:30",
    duration: "3h 15min",
    price: 1980,
    direct: true,
    refund: "Échangeable sans frais"
  },
  {
    id: 203,
    airline: "Iberia Express",
    from: fromCode,
    to: toCode,
    depTime: "11:30",
    arrTime: "12:45",
    duration: "1h 15min",
    price: 2200,
    direct: true,
    refund: "Remboursable"
  }
];

const getBestFlights = (fromCode, toCode) => [
  {
    id: 301,
    airline: "Royal Air Maroc",
    from: fromCode,
    to: toCode,
    depTime: "06:35",
    arrTime: "09:50",
    duration: "3h 15min",
    price: 1562,
    direct: true,
    badge: "Meilleur choix",
    refund: "Échangeable sous frais"
  },
  {
    id: 302,
    airline: "Air France",
    from: fromCode,
    to: toCode,
    depTime: "12:15",
    arrTime: "15:30",
    duration: "3h 15min",
    price: 1720,
    direct: true,
    refund: "Remboursable"
  },
  {
    id: 303,
    airline: "Transavia",
    from: fromCode,
    to: toCode,
    depTime: "09:00",
    arrTime: "12:15",
    duration: "3h 15min",
    price: 1350,
    direct: true,
    refund: "Non remboursable"
  }
];

export default function FlightsPage() {
  const [originOpen, setOriginOpen] = useState(false);
  const [destinationOpen, setDestinationOpen] = useState(false);
  const [originCity, setOriginCity] = useState({ label: "Marrakech", code: "RAK", airport: "Aéroport Ménara" });
  const [destinationCity, setDestinationCity] = useState({ label: "Paris", code: "CDG", airport: "Aéroport Charles de Gaulle" });
  
  const [originSearch, setOriginSearch] = useState("");
  const [destinationSearch, setDestinationSearch] = useState("");

  // Flight Offers State (categorized groups)
  const [allFlightsData, setAllFlightsData] = useState({
    cheap: [],
    fast: [],
    best: []
  });
  const [filteredFlights, setFilteredFlights] = useState([]);

  // Smart Filters State
  const [smartQuery, setSmartQuery] = useState("");
  const [isAiFiltering, setIsAiFiltering] = useState(false);
  const [sortingOption, setSortingOption] = useState("best"); // best, cheap, fast

  const originRef = useRef(null);
  const destinationRef = useRef(null);

  // Initialize flight list on mount
  useEffect(() => {
    handleSearch();
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (originRef.current && !originRef.current.contains(event.target)) {
        setOriginOpen(false);
      }
      if (destinationRef.current && !destinationRef.current.contains(event.target)) {
        setDestinationOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSwap = () => {
    const temp = originCity;
    setOriginCity(destinationCity);
    setDestinationCity(temp);
  };

  const handleSearch = () => {
    const cheapOffers = getCheapFlights(originCity.code, destinationCity.code);
    const fastOffers = getFastFlights(originCity.code, destinationCity.code);
    const bestOffers = getBestFlights(originCity.code, destinationCity.code);

    setAllFlightsData({
      cheap: cheapOffers,
      fast: fastOffers,
      best: bestOffers
    });

    let initialList = [];
    if (sortingOption === "cheap") initialList = cheapOffers;
    else if (sortingOption === "fast") initialList = fastOffers;
    else initialList = bestOffers;

    setFilteredFlights(initialList);
    setSmartQuery(""); // Reset smart input on new main search
  };

  // ── NATURAL LANGUAGE NLP / AI SMART FILTER ENGINE ──
  const handleSmartFilterSubmit = (e) => {
    if (e) e.preventDefault();
    setIsAiFiltering(true);

    setTimeout(() => {
      const baseList = allFlightsData[sortingOption] || [];
      if (!smartQuery.trim()) {
        setFilteredFlights(baseList);
        setIsAiFiltering(false);
        return;
      }

      let results = [...baseList];
      const query = smartQuery.toLowerCase();

      // 1. Direct flights parser
      if (query.includes("direct") || query.includes("sans escale") || query.includes("non-stop") || query.includes("non stop")) {
        results = results.filter(f => f.direct);
      }

      // 2. Stopovers parser
      if (query.includes("avec escale") || (query.includes("escale") && !query.includes("sans escale"))) {
        results = results.filter(f => !f.direct);
      }

      // 3. Price threshold parser (matches: "moins de 1500", "moins de 2000 dhs", "max 1200", "< 1600")
      const priceMatch = query.match(/moins de\s*(\d+)/) || 
                         query.match(/max\s*(\d+)/) || 
                         query.match(/<\s*(\d+)/) || 
                         query.match(/(\d+)\s*(mad|dhs|dirhams)/i);
      if (priceMatch) {
        const maxPrice = parseInt(priceMatch[1]);
        if (!isNaN(maxPrice)) {
          results = results.filter(f => f.price <= maxPrice);
        }
      }

      // 4. Airline brand filter
      if (query.includes("ryanair") || query.includes("ryan")) {
        results = results.filter(f => f.airline.toLowerCase().includes("ryanair"));
      } else if (query.includes("ram") || query.includes("royal air") || query.includes("maroc")) {
        results = results.filter(f => f.airline.toLowerCase().includes("royal air"));
      } else if (query.includes("arabia")) {
        results = results.filter(f => f.airline.toLowerCase().includes("arabia"));
      } else if (query.includes("transavia")) {
        results = results.filter(f => f.airline.toLowerCase().includes("transavia"));
      } else if (query.includes("iberia")) {
        results = results.filter(f => f.airline.toLowerCase().includes("iberia"));
      }

      // 5. Flight departure time bounds (morning, evening)
      if (query.includes("matin") || query.includes("début de journée")) {
        results = results.filter(f => {
          const hour = parseInt(f.depTime.split(":")[0]);
          return hour < 12;
        });
      } else if (query.includes("soir") || query.includes("soirée") || query.includes("nuit")) {
        results = results.filter(f => {
          const hour = parseInt(f.depTime.split(":")[0]);
          return hour >= 18;
        });
      } else if (query.includes("après-midi") || query.includes("apres-midi")) {
        results = results.filter(f => {
          const hour = parseInt(f.depTime.split(":")[0]);
          return hour >= 12 && hour < 18;
        });
      }

      setFilteredFlights(results);
      setIsAiFiltering(false);
    }, 600); // Shimmering AI simulation lag
  };

  const getFilteredCities = (search) => {
    if (!search) return CITY_GROUPS;
    return CITY_GROUPS.map(group => {
      const filtered = group.cities.filter(city => 
        city.label.toLowerCase().includes(search.toLowerCase()) || 
        city.code.toLowerCase().includes(search.toLowerCase()) ||
        city.airport.toLowerCase().includes(search.toLowerCase())
      );
      return { ...group, cities: filtered };
    }).filter(group => group.cities.length > 0);
  };

  const filteredOriginGroups = getFilteredCities(originSearch);
  const filteredDestinationGroups = getFilteredCities(destinationSearch);

  // Sorting Handler - Swaps dedicated datasets
  const handleSort = (option) => {
    setSortingOption(option);
    let baseList = allFlightsData[option] || [];

    if (smartQuery.trim()) {
      const query = smartQuery.toLowerCase();
      let results = [...baseList];

      if (query.includes("direct") || query.includes("sans escale") || query.includes("non-stop") || query.includes("non stop")) {
        results = results.filter(f => f.direct);
      }
      if (query.includes("avec escale") || (query.includes("escale") && !query.includes("sans escale"))) {
        results = results.filter(f => !f.direct);
      }
      const priceMatch = query.match(/moins de\s*(\d+)/) || 
                         query.match(/max\s*(\d+)/) || 
                         query.match(/<\s*(\d+)/) || 
                         query.match(/(\d+)\s*(mad|dhs|dirhams)/i);
      if (priceMatch) {
        const maxPrice = parseInt(priceMatch[1]);
        if (!isNaN(maxPrice)) {
          results = results.filter(f => f.price <= maxPrice);
        }
      }
      if (query.includes("ryanair") || query.includes("ryan")) {
        results = results.filter(f => f.airline.toLowerCase().includes("ryanair"));
      } else if (query.includes("ram") || query.includes("royal air") || query.includes("maroc")) {
        results = results.filter(f => f.airline.toLowerCase().includes("royal air"));
      } else if (query.includes("arabia")) {
        results = results.filter(f => f.airline.toLowerCase().includes("arabia"));
      } else if (query.includes("transavia")) {
        results = results.filter(f => f.airline.toLowerCase().includes("transavia"));
      } else if (query.includes("iberia")) {
        results = results.filter(f => f.airline.toLowerCase().includes("iberia"));
      }
      if (query.includes("matin")) {
        results = results.filter(f => parseInt(f.depTime.split(":")[0]) < 12);
      } else if (query.includes("soir")) {
        results = results.filter(f => parseInt(f.depTime.split(":")[0]) >= 18);
      }
      setFilteredFlights(results);
    } else {
      setFilteredFlights(baseList);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] dark:bg-[#0D0D0D] font-sans transition-colors duration-300">
      <Navbar transparent={false} />

      {/* --- Search Header Section --- */}
      <div className="bg-white dark:bg-[#121212] w-full mt-32 sm:mt-36 pt-8 pb-10 px-4 sm:px-6 lg:px-8 border-b border-gray-150 dark:border-white/5 shadow-sm relative z-30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-5">

          {/* Top Dropdowns Row */}
          <div className="flex items-center space-x-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
            <button className="flex items-center space-x-1.5 hover:text-[#AA8E60] transition">
              <span>Aller-retour</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            <button className="flex items-center space-x-1.5 hover:text-[#AA8E60] transition">
              <span>1 adulte</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            <button className="flex items-center space-x-1.5 hover:text-[#AA8E60] transition">
              <span>Économique</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          {/* Search Inputs Row */}
          <div className="flex flex-col lg:flex-row items-center gap-3">
            
            {/* Origin & Destination Group */}
            <div className="flex flex-col sm:flex-row items-stretch w-full lg:w-auto flex-1 gap-2 relative">
              
              {/* Departure Dropdown Trigger */}
              <div ref={originRef} className="relative flex-1">
                <label className="block text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest mb-1.5 px-1">Départ</label>
                <div 
                  onClick={() => {
                    setOriginOpen(!originOpen);
                    setDestinationOpen(false);
                  }}
                  className={`w-full bg-white dark:bg-neutral-900/40 rounded-2xl flex items-center justify-between px-4 py-3 shadow-sm border ${
                    originOpen ? 'border-[#AA8E60] ring-2 ring-[#AA8E60]/10' : 'border-gray-200 dark:border-white/10'
                  } hover:border-[#AA8E60] dark:hover:border-[#AA8E60] cursor-pointer transition select-none h-14`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <Plane className="w-4 h-4 text-[#AA8E60] transform -rotate-45 flex-shrink-0" />
                    <div className="text-left truncate">
                      <span className="text-[13px] font-bold text-gray-900 dark:text-white block">
                        {originCity.label} ({originCity.code})
                      </span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 block truncate">
                        {originCity.airport}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${originOpen ? 'rotate-180 text-[#AA8E60]' : ''}`} />
                </div>

                {/* Custom Elegant Dropdown List */}
                {originOpen && (
                  <div className="absolute top-full left-0 mt-2 w-full sm:min-w-[340px] bg-white dark:bg-[#1A1A1A] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-gray-100 dark:border-white/5 py-3 z-50 animate-fade-in max-h-[380px] overflow-y-auto no-scrollbar">
                    {/* Search inside input */}
                    <div className="px-3 pb-2.5 mb-2.5 border-b border-gray-100 dark:border-white/5">
                      <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder="Rechercher une ville..."
                          value={originSearch}
                          onChange={(e) => setOriginSearch(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className="bg-transparent border-none outline-none text-[13px] font-medium text-gray-900 dark:text-white placeholder-gray-400 w-full"
                        />
                      </div>
                    </div>

                    {filteredOriginGroups.length > 0 ? (
                      filteredOriginGroups.map((group, gIdx) => (
                        <div key={gIdx} className="mb-3">
                          <p className="text-[10px] font-black uppercase text-[#AA8E60] tracking-widest px-4 mb-1">
                            {group.label}
                          </p>
                          {group.cities.map((city, cIdx) => (
                            <div 
                              key={cIdx}
                              onClick={() => {
                                setOriginCity(city);
                                setOriginOpen(false);
                                setOriginSearch("");
                              }}
                              className="flex items-center justify-between px-4 py-2.5 mx-2 my-0.5 rounded-xl hover:bg-[#AA8E60]/5 dark:hover:bg-white/5 transition duration-200 cursor-pointer group"
                            >
                              <div className="flex items-center space-x-3 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-gray-55 dark:bg-white/5 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:bg-[#AA8E60]/10 group-hover:text-[#AA8E60] transition flex-shrink-0">
                                  <MapPin className="w-4 h-4" />
                                </div>
                                <div className="text-left min-w-0">
                                  <p className="text-[13px] font-bold text-gray-900 dark:text-white truncate">{city.label}</p>
                                  <p className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold truncate uppercase">{city.airport}</p>
                                </div>
                              </div>
                              <span className="text-[10px] font-black text-[#AA8E60] bg-[#AA8E60]/10 dark:bg-[#AA8E60]/20 px-2 py-0.5 rounded-md uppercase tracking-wider ml-2">
                                {city.code}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-gray-400 text-center py-4 font-semibold">Aucune ville trouvée</p>
                    )}
                  </div>
                )}
              </div>

              {/* Swap Button (highly stylized, floating) */}
              <div className="flex items-center justify-center self-center z-20 sm:my-0 my-1 flex-shrink-0">
                <button 
                  onClick={handleSwap}
                  className="bg-white dark:bg-[#1E1E1E] p-3 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_18px_rgba(170,142,96,0.2)] flex-shrink-0 border border-gray-200 dark:border-white/10 transition-all duration-300 group hover:rotate-180 transform active:scale-95"
                >
                  <ArrowRightLeft className="w-4 h-4 text-gray-600 dark:text-gray-300 group-hover:text-[#AA8E60] transition-colors" />
                </button>
              </div>

              {/* Destination Dropdown Trigger */}
              <div ref={destinationRef} className="relative flex-1">
                <label className="block text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest mb-1.5 px-1">Arrivée</label>
                <div 
                  onClick={() => {
                    setDestinationOpen(!destinationOpen);
                    setOriginOpen(false);
                  }}
                  className={`w-full bg-white dark:bg-neutral-900/40 rounded-2xl flex items-center justify-between px-4 py-3 shadow-sm border ${
                    destinationOpen ? 'border-[#AA8E60] ring-2 ring-[#AA8E60]/10' : 'border-gray-200 dark:border-white/10'
                  } hover:border-[#AA8E60] dark:hover:border-[#AA8E60] cursor-pointer transition select-none h-14`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <Plane className="w-4 h-4 text-[#AA8E60] transform rotate-45 flex-shrink-0" />
                    <div className="text-left truncate">
                      <span className="text-[13px] font-bold text-gray-900 dark:text-white block">
                        {destinationCity.label} ({destinationCity.code})
                      </span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 block truncate">
                        {destinationCity.airport}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${destinationOpen ? 'rotate-180 text-[#AA8E60]' : ''}`} />
                </div>

                {/* Custom Elegant Dropdown List */}
                {destinationOpen && (
                  <div className="absolute top-full left-0 mt-2 w-full sm:min-w-[340px] bg-white dark:bg-[#1A1A1A] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-gray-100 dark:border-white/5 py-3 z-50 animate-fade-in max-h-[380px] overflow-y-auto no-scrollbar">
                    {/* Search inside input */}
                    <div className="px-3 pb-2.5 mb-2.5 border-b border-gray-100 dark:border-white/5">
                      <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder="Rechercher une ville..."
                          value={destinationSearch}
                          onChange={(e) => setDestinationSearch(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className="bg-transparent border-none outline-none text-[13px] font-medium text-gray-900 dark:text-white placeholder-gray-400 w-full"
                        />
                      </div>
                    </div>

                    {filteredDestinationGroups.length > 0 ? (
                      filteredDestinationGroups.map((group, gIdx) => (
                        <div key={gIdx} className="mb-3">
                          <p className="text-[10px] font-black uppercase text-[#AA8E60] tracking-widest px-4 mb-1">
                            {group.label}
                          </p>
                          {group.cities.map((city, cIdx) => (
                            <div 
                              key={cIdx}
                              onClick={() => {
                                setDestinationCity(city);
                                setDestinationOpen(false);
                                setDestinationSearch("");
                              }}
                              className="flex items-center justify-between px-4 py-2.5 mx-2 my-0.5 rounded-xl hover:bg-[#AA8E60]/5 dark:hover:bg-white/5 transition duration-200 cursor-pointer group"
                            >
                              <div className="flex items-center space-x-3 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-gray-55 dark:bg-white/5 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:bg-[#AA8E60]/10 group-hover:text-[#AA8E60] transition flex-shrink-0">
                                  <MapPin className="w-4 h-4" />
                                </div>
                                <div className="text-left min-w-0">
                                  <p className="text-[13px] font-bold text-gray-900 dark:text-white truncate">{city.label}</p>
                                  <p className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold truncate uppercase">{city.airport}</p>
                                </div>
                              </div>
                              <span className="text-[10px] font-black text-[#AA8E60] bg-[#AA8E60]/10 dark:bg-[#AA8E60]/20 px-2 py-0.5 rounded-md uppercase tracking-wider ml-2">
                                {city.code}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-gray-400 text-center py-4 font-semibold">Aucune ville trouvée</p>
                    )}
                  </div>
                )}
              </div>

            </div>

            {/* Dates Group */}
            <div className="flex flex-col sm:flex-row items-center w-full lg:w-auto flex-1 gap-2.5">
              <div className="w-full flex-1">
                <label className="block text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest mb-1.5 px-1">Départ</label>
                <div className="relative bg-white dark:bg-neutral-900/40 rounded-2xl flex items-center px-4 py-3 shadow-sm border border-gray-200 dark:border-white/10 hover:border-[#AA8E60] transition h-14">
                  <Calendar className="w-4 h-4 text-[#AA8E60] mr-3 flex-shrink-0" />
                  <input 
                    type="date" 
                    defaultValue="2026-06-01" 
                    className="w-full outline-none text-[13px] font-bold text-gray-900 dark:text-white bg-transparent cursor-pointer"
                  />
                </div>
              </div>

              <div className="w-full flex-1">
                <label className="block text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest mb-1.5 px-1">Retour</label>
                <div className="relative bg-white dark:bg-neutral-900/40 rounded-2xl flex items-center px-4 py-3 shadow-sm border border-gray-200 dark:border-white/10 hover:border-[#AA8E60] transition h-14">
                  <Calendar className="w-4 h-4 text-[#AA8E60] mr-3 flex-shrink-0" />
                  <input 
                    type="date" 
                    defaultValue="2026-06-04" 
                    className="w-full outline-none text-[13px] font-bold text-gray-900 dark:text-white bg-transparent cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Search Button (gold styling matches Darna Stay theme) */}
            <div className="w-full lg:w-auto self-end pt-5 lg:pt-0">
              <button 
                onClick={handleSearch}
                className="w-full lg:w-auto bg-[#AA8E60] hover:bg-[#8F764E] text-white font-black uppercase text-xs tracking-widest py-4 px-9 rounded-2xl transition duration-300 active:scale-95 shadow-lg shadow-[#AA8E60]/20 h-14 flex items-center justify-center"
              >
                Rechercher
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* --- Main Content Section --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-6">
        
        {/* Left Sidebar */}
        <div className="w-full lg:w-72 flex-shrink-0 space-y-4">
          
          <form 
            onSubmit={handleSmartFilterSubmit}
            className="bg-white dark:bg-[#121212] border border-gray-150 dark:border-white/5 rounded-3xl shadow-sm overflow-hidden p-5 transition-colors duration-300"
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-white/5 mb-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4.5 h-4.5 text-[#AA8E60] animate-pulse" />
                <h3 className="font-bold text-sm text-gray-950 dark:text-white">Filtres intelligents</h3>
              </div>
            </div>
            
            <p className="text-[11px] text-gray-400 dark:text-gray-500 mb-4 leading-relaxed font-semibold">
              Propulsé par l'IA. Filtrez en écrivant (ex: « direct », « moins de 1500 Dhs », « Ryanair »). <a href="#" className="text-[#AA8E60] underline">En savoir plus</a>
            </p>
            
            <textarea 
              value={smartQuery}
              onChange={(e) => setSmartQuery(e.target.value)}
              className="w-full border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-[13px] text-gray-700 dark:text-gray-300 placeholder-gray-400 bg-gray-50/50 dark:bg-neutral-900/40 focus:outline-none focus:ring-1 focus:ring-[#AA8E60] resize-none h-28 font-medium transition"
              placeholder="Que recherchez-vous ? Essayez : « direct moins de 1500 Dhs »."
            ></textarea>
            
            <button 
              type="submit"
              disabled={isAiFiltering}
              className="w-full mt-3.5 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-[#AA8E60] dark:text-[#AA8E60] font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition active:scale-95 flex items-center justify-center space-x-2 border border-[#AA8E60]/10 hover:border-[#AA8E60]/30"
            >
              {isAiFiltering ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Filtrage IA en cours...</span>
                </>
              ) : (
                <span>Filtrer les vols</span>
              )}
            </button>
          </form>

          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold px-1 uppercase tracking-wider">
            <strong className="text-[#AA8E60] font-black">{filteredFlights.length}</strong> sur {allFlightsData[sortingOption]?.length || 0} offres affichées
          </p>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 space-y-4">
          
          {/* Info Card */}
          <div className="bg-white dark:bg-[#121212] rounded-3xl shadow-sm border border-gray-150 dark:border-white/5 p-5 transition-colors duration-300">
            <p className="text-sm font-bold text-gray-950 dark:text-white leading-relaxed">
              Vols de <strong className="text-[#AA8E60]">{originCity.label}</strong> à <strong className="text-[#AA8E60]">{destinationCity.label}</strong>
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed mt-1 font-medium">
              Nous comparons plus de 320 compagnies aériennes partenaires pour vous offrir les meilleurs tarifs directs. <a href="#" className="text-[#AA8E60] hover:underline font-bold">En savoir plus</a>
            </p>
          </div>

          {/* Sorting Tabs */}
          <div className="bg-white dark:bg-[#121212] border border-gray-150 dark:border-white/5 rounded-3xl shadow-sm flex overflow-x-auto no-scrollbar p-1.5 gap-1.5 transition-colors duration-300">
            
            <button 
              onClick={() => handleSort("cheap")}
              className={`flex-grow flex-1 min-w-[120px] p-4 text-left rounded-2xl transition duration-300 border ${
                sortingOption === "cheap" 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-[1.02]' 
                  : 'bg-transparent text-gray-500 border-transparent hover:bg-gray-50 dark:hover:bg-white/5'
              }`}
            >
              <p className={`text-xs font-black uppercase tracking-wider ${
                sortingOption === "cheap" ? 'text-white/80' : 'text-gray-400 dark:text-gray-500'
              }`}>
                Le moins cher
              </p>
              <p className={`text-sm font-black mt-1 ${
                sortingOption === "cheap" ? 'text-white' : 'text-gray-950 dark:text-white'
              }`}>
                {allFlightsData.cheap.length > 0 ? Math.min(...allFlightsData.cheap.map(f => f.price)).toLocaleString() : '---'} MAD
              </p>
            </button>

            <button 
              onClick={() => handleSort("best")}
              className={`flex-grow flex-1 min-w-[130px] p-4 text-left rounded-2xl transition duration-300 border ${
                sortingOption === "best" 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-[1.02]' 
                  : 'bg-transparent text-gray-500 border-transparent hover:bg-gray-50 dark:hover:bg-white/5'
              }`}
            >
              <div className="flex items-center space-x-1.5">
                <p className={`text-xs font-black uppercase tracking-wider ${
                  sortingOption === "best" ? 'text-white/80' : 'text-gray-400 dark:text-gray-500'
                }`}>
                  Meilleur choix
                </p>
                <Info className={`w-3.5 h-3.5 ${
                  sortingOption === "best" ? 'text-white/80' : 'text-gray-400'
                }`} />
              </div>
              <p className={`text-sm font-black mt-1 ${
                sortingOption === "best" ? 'text-white' : 'text-gray-950 dark:text-white'
              }`}>
                {allFlightsData.best.length > 0 ? Math.min(...allFlightsData.best.map(f => f.price)).toLocaleString() : '---'} MAD
              </p>
            </button>

            <button 
              onClick={() => handleSort("fast")}
              className={`flex-grow flex-1 min-w-[120px] p-4 text-left rounded-2xl transition duration-300 border ${
                sortingOption === "fast" 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-[1.02]' 
                  : 'bg-transparent text-gray-500 border-transparent hover:bg-gray-50 dark:hover:bg-white/5'
              }`}
            >
              <p className={`text-xs font-black uppercase tracking-wider ${
                sortingOption === "fast" ? 'text-white/80' : 'text-gray-400 dark:text-gray-500'
              }`}>
                Le plus rapide
              </p>
              <p className={`text-sm font-black mt-1 ${
                sortingOption === "fast" ? 'text-white' : 'text-gray-950 dark:text-white'
              }`}>
                {allFlightsData.fast.length > 0 ? Math.min(...allFlightsData.fast.map(f => f.price)).toLocaleString() : '---'} MAD
              </p>
            </button>

            {/* Removed Plus d'options for a cleaner layout */}

          </div>

          {/* AI Loader Shimmer Grid */}
          {isAiFiltering ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2].map((n) => (
                <div key={n} className="bg-white dark:bg-[#121212] rounded-3xl h-36 border border-gray-150 dark:border-white/5 flex items-center justify-between p-6">
                  <div className="flex items-center space-x-5 w-full">
                    <div className="w-11 h-11 bg-gray-100 dark:bg-white/5 rounded-2xl"></div>
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-gray-100 dark:bg-white/5 rounded-md w-1/4"></div>
                      <div className="h-3 bg-gray-100 dark:bg-white/5 rounded-md w-1/2"></div>
                    </div>
                  </div>
                  <div className="w-24 h-8 bg-gray-100 dark:bg-white/5 rounded-xl"></div>
                </div>
              ))}
            </div>
          ) : filteredFlights.length > 0 ? (
            <div key={sortingOption} className="space-y-3 animate-fade-in">
              {filteredFlights.map((flight) => (
                <div
                  key={flight.id}
                  className="bg-white dark:bg-[#121212] rounded-3xl shadow-sm border border-gray-150 dark:border-white/5 hover:shadow-md transition duration-300 cursor-pointer relative overflow-hidden group"
                >
                  {/* Badge */}
                  {flight.badge && (
                    <div className="absolute top-0 right-0 flex">
                      <div className="bg-[#AA8E60]/10 dark:bg-[#AA8E60]/20 text-[#AA8E60] text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-bl-2xl border-l border-b border-gray-150 dark:border-white/5">
                        {flight.badge}
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-start">
                      <div className="flex-1 flex flex-col md:flex-row gap-5 justify-between">

                        {/* Flight Info */}
                        <div className="flex flex-1 items-start space-x-5">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-gray-50 dark:bg-white/5 text-[#AA8E60] border border-gray-150 dark:border-white/5 flex-shrink-0 font-black text-xs">
                            {flight.airline.split(' ').map(w => w[0]).join('')}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[12px] font-black text-primary uppercase tracking-wider mb-1">{flight.airline}</p>
                            <div className="flex items-center gap-3">
                              <div className="text-center">
                                <p className="text-base font-black text-gray-950 dark:text-white leading-none">{flight.depTime}</p>
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">{flight.from}</p>
                              </div>
                              <div className="flex-1 flex flex-col items-center gap-0.5">
                                <p className="text-[9px] text-gray-400 font-bold">{flight.duration}</p>
                                <div className="w-full flex items-center gap-1">
                                  <div className="flex-1 h-[1px] bg-gray-200 dark:bg-white/10" />
                                  <Plane className="w-3 h-3 text-[#AA8E60]" />
                                  <div className="flex-1 h-[1px] bg-gray-200 dark:bg-white/10" />
                                </div>
                                <p className={`text-[8px] font-black uppercase tracking-wider ${
                                  flight.direct ? 'text-emerald-500' : 'text-amber-500'
                                }`}>{flight.direct ? 'Direct' : `${flight.stops} escale`}</p>
                              </div>
                              <div className="text-center">
                                <p className="text-base font-black text-gray-950 dark:text-white leading-none">{flight.arrTime}</p>
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">{flight.to}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Price + CTA */}
                        <div className="flex flex-col items-end justify-center pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-gray-150 dark:border-white/5 md:pl-6 min-w-[170px] gap-3">
                          <div className="text-right">
                            <p className="text-[9px] text-gray-400 font-extrabold uppercase tracking-widest mb-0.5">{flight.refund}</p>
                            <p className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">{flight.price.toLocaleString()} MAD</p>
                          </div>
                          <div className="flex flex-col gap-1.5 w-full">
                            <button className="w-full bg-primary hover:bg-primary-dark text-white font-black text-[11px] uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all duration-200 active:scale-95 shadow-md shadow-primary/20 flex items-center justify-center gap-1.5">
                              <Plane className="w-3 h-3" />
                              Réserver
                            </button>
                            <button className="w-full bg-gray-50 dark:bg-white/5 hover:bg-primary/5 dark:hover:bg-primary/10 text-gray-700 dark:text-gray-300 hover:text-primary border border-gray-200 dark:border-white/10 hover:border-primary/30 font-bold text-[11px] uppercase tracking-widest px-4 py-2 rounded-xl transition-all duration-200 active:scale-95">
                              Détails &amp; paiement
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-[#121212] border border-gray-150 dark:border-white/5 rounded-3xl shadow-sm">
              <Sparkles className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 dark:text-white">Aucune offre ne correspond à vos filtres</h4>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 max-w-xs mx-auto">Essayez de modifier votre requête d'IA ou réinitialisez les filtres.</p>
              <button
                onClick={() => setFilteredFlights(allFlightsData[sortingOption] || [])}
                className="mt-4 px-5 py-2.5 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-md shadow-primary/20 transition hover:bg-primary-dark active:scale-95"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
