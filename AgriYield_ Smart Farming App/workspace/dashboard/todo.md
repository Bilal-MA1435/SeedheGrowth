# AgriYield - Climate-Adaptive Crop Recommendation App

## MVP Implementation Plan

### Core Files to Create/Modify:
1. **index.html** - Update title to "AgriYield - Smart Farming Assistant"
2. **src/App.jsx** - Main app with authentication routing
3. **src/components/Auth/LoginForm.jsx** - User login interface
4. **src/components/Auth/RegisterForm.jsx** - User registration with farm profile
5. **src/components/Dashboard/FarmerDashboard.jsx** - Main farmer dashboard
6. **src/components/Weather/WeatherWidget.jsx** - Real-time weather display
7. **src/components/Recommendations/CropRecommendations.jsx** - AI-driven crop suggestions
8. **src/components/Analysis/ImageAnalysis.jsx** - Soil/crop image upload and analysis

### Key Features Implementation:
- **User Authentication**: Login/Register with farm profile (location, size, crop types)
- **Weather Integration**: Mock weather API with realistic data for farm location
- **Crop Recommendations**: Smart algorithm based on weather, soil, and season
- **Image Analysis**: Upload interface with simulated computer vision results
- **Data Visualization**: Charts showing weather trends, crop distribution, health scores
- **Mobile-First Design**: Responsive layout optimized for mobile farmers

### Data Structure:
- User profiles with farm details
- Weather data (current + historical)
- Crop recommendation engine
- Soil/crop health analysis results
- Mock database using localStorage

### Technology Stack:
- React + Vite
- Tailwind CSS for responsive design
- Recharts for data visualization
- Mock APIs for weather and analysis
- LocalStorage for user data persistence