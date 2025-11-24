export interface Department {
  id: string;
  name: string;
  currentBudget: number;
  requestedBudget: number;
  staffCount: number;
  priority: 'High' | 'Medium' | 'Low';
  efficiency: number;
  projects: Project[];
}

export interface Project {
  id: string;
  name: string;
  budget: number;
  duration: number;
  expectedROI: number;
  status: 'Planning' | 'Active' | 'Completed';
}

export interface ResourceAllocation {
  departmentId: string;
  recommendedBudget: number;
  recommendedStaff: number;
  reasoning: string;
  confidence: number;
}

export interface OptimizationResult {
  totalBudget: number;
  allocations: ResourceAllocation[];
  projectedROI: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  recommendations: string[];
}
