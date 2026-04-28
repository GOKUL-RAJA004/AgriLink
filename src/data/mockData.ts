import type { Machine, Worker, Crop, Video, ChatThread, WeatherData, MarketPrice } from '../types';
import { images } from './images';

// ═══════════════════════════════════════════════════════
// HELPER: Seeded random for consistent data generation
// ═══════════════════════════════════════════════════════
const locations = ['Salem', 'Erode', 'Namakkal', 'Coimbatore', 'Trichy', 'Karur'];
const machineTypes: Machine['type'][] = ['tractor', 'drone', 'harvester', 'plough', 'sprayer', 'seeder'];
const machineNames: Record<string, string[]> = {
  tractor: ['Mahindra 575 DI', 'Swaraj 744 FE', 'John Deere 5310', 'Massey Ferguson 1035', 'Sonalika DI 750 III', 'Eicher 380', 'Mahindra 265 DI', 'Farmtrac 60', 'TAFE 45 DI', 'New Holland 3630'],
  drone: ['DJI Agras T30', 'Drone Sprayer X4', 'AgriDrone Pro', 'CropEye 500', 'SkySpray Mini', 'AeroCrop V2'],
  harvester: ['John Deere W70', 'Preet 987', 'Kartar 4000', 'Claas Crop Tiger', 'Shaktiman Harvester'],
  plough: ['Power Tiller Pro', 'VST Shakti Tiller', 'Honda Power Tiller', 'Kirloskar Tiller', 'KMW Rotavator'],
  sprayer: ['Battery Sprayer Pro', 'Honda Sprayer GX35', 'KisanKraft Sprayer', 'Aspee Sprayer HD', 'Maruti Sprayer Plus'],
  seeder: ['Seed Drill Machine', 'Multi-Crop Seeder', 'Pneumatic Planter', 'Zero-Till Drill', 'Happy Seeder Pro'],
};
const machineImages: Record<string, string> = {
  tractor: images.tractor1, drone: images.drone1, harvester: images.harvester,
  plough: images.tiller, sprayer: images.sprayer, seeder: images.seeder,
};
const machineImages2: Record<string, string> = {
  tractor: images.tractor2, drone: images.drone2, harvester: images.harvester,
  plough: images.tiller, sprayer: images.sprayer, seeder: images.seeder,
};
const tamilMaleNames = ['Ramesh', 'Kumar', 'Murugan', 'Selvam', 'Mani', 'Ravi', 'Karthik', 'Suresh', 'Ganesh', 'Senthil', 'Vel', 'Bala', 'Praveen', 'Rajesh', 'Manikandan', 'Arjun', 'Dinesh', 'Mohan', 'Vijay', 'Anand', 'Saravanan', 'Prakash', 'Kannan', 'Gopal', 'Arun'];
const tamilFemaleNames = ['Lakshmi', 'Anitha', 'Kavitha', 'Selvi', 'Devi', 'Meena', 'Priya', 'Revathi', 'Geetha', 'Saroja', 'Valli', 'Mala', 'Sumathi', 'Padma', 'Rani', 'Jaya', 'Kala', 'Uma', 'Chitra', 'Nirmala', 'Vasanthi', 'Kokila', 'Malathi', 'Bhuvana', 'Suganya'];
const workerSkills = ['Harvesting', 'Planting', 'Tractor Driving', 'Spraying', 'Irrigation', 'Weeding', 'Transplanting', 'Picking', 'Sorting', 'Packing', 'Ploughing', 'Fertilizing', 'Grading', 'Seed Sowing'];
const farmerAvatars = [images.farmer1, images.farmer2, images.farmer3, images.farmer4, images.farmer5, images.farmer6];
const cropTypes = [
  { name: 'Paddy (Ponni Rice)', unit: 'kg', img: images.paddy, minP: 22, maxP: 32 },
  { name: 'Tomato', unit: 'kg', img: images.tomato, minP: 15, maxP: 45 },
  { name: 'Onion', unit: 'kg', img: images.tomato, minP: 18, maxP: 40 },
  { name: 'Coconut', unit: 'nos', img: images.coconut, minP: 25, maxP: 35 },
  { name: 'Banana (Poovan)', unit: 'dozen', img: images.banana, minP: 40, maxP: 70 },
  { name: 'Sugarcane', unit: 'kg', img: images.sugarcane, minP: 28, maxP: 38 },
  { name: 'Turmeric', unit: 'kg', img: images.turmeric, minP: 90, maxP: 130 },
  { name: 'Maize', unit: 'kg', img: images.paddy, minP: 18, maxP: 28 },
  { name: 'Groundnut', unit: 'kg', img: images.turmeric, minP: 50, maxP: 80 },
  { name: 'Cotton', unit: 'kg', img: images.paddy, minP: 55, maxP: 75 },
];

function rand(min: number, max: number) { return Math.round((min + Math.random() * (max - min)) * 10) / 10; }
function randInt(min: number, max: number) { return Math.floor(min + Math.random() * (max - min + 1)); }
function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

// ═══════════════════════════════════════════════════════
// GENERATE 50 MACHINES
// ═══════════════════════════════════════════════════════
export const machines: Machine[] = Array.from({ length: 50 }, (_, i) => {
  const type = machineTypes[i % machineTypes.length];
  const names = machineNames[type];
  const name = names[i % names.length];
  const loc = locations[i % locations.length];
  return {
    id: `m${i + 1}`,
    name: `${name}`,
    type,
    image: i % 2 === 0 ? machineImages[type] : machineImages2[type],
    pricePerHour: randInt(200, 2500),
    pricePerDay: randInt(1000, 3000) * (type === 'drone' || type === 'harvester' ? 3 : 1),
    available: Math.random() > 0.2,
    distance: rand(1, 50),
    rating: rand(4.0, 5.0),
    owner: pick([...tamilMaleNames, ...tamilFemaleNames]),
    location: loc,
    description: `High-quality ${type} available for rent in ${loc}. Well-maintained and ready for farm operations.`,
  };
});

// ═══════════════════════════════════════════════════════
// GENERATE 50 WORKERS
// ═══════════════════════════════════════════════════════
export const workers: Worker[] = Array.from({ length: 50 }, (_, i) => {
  const isFemale = i % 3 === 1;
  const name = isFemale
    ? `${tamilFemaleNames[i % tamilFemaleNames.length]} ${String.fromCharCode(65 + (i % 26))}`
    : `${tamilMaleNames[i % tamilMaleNames.length]} ${String.fromCharCode(65 + (i % 26))}`
  const loc = locations[i % locations.length];
  const exp = randInt(1, 20);
  return {
    id: `w${i + 1}`,
    name,
    avatar: farmerAvatars[i % farmerAvatars.length],
    skills: pickN(workerSkills, randInt(2, 4)),
    experience: exp,
    dailyWage: randInt(400, 800),
    rating: rand(4.0, 5.0),
    distance: rand(1, 50),
    available: Math.random() > 0.15,
    location: loc,
    completedJobs: randInt(10, 400),
  };
});

// ═══════════════════════════════════════════════════════
// GENERATE 50 CROPS
// ═══════════════════════════════════════════════════════
export const crops: Crop[] = Array.from({ length: 50 }, (_, i) => {
  const ct = cropTypes[i % cropTypes.length];
  const loc = locations[i % locations.length];
  const marketP = randInt(ct.minP, ct.maxP);
  const expectedP = marketP + randInt(-3, 5);
  const allNames = [...tamilMaleNames, ...tamilFemaleNames];
  return {
    id: `c${i + 1}`,
    name: ct.name,
    quantity: randInt(100, 1000),
    unit: ct.unit,
    expectedPrice: expectedP,
    marketPrice: marketP,
    image: ct.img,
    farmerName: `${allNames[i % allNames.length]} ${String.fromCharCode(65 + (i % 26))}`,
    location: loc,
    postedDate: `2026-04-${String(randInt(1, 28)).padStart(2, '0')}`,
    quality: (['A', 'B', 'C'] as const)[i % 3],
  };
});

