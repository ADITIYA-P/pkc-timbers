const fs = require('fs');
const path = require('path');

const headerPath = path.join(__dirname, 'partials', 'header.html');
const footerPath = path.join(__dirname, 'partials', 'footer.html');

const headerHtml = fs.readFileSync(headerPath, 'utf8').trim();
const footerHtml = fs.readFileSync(footerPath, 'utf8').trim();

function fixLinks(html, depth) {
    const prefix = depth === 0 ? '' : '../';
    // Replace href="/..." with href="prefix..."
    let fixed = html.replace(/href="\/([^"]*)"/g, `href="${prefix}$1"`);
    // Replace src="/..." with src="prefix..."
    fixed = fixed.replace(/src="\/([^"]*)"/g, `src="${prefix}$1"`);
    return fixed;
}

const rootFiles = ['index.html', 'about.html', 'products.html', 'estimator.html', 'gallery.html', 'contact.html', 'woodworks.html'];
const productFiles = ['aac-blocks.html', 'plumbing-sanitary.html', 'timber-doors.html', 'roofing-sheets.html', 'hardware-fittings.html'];

function processFile(filePath, depth) {
    if (!fs.existsSync(filePath)) {
        console.log('Skipping non-existent file:', filePath);
        return;
    }
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Process Header
    const localHeader = fixLinks(headerHtml, depth);
    if (content.includes('<div id="site-header"></div>')) {
        content = content.replace('<div id="site-header"></div>', `<div id="site-header">\n${localHeader}\n</div>`);
    } else {
        content = content.replace(/<div id="site-header">[\s\S]*?<\/nav>\s*<\/div>/, `<div id="site-header">\n${localHeader}\n</div>`);
    }
    
    // Process Footer
    const localFooter = fixLinks(footerHtml, depth);
    if (content.includes('<div id="site-footer"></div>')) {
        content = content.replace('<div id="site-footer"></div>', `<div id="site-footer">\n${localFooter}\n</div>`);
    } else {
        content = content.replace(/<div id="site-footer">[\s\S]*?<\/footer>\s*<\/div>/, `<div id="site-footer">\n${localFooter}\n</div>`);
    }
    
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

console.log('Finished updating inlined partials.');
