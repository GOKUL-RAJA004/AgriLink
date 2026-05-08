const fs = require('fs');
const path = require('path');

const categories = ['Crop Cultivation', 'Organic Farming', 'Drone Spraying', 'Machinery Usage', 'Pest Control', 'Irrigation Methods', 'Fertilizer Management', 'Government Schemes', 'Market Price Awareness'];
const languages = ['ta', 'en', 'hi', 'ml', 'te', 'kn'];

const mockTitles = {
  'Crop Cultivation': 'Complete Guide to Cultivating',
  'Organic Farming': 'Organic Farming Techniques for',
  'Drone Spraying': 'Using Drones for Spraying',
  'Machinery Usage': 'How to safely operate',
  'Pest Control': 'Modern Pest Control for',
  'Irrigation Methods': 'Water Saving Irrigation for',
  'Fertilizer Management': 'Best Fertilizer Management for',
  'Government Schemes': 'Latest Government Schemes for Farmers',
  'Market Price Awareness': 'How to Track Market Prices'
};

const imagesArr = ['images.videoTiller', 'images.videoDrone', 'images.videoOrganic', 'images.videoPaddy', 'images.videoTractor', 'images.videoIrrigation', 'images.videoCoconut', 'images.videoHarvester'];
const mockVideos = [];

for (let i = 1; i <= 60; i++) {
  const cat = categories[i % categories.length];
  const lang = languages[i % languages.length];
  const thumb = imagesArr[i % imagesArr.length];
  
  mockVideos.push(`  { id: 'v${i}', title: '${mockTitles[cat]} ${i}', thumbnail: ${thumb}, duration: '${10 + (i % 5)}:${(i * 7) % 60 < 10 ? "0" : ""}${(i * 7) % 60}', category: '${cat}', language: '${lang}', views: ${1000 + i * 234}, description: 'A detailed guide on ${cat.toLowerCase()} in ${lang} language to help farmers increase their yield.', youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }`);
}

const replacement = `// ═══════════════════════════════════════════════════════
// LEARNING VIDEOS
// ═══════════════════════════════════════════════════════
export const videos: Video[] = [
${mockVideos.join(',\n')}
];`;

const filePath = path.join(__dirname, '..', 'src', 'data', 'mockData.ts');
let content = fs.readFileSync(filePath, 'utf-8');

const regex = /\/\/ ═══════════════════════════════════════════════════════\n\/\/ LEARNING VIDEOS \(unchanged\)\n\/\/ ═══════════════════════════════════════════════════════\nexport const videos: Video\[\] = \[\s*\{.*?\}\s*,?\s*.*?\];/gs;

content = content.replace(regex, replacement);

fs.writeFileSync(filePath, content);
console.log('done');