// ═══════════════════════════════════════════════════════
// LEARNING VIDEOS (unchanged)
// ═══════════════════════════════════════════════════════
export const videos: Video[] = [
  { id: 'v1', title: 'How to Operate a Power Tiller', thumbnail: images.videoTiller, duration: '5:30', category: 'machine-usage', language: 'Tamil', views: 12400, description: 'Step by step guide to safely operate a power tiller for beginners.' },
  { id: 'v2', title: 'Drone Spraying Techniques', thumbnail: images.videoDrone, duration: '8:15', category: 'machine-usage', language: 'Tamil', views: 8900, description: 'Learn optimal drone spraying patterns for maximum coverage.' },
  { id: 'v3', title: 'Organic Farming Tips', thumbnail: images.videoOrganic, duration: '12:00', category: 'crop-tips', language: 'Tamil', views: 23500, description: 'Best practices for organic farming and natural pest control.' },
  { id: 'v4', title: 'Paddy Cultivation Guide', thumbnail: images.videoPaddy, duration: '15:20', category: 'crop-tips', language: 'Tamil', views: 45200, description: 'Complete guide from nursery preparation to harvesting.' },
  { id: 'v5', title: 'Tractor Maintenance Tips', thumbnail: images.videoTractor, duration: '7:45', category: 'machine-usage', language: 'Tamil', views: 15600, description: 'Regular maintenance tips to keep your tractor running smoothly.' },
  { id: 'v6', title: 'Water-Saving Irrigation', thumbnail: images.videoIrrigation, duration: '10:30', category: 'crop-tips', language: 'Tamil', views: 31200, description: 'Modern drip irrigation techniques to save water and increase yield.' },
  { id: 'v7', title: 'Coconut Farming Secrets', thumbnail: images.videoCoconut, duration: '9:00', category: 'crop-tips', language: 'Tamil', views: 28000, description: 'Expert tips for maximizing coconut yield and preventing diseases.' },
  { id: 'v8', title: 'Harvester Operation Safety', thumbnail: images.videoHarvester, duration: '6:20', category: 'machine-usage', language: 'Tamil', views: 9800, description: 'Essential safety guidelines for operating combine harvesters.' },
];

// ═══════════════════════════════════════════════════════
// CHAT THREADS
// ═══════════════════════════════════════════════════════
export const chatThreads: ChatThread[] = [
  {
    id: 'ch1', name: 'Kumar (Tractor Owner)', avatar: images.farmer1,
    lastMessage: 'Tractor available tomorrow morning', timestamp: '10:30 AM',
    unread: 2, messages: [
      { id: 'msg1', senderId: 'other', text: 'Hello! I saw you need a tractor?', timestamp: '10:15 AM', type: 'received' },
      { id: 'msg2', senderId: 'me', text: 'Yes, I need it for ploughing 2 acres', timestamp: '10:20 AM', type: 'sent' },
      { id: 'msg3', senderId: 'other', text: 'Tractor available tomorrow morning', timestamp: '10:30 AM', type: 'received' }
    ]
  },
  {
    id: 'ch2', name: 'Ramesh (Worker)', avatar: images.farmer3,
    lastMessage: 'I can come with 3 more workers', timestamp: '9:15 AM',
    unread: 0, messages: [
      { id: 'msg4', senderId: 'me', text: 'Need workers for rice transplanting', timestamp: '9:00 AM', type: 'sent' },
      { id: 'msg5', senderId: 'other', text: 'How many acres?', timestamp: '9:05 AM', type: 'received' },
      { id: 'msg6', senderId: 'me', text: '3 acres, starting Monday', timestamp: '9:10 AM', type: 'sent' },
      { id: 'msg7', senderId: 'other', text: 'I can come with 3 more workers', timestamp: '9:15 AM', type: 'received' }
    ]
  },
  {
    id: 'ch3', name: 'AgriLink Support', avatar: images.greenField,
    lastMessage: 'How can we help you today?', timestamp: 'Yesterday',
    unread: 1, messages: [
      { id: 'msg8', senderId: 'other', text: 'Welcome to AgriLink! How can we help you today?', timestamp: 'Yesterday', type: 'received' }
    ]
  }
];

// ═══════════════════════════════════════════════════════
// WEATHER & MARKET PRICES
// ═══════════════════════════════════════════════════════
export const weatherData: WeatherData = {
  temp: 32, condition: 'Partly Cloudy', humidity: 65, windSpeed: 12, icon: images.partlyCloudy,
  forecast: [
    { day: 'Tue', temp: 33, icon: images.sunny },
    { day: 'Wed', temp: 30, icon: images.rainy },
    { day: 'Thu', temp: 28, icon: images.rainy },
    { day: 'Fri', temp: 31, icon: images.partlyCloudy },
    { day: 'Sat', temp: 34, icon: images.sunny }
  ]
};

export const marketPrices: MarketPrice[] = [
  { crop: 'Paddy', price: 2600, change: 2.5, unit: '/quintal' },
  { crop: 'Tomato', price: 3500, change: -5.2, unit: '/quintal' },
  { crop: 'Onion', price: 2200, change: 3.8, unit: '/quintal' },
  { crop: 'Coconut', price: 2800, change: 1.8, unit: '/100 nos' },
  { crop: 'Banana', price: 55, change: 3.1, unit: '/dozen' },
  { crop: 'Sugarcane', price: 3200, change: -1.2, unit: '/ton' },
  { crop: 'Turmeric', price: 11500, change: 0.5, unit: '/quintal' },
  { crop: 'Maize', price: 2100, change: -2.1, unit: '/quintal' },
  { crop: 'Groundnut', price: 5800, change: 4.0, unit: '/quintal' },
  { crop: 'Cotton', price: 7200, change: -0.8, unit: '/quintal' }
];

// ═══════════════════════════════════════════════════════
// TRANSLATIONS — 6 languages
// ═══════════════════════════════════════════════════════
import { ml } from '../locales/ml';
import { te } from '../locales/te';
import { kn } from '../locales/kn';

const newKeys = {
  services: 'Services', sellBuy: 'Sell / Buy', rentHire: 'Rent / Hire',
  myBookings: 'My Bookings', pending: 'Pending', confirmed: 'Confirmed',
  inProgress: 'In Progress', completed: 'Completed', morning: 'Morning',
  afternoon: 'Afternoon', fullDay: 'Full Day', custom: 'Custom',
  minBooking: 'Minimum booking', hours: 'hours', days: 'days',
  quickActions: 'Quick Actions', menu: 'Menu',
};
const taNew = {
  services: 'சேவைகள்', sellBuy: 'விற்பனை / கொள்முதல்', rentHire: 'வாடகை / பணியமர்த்தல்',
  myBookings: 'எனது முன்பதிவுகள்', pending: 'நிலுவையில்', confirmed: 'உறுதிசெய்யப்பட்டது',
  inProgress: 'நடைபெறுகிறது', completed: 'நிறைவடைந்தது', morning: 'காலை',
  afternoon: 'மதியம்', fullDay: 'முழு நாள்', custom: 'தனிப்பயன்',
  minBooking: 'குறைந்தபட்ச முன்பதிவு', hours: 'மணி', days: 'நாட்கள்',
  quickActions: 'விரைவு செயல்கள்', menu: 'மெனு',
};
const hiNew = {
  services: 'सेवाएं', sellBuy: 'बेचें / खरीदें', rentHire: 'किराया / भर्ती',
  myBookings: 'मेरी बुकिंग', pending: 'लंबित', confirmed: 'पक्की',
  inProgress: 'चल रही', completed: 'पूर्ण', morning: 'सुबह',
  afternoon: 'दोपहर', fullDay: 'पूरा दिन', custom: 'कस्टम',
  minBooking: 'न्यूनतम बुकिंग', hours: 'घंटे', days: 'दिन',
  quickActions: 'त्वरित कार्य', menu: 'मेनू',
};

