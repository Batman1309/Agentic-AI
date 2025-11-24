import { Department, OptimizationResult } from '../types';

export const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Marketing',
    currentBudget: 150000,
    requestedBudget: 200000,
    staffCount: 12,
    priority: 'High',
    efficiency: 85,
    projects: [
      {
        id: 'p1',
        name: 'Digital Campaign Q1',
        budget: 50000,
        duration: 3,
        expectedROI: 2.5,
        status: 'Active'
      },
      {
        id: 'p2',
        name: 'Brand Redesign',
        budget: 75000,
        duration: 6,
        expectedROI: 1.8,
        status: 'Planning'
      }
    ]
  },
  {
    id: '2',
    name: 'Engineering',
    currentBudget: 300000,
    requestedBudget: 350000,
    staffCount: 25,
    priority: 'High',
    efficiency: 92,
    projects: [
      {
        id: 'p3',
        name: 'Platform Upgrade',
        budget: 120000,
        duration: 8,
        expectedROI: 3.2,
        status: 'Active'
      },
      {
        id: 'p4',
        name: 'Mobile App',
        budget: 80000,
        duration: 5,
        expectedROI: 2.8,
        status: 'Planning'
      }
    ]
  },
  {
    id: '3',
    name: 'Sales',
    currentBudget: 180000,
    requestedBudget: 220000,
    staffCount: 15,
    priority: 'Medium',
    efficiency: 78,
    projects: [
      {
        id: 'p5',
        name: 'CRM Implementation',
        budget: 40000,
        duration: 4,
        expectedROI: 2.1,
        status: 'Planning'
      }
    ]
  },
  {
    id: '4',
    name: 'HR',
    currentBudget: 120000,
    requestedBudget: 140000,
    staffCount: 8,
    priority: 'Low',
    efficiency: 88,
    projects: [
      {
        id: 'p6',
        name: 'Training Program',
        budget: 25000,
        duration: 12,
        expectedROI: 1.5,
        status: 'Active'
      }
    ]
  }
];

// Simulate AI optimization algorithm
export const generateOptimizationResult = (departments: Department[], totalBudget: number): OptimizationResult => {
  const allocations = departments.map(dept => {
    // Simple optimization logic based on efficiency, priority, and ROI
    const priorityWeight = dept.priority === 'High' ? 1.3 : dept.priority === 'Medium' ? 1.0 : 0.7;
    const efficiencyWeight = dept.efficiency / 100;
    const avgROI = dept.projects.reduce((sum, p) => sum + p.expectedROI, 0) / dept.projects.length || 1;
    
    const score = priorityWeight * efficiencyWeight * avgROI;
    const budgetRatio = score / departments.reduce((sum, d) => {
      const dPriorityWeight = d.priority === 'High' ? 1.3 : d.priority === 'Medium' ? 1.0 : 0.7;
      const dEfficiencyWeight = d.efficiency / 100;
      const dAvgROI = d.projects.reduce((sum, p) => sum + p.expectedROI, 0) / d.projects.length || 1;
      return sum + (dPriorityWeight * dEfficiencyWeight * dAvgROI);
    }, 0);
    
    const recommendedBudget = Math.round(totalBudget * budgetRatio);
    const recommendedStaff = Math.round(dept.staffCount * (recommendedBudget / dept.currentBudget));
    
    return {
      departmentId: dept.id,
      recommendedBudget,
      recommendedStaff,
      reasoning: `Based on ${dept.efficiency}% efficiency, ${dept.priority.toLowerCase()} priority, and ${avgROI.toFixed(1)}x average ROI`,
      confidence: Math.min(95, 70 + dept.efficiency * 0.3)
    };
  });

  const projectedROI = departments.reduce((sum, dept) => {
    const allocation = allocations.find(a => a.departmentId === dept.id)!;
    const avgROI = dept.projects.reduce((sum, p) => sum + p.expectedROI, 0) / dept.projects.length || 1;
    return sum + (allocation.recommendedBudget * avgROI);
  }, 0) / totalBudget;

  return {
    totalBudget,
    allocations,
    projectedROI,
    riskLevel: projectedROI > 2.5 ? 'Low' : projectedROI > 1.8 ? 'Medium' : 'High',
    recommendations: [
      'Engineering shows highest ROI potential - consider increasing allocation',
      'Marketing efficiency could be improved with better tools',
      'Sales team needs CRM system to boost performance',
      'HR training program will improve overall efficiency long-term'
    ]
  };
};
