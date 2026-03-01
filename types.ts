export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  image: string;
  bio: string;
}

export interface Program {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  intensity: 'Low' | 'Medium' | 'High';
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface ScheduleItem {
  time: string;
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
  saturday?: string;
}