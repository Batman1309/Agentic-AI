import React from 'react';
import { Department } from '../types';
import { Users, DollarSign, TrendingUp, Clock } from 'lucide-react';

interface DepartmentCardProps {
  department: Department;
  recommendedBudget?: number;
  recommendedStaff?: number;
}

export const DepartmentCard: React.FC<DepartmentCardProps> = ({
  department,
  recommendedBudget,
  recommendedStaff
}) => {
  const budgetChange = recommendedBudget ? 
    ((recommendedBudget - department.currentBudget) / department.currentBudget * 100) : 0;
  
  const staffChange = recommendedStaff ? 
    recommendedStaff - department.staffCount : 0;

  const priorityColors = {
    High: 'bg-red-100 text-red-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-green-100 text-green-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{department.name}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[department.priority]}`}>
          {department.priority} Priority
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <DollarSign className="w-4 h-4 text-green-600" />
          <div>
            <p className="text-sm text-gray-600">Current Budget</p>
            <p className="font-semibold">${department.currentBudget.toLocaleString()}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Users className="w-4 h-4 text-blue-600" />
          <div>
            <p className="text-sm text-gray-600">Staff</p>
            <p className="font-semibold">{department.staffCount} people</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-gray-600">Efficiency</span>
          <span className="text-sm font-medium">{department.efficiency}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full" 
            style={{ width: `${department.efficiency}%` }}
          ></div>
        </div>
      </div>

      {recommendedBudget && (
        <div className="border-t pt-4">
          <h4 className="font-medium text-gray-800 mb-2">AI Recommendations</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Recommended Budget:</span>
              <div className="text-right">
                <span className="font-semibold">${recommendedBudget.toLocaleString()}</span>
                <span className={`ml-2 text-xs ${budgetChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {budgetChange >= 0 ? '+' : ''}{budgetChange.toFixed(1)}%
                </span>
              </div>
            </div>
            
            {recommendedStaff && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Recommended Staff:</span>
                <div className="text-right">
                  <span className="font-semibold">{recommendedStaff} people</span>
                  <span className={`ml-2 text-xs ${staffChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {staffChange >= 0 ? '+' : ''}{staffChange}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-4">
        <h4 className="font-medium text-gray-800 mb-2">Active Projects</h4>
        <div className="space-y-1">
          {department.projects.slice(0, 2).map(project => (
            <div key={project.id} className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{project.name}</span>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-3 h-3 text-green-500" />
                <span className="text-green-600">{project.expectedROI}x ROI</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
