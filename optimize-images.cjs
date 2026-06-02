const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'public');
const outputDir = path.join(__dirname, 'dist');

const imageExtensions = ['.jpg', '.jpeg', '.png'];

function ensureDirSync(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function walk(dir) {
    let results = [];
    fs.readdirSync(dir).forEach((file) => {
        const filepath = path.join(dir, file);
        const stat = fs.statSync(filepath);
        if (stat.isDirectory()) {
            results = results.concat(walk(filepath));
        } else {
            results.push(filepath);
        }
    });
    return results;
}

async function processImage(file) {
    const ext = path.extname(file).toLowerCase();
    if (!imageExtensions.includes(ext)) return;

    const relativePath = path.relative(inputDir, file);
    const outputBasePath = path.join(outputDir, path.dirname(relativePath));
    ensureDirSync(outputBasePath);

    const baseName = path.basename(file, ext);
    const inputSize = fs.statSync(file).size;

    try {
        const metadata = await sharp(file).metadata();
        const resizeWidth = metadata.width > 1920 ? 1920 : metadata.width;

        // 1. Fallback (optimized PNG/JPG)
        const fallbackPath = path.join(outputBasePath, baseName + ext);
        await sharp(file)
            .resize({ width: resizeWidth, withoutEnlargement: true })
            .toFormat(ext === '.png' ? 'png' : 'jpeg', {
                quality: 80,
                compressionLevel: 9
            })
            .toFile(fallbackPath);

        // 2. WebP
        const webpPath = path.join(outputBasePath, baseName + '.webp');
        await sharp(file)
            .resize({ width: resizeWidth, withoutEnlargement: true })
            .webp({ quality: 75, alphaQuality: 90 })
            .toFile(webpPath);

        // 3. AVIF
        const avifPath = path.join(outputBasePath, baseName + '.avif');
        await sharp(file)
            .resize({ width: resizeWidth, withoutEnlargement: true })
            .avif({ quality: 50 })
            .toFile(avifPath);

        const webpSize = fs.statSync(webpPath).size;

        console.log(`✅ ${file}`);
        console.log(`   Original → ${(inputSize / 1e6).toFixed(2)} MB`);
        console.log(`   WebP → ${(webpSize / 1e6).toFixed(2)} MB`);
    } catch (err) {
        console.error(`❌ Failed: ${file}`, err);
    }
}

async function run() {
    const files = walk(inputDir);

    await Promise.all(files.map(processImage));
}

run();