import { Program, Trainer, PricingPlan, Testimonial, ScheduleItem } from './types';

export const GYM_DETAILS = {
  name: "Muscle Man Fitness",
  address: "JGFX+7VH, Ashok Nagar, Vadakuthu, Neyveli T.S, Tamil Nadu 607308",
  phone: "+91 98765 43210", // Placeholder
  email: "contact@musclemanfitness.com", // Placeholder
  rating: 5,
  mapLink: "https://www.google.com/maps/place/Muscle+Man+Fitness/@11.5656,79.4975,15z", // Approximate for demo
};

export const NAV_LINKS = [
  { name: 'Home', href: '#hero' },
  { name: 'Programs', href: '#programs' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Schedule', href: '#schedule' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export const PROGRAMS: Program[] = [
  {
    id: 1,
    title: "Bodybuilding",
    description: "Build serious muscle mass with our specialized hypertrophy training programs designed for all levels.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    duration: "60-90 min",
    intensity: "High"
  },
  {
    id: 2,
    title: "Cardio & HIIT",
    description: "Burn fat and improve endurance with high-intensity interval training sessions that get your heart racing.",
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=800&auto=format&fit=crop",
    duration: "45 min",
    intensity: "High"
  },
  {
    id: 3,
    title: "Weight Loss",
    description: "A combination of cardio and resistance training specifically calibrated to help you shed pounds effectively.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop",
    duration: "60 min",
    intensity: "Medium"
  },
  {
    id: 4,
    title: "Functional Training",
    description: "Prepare your body for daily activities with movements that improve strength, balance, and flexibility.",
    image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=800&auto=format&fit=crop",
    duration: "50 min",
    intensity: "Medium"
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 1,
    name: "Krishna",
    specialty: "Head Coach & Bodybuilding",
    image: "./IMG_0097.png", 
    bio: "With over 10 years of experience, Krishna specializes in transforming physiques through disciplined strength training."
  },
  {
    id: 2,
    name: "Anjali Rao",
    specialty: "HIIT & Functional Training",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop",
    bio: "Anjali brings high energy to every session, ensuring you push past your limits and achieve your endurance goals."
  },
  {
    id: 3,
    name: "Rahul Kumar",
    specialty: "Nutrition & Weight Management",
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800&auto=format&fit=crop",
    bio: "Rahul combines workout science with nutritional planning to help members achieve sustainable lifestyle changes."
  }
];

export const PRICING: PricingPlan[] = [
  {
    id: 1,
    name: "Monthly",
    price: "₹1,500",
    features: ["Access to Gym Floor", "Locker Room Access", "General Guidance", "Water Dispenser"],
    recommended: false
  },
  {
    id: 2,
    name: "Quarterly",
    price: "₹4,000",
    features: ["Access to Gym Floor", "Locker Room Access", "2 Personal Training Sessions", "Diet Consultation", "Free T-Shirt"],
    recommended: true
  },
  {
    id: 3,
    name: "Yearly",
    price: "₹12,000",
    features: ["Unlimited Access", "Priority Locker", "Monthly Body Composition Analysis", "Unlimited Group Classes", "Merchandise Pack"],
    recommended: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Karthik S.",
    rating: 5,
    comment: "Best gym in Neyveli! The equipment is top-notch and the vibe is always energetic. Highly recommend Muscle Man Fitness.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Priya M.",
    rating: 5,
    comment: "The trainers here are incredibly supportive. I've lost 10kgs in 3 months thanks to their guidance.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Suresh R.",
    rating: 5,
    comment: "Great value for money. It's clean, spacious, and has everything you need for a serious workout.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  }
];

export const SCHEDULE: ScheduleItem[] = [
  { time: "06:00 AM", monday: "Cardio Blast", tuesday: "Weight Training", wednesday: "Cardio Blast", thursday: "Weight Training", friday: "Cardio Blast", saturday: "CrossFit" },
  { time: "07:30 AM", monday: "Power Yoga", tuesday: "Zumba", wednesday: "Power Yoga", thursday: "Zumba", friday: "Power Yoga", saturday: "Open Gym" },
  { time: "05:00 PM", monday: "Body Building", tuesday: "HIIT", wednesday: "Body Building", thursday: "HIIT", friday: "Body Building", saturday: "Group Cycle" },
  { time: "07:00 PM", monday: "CrossFit", tuesday: "Strength 101", wednesday: "CrossFit", thursday: "Strength 101", friday: "CrossFit", saturday: "Open Gym" },
];