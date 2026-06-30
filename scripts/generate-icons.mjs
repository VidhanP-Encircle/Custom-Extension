import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const iconsDir = path.join(__dirname, '../public/icons');

// Create the icons directory if it doesn't exist
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

const sizes = [16, 48, 128];

async function downloadIcon(size) {
  const iconPath = path.join(iconsDir, `icon-${size}.png`);
  // A simple blue placeholder image
  const url = `https://placehold.co/${size}x${size}/3b82f6/ffffff.png?text=V`;

  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download icon, status code: ${response.statusCode}`));
        return;
      }
      const fileStream = fs.createWriteStream(iconPath);
      response.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`Downloaded icon: ${iconPath}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(iconPath, () => reject(err));
    });
  });
}

async function generateIcons() {
  try {
    for (const size of sizes) {
      await downloadIcon(size);
    }
    console.log('All icons generated successfully.');
  } catch (err) {
    console.error('Error generating icons:', err);
  }
}

generateIcons();
