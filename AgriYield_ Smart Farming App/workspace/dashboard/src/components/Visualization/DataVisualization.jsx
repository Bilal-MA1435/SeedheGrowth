import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

const DataVisualization = ({ user }) => {
  const [weatherTrends, setWeatherTrends] = useState([]);
  const [cropDistribution, setCropDistribution] = useState([]);
  const [yieldData, setYieldData] = useState([]);
  const [farmMetrics, setFarmMetrics] = useState([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState('month');

  useEffect(() => {
    // Generate mock data for visualizations
    const generateData = () => {
      // Weather trends data
      const weatherData = Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        temperature: Math.round(Math.random() * 15 + 20),
        rainfall: Math.round(Math.random() * 10),
        humidity: Math.round(Math.random() * 30 + 50),
        windSpeed: Math.round(Math.random() * 15 + 5)
      }));

      // Crop distribution
      const crops = user.primaryCrops || ['Corn', 'Wheat', 'Soybeans'];
      const cropData = crops.map(crop => ({
        name: crop,
        area: Math.round(Math.random() * 20 + 10),
        yield: Math.round(Math.random() * 30 + 70),
        revenue: Math.round(Math.random() * 5000 + 10000)
      }));

      // Yield comparison over months
      const yieldComparison = [
        { month: 'Jan', actual: 85, predicted: 80, target: 90 },
        { month: 'Feb', actual: 88, predicted: 85, target: 90 },
        { month: 'Mar', actual: 92, predicted: 90, target: 95 },
        { month: 'Apr', actual: 87, predicted: 88, target: 90 },
        { month: 'May', actual: 94, predicted: 92, target: 95 },
        { month: 'Jun', actual: 89, predicted: 87, target: 90 }
      ];

      // Farm performance metrics
      const metrics = [
        { metric: 'Soil Health', value: 85, fullMark: 100 },
        { metric: 'Water Efficiency', value: 78, fullMark: 100 },
        { metric: 'Crop Diversity', value: 92, fullMark: 100 },
        { metric: 'Sustainability', value: 88, fullMark: 100 },
        { metric: 'Profitability', value: 76, fullMark: 100 },
        { metric: 'Risk Management', value: 82, fullMark: 100 }
      ];

      setWeatherTrends(weatherData);
      setCropDistribution(cropData);
      setYieldData(yieldComparison);
      setFarmMetrics(metrics);
    };

    generateData();
  }, [user]);

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">📊 Farm Analytics Dashboard</h2>
          <select 
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green-600">85%</div>
            <div className="text-sm text-gray-600">Avg Soil Health</div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">$24.5K</div>
            <div className="text-sm text-gray-600">Monthly Revenue</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">92%</div>
            <div className="text-sm text-gray-600">Yield Efficiency</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">78%</div>
            <div className="text-sm text-gray-600">Water Usage</div>
          </div>
        </div>
      </div>

      {/* Weather Trends */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Weather Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weatherTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="temperature" stroke="#EF4444" name="Temperature (°C)" />
            <Line type="monotone" dataKey="rainfall" stroke="#3B82F6" name="Rainfall (mm)" />
            <Line type="monotone" dataKey="humidity" stroke="#10B981" name="Humidity (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Crop Distribution and Yield */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Crop Area Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={cropDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="area"
                label={({ name, value }) => `${name}: ${value} acres`}
              >
                {cropDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Crop Yield Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={cropDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="yield" fill="#10B981" name="Yield %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Yield Comparison */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Yield Performance vs Targets</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={yieldData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="target" stackId="1" stroke="#EF4444" fill="#FEE2E2" name="Target %" />
            <Area type="monotone" dataKey="predicted" stackId="2" stroke="#F59E0B" fill="#FEF3C7" name="Predicted %" />
            <Area type="monotone" dataKey="actual" stackId="3" stroke="#10B981" fill="#D1FAE5" name="Actual %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Farm Performance Radar */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Farm Performance Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={farmMetrics}>
            <PolarGrid />
            <PolarAngleAxis dataKey="metric" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar name="Performance" dataKey="value" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue Analysis */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Revenue by Crop</h3>
        <div className="space-y-4">
          {cropDistribution.map((crop, index) => (
            <div key={crop.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="font-medium text-gray-800">{crop.name}</span>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-600">${crop.revenue.toLocaleString()}</div>
                <div className="text-sm text-gray-500">{crop.area} acres</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">🧠 AI Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-semibold text-green-600 mb-2">💡 Optimization Opportunities</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Increase corn planting by 15% for higher ROI</li>
              <li>• Implement precision irrigation to save 20% water</li>
              <li>• Consider crop rotation for soil health</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-semibold text-blue-600 mb-2">⚠️ Risk Alerts</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Weather patterns suggest drought risk in Q3</li>
              <li>• Market volatility expected for soybeans</li>
              <li>• Soil pH levels need monitoring</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataVisualization;