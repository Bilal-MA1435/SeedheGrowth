import React, { useState } from 'react';

const ImageAnalysis = ({ user }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisHistory, setAnalysisHistory] = useState([
    {
      id: 1,
      date: '2024-01-15',
      type: 'Soil Analysis',
      healthScore: 85,
      issues: ['Slight nitrogen deficiency'],
      recommendations: ['Apply nitrogen-rich fertilizer', 'Test pH levels']
    },
    {
      id: 2,
      date: '2024-01-10',
      type: 'Crop Health',
      healthScore: 92,
      issues: ['Healthy growth detected'],
      recommendations: ['Continue current care routine', 'Monitor for pests']
    }
  ]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    setAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockResults = [
        {
          type: 'Soil Analysis',
          healthScore: Math.round(Math.random() * 30 + 70),
          issues: ['Nitrogen deficiency detected', 'pH levels slightly acidic'],
          recommendations: [
            'Apply nitrogen-rich fertilizer (20-10-10)',
            'Add lime to increase pH to 6.5-7.0',
            'Improve drainage in affected areas'
          ],
          confidence: 87
        },
        {
          type: 'Crop Health',
          healthScore: Math.round(Math.random() * 25 + 75),
          issues: ['Early blight symptoms on leaves', 'Some pest damage visible'],
          recommendations: [
            'Apply fungicide treatment immediately',
            'Remove affected leaves',
            'Increase air circulation between plants',
            'Monitor for pest activity'
          ],
          confidence: 92
        },
        {
          type: 'Nutrient Analysis',
          healthScore: Math.round(Math.random() * 20 + 80),
          issues: ['Potassium deficiency signs', 'Good overall plant health'],
          recommendations: [
            'Apply potassium sulfate fertilizer',
            'Maintain current watering schedule',
            'Continue monitoring growth'
          ],
          confidence: 89
        }
      ];

      const result = mockResults[Math.floor(Math.random() * mockResults.length)];
      setAnalysisResult(result);
      
      // Add to history
      const newHistoryItem = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        ...result
      };
      setAnalysisHistory(prev => [newHistoryItem, ...prev]);
      
      setAnalyzing(false);
    }, 3000);
  };

  const getHealthScoreColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getHealthScoreText = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 55) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="space-y-6">
      {/* Image Upload Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🔬 Soil & Crop Health Analysis</h2>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          {selectedImage ? (
            <div className="space-y-4">
              <img 
                src={selectedImage} 
                alt="Uploaded" 
                className="max-w-full h-48 object-cover mx-auto rounded-lg"
              />
              <div className="flex space-x-3 justify-center">
                <button
                  onClick={analyzeImage}
                  disabled={analyzing}
                  className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {analyzing ? 'Analyzing...' : 'Analyze Image'}
                </button>
                <label className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700 cursor-pointer transition-colors">
                  Upload New Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          ) : (
            <div>
              <div className="text-6xl mb-4">📷</div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Upload Soil or Crop Image</h3>
              <p className="text-gray-500 mb-4">Take a photo of your soil or crops for AI-powered health analysis</p>
              <label className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 cursor-pointer transition-colors inline-block">
                Choose Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>

        {analyzing && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <div>
                <h4 className="font-medium text-blue-800">Analyzing Image...</h4>
                <p className="text-sm text-blue-600">Our AI is examining your image for health indicators</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Analysis Results */}
      {analysisResult && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Analysis Results</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-700">{analysisResult.type}</h4>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getHealthScoreColor(analysisResult.healthScore)}`}>
                  {analysisResult.healthScore}% - {getHealthScoreText(analysisResult.healthScore)}
                </span>
              </div>
              
              <div className="mb-4">
                <h5 className="font-medium text-gray-700 mb-2">Issues Detected:</h5>
                <ul className="space-y-1">
                  {analysisResult.issues.map((issue, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h5 className="font-medium text-gray-700 mb-2">Recommendations:</h5>
              <ul className="space-y-2">
                {analysisResult.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-gray-600 flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    {rec}
                  </li>
                ))}
              </ul>
              
              <div className="mt-4 text-xs text-gray-500">
                Confidence: {analysisResult.confidence}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analysis History */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Analysis History</h3>
        
        <div className="space-y-4">
          {analysisHistory.map((item) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-800">{item.type}</h4>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getHealthScoreColor(item.healthScore)}`}>
                  {item.healthScore}%
                </span>
              </div>
              
              <div className="text-sm text-gray-600">
                <span className="font-medium">Key Issues:</span> {item.issues.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-green-800 mb-3">📋 Photography Tips</h3>
        <ul className="space-y-2 text-sm text-green-700">
          <li>• Take photos in good natural lighting (avoid shadows)</li>
          <li>• Capture close-up details of affected areas</li>
          <li>• Include surrounding context for better analysis</li>
          <li>• Take multiple angles for comprehensive assessment</li>
          <li>• Ensure images are clear and in focus</li>
        </ul>
      </div>
    </div>
  );
};

export default ImageAnalysis;