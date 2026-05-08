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
    buyPrice: randInt(50000, 500000) * (type === 'harvester' ? 5 : 1),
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
// LEARNING VIDEOS
// ═══════════════════════════════════════════════════════
export const videos: Video[] = [
  { id: 'v1', title: 'Organic Farming Techniques for 1', thumbnail: images.videoDrone, duration: '11:07', category: 'Organic Farming', language: 'en', views: 1234, description: 'A detailed guide on organic farming in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v2', title: 'Using Drones for Spraying 2', thumbnail: images.videoOrganic, duration: '12:14', category: 'Drone Spraying', language: 'hi', views: 1468, description: 'A detailed guide on drone spraying in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v3', title: 'How to safely operate 3', thumbnail: images.videoPaddy, duration: '13:21', category: 'Machinery Usage', language: 'ml', views: 1702, description: 'A detailed guide on machinery usage in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v4', title: 'Modern Pest Control for 4', thumbnail: images.videoTractor, duration: '14:28', category: 'Pest Control', language: 'te', views: 1936, description: 'A detailed guide on pest control in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v5', title: 'Water Saving Irrigation for 5', thumbnail: images.videoIrrigation, duration: '10:35', category: 'Irrigation Methods', language: 'kn', views: 2170, description: 'A detailed guide on irrigation methods in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v6', title: 'Best Fertilizer Management for 6', thumbnail: images.videoCoconut, duration: '11:42', category: 'Fertilizer Management', language: 'ta', views: 2404, description: 'A detailed guide on fertilizer management in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v7', title: 'Latest Government Schemes for Farmers 7', thumbnail: images.videoHarvester, duration: '12:49', category: 'Government Schemes', language: 'en', views: 2638, description: 'A detailed guide on government schemes in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v8', title: 'How to Track Market Prices 8', thumbnail: images.videoTiller, duration: '13:56', category: 'Market Price Awareness', language: 'hi', views: 2872, description: 'A detailed guide on market price awareness in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v9', title: 'Complete Guide to Cultivating 9', thumbnail: images.videoDrone, duration: '14:03', category: 'Crop Cultivation', language: 'ml', views: 3106, description: 'A detailed guide on crop cultivation in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v10', title: 'Organic Farming Techniques for 10', thumbnail: images.videoOrganic, duration: '10:10', category: 'Organic Farming', language: 'te', views: 3340, description: 'A detailed guide on organic farming in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v11', title: 'Using Drones for Spraying 11', thumbnail: images.videoPaddy, duration: '11:17', category: 'Drone Spraying', language: 'kn', views: 3574, description: 'A detailed guide on drone spraying in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v12', title: 'How to safely operate 12', thumbnail: images.videoTractor, duration: '12:24', category: 'Machinery Usage', language: 'ta', views: 3808, description: 'A detailed guide on machinery usage in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v13', title: 'Modern Pest Control for 13', thumbnail: images.videoIrrigation, duration: '13:31', category: 'Pest Control', language: 'en', views: 4042, description: 'A detailed guide on pest control in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v14', title: 'Water Saving Irrigation for 14', thumbnail: images.videoCoconut, duration: '14:38', category: 'Irrigation Methods', language: 'hi', views: 4276, description: 'A detailed guide on irrigation methods in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v15', title: 'Best Fertilizer Management for 15', thumbnail: images.videoHarvester, duration: '10:45', category: 'Fertilizer Management', language: 'ml', views: 4510, description: 'A detailed guide on fertilizer management in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v16', title: 'Latest Government Schemes for Farmers 16', thumbnail: images.videoTiller, duration: '11:52', category: 'Government Schemes', language: 'te', views: 4744, description: 'A detailed guide on government schemes in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v17', title: 'How to Track Market Prices 17', thumbnail: images.videoDrone, duration: '12:59', category: 'Market Price Awareness', language: 'kn', views: 4978, description: 'A detailed guide on market price awareness in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v18', title: 'Complete Guide to Cultivating 18', thumbnail: images.videoOrganic, duration: '13:06', category: 'Crop Cultivation', language: 'ta', views: 5212, description: 'A detailed guide on crop cultivation in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v19', title: 'Organic Farming Techniques for 19', thumbnail: images.videoPaddy, duration: '14:13', category: 'Organic Farming', language: 'en', views: 5446, description: 'A detailed guide on organic farming in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v20', title: 'Using Drones for Spraying 20', thumbnail: images.videoTractor, duration: '10:20', category: 'Drone Spraying', language: 'hi', views: 5680, description: 'A detailed guide on drone spraying in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v21', title: 'How to safely operate 21', thumbnail: images.videoIrrigation, duration: '11:27', category: 'Machinery Usage', language: 'ml', views: 5914, description: 'A detailed guide on machinery usage in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v22', title: 'Modern Pest Control for 22', thumbnail: images.videoCoconut, duration: '12:34', category: 'Pest Control', language: 'te', views: 6148, description: 'A detailed guide on pest control in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v23', title: 'Water Saving Irrigation for 23', thumbnail: images.videoHarvester, duration: '13:41', category: 'Irrigation Methods', language: 'kn', views: 6382, description: 'A detailed guide on irrigation methods in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v24', title: 'Best Fertilizer Management for 24', thumbnail: images.videoTiller, duration: '14:48', category: 'Fertilizer Management', language: 'ta', views: 6616, description: 'A detailed guide on fertilizer management in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v25', title: 'Latest Government Schemes for Farmers 25', thumbnail: images.videoDrone, duration: '10:55', category: 'Government Schemes', language: 'en', views: 6850, description: 'A detailed guide on government schemes in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v26', title: 'How to Track Market Prices 26', thumbnail: images.videoOrganic, duration: '11:02', category: 'Market Price Awareness', language: 'hi', views: 7084, description: 'A detailed guide on market price awareness in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v27', title: 'Complete Guide to Cultivating 27', thumbnail: images.videoPaddy, duration: '12:09', category: 'Crop Cultivation', language: 'ml', views: 7318, description: 'A detailed guide on crop cultivation in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v28', title: 'Organic Farming Techniques for 28', thumbnail: images.videoTractor, duration: '13:16', category: 'Organic Farming', language: 'te', views: 7552, description: 'A detailed guide on organic farming in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v29', title: 'Using Drones for Spraying 29', thumbnail: images.videoIrrigation, duration: '14:23', category: 'Drone Spraying', language: 'kn', views: 7786, description: 'A detailed guide on drone spraying in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v30', title: 'How to safely operate 30', thumbnail: images.videoCoconut, duration: '10:30', category: 'Machinery Usage', language: 'ta', views: 8020, description: 'A detailed guide on machinery usage in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v31', title: 'Modern Pest Control for 31', thumbnail: images.videoHarvester, duration: '11:37', category: 'Pest Control', language: 'en', views: 8254, description: 'A detailed guide on pest control in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v32', title: 'Water Saving Irrigation for 32', thumbnail: images.videoTiller, duration: '12:44', category: 'Irrigation Methods', language: 'hi', views: 8488, description: 'A detailed guide on irrigation methods in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v33', title: 'Best Fertilizer Management for 33', thumbnail: images.videoDrone, duration: '13:51', category: 'Fertilizer Management', language: 'ml', views: 8722, description: 'A detailed guide on fertilizer management in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v34', title: 'Latest Government Schemes for Farmers 34', thumbnail: images.videoOrganic, duration: '14:58', category: 'Government Schemes', language: 'te', views: 8956, description: 'A detailed guide on government schemes in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v35', title: 'How to Track Market Prices 35', thumbnail: images.videoPaddy, duration: '10:05', category: 'Market Price Awareness', language: 'kn', views: 9190, description: 'A detailed guide on market price awareness in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v36', title: 'Complete Guide to Cultivating 36', thumbnail: images.videoTractor, duration: '11:12', category: 'Crop Cultivation', language: 'ta', views: 9424, description: 'A detailed guide on crop cultivation in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v37', title: 'Organic Farming Techniques for 37', thumbnail: images.videoIrrigation, duration: '12:19', category: 'Organic Farming', language: 'en', views: 9658, description: 'A detailed guide on organic farming in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v38', title: 'Using Drones for Spraying 38', thumbnail: images.videoCoconut, duration: '13:26', category: 'Drone Spraying', language: 'hi', views: 9892, description: 'A detailed guide on drone spraying in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v39', title: 'How to safely operate 39', thumbnail: images.videoHarvester, duration: '14:33', category: 'Machinery Usage', language: 'ml', views: 10126, description: 'A detailed guide on machinery usage in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v40', title: 'Modern Pest Control for 40', thumbnail: images.videoTiller, duration: '10:40', category: 'Pest Control', language: 'te', views: 10360, description: 'A detailed guide on pest control in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v41', title: 'Water Saving Irrigation for 41', thumbnail: images.videoDrone, duration: '11:47', category: 'Irrigation Methods', language: 'kn', views: 10594, description: 'A detailed guide on irrigation methods in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v42', title: 'Best Fertilizer Management for 42', thumbnail: images.videoOrganic, duration: '12:54', category: 'Fertilizer Management', language: 'ta', views: 10828, description: 'A detailed guide on fertilizer management in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v43', title: 'Latest Government Schemes for Farmers 43', thumbnail: images.videoPaddy, duration: '13:01', category: 'Government Schemes', language: 'en', views: 11062, description: 'A detailed guide on government schemes in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v44', title: 'How to Track Market Prices 44', thumbnail: images.videoTractor, duration: '14:08', category: 'Market Price Awareness', language: 'hi', views: 11296, description: 'A detailed guide on market price awareness in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v45', title: 'Complete Guide to Cultivating 45', thumbnail: images.videoIrrigation, duration: '10:15', category: 'Crop Cultivation', language: 'ml', views: 11530, description: 'A detailed guide on crop cultivation in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v46', title: 'Organic Farming Techniques for 46', thumbnail: images.videoCoconut, duration: '11:22', category: 'Organic Farming', language: 'te', views: 11764, description: 'A detailed guide on organic farming in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v47', title: 'Using Drones for Spraying 47', thumbnail: images.videoHarvester, duration: '12:29', category: 'Drone Spraying', language: 'kn', views: 11998, description: 'A detailed guide on drone spraying in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v48', title: 'How to safely operate 48', thumbnail: images.videoTiller, duration: '13:36', category: 'Machinery Usage', language: 'ta', views: 12232, description: 'A detailed guide on machinery usage in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v49', title: 'Modern Pest Control for 49', thumbnail: images.videoDrone, duration: '14:43', category: 'Pest Control', language: 'en', views: 12466, description: 'A detailed guide on pest control in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v50', title: 'Water Saving Irrigation for 50', thumbnail: images.videoOrganic, duration: '10:50', category: 'Irrigation Methods', language: 'hi', views: 12700, description: 'A detailed guide on irrigation methods in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v51', title: 'Best Fertilizer Management for 51', thumbnail: images.videoPaddy, duration: '11:57', category: 'Fertilizer Management', language: 'ml', views: 12934, description: 'A detailed guide on fertilizer management in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v52', title: 'Latest Government Schemes for Farmers 52', thumbnail: images.videoTractor, duration: '12:04', category: 'Government Schemes', language: 'te', views: 13168, description: 'A detailed guide on government schemes in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v53', title: 'How to Track Market Prices 53', thumbnail: images.videoIrrigation, duration: '13:11', category: 'Market Price Awareness', language: 'kn', views: 13402, description: 'A detailed guide on market price awareness in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v54', title: 'Complete Guide to Cultivating 54', thumbnail: images.videoCoconut, duration: '14:18', category: 'Crop Cultivation', language: 'ta', views: 13636, description: 'A detailed guide on crop cultivation in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v55', title: 'Organic Farming Techniques for 55', thumbnail: images.videoHarvester, duration: '10:25', category: 'Organic Farming', language: 'en', views: 13870, description: 'A detailed guide on organic farming in en language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v56', title: 'Using Drones for Spraying 56', thumbnail: images.videoTiller, duration: '11:32', category: 'Drone Spraying', language: 'hi', views: 14104, description: 'A detailed guide on drone spraying in hi language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v57', title: 'How to safely operate 57', thumbnail: images.videoDrone, duration: '12:39', category: 'Machinery Usage', language: 'ml', views: 14338, description: 'A detailed guide on machinery usage in ml language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v58', title: 'Modern Pest Control for 58', thumbnail: images.videoOrganic, duration: '13:46', category: 'Pest Control', language: 'te', views: 14572, description: 'A detailed guide on pest control in te language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v59', title: 'Water Saving Irrigation for 59', thumbnail: images.videoPaddy, duration: '14:53', category: 'Irrigation Methods', language: 'kn', views: 14806, description: 'A detailed guide on irrigation methods in kn language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'v60', title: 'Best Fertilizer Management for 60', thumbnail: images.videoTractor, duration: '10:00', category: 'Fertilizer Management', language: 'ta', views: 15040, description: 'A detailed guide on fertilizer management in ta language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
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
  bookService: 'Book Service', exploreServices: 'Explore Services',
  ourServices: 'Our Services', serviceDesc: 'Everything you need for modern farming',
  featuredMachines: 'Featured Machines', droneServices: 'Drone Services',
  farmAdvisory: 'Farm Advisory', buyMachines: 'Buy Machines',
  about: 'About', ctaTitle: 'Ready to modernize your farm?',
  ctaSubtitle: 'Join thousands of farmers using AgriLink to grow smarter.',
  getStarted: 'Get Started',
  watch: 'Watch', saveForLater: 'Save',
  cat_all: 'All', cat_Crop_Cultivation: 'Crop Cultivation', cat_Organic_Farming: 'Organic Farming',
  cat_Drone_Spraying: 'Drone Spraying', cat_Machinery_Usage: 'Machinery Usage',
  cat_Pest_Control: 'Pest Control', cat_Irrigation_Methods: 'Irrigation Methods',
  cat_Fertilizer_Management: 'Fertilizer Management', cat_Government_Schemes: 'Government Schemes',
  cat_Market_Price_Awareness: 'Market Price Awareness'
};
const taNew = {
  services: 'சேவைகள்', sellBuy: 'விற்பனை / கொள்முதல்', rentHire: 'வாடகை / பணியமர்த்தல்',
  myBookings: 'எனது முன்பதிவுகள்', pending: 'நிலுவையில்', confirmed: 'உறுதிசெய்யப்பட்டது',
  inProgress: 'நடைபெறுகிறது', completed: 'நிறைவடைந்தது', morning: 'காலை',
  afternoon: 'மதியம்', fullDay: 'முழு நாள்', custom: 'தனிப்பயன்',
  minBooking: 'குறைந்தபட்ச முன்பதிவு', hours: 'மணி', days: 'நாட்கள்',
  quickActions: 'விரைவு செயல்கள்', menu: 'மெனு',
  heroTitle: 'உள்ளூர் விவசாயிகளுக்கான ஸ்மார்ட் வேளாண் சேவைகள்',
  heroSubtitle: 'இயந்திரங்களை வாடகைக்கு எடுங்கள், தொழிலாளர்களை அமர்த்துங்கள், பயிர்களை விற்கவும்.',
  bookService: 'சேவை முன்பதிவு', exploreServices: 'சேவைகளை ஆராயுங்கள்',
  ourServices: 'எங்கள் சேவைகள்', serviceDesc: 'நவீன விவசாயத்திற்கு தேவையான அனைத்தும்',
  featuredMachines: 'சிறப்பு இயந்திரங்கள்', droneServices: 'ட்ரோன் சேவைகள்',
  farmAdvisory: 'வேளாண் ஆலோசனை', buyMachines: 'இயந்திரம் வாங்கு',
  about: 'எங்களைப் பற்றி', ctaTitle: 'உங்கள் பண்ணையை நவீனமாக்க தயாரா?',
  ctaSubtitle: 'AgriLink பயன்படுத்தும் ஆயிரக்கணக்கான விவசாயிகளுடன் இணையுங்கள்.',
  getStarted: 'தொடங்கவும்',
  watch: 'பார்க்க', saveForLater: 'சேமி',
  cat_all: 'அனைத்தும்', cat_Crop_Cultivation: 'பயிர் சாகுபடி', cat_Organic_Farming: 'இயற்கை விவசாயம்',
  cat_Drone_Spraying: 'ட்ரோன் தெளிப்பு', cat_Machinery_Usage: 'இயந்திர பயன்பாடு',
  cat_Pest_Control: 'பூச்சி கட்டுப்பாடு', cat_Irrigation_Methods: 'நீர்ப்பாசன முறைகள்',
  cat_Fertilizer_Management: 'உர மேலாண்மை', cat_Government_Schemes: 'அரசு திட்டங்கள்',
  cat_Market_Price_Awareness: 'சந்தை விலை விழிப்புணர்வு'
};
const hiNew = {
  services: 'सेवाएं', sellBuy: 'बेचें / खरीदें', rentHire: 'किराया / भर्ती',
  myBookings: 'मेरी बुकिंग', pending: 'लंबित', confirmed: 'पक्की',
  inProgress: 'चल रही', completed: 'पूर्ण', morning: 'सुबह',
  afternoon: 'दोपहर', fullDay: 'पूरा दिन', custom: 'कस्टम',
  minBooking: 'न्यूनतम बुकिंग', hours: 'घंटे', days: 'दिन',
  quickActions: 'त्वरित कार्य', menu: 'मेनू',
  heroTitle: 'स्थानीय किसानों के लिए स्मार्ट कृषि सेवाएं',
  heroSubtitle: 'मशीनें किराये पर लें, मजदूर भर्ती करें, फसल बेचें।',
  bookService: 'सेवा बुक करें', exploreServices: 'सेवाएं देखें',
  ourServices: 'हमारी सेवाएं', serviceDesc: 'आधुनिक खेती के लिए सब कुछ',
  featuredMachines: 'विशेष मशीनें', droneServices: 'ड्रोन सेवाएं',
  farmAdvisory: 'कृषि सलाह', buyMachines: 'मशीनें खरीदें',
  about: 'हमारे बारे में', ctaTitle: 'अपने खेत को आधुनिक बनाने के लिए तैयार?',
  ctaSubtitle: 'AgriLink का उपयोग करने वाले हजारों किसानों से जुड़ें।',
  getStarted: 'शुरू करें',
  watch: 'देखें', saveForLater: 'सेव करें',
  cat_all: 'सभी', cat_Crop_Cultivation: 'फसल की खेती', cat_Organic_Farming: 'जैविक खेती',
  cat_Drone_Spraying: 'ड्रोन स्प्रे', cat_Machinery_Usage: 'मशीन का उपयोग',
  cat_Pest_Control: 'कीट नियंत्रण', cat_Irrigation_Methods: 'सिंचाई के तरीके',
  cat_Fertilizer_Management: 'उर्वरक प्रबंधन', cat_Government_Schemes: 'सरकारी योजनाएं',
  cat_Market_Price_Awareness: 'बाजार मूल्य जागरूकता'
};

export const translations: Record<string, Record<string, string>> = {
  en: {
    welcome: 'Welcome Farmer', rentMachine: 'Rent Machine', hireWorkers: 'Hire Workers',
    sellCrops: 'Sell Crops', aiAssistant: 'AI Assistant', nearbyServices: 'Nearby Services',
        heroBadge: 'Smart Farming Platform', heroTitle: 'One Platform for Everything in', heroHighlight: 'Farming',
    heroSubtitle: 'Book machines, hire workers, sell crops, and learn smart farming in your own language.',
    exploreLearning: 'Explore Learning', farmers: 'Farmers',
    quickActionsDesc: 'Everything you need for modern farming, right at your fingertips.',
    rentMachineDesc: 'Tractors, drones, harvesters on rent', hireWorkersDesc: 'Skilled farm labor near you',
    sellCropsDesc: 'Best prices for your produce', learnDesc: 'Video tutorials for farming',
    marketPricesDesc: 'Live crop rates and trends', aiAssistantDesc: 'Voice commands in your language',
    liveMarketRate: 'Live Market Rate', partlyCloudy: 'Partly Cloudy', humidity: 'Humidity', wind: 'Wind',
    farmTip: 'Farm Tip', farmTipText: 'Good day for paddy irrigation',
    views: 'views', aiDescription: 'Ask anything about farming in your language. Our AI understands Tamil, Hindi, English, Malayalam, Telugu, and Kannada.',
    aiPrompt1: 'Need a tractor tomorrow', aiPrompt2: 'Show paddy market price', aiPrompt3: 'How to do organic farming?',
    startVoiceAssistant: 'Start Voice Assistant',
    farmerStories: 'Farmer Success Stories', farmerStoriesDesc: 'Hear from farmers who transformed their farming with AgriLink.',
    testimonial1: 'AgriLink helped me find a tractor within 30 minutes. Earlier I had to wait for days. Now farming is much easier!',
    testimonial2: 'I sold my paddy crop at 15% higher price through AgriLink marketplace. The market price feature is very useful.',
    testimonial3: 'The learning videos taught me drone spraying techniques. My crop yield increased by 20% this season.',
    farmerCoimbatore: 'Farmer, Coimbatore', farmerSalem: 'Farmer, Salem', farmerErode: 'Farmer, Erode',
    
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
