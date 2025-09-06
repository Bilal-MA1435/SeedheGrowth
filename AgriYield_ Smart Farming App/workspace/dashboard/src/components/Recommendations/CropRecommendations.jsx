import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const CropRecommendations = ({ user, detailed = false }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [seasonalData, setSeasonalData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate AI recommendation engine
    const generateRecommendations = () => {
      setTimeout(() => {
        const allCrops = [
          { name: 'Corn', suitability: 92, reason: 'Optimal temperature and soil conditions', season: 'Spring', waterNeeds: 'Medium', profitability: 'High' },
          { name: 'Soybeans', suitability: 88, reason: 'Good rainfall patterns expected', season: 'Spring', waterNeeds: 'Low', profitability: 'High' },
          { name: 'Wheat', suitability: 85, reason: 'Cool weather favorable for growth', season: 'Fall', waterNeeds: 'Medium', profitability: 'Medium' },
          { name: 'Tomatoes', suitability: 78, reason: 'Warm season approaching', season: 'Summer', waterNeeds: 'High', profitability: 'High' },
          { name: 'Lettuce', suitability: 82, reason: 'Cool temperatures ideal', season: 'Spring', waterNeeds: 'Medium', profitability: 'Medium' },
          { name: 'Carrots', suitability: 75, reason: 'Good soil drainage conditions', season: 'Fall', waterNeeds: 'Low', profitability: 'Medium' }
        ];

        // Filter based on user's existing crops and add some variety
        const userCrops = user.primaryCrops || [];
        const recommended = allCrops
          .filter(crop => userCrops.includes(crop.name) || Math.random() > 0.3)
          .sort((a, b) => b.suitability - a.suitability)
          .slice(0, 5);

        const seasonal = [
          { season: 'Spring', crops: 3, yield: 85 },
          { season: 'Summer', crops: 2, yield: 92 },
          { season: 'Fall', crops: 4, yield: 78 },
          { season: 'Winter', crops: 1, yield: 65 }
        ];

        setRecommendations(recommended);
        setSeasonalData(seasonal);
        setLoading(false);
      }, 1200);
    };

    generateRecommendations();
  }, [user]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

  const getSuitabilityColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-50';
    if (score >= 75) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getCropIcon = (cropName) => {
    const icons = {
      'Corn': '🌽',
      'Soybeans': '🫘',
      'Wheat': '🌾',
      'Tomatoes': '🍅',
      'Lettuce': '🥬',
      'Carrots': '🥕',
      'Rice': '🍚',
      'Cotton': '🌿',
      'Potatoes': '🥔'
    };
    return icons[cropName] || '🌱';
  };

  const pieData = recommendations.map((crop, index) => ({
    name: crop.name,
    value: crop.suitability,
    color: COLORS[index % COLORS.length]
  }));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Crop Recommendations</h2>
        <span className="text-sm text-gray-500">AI-Powered Suggestions</span>
      </div>

      {/* Top Recommendations */}
      <div className="space-y-3 mb-6">
        {recommendations.slice(0, detailed ? 5 : 3).map((crop, index) => (
          <div key={crop.name} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{getCropIcon(crop.name)}</span>
                <div>
                  <h3 className="font-semibold text-gray-800">{crop.name}</h3>
                  <p className="text-sm text-gray-600">{crop.season} Season</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSuitabilityColor(crop.suitability)}`}>
                {crop.suitability}% Match
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{crop.reason}</p>
            
            <div className="flex justify-between text-xs text-gray-500">
              <span>💧 Water: {crop.waterNeeds}</span>
              <span>💰 Profit: {crop.profitability}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Charts */}
      {detailed && (
        <div className="space-y-6">
          {/* Suitability Distribution */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Crop Suitability Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Seasonal Yield Potential */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Seasonal Yield Potential</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={seasonalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="season" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="yield" fill="#10B981" name="Expected Yield %" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Climate Risk Assessment */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-700 mb-3">Climate Risk Assessment</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">Drought Risk:</span>
                <span className="text-sm font-medium text-yellow-600">Medium</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Flood Risk:</span>
                <span className="text-sm font-medium text-green-600">Low</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Pest Pressure:</span>
                <span className="text-sm font-medium text-yellow-600">Medium</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Market Volatility:</span>
                <span className="text-sm font-medium text-red-600">High</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Action Buttons */}
      <div className="mt-6 flex space-x-3">
        <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors text-sm">
          Save Recommendations
        </button>
        <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm">
          Get More Details
        </button>
      </div>
    </div>
  );
};

export default CropRecommendations;