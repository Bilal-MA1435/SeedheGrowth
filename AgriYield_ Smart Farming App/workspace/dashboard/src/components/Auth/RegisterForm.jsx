import React, { useState } from 'react';

const RegisterForm = ({ onRegister, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    farmName: '',
    location: '',
    farmSize: '',
    primaryCrops: []
  });
  const [selectedCrops, setSelectedCrops] = useState([]);

  const cropOptions = [
    'Corn', 'Wheat', 'Soybeans', 'Rice', 'Cotton', 'Tomatoes', 
    'Potatoes', 'Carrots', 'Lettuce', 'Apples', 'Oranges', 'Grapes'
  ];

  const handleCropToggle = (crop) => {
    setSelectedCrops(prev => 
      prev.includes(crop) 
        ? prev.filter(c => c !== crop)
        : [...prev, crop]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const userData = {
      ...formData,
      primaryCrops: selectedCrops,
      id: Date.now().toString(),
      coordinates: { lat: 40.7128, lon: -74.0060 } // Default to NYC, would use GPS in real app
    };
    
    onRegister(userData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-96 overflow-y-auto">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <input
          type="text"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Farm Name
        </label>
        <input
          type="text"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          value={formData.farmName}
          onChange={(e) => setFormData({...formData, farmName: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Farm Location
        </label>
        <input
          type="text"
          required
          placeholder="City, State/Country"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          value={formData.location}
          onChange={(e) => setFormData({...formData, location: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Farm Size
        </label>
        <input
          type="text"
          required
          placeholder="e.g., 25 acres, 10 hectares"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          value={formData.farmSize}
          onChange={(e) => setFormData({...formData, farmSize: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Primary Crops (select all that apply)
        </label>
        <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
          {cropOptions.map(crop => (
            <label key={crop} className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={selectedCrops.includes(crop)}
                onChange={() => handleCropToggle(crop)}
                className="text-green-600 focus:ring-green-500"
              />
              <span>{crop}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
      >
        Create Account
      </button>

      <div className="text-center">
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-green-600 hover:text-green-700 text-sm"
        >
          Already have an account? Login here
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;