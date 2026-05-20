import React from 'react';
import { Lightbulb, Shirt, Car, Home } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherTipsProps {
  data: WeatherData;
}

const WeatherTips: React.FC<WeatherTipsProps> = ({ data }) => {
  const { current } = data;

  const generateTips = () => {
    const tips = [];
    const temp = current.temperature;
    const condition = current.condition.toLowerCase();

    // Temperature-based tips
    if (temp > 80) {
      tips.push({
        icon: Shirt,
        category: 'Clothing',
        tip: 'Wear light, breathable clothing and stay hydrated',
        color: 'text-orange-400'
      });
      tips.push({
        icon: Home,
        category: 'Home',
        tip: 'Use fans or air conditioning to stay cool',
        color: 'text-blue-400'
      });
    } else if (temp < 40) {
      tips.push({
        icon: Shirt,
        category: 'Clothing',
        tip: 'Layer up with warm clothing and wear a hat',
        color: 'text-blue-400'
      });
      tips.push({
        icon: Home,
        category: 'Home',
        tip: 'Check heating systems and seal drafts',
        color: 'text-orange-400'
      });
    }

    // Condition-based tips
    if (condition.includes('rain')) {
      tips.push({
        icon: Car,
        category: 'Travel',
        tip: 'Carry an umbrella and drive with extra caution',
        color: 'text-green-400'
      });
    }

    if (current.humidity > 70) {
      tips.push({
        icon: Home,
        category: 'Comfort',
        tip: 'Use a dehumidifier to reduce indoor moisture',
        color: 'text-purple-400'
      });
    }

    if (current.uvIndex > 6) {
      tips.push({
        icon: Shirt,
        category: 'Protection',
        tip: 'Apply sunscreen and wear UV-protective clothing',
        color: 'text-yellow-400'
      });
    }

    return tips;
  };

  const tips = generateTips();

  if (tips.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="text-yellow-400 w-6 h-6" />
          <h3 className="text-2xl font-semibold text-white">Weather Tips & Recommendations</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tips.map((tip, index) => {
            const IconComponent = tip.icon;
            return (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start space-x-3">
                  <IconComponent className={`w-6 h-6 flex-shrink-0 mt-1 ${tip.color}`} />
                  <div>
                    <h4 className="text-white font-medium mb-1">{tip.category}</h4>
                    <p className="text-white/80 text-sm leading-relaxed">{tip.tip}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeatherTips;