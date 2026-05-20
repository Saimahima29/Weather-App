import React, { useState } from 'react';
import { Search, MapPin, Star, Navigation } from 'lucide-react';
import { Location } from '../types/weather';

interface LocationSearchProps {
  currentLocation: Location;
  onLocationChange: (location: Location) => void;
}

const LocationSearch: React.FC<LocationSearchProps> = ({ 
  currentLocation, 
  onLocationChange 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<Location[]>([
    { name: 'Los Angeles', lat: 34.0522, lon: -118.2437 },
    { name: 'London', lat: 51.5074, lon: -0.1278 },
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503 }
  ]);

  const popularLocations = [
    { name: 'New York', lat: 40.7128, lon: -74.0060 },
    { name: 'Paris', lat: 48.8566, lon: 2.3522 },
    { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
    { name: 'Dubai', lat: 25.2048, lon: 55.2708 },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Simulate search result
      const mockLocation: Location = {
        name: searchTerm,
        lat: Math.random() * 180 - 90,
        lon: Math.random() * 360 - 180
      };
      onLocationChange(mockLocation);
      setSearchTerm('');
    }
  };

  const handleLocationSelect = (location: Location) => {
    onLocationChange(location);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location: Location = {
            name: 'Current Location',
            lat: position.coords.latitude,
            lon: position.coords.longitude
          };
          onLocationChange(location);
        },
        (error) => {
          console.error('Error getting current location:', error);
        }
      );
    }
  };

  const addToFavorites = (location: Location) => {
    if (!favorites.some(fav => fav.name === location.name)) {
      setFavorites([...favorites, location]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Current Location Display */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <MapPin className="text-white w-5 h-5" />
          <h1 className="text-3xl font-light text-white">{currentLocation.name}</h1>
          <button
            onClick={() => addToFavorites(currentLocation)}
            className="text-white/70 hover:text-yellow-400 transition-colors"
          >
            <Star className="w-5 h-5" />
          </button>
        </div>
        <p className="text-white/60 text-sm">
          {currentLocation.lat.toFixed(2)}, {currentLocation.lon.toFixed(2)}
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for a city or location..."
            className="w-full bg-white/20 backdrop-blur-md text-white placeholder-white/60 rounded-2xl py-4 px-6 pr-14 border-2 border-white/30 focus:border-white/60 focus:outline-none transition-all duration-300"
          />
          <button
            type="submit"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Quick Actions */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={getCurrentLocation}
          className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-white hover:bg-white/30 transition-colors"
        >
          <Navigation className="w-4 h-4" />
          <span className="text-sm">Use My Location</span>
        </button>
      </div>

      {/* Favorites and Popular Locations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Favorites */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
          <h3 className="text-white font-medium mb-3 flex items-center">
            <Star className="w-4 h-4 mr-2 text-yellow-400" />
            Favorites
          </h3>
          <div className="space-y-2">
            {favorites.map((location, index) => (
              <button
                key={index}
                onClick={() => handleLocationSelect(location)}
                className="w-full text-left text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-colors text-sm"
              >
                {location.name}
              </button>
            ))}
          </div>
        </div>

        {/* Popular Locations */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
          <h3 className="text-white font-medium mb-3 flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-blue-400" />
            Popular
          </h3>
          <div className="space-y-2">
            {popularLocations.map((location, index) => (
              <button
                key={index}
                onClick={() => handleLocationSelect(location)}
                className="w-full text-left text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-colors text-sm"
              >
                {location.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationSearch;