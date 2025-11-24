"use client"

import { useState } from "react"
import { DepartmentCard } from "./components/DepartmentCard"
import { OptimizationPanel } from "./components/OptimizationPanel"
import { mockDepartments, generateOptimizationResult } from "./data/mockData"
import type { OptimizationResult } from "./types"
import { Building2, Users, DollarSign, TrendingUp } from "lucide-react"

function App() {
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleOptimize = async (totalBudget: number) => {
    setIsLoading(true)

    // Simulate AI processing time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const result = generateOptimizationResult(mockDepartments, totalBudget)
    setOptimizationResult(result)
    setIsLoading(false)
  }

  const totalCurrentBudget = mockDepartments.reduce((sum, dept) => sum + dept.currentBudget, 0)
  const totalStaff = mockDepartments.reduce((sum, dept) => sum + dept.staffCount, 0)
  const totalProjects = mockDepartments.reduce((sum, dept) => sum + dept.projects.length, 0)
  const avgEfficiency = mockDepartments.reduce((sum, dept) => sum + dept.efficiency, 0) / mockDepartments.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <Building2 className="w-8 h-8 text-purple-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI Resource Optimizer</h1>
              <p className="text-gray-600 mt-1">
                Smart resource allocation using AI-powered analytics and predictive modeling
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Total Current Budget</p>
                <p className="text-2xl font-bold text-gray-900">${totalCurrentBudget.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Total Staff</p>
                <p className="text-2xl font-bold text-gray-900">{totalStaff}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-3">
              <Building2 className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-gray-900">{totalProjects}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <div>
                <p className="text-sm text-gray-600">Avg Efficiency</p>
                <p className="text-2xl font-bold text-gray-900">{avgEfficiency.toFixed(0)}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Departments */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Department Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockDepartments.map((department) => {
                const allocation = optimizationResult?.allocations.find((a) => a.departmentId === department.id)

                return (
                  <DepartmentCard
                    key={department.id}
                    department={department}
                    recommendedBudget={allocation?.recommendedBudget}
                    recommendedStaff={allocation?.recommendedStaff}
                  />
                )
              })}
            </div>
          </div>

          {/* Right Column - Optimization Panel */}
          <div className="lg:col-span-1">
            <OptimizationPanel result={optimizationResult} onOptimize={handleOptimize} isLoading={isLoading} />
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How the AI Optimizer Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Data Analysis</h3>
              <p className="text-sm text-gray-600">
                Analyzes historical performance, current efficiency, and project ROI across all departments
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">AI Optimization</h3>
              <p className="text-sm text-gray-600">
                Uses machine learning algorithms to predict optimal resource allocation based on multiple factors
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-green-600">3</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Smart Recommendations</h3>
              <p className="text-sm text-gray-600">
                Provides actionable insights and budget recommendations to maximize ROI and efficiency
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
