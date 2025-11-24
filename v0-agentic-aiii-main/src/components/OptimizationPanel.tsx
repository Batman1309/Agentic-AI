import React, { useState } from 'react';
import { OptimizationResult } from '../types';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, DollarSign } from 'lucide-react';

interface OptimizationPanelProps {
  result: OptimizationResult | null;
  onOptimize: (budget: number) => void;
  isLoading: boolean;
}

export const OptimizationPanel: React.FC<OptimizationPanelProps> = ({
  result,
  onOptimize,
  isLoading
}) => {
  const [totalBudget, setTotalBudget] = useState(1000000);

  const handleOptimize = () => {
    onOptimize(totalBudget);
  };

  const riskColors = {
    Low: 'text-green-600 bg-green-100',
    Medium: 'text-yellow-600 bg-yellow-100',
    High: 'text-red-600 bg-red-100'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Brain className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-800">AI Resource Optimizer</h2>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Total Available Budget
        </label>
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="number"
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter total budget"
              />
            </div>
          </div>
          <button
            onClick={handleOptimize}
            disabled={isLoading}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Optimizing...' : 'Optimize Resources'}
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-800">Projected ROI</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">{result.projectedROI.toFixed(2)}x</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-800">Total Budget</span>
              </div>
              <p className="text-2xl font-bold text-green-600">${result.totalBudget.toLocaleString()}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-800">Risk Level</span>
              </div>
              <span className={`inline-flex px-2 py-1 rounded-full text-sm font-medium ${riskColors[result.riskLevel]}`}>
                {result.riskLevel}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">AI Recommendations</h3>
            <div className="space-y-2">
              {result.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">{recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Allocation Details</h3>
            <div className="space-y-3">
              {result.allocations.map((allocation, index) => (
                <div key={index} className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-800">Department {allocation.departmentId}</span>
                    <span className="text-sm text-gray-600">
                      Confidence: {allocation.confidence.toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{allocation.reasoning}</p>
                  <div className="flex justify-between text-sm">
                    <span>Budget: ${allocation.recommendedBudget.toLocaleString()}</span>
                    <span>Staff: {allocation.recommendedStaff} people</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