export const translations: Record<string, Record<string, string>> = {
  en: {
    welcome: 'Welcome Farmer', rentMachine: 'Rent Machine', hireWorkers: 'Hire Workers',
    sellCrops: 'Sell Crops', aiAssistant: 'AI Assistant', nearbyServices: 'Nearby Services',
    weather: 'Weather', marketPrices: 'Market Prices', offers: 'Special Offers',
    home: 'Home', machines: 'Machines', workers: 'Workers', crops: 'Crops', learn: 'Learn',
    profile: 'Profile', book: 'Book Now', hire: 'Hire Now', sell: 'List Crop',
    search: 'Search machines, workers...', filter: 'Filter', available: 'Available', unavailable: 'Booked',
    perHour: '/hour', perDay: '/day', km: 'km away', rating: 'Rating',
    experience: 'yrs exp', dailyWage: 'Daily Wage', chat: 'Chat', support: 'Support',
    login: 'Login', signup: 'Sign Up', logout: 'Logout', settings: 'Settings',
    language: 'Language', speakNow: 'Speak now...', listening: 'Listening...',
    groupBooking: 'Group Booking', saveMore: 'Save more by booking together!',
    smartSuggestion: 'Smart Suggestion', basedOnLocation: 'Based on your location',
    viewAll: 'View All', payment: 'Payment', payNow: 'Pay Now',
    bookingConfirmed: 'Booking Confirmed!', totalAmount: 'Total Amount',
    upiPayment: 'UPI Payment', selectDate: 'Select Date', selectTime: 'Select Time',
    confirm: 'Confirm', cancel: 'Cancel', map: 'Map', tracking: 'Track Booking',
    quantity: 'Quantity', expectedPrice: 'Expected Price', marketPriceLabel: 'Market Price',
    quality: 'Quality', contact: 'Contact Farmer', offlineReady: 'Available Offline',
    downloadVideo: 'Download', cropName: 'Crop Name', addCrop: 'Add Your Crop',
    sortBy: 'Sort by', nearest: 'Nearest', cheapest: 'Cheapest', topRated: 'Top Rated',
    showing: 'Showing', results: 'results', noResults: 'No results found', ...newKeys,
  },
  ta: {
    welcome: 'வணக்கம் விவசாயி', rentMachine: 'இயந்திரம் வாடகை',
    hireWorkers: 'தொழிலாளர் அமர்த்து', sellCrops: 'பயிர் விற்பனை',
    aiAssistant: 'AI உதவியாளர்', nearbyServices: 'அருகிலுள்ள சேவைகள்',
    weather: 'வானிலை', marketPrices: 'சந்தை விலை', offers: 'சிறப்பு சலுகைகள்',
    home: 'முகப்பு', machines: 'இயந்திரங்கள்', workers: 'தொழிலாளர்',
    crops: 'பயிர்கள்', learn: 'கற்றல்', profile: 'சுயவிவரம்',
    book: 'முன்பதிவு', hire: 'பணியமர்த்து', sell: 'பயிர் பதிவு',
    search: 'தேடு...', filter: 'வடிகட்டு', available: 'கிடைக்கும்',
    unavailable: 'முன்பதிவு', perHour: '/மணி', perDay: '/நாள்',
    km: 'கி.மீ', rating: 'மதிப்பீடு', experience: 'வருட அனுபவம்',
    dailyWage: 'தினக்கூலி', chat: 'அரட்டை', support: 'உதவி',
    login: 'உள்நுழை', signup: 'பதிவு', logout: 'வெளியேறு',
    settings: 'அமைப்புகள்', language: 'மொழி', speakNow: 'இப்போது பேசுங்கள்...',
    listening: 'கேட்கிறேன்...', groupBooking: 'குழு முன்பதிவு',
    saveMore: 'ஒன்றாக முன்பதிவு செய்து சேமியுங்கள்!',
    smartSuggestion: 'புத்திசாலி பரிந்துரை', basedOnLocation: 'உங்கள் இருப்பிடத்தின் அடிப்படையில்',
    viewAll: 'அனைத்தும் காண', payment: 'கட்டணம்', payNow: 'இப்போது செலுத்து',
    bookingConfirmed: 'முன்பதிவு உறுதி!', totalAmount: 'மொத்த தொகை',
    upiPayment: 'UPI கட்டணம்', selectDate: 'தேதி தேர்வு', selectTime: 'நேரம் தேர்வு',
    confirm: 'உறுதிசெய்', cancel: 'ரத்து', map: 'வரைபடம்',
    tracking: 'முன்பதிவு கண்காணிப்பு', quantity: 'அளவு',
    expectedPrice: 'எதிர்பார்க்கும் விலை', marketPriceLabel: 'சந்தை விலை',
    quality: 'தரம்', contact: 'விவசாயியை தொடர்பு', offlineReady: 'ஆஃப்லைன் கிடைக்கும்',
    downloadVideo: 'பதிவிறக்கம்', cropName: 'பயிர் பெயர்',
    addCrop: 'உங்கள் பயிரை சேர்க்கவும்',
    sortBy: 'வரிசைப்படுத்து', nearest: 'அருகில்', cheapest: 'குறைந்த விலை', topRated: 'சிறந்த மதிப்பீடு',
    showing: 'காண்பிக்கிறது', results: 'முடிவுகள்', noResults: 'முடிவுகள் இல்லை', ...taNew,
  },
  hi: {
    welcome: 'स्वागत किसान', rentMachine: 'मशीन किराये', hireWorkers: 'मजदूर भर्ती',
    sellCrops: 'फसल बेचें', aiAssistant: 'AI सहायक', nearbyServices: 'नजदीकी सेवाएं',
    weather: 'मौसम', marketPrices: 'बाजार भाव', offers: 'विशेष ऑफर',
    home: 'होम', machines: 'मशीनें', workers: 'मजदूर', crops: 'फसलें',
    learn: 'सीखें', profile: 'प्रोफाइल', book: 'बुक करें', hire: 'भर्ती करें',
    sell: 'फसल दर्ज', search: 'खोजें...', filter: 'फ़िल्टर', available: 'उपलब्ध',
    unavailable: 'बुक', perHour: '/घंटा', perDay: '/दिन', km: 'कि.मी',
    rating: 'रेटिंग', experience: 'साल अनुभव', dailyWage: 'दैनिक मजदूरी',
    chat: 'चैट', support: 'सहायता', login: 'लॉगिन', signup: 'साइन अप',
    logout: 'लॉगआउट', settings: 'सेटिंग्स', language: 'भाषा',
    speakNow: 'अब बोलें...', listening: 'सुन रहा हूँ...',
    groupBooking: 'ग्रुप बुकिंग', saveMore: 'साथ मिलकर बुक करें और बचाएं!',
    smartSuggestion: 'स्मार्ट सुझाव', basedOnLocation: 'आपके स्थान के अनुसार',
    viewAll: 'सभी देखें', payment: 'भुगतान', payNow: 'अभी भुगतान करें',
    bookingConfirmed: 'बुकिंग पक्की!', totalAmount: 'कुल राशि',
    upiPayment: 'UPI भुगतान', selectDate: 'तारीख चुनें', selectTime: 'समय चुनें',
    confirm: 'पुष्टि करें', cancel: 'रद्द करें', map: 'मानचित्र',
    tracking: 'बुकिंग ट्रैक', quantity: 'मात्रा', expectedPrice: 'अपेक्षित मूल्य',
    marketPriceLabel: 'बाजार मूल्य', quality: 'गुणवत्ता',
    contact: 'किसान से संपर्क', offlineReady: 'ऑफलाइन उपलब्ध',
    downloadVideo: 'डाउनलोड', cropName: 'फसल का नाम', addCrop: 'अपनी फसल जोड़ें',
    sortBy: 'क्रमबद्ध', nearest: 'सबसे नजदीक', cheapest: 'सबसे सस्ता', topRated: 'सबसे अच्छा',
    showing: 'दिखा रहा', results: 'नतीजे', noResults: 'कोई नतीजा नहीं', ...hiNew,
  },
  ml, te, kn,
};
