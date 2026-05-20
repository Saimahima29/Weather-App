import React from 'react';
import { Thermometer, Droplets, Wind, Eye, Gauge, Sun } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface CurrentWeatherProps {
  data: WeatherData;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data }) => {
  const { current } = data;

  const weatherMetrics = [
    {
      icon: Thermometer,
      label: 'Feels like',
      value: `${Math.round(current.feelsLike)}°`,
      color: 'text-orange-400'
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${current.humidity}%`,
      color: 'text-blue-400'
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${current.windSpeed} mph`,
      color: 'text-green-400'
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${current.visibility} mi`,
      color: 'text-purple-400'
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${current.pressure} hPa`,
      color: 'text-red-400'
    },
    {
      icon: Sun,
      label: 'UV Index',
      value: current.uvIndex.toString(),
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Main Weather Card */}
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
        <div className="text-center">
          <div className="text-8xl mb-4">{current.icon}</div>
          <h2 className="text-6xl font-light text-white mb-2">
            {Math.round(current.temperature)}°
          </h2>
          <p className="text-2xl text-white/90 mb-2">{current.condition}</p>
          <p className="text-lg text-white/70">
            H:{Math.round(current.high)}° L:{Math.round(current.low)}°
          </p>
        </div>
      </div>

      {/* Weather Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {weatherMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <div 
              key={index}
              className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <IconComponent className={`w-8 h-8 mx-auto mb-3 ${metric.color}`} />
              <p className="text-white/70 text-sm mb-1">{metric.label}</p>
              <p className="text-white text-xl font-semibold">{metric.value}</p>
            </div>
          );
        })}
      </div>

      {/* Hourly Forecast */}
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
        <h3 className="text-xl font-semibold text-white mb-6">Hourly Forecast</h3>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {current.hourlyForecast.map((hour, index) => (
            <div 
              key={index}
              className="flex-shrink-0 text-center bg-white/10 rounded-2xl p-4 min-w-[100px] hover:bg-white/20 transition-colors"
            >
              <p className="text-white/70 text-sm mb-2">{hour.time}</p>
              <div className="text-3xl mb-2">{hour.icon}</div>
              <p className="text-white font-semibold">{Math.round(hour.temp)}°</p>
              <p className="text-white/60 text-xs mt-1">{hour.precipitation}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;