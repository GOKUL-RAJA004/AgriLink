export interface Machine {
  id: string;
  name: string;
  type: 'tractor' | 'drone' | 'harvester' | 'plough' | 'sprayer' | 'seeder';
  image: string;
  pricePerHour: number;
  pricePerDay: number;
  buyPrice?: number;
  available: boolean;
  distance: number;
  rating: number;
  owner: string;
  location: string;
  description: string;
}

export interface Worker {
  id: string;
  name: string;
  avatar: string;
  skills: string[];
  experience: number;
  dailyWage: number;
  rating: number;
  distance: number;
  available: boolean;
  location: string;
  completedJobs: number;
}

export interface Crop {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expectedPrice: number;
  marketPrice: number;
  image: string;
  farmerName: string;
  location: string;
  postedDate: string;
  quality: 'A' | 'B' | 'C';
}

export interface Booking {
  id: string;
  type: 'machine' | 'worker';
  itemId: string;
  itemName: string;
  provider: string;
  date: string;
  timeSlot: 'morning' | 'afternoon' | 'fullday' | 'custom';
  customTime?: string;
  duration: number;
  durationUnit: 'hours' | 'days';
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed';
  location: string;
  bookedAt: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  category: 'Crop Cultivation' | 'Organic Farming' | 'Drone Spraying' | 'Machinery Usage' | 'Pest Control' | 'Irrigation Methods' | 'Fertilizer Management' | 'Government Schemes' | 'Market Price Awareness';
  language: string;
  views: number;
  description: string;
  youtubeUrl: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: 'sent' | 'received';
}

export interface ChatThread {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  messages: Message[];
}

export interface User {
  id: string;
  name: string;
  role: 'farmer' | 'machine-owner' | 'worker' | 'buyer';
  phone: string;
  location: string;
  avatar: string;
  language: 'ta' | 'hi' | 'en';
}

export type Language = 'ta' | 'en' | 'hi' | 'ml' | 'te' | 'kn';

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  forecast: { day: string; temp: number; icon: string }[];
}

export interface MarketPrice {
  crop: string;
  price: number;
  change: number;
  unit: string;
}
