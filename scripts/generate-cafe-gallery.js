const fs = require('fs');
const path = require('path');
const outPath = path.join(__dirname, '..', 'temp-cafe-images.html');
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sea Salt Cafe Image Gallery</title>
<style>
body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
.card { background: white; border-radius: 12px; padding: 10px; box-shadow: 0 10px 20px rgba(0,0,0,0.08); }
img { width: 100%; height: auto; border-radius: 10px; }
.caption { margin-top: 8px; font-size: 14px; color: #333; }
</style>
</head>
<body>
<h1>Sea Salt Cafe Image Gallery</h1>
<div class="grid">
${Array.from({ length: 89 }, (_, i) => `<div class="card"><img src="/images/cafe-${String(i + 1).padStart(2, '0')}.jpg" alt="cafe-${String(i + 1).padStart(2, '0')}"><div class="caption">cafe-${String(i + 1).padStart(2, '0')}.jpg — index ${i}</div></div>`).join('')}
</div>
</body>
</html>`;
fs.writeFileSync(outPath, html, 'utf8');
console.log('Written', outPath);
