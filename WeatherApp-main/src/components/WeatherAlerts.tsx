import React from 'react';
import { AlertTriangle, Cloud, Thermometer, Wind, Zap } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherAlertsProps {
  data: WeatherData;
}

const WeatherAlerts: React.FC<WeatherAlertsProps> = ({ data }) => {
  const { alerts } = data;

  const getAlertIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'storm':
        return Zap;
      case 'heat':
        return Thermometer;
      case 'wind':
        return Wind;
      case 'rain':
        return Cloud;
      default:
        return AlertTriangle;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'severe':
        return 'from-red-500 to-red-700 border-red-400';
      case 'moderate':
        return 'from-orange-500 to-orange-700 border-orange-400';
      case 'minor':
        return 'from-yellow-500 to-yellow-700 border-yellow-400';
      default:
        return 'from-blue-500 to-blue-700 border-blue-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Active Alerts */}
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="text-yellow-400 w-6 h-6" />
          <h3 className="text-2xl font-semibold text-white">Active Weather Alerts</h3>
        </div>

        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-green-400" />
            </div>
            <p className="text-white text-lg">No active weather alerts</p>
            <p className="text-white/70">Weather conditions are normal for your area</p>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert, index) => {
              const IconComponent = getAlertIcon(alert.type);
              const colorClass = getAlertColor(alert.severity);
              
              return (
                <div 
                  key={index}
                  className={`bg-gradient-to-r ${colorClass} border-l-4 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-white font-semibold text-lg">{alert.title}</h4>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          alert.severity === 'severe' ? 'bg-red-900 text-red-100' :
                          alert.severity === 'moderate' ? 'bg-orange-900 text-orange-100' :
                          'bg-yellow-900 text-yellow-100'
                        }`}>
                          {alert.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-white/90 mb-3">{alert.description}</p>
                      <div className="flex items-center space-x-6 text-sm text-white/70">
                        <span>Starts: {alert.start}</span>
                        <span>Ends: {alert.end}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Safety Tips */}
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
        <h3 className="text-xl font-semibold text-white mb-4">Safety Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-2xl p-4">
            <h4 className="text-white font-medium mb-2">Severe Weather</h4>
            <ul className="text-white/70 text-sm space-y-1">
              <li>• Stay indoors when possible</li>
              <li>• Avoid driving in hazardous conditions</li>
              <li>• Keep emergency supplies ready</li>
              <li>• Monitor weather updates regularly</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-2xl p-4">
            <h4 className="text-white font-medium mb-2">Extreme Temperatures</h4>
            <ul className="text-white/70 text-sm space-y-1">
              <li>• Dress appropriately for the weather</li>
              <li>• Stay hydrated in hot conditions</li>
              <li>• Limit outdoor exposure</li>
              <li>• Check on vulnerable individuals</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherAlerts;