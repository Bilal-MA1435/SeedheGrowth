import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const WeatherWidget = ({ user, detailed = false }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate weather API call
    const fetchWeatherData = () => {
      setTimeout(() => {
        const currentWeather = {
          temperature: Math.round(Math.random() * 20 + 15), // 15-35°C
          humidity: Math.round(Math.random() * 40 + 40), // 40-80%
          windSpeed: Math.round(Math.random() * 15 + 5), // 5-20 km/h
          rainfall: Math.round(Math.random() * 10), // 0-10mm
          condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain'][Math.floor(Math.random() * 4)],
          uvIndex: Math.round(Math.random() * 8 + 2) // 2-10
        };

        const forecastData = Array.from({ length: 7 }, (_, i) => ({
          day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
          temp: Math.round(Math.random() * 15 + 18),
          rainfall: Math.round(Math.random() * 8),
          humidity: Math.round(Math.random() * 30 + 50)
        }));

        setWeatherData(currentWeather);
        setForecast(forecastData);
        setLoading(false);
      }, 1000);
    };

    fetchWeatherData();
  }, [user]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  const getWeatherIcon = (condition) => {
    const icons = {
      'Sunny': '☀️',
      'Partly Cloudy': '⛅',
      'Cloudy': '☁️',
      'Light Rain': '🌦️'
    };
    return icons[condition] || '🌤️';
  };

  const getAlerts = () => {
    const alerts = [];
    if (weatherData.temperature > 30) {
      alerts.push({ type: 'warning', message: 'High temperature alert - ensure adequate irrigation' });
    }
    if (weatherData.rainfall > 7) {
      alerts.push({ type: 'info', message: 'Heavy rain expected - check drainage systems' });
    }
    if (weatherData.humidity < 45) {
      alerts.push({ type: 'warning', message: 'Low humidity - monitor crop stress' });
    }
    return alerts;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Weather Conditions</h2>
        <span className="text-2xl">{getWeatherIcon(weatherData.condition)}</span>
      </div>

      {/* Current Weather */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{weatherData.temperature}°C</div>
          <div className="text-sm text-gray-600">Temperature</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-cyan-600">{weatherData.humidity}%</div>
          <div className="text-sm text-gray-600">Humidity</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-600">{weatherData.windSpeed} km/h</div>
          <div className="text-sm text-gray-600">Wind Speed</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-500">{weatherData.rainfall} mm</div>
          <div className="text-sm text-gray-600">Rainfall</div>
        </div>
      </div>

      {/* Weather Alerts */}
      {getAlerts().length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">Weather Alerts</h3>
          {getAlerts().map((alert, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg mb-2 ${
                alert.type === 'warning' 
                  ? 'bg-yellow-50 border border-yellow-200 text-yellow-800'
                  : 'bg-blue-50 border border-blue-200 text-blue-800'
              }`}
            >
              <span className="text-sm">{alert.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* 7-Day Forecast Chart */}
      {detailed && (
        <div>
          <h3 className="font-semibold text-gray-700 mb-4">7-Day Temperature Forecast</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={forecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="temp" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Temperature (°C)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Quick Forecast */}
      {!detailed && (
        <div>
          <h3 className="font-semibold text-gray-700 mb-2">3-Day Forecast</h3>
          <div className="flex space-x-4 overflow-x-auto">
            {forecast.slice(0, 3).map((day, index) => (
              <div key={index} className="flex-shrink-0 text-center p-2 bg-gray-50 rounded">
                <div className="text-sm font-medium">{day.day}</div>
                <div className="text-lg font-bold text-blue-600">{day.temp}°C</div>
                <div className="text-xs text-gray-600">{day.rainfall}mm</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;