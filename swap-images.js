const fs = require('fs');
const path = require('path');

const rootFiles = ['index.html', 'about.html', 'products.html', 'estimator.html', 'gallery.html', 'contact.html'];
const productFiles = ['aac-blocks.html', 'plumbing-sanitary.html', 'timber-doors.html', 'roofing-sheets.html', 'hardware-fittings.html'];

// Map Unsplash photo IDs → local image paths (relative to root pages)
const urlMap = {
  // Hero showroom (main featured image)
  'photo-1541888086435-081440cc0777': 'images/hero-showroom.png',
  // AAC blocks
  'photo-1590381105924-c72589b9ef3f': 'images/aac-blocks.png',
  // Plumbing
  'photo-1581094288338-2314dddb7ecc': 'images/plumbing-sanitary.png',
  // Timber doors
  'photo-1506377247377-2a5b3b417ebb': 'images/timber-doors.png',
  // Roofing
  'photo-1632759162444-14b53f6057a6': 'images/roofing-sheets.png',
  // Hardware
  'photo-1622322055627-7dbb47ec4602': 'images/hardware-fittings.png',
  // About / Gallery showroom stock
  'photo-1504307651254-35680f356dfd': 'images/hero-showroom.png',
};

function replaceUrls(content, prefix) {
  let result = content;
  for (const [photoId, localPath] of Object.entries(urlMap)) {
    // Replace any occurrence of the unsplash URL containing this photo ID
    const regex = new RegExp(
      `https://images\\.unsplash\\.com/` + photoId + `[^"'\\s)]*`,
      'g'
    );
    result = result.replace(regex, prefix + localPath);
  }
  return result;
}

// Root-level files — prefix is '' (same dir as images/)
for (const file of rootFiles) {
  const filePath = path.join(__dirname, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = replaceUrls(content, '');
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Updated:', file);
}

// Product sub-folder files — prefix is '../' to go up one level
for (const file of productFiles) {
  const filePath = path.join(__dirname, 'products', file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = replaceUrls(content, '../');
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Updated: products/' + file);
}
