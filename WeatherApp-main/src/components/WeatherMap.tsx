import React, { useState } from 'react';
import { Map, Layers, Satellite, Cloud, Zap } from 'lucide-react';
import { Location } from '../types/weather';

interface WeatherMapProps {
  location: Location;
}

const WeatherMap: React.FC<WeatherMapProps> = ({ location }) => {
  const [activeLayer, setActiveLayer] = useState('precipitation');

  const layers = [
    { id: 'precipitation', label: 'Precipitation', icon: Cloud, color: 'bg-blue-500' },
    { id: 'temperature', label: 'Temperature', icon: Satellite, color: 'bg-orange-500' },
    { id: 'wind', label: 'Wind', icon: Map, color: 'bg-green-500' },
    { id: 'lightning', label: 'Lightning', icon: Zap, color: 'bg-purple-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Layer Controls */}
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center space-x-3 mb-6">
          <Layers className="text-white w-6 h-6" />
          <h3 className="text-2xl font-semibold text-white">Weather Layers</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {layers.map((layer) => {
            const IconComponent = layer.icon;
            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`p-4 rounded-2xl transition-all duration-300 ${
                  activeLayer === layer.id
                    ? 'bg-white text-gray-800 shadow-lg scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <IconComponent className="w-6 h-6 mx-auto mb-2" />
                <p className="font-medium text-sm">{layer.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Map */}
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
        <div className="relative bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 rounded-2xl h-96 flex items-center justify-center overflow-hidden">
          {/* Map Placeholder with Location Marker */}
          <div className="absolute inset-0 bg-black/20"></div>
          
          {/* Location Marker */}
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg mb-4 mx-auto animate-pulse">
              <Map className="text-white w-8 h-8" />
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <h4 className="font-semibold text-gray-800 text-lg">{location.name}</h4>
              <p className="text-gray-600 text-sm">
                {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
              </p>
              <p className="text-blue-600 font-medium mt-2 capitalize">
                {activeLayer} Layer Active
              </p>
            </div>
          </div>

          {/* Animated Weather Overlay */}
          <div className="absolute inset-0 opacity-30">
            {activeLayer === 'precipitation' && (
              <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-pulse"></div>
            )}
            {activeLayer === 'temperature' && (
              <div className="w-full h-full bg-gradient-to-r from-blue-400/30 via-red-400/50 to-yellow-400/30"></div>
            )}
            {activeLayer === 'wind' && (
              <div className="w-full h-full">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-8 bg-white/60 animate-pulse"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      transform: `rotate(${Math.random() * 360}deg)`
                    }}
                  ></div>
                ))}
              </div>
            )}
            {activeLayer === 'lightning' && (
              <div className="w-full h-full">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-0.5 h-16 bg-yellow-300 animate-pulse opacity-80"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      transform: 'rotate(45deg)'
                    }}
                  ></div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-white/70 text-sm">
            Interactive weather map showing {activeLayer} data for {location.name}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherMap;