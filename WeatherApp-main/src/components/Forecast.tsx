import React from 'react';
import { Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface ForecastProps {
  data: WeatherData;
}

const Forecast: React.FC<ForecastProps> = ({ data }) => {
  const { forecast } = data;

  return (
    <div className="space-y-6">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center space-x-3 mb-6">
          <Calendar className="text-white w-6 h-6" />
          <h3 className="text-2xl font-semibold text-white">7-Day Forecast</h3>
        </div>
        
        <div className="space-y-4">
          {forecast.daily.map((day, index) => (
            <div 
              key={index}
              className="flex items-center justify-between p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className="w-20 text-left">
                  <p className="text-white font-medium">
                    {index === 0 ? 'Today' : day.day}
                  </p>
                  <p className="text-white/60 text-sm">{day.date}</p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="text-4xl">{day.icon}</div>
                  <div>
                    <p className="text-white font-medium">{day.condition}</p>
                    <p className="text-white/70 text-sm">{day.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-white/60 text-xs">PRECIPITATION</p>
                  <p className="text-white font-medium">{day.precipitation}%</p>
                </div>
                
                <div className="text-center">
                  <p className="text-white/60 text-xs">HUMIDITY</p>
                  <p className="text-white font-medium">{day.humidity}%</p>
                </div>
                
                <div className="text-center">
                  <p className="text-white/60 text-xs">WIND</p>
                  <p className="text-white font-medium">{day.windSpeed} mph</p>
                </div>
                
                <div className="flex items-center space-x-2 min-w-[80px]">
                  <div className="flex items-center text-white">
                    <TrendingUp className="w-4 h-4 text-orange-400 mr-1" />
                    <span className="font-semibold">{Math.round(day.high)}°</span>
                  </div>
                  <div className="flex items-center text-white/70">
                    <TrendingDown className="w-4 h-4 text-blue-400 mr-1" />
                    <span>{Math.round(day.low)}°</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forecast;