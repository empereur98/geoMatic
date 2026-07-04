import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const srcDir = 'C:\\\\Users\\\\user\\\\.gemini\\\\antigravity-ide\\\\brain\\\\5bda8513-d3cf-43a4-ae0a-8abdd7bff0de';
const destDir = 'C:\\\\Users\\\\user\\\\Desktop\\\\geoMatic\\\\public\\\\images';

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

const files = fs.readdirSync(srcDir);
const pngFiles = files.filter(f => f.endsWith('.png'));

pngFiles.forEach(file => {
    // Extract base name without timestamp e.g. about_team_123.png -> about_team.png
    const baseName = file.substring(0, file.lastIndexOf('_'));
    const newName = baseName + '.png';
    fs.copyFileSync(path.join(srcDir, file), path.join(destDir, newName));
    console.log(`Copied ${file} to ${newName}`);
});

console.log('All images copied successfully!');
