import fs from 'fs';
import path from 'path';
import archiver from 'archiver';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read version from package.json
const packageJsonPath = path.join(__dirname, '../package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
const version = packageJson.version;

const outputDir = path.join(__dirname, '..');
const distDir = path.join(__dirname, '../dist');
const zipFileName = `${packageJson.name}-v${version}.zip`;
const zipFilePath = path.join(outputDir, zipFileName);

// Check if dist exists
if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run `npm run build` first.');
  process.exit(1);
}

const output = fs.createWriteStream(zipFilePath);
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level.
});

output.on('close', function() {
  console.log(`Extension packaged successfully: ${zipFileName}`);
  console.log(`Size: ${(archive.pointer() / 1024).toFixed(2)} KB`);
});

archive.on('error', function(err) {
  throw err;
});

archive.pipe(output);
archive.directory(distDir, false);
archive.finalize();
