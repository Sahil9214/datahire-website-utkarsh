const fs = require('fs');
const path = require('path');

const publicDir = 'c:/Users/ATM/Desktop/vercel/datahire-website/public';
const files = [
  'Selected Resume Screen.webp',
  'ai-machine-engine.webp',
  'gap-analysis-1.webp',
  'gap-analysis-2.webp',
  'ai-auto-apply.webp'
];

files.forEach(file => {
  const filePath = path.join(publicDir, file);
  if (!fs.existsSync(filePath)) {
    console.log(file, 'does not exist');
    return;
  }
  const stats = fs.statSync(filePath);
  
  // Basic WebP size parser
  const buffer = fs.readFileSync(filePath);
  const header = buffer.toString('ascii', 0, 4);
  const format = buffer.toString('ascii', 8, 12);
  
  let width = 0, height = 0;
  
  if (header === 'RIFF' && format === 'WEBP') {
    const vp8Type = buffer.toString('ascii', 12, 16);
    if (vp8Type === 'VP8 ') {
      // Lossy
      width = buffer.readUInt16LE(26) & 0x3fff;
      height = buffer.readUInt16LE(28) & 0x3fff;
    } else if (vp8Type === 'VP8L') {
      // Lossless
      const val = buffer.readUInt32LE(21);
      width = (val & 0x3fff) + 1;
      height = ((val >> 14) & 0x3fff) + 1;
    } else if (vp8Type === 'VP8X') {
      // Extended
      width = (buffer.readUInt32LE(24) & 0xffffff) + 1;
      height = (buffer.readUInt32LE(27) & 0xffffff) + 1;
    }
  }
  
  console.log(`${file}: size=${stats.size} bytes, dimensions=${width}x${height}`);
});
