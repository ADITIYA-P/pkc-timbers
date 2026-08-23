const fs = require('fs');
const path = require('path');

const headerPath = path.join(__dirname, 'partials', 'header.html');
const footerPath = path.join(__dirname, 'partials', 'footer.html');

const headerHtml = fs.readFileSync(headerPath, 'utf8');
const footerHtml = fs.readFileSync(footerPath, 'utf8');

function fixLinks(html, depth) {
    const prefix = depth === 0 ? '' : '../';
    // Replace href="/..." with href="prefix..."
    let fixed = html.replace(/href="\/([^"]*)"/g, `href="${prefix}$1"`);
    // Replace src="/..." with src="prefix..."
    fixed = fixed.replace(/src="\/([^"]*)"/g, `src="${prefix}$1"`);
    return fixed;
}

const rootFiles = ['index.html', 'about.html', 'products.html', 'estimator.html', 'gallery.html', 'contact.html'];
const productFiles = ['aac-blocks.html', 'plumbing-sanitary.html', 'timber-doors.html', 'roofing-sheets.html', 'hardware-fittings.html'];

function processFile(filePath, depth) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Process Header
    const localHeader = fixLinks(headerHtml, depth);
    content = content.replace('<div id="site-header"></div>', `<div id="site-header">\n${localHeader}\n</div>`);
    
    // Process Footer
    const localFooter = fixLinks(footerHtml, depth);
    content = content.replace('<div id="site-footer"></div>', `<div id="site-footer">\n${localFooter}\n</div>`);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Processed:', filePath);
}

// Process Root Files
rootFiles.forEach(f => {
    processFile(path.join(__dirname, f), 0);
});

// Process Product Files
productFiles.forEach(f => {
    processFile(path.join(__dirname, 'products', f), 1);
});

// Update include.js to remove fetch logic
const includeJsPath = path.join(__dirname, 'js', 'include.js');
let includeJs = fs.readFileSync(includeJsPath, 'utf8');
includeJs = includeJs.replace(/const loadPartial = [\s\S]*?\]\)\.then\(\(\) => \{/, `
  // Header and footer are now inlined. Just run initialization.
  const init = () => {
`);
includeJs = includeJs.replace(/    \/\/ Let the rest of the page \(main\.js\) know partials are ready\n    document\.dispatchEvent\(new CustomEvent\('partialsLoaded'\)\);\n  \}\);/g, `
    // Let the rest of the page (main.js) know partials are ready
    document.dispatchEvent(new CustomEvent('partialsLoaded'));
  };
  init();
`);
fs.writeFileSync(includeJsPath, includeJs, 'utf8');
console.log('Updated include.js');
