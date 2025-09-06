import React, { useState } from 'react';
import WeatherWidget from '../Weather/WeatherWidget';
import CropRecommendations from '../Recommendations/CropRecommendations';
import ImageAnalysis from '../Analysis/ImageAnalysis';
import DataVisualization from '../Visualization/DataVisualization';

const FarmerDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '🏠' },
    { id: 'weather', name: 'Weather', icon: '🌤️' },
    { id: 'recommendations', name: 'Crops', icon: '🌾' },
    { id: 'analysis', name: 'Analysis', icon: '📊' },
    { id: 'health', name: 'Health', icon: '🔬' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-600 text-white p-4 shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">🌱 AgriYield</h1>
            <p className="text-green-100 text-sm">{user.farmName}</p>
          </div>
          <button
            onClick={onLogout}
            className="bg-green-700 hover:bg-green-800 px-3 py-1 rounded text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200 px-4">
        <div className="flex space-x-1 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-b-2 border-green-500 text-green-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="p-4">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Welcome back, {user.name}!</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Farm Details</h3>
                  <p className="text-sm text-gray-600">📍 {user.location}</p>
                  <p className="text-sm text-gray-600">📏 {user.farmSize}</p>
                  <p className="text-sm text-gray-600">🌾 {user.primaryCrops.join(', ')}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Quick Stats</h3>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Soil Health:</span>
                      <span className="text-sm font-medium text-green-600">85%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Weather Alert:</span>
                      <span className="text-sm font-medium text-blue-600">Clear</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">New Recommendations:</span>
                      <span className="text-sm font-medium text-orange-600">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <WeatherWidget user={user} />
            <CropRecommendations user={user} />
          </div>
        )}

        {activeTab === 'weather' && <WeatherWidget user={user} detailed={true} />}
        {activeTab === 'recommendations' && <CropRecommendations user={user} detailed={true} />}
        {activeTab === 'analysis' && <DataVisualization user={user} />}
        {activeTab === 'health' && <ImageAnalysis user={user} />}
      </main>
    </div>
  );
};

export default FarmerDashboard;