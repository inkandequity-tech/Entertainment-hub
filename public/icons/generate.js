// Run with: node public/icons/generate.js
// Requires: npm install -g canvas (or use online tool)
// Alternatively use: npx pwa-asset-generator

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
console.log('Generate PNG icons from icon.svg for sizes:', sizes.join(', '));
console.log('Use: npx pwa-asset-generator public/icons/icon.svg public/icons');
