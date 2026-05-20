import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, Zap } from 'lucide-react';
import CurrentWeather from './CurrentWeather';
import Forecast from './Forecast';
import WeatherMap from './WeatherMap';
import LocationSearch from './LocationSearch';
import WeatherAlerts from './WeatherAlerts';
import WeatherTips from './WeatherTips';
import { WeatherData, Location } from '../types/weather';
import { fetchWeatherData } from '../services/weatherService';

const WeatherApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [currentLocation, setCurrentLocation] = useState<Location>({
    name: 'New York',
    lat: 40.7128,
    lon: -74.0060
  });
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWeatherData();
  }, [currentLocation]);

  const loadWeatherData = async () => {
    setLoading(true);
    try {
      const data = await fetchWeatherData(currentLocation);
      setWeatherData(data);
    } catch (error) {
      console.error('Error loading weather data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLocationChange = (location: Location) => {
    setCurrentLocation(location);
  };

  const getBackgroundClass = () => {
    if (!weatherData) return 'bg-gradient-to-br from-blue-400 to-blue-600';
    
    const condition = weatherData.current.condition.toLowerCase();
    if (condition.includes('clear') || condition.includes('sunny')) {
      return 'bg-gradient-to-br from-orange-400 to-pink-500';
    } else if (condition.includes('rain')) {
      return 'bg-gradient-to-br from-gray-600 to-blue-700';
    } else if (condition.includes('snow')) {
      return 'bg-gradient-to-br from-gray-300 to-gray-500';
    } else if (condition.includes('storm')) {
      return 'bg-gradient-to-br from-gray-800 to-purple-900';
    }
    return 'bg-gradient-to-br from-blue-400 to-blue-600';
  };

  const tabs = [
    { id: 'current', label: 'Current', icon: Sun },
    { id: 'forecast', label: 'Forecast', icon: Cloud },
    { id: 'map', label: 'Map', icon: CloudRain },
    { id: 'alerts', label: 'Alerts', icon: Zap }
  ];

  return (
    <div className={`min-h-screen transition-all duration-1000 ${getBackgroundClass()}`}>
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <LocationSearch 
            onLocationChange={handleLocationChange}
            currentLocation={currentLocation}
          />
        </div>

        {/* Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-2 shadow-lg">
            <div className="flex space-x-2">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-white text-gray-800 shadow-lg transform scale-105'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <IconComponent size={18} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                <p className="text-white text-lg font-medium">Loading weather data...</p>
              </div>
            </div>
          ) : weatherData ? (
            <>
              {activeTab === 'current' && <CurrentWeather data={weatherData} />}
              {activeTab === 'forecast' && <Forecast data={weatherData} />}
              {activeTab === 'map' && <WeatherMap location={currentLocation} />}
              {activeTab === 'alerts' && <WeatherAlerts data={weatherData} />}
            </>
          ) : (
            <div className="text-center text-white">
              <p className="text-xl">Unable to load weather data</p>
              <button 
                onClick={loadWeatherData}
                className="mt-4 bg-white/20 backdrop-blur-md px-6 py-3 rounded-xl hover:bg-white/30 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Weather Tips */}
        {weatherData && <WeatherTips data={weatherData} />}
      </div>
    </div>
  );
};

export default WeatherApp;