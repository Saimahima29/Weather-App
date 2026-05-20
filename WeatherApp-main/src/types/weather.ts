export interface Location {
  name: string;
  lat: number;
  lon: number;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  icon: string;
  precipitation: number;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
  uvIndex: number;
  high: number;
  low: number;
  hourlyForecast: HourlyForecast[];
}

export interface DailyForecast {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  description: string;
  icon: string;
  precipitation: number;
  humidity: number;
  windSpeed: number;
}

export interface WeatherAlert {
  title: string;
  description: string;
  severity: 'minor' | 'moderate' | 'severe';
  type: string;
  start: string;
  end: string;
}

export interface WeatherData {
  current: CurrentWeather;
  forecast: {
    daily: DailyForecast[];
  };
  alerts: WeatherAlert[];
}