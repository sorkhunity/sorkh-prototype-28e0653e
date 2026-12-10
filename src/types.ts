export interface OrganizationService {
  id: string;
  name: string;
  category: string;
  description: string;
  city: string;
  rating: number;
  reviewsCount: number;
  verified: boolean;
  phone: string;
  website: string;
}

export interface Persona {
  id: string;
  name: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: string;
  challenge: string;
  avatar: string;
  recommendedPlanId: string;
  progress: number;
}

export interface Course {
  id: string;
  title: string;
  durationMinutes: number;
  instructor: string;
  category: 'direct_sales' | 'marketing' | 'strategy' | 'digital_marketing' | 'soft_skills';
  description: string;
  completed: boolean;
  videoUrl?: string;
}

export interface SalesTool {
  id: string;
  title: string;
  type: 'script' | 'canvas' | 'calculator' | 'template';
  description: string;
  content: string;
  downloadsCount: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceToman: string;
  priceDisplay: string;
  targetPersonaId: string;
  features: string[];
  popular?: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  status: 'completed' | 'in_progress' | 'pending';
  dueDate: string;
  assignedPersona: string;
}

export const LEVEL_LABELS: Record<string, string> = {
  beginner: 'مبتدی (سطح ۱)',
  intermediate: 'متوسط (سطح ۲)',
  advanced: 'پیشرفته (سطح ۳)',
};

export const CATEGORY_LABELS: Record<string, string> = {
  direct_sales: 'فروش مستقیم',
  marketing: 'مارکتینگ',
  strategy: 'استراتژی',
  digital_marketing: 'دیجیتال مارکتینگ',
  soft_skills: 'مهارت‌های نرم',
};
