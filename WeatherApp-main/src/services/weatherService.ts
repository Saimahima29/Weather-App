import { WeatherData, Location } from '../types/weather';

// Mock weather data service
export const fetchWeatherData = async (location: Location): Promise<WeatherData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Generate mock weather data
  const conditions = ['Clear', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Heavy Rain', 'Snow', 'Thunderstorm'];
  const icons = ['☀️', '⛅', '☁️', '🌦️', '🌧️', '❄️', '⛈️'];
  
  const randomCondition = Math.floor(Math.random() * conditions.length);
  const baseTemp = Math.random() * 60 + 20; // 20-80°F

  // Generate hourly forecast
  const hourlyForecast = Array.from({ length: 12 }, (_, i) => {
    const hour = new Date();
    hour.setHours(hour.getHours() + i);
    return {
      time: hour.toLocaleTimeString([], { hour: 'numeric' }),
      temp: baseTemp + (Math.random() - 0.5) * 10,
      icon: icons[Math.floor(Math.random() * icons.length)],
      precipitation: Math.floor(Math.random() * 100)
    };
  });

  // Generate daily forecast
  const daily = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const dayTemp = baseTemp + (Math.random() - 0.5) * 20;
    
    return {
      day: date.toLocaleDateString([], { weekday: 'long' }),
      date: date.toLocaleDateString([], { month: 'short', day: 'numeric' }),
      high: dayTemp + Math.random() * 10,
      low: dayTemp - Math.random() * 10,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      description: 'Partly cloudy with light winds',
      icon: icons[Math.floor(Math.random() * icons.length)],
      precipitation: Math.floor(Math.random() * 100),
      humidity: Math.floor(Math.random() * 40 + 30),
      windSpeed: Math.floor(Math.random() * 20 + 5)
    };
  });

  // Generate alerts (sometimes)
  const alerts = Math.random() > 0.7 ? [
    {
      title: 'High Wind Warning',
      description: 'Strong winds expected with gusts up to 45 mph. Secure outdoor objects and avoid driving high-profile vehicles.',
      severity: 'moderate' as const,
      type: 'wind',
      start: new Date().toLocaleDateString(),
      end: new Date(Date.now() + 86400000).toLocaleDateString()
    }
  ] : [];

  return {
    current: {
      temperature: baseTemp,
      feelsLike: baseTemp + (Math.random() - 0.5) * 5,
      condition: conditions[randomCondition],
      icon: icons[randomCondition],
      humidity: Math.floor(Math.random() * 40 + 30),
      windSpeed: Math.floor(Math.random() * 20 + 5),
      visibility: Math.floor(Math.random() * 5 + 5),
      pressure: Math.floor(Math.random() * 100 + 950),
      uvIndex: Math.floor(Math.random() * 11),
      high: baseTemp + 5,
      low: baseTemp - 5,
      hourlyForecast
    },
    forecast: {
      daily
    },
    alerts
  };
};