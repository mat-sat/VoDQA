const fs = require('fs');
const path = require('path');

// Simple function to create a basic PNG icon using a minimal approach
// Since we can't use canvas without dependencies, we'll create a script
// that can be run with node-canvas if installed, or provide instructions

function generateIconInstructions() {
  const instructions = `
To generate the icon files, you have two options:

Option 1: Use the HTML generator (Recommended)
1. Open generate-icons.html in your browser
2. Click "Generate Icons" and "Generate Recording Icons"
3. Right-click each canvas and save as the appropriate filename

Option 2: Install node-canvas and run this script
1. Run: npm install canvas
2. Run: node generate-icons.js

Option 3: Create icons manually
Create 6 PNG files:
- icon16.png (16x16) - Blue camera icon
- icon48.png (48x48) - Blue camera icon  
- icon128.png (128x128) - Blue camera icon
- icon16-recording.png (16x16) - Red circle icon
- icon48-recording.png (48x48) - Red circle icon
- icon128-recording.png (128x128) - Red circle icon
`;

  console.log(instructions);
}

// Try to use canvas if available
try {
  const { createCanvas } = require('canvas');
  
  function drawIcon(canvas, size, isRecording = false) {
    const ctx = canvas.getContext('2d');
    canvas.width = size;
    canvas.height = size;

    // Background
    if (isRecording) {
      const gradient = ctx.createLinearGradient(0, 0, size, size);
      gradient.addColorStop(0, '#ff4444');
      gradient.addColorStop(1, '#cc0000');
      ctx.fillStyle = gradient;
    } else {
      const gradient = ctx.createLinearGradient(0, 0, size, size);
      gradient.addColorStop(0, '#4a90e2');
      gradient.addColorStop(1, '#357abd');
      ctx.fillStyle = gradient;
    }
    ctx.fillRect(0, 0, size, size);

    // Draw icon
    ctx.fillStyle = 'white';
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.3;

    if (isRecording) {
      // Draw a circle (record button)
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Draw a camera icon
      const cameraSize = size * 0.5;
      const x = centerX - cameraSize / 2;
      const y = centerY - cameraSize / 2;
      
      // Camera body
      ctx.fillRect(x, y + cameraSize * 0.2, cameraSize, cameraSize * 0.6);
      
      // Camera lens
      ctx.fillStyle = '#333';
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.7, 0, Math.PI * 2);
      ctx.fill();
      
      // Flash
      ctx.fillStyle = 'white';
      ctx.fillRect(x + cameraSize * 0.7, y + cameraSize * 0.1, cameraSize * 0.15, cameraSize * 0.15);
    }
  }

  function generateIcons() {
    const sizes = [16, 48, 128];
    
    // Ensure icons directory exists
    const iconsDir = path.join(__dirname, '..', 'icons');
    if (!fs.existsSync(iconsDir)) {
      fs.mkdirSync(iconsDir, { recursive: true });
    }
    
    // Generate normal icons
    sizes.forEach(size => {
      const canvas = createCanvas(size, size);
      drawIcon(canvas, size, false);
      const buffer = canvas.toBuffer('image/png');
      fs.writeFileSync(path.join(iconsDir, `icon${size}.png`), buffer);
      console.log(`Generated icons/icon${size}.png`);
    });

    // Generate recording icons
    sizes.forEach(size => {
      const canvas = createCanvas(size, size);
      drawIcon(canvas, size, true);
      const buffer = canvas.toBuffer('image/png');
      fs.writeFileSync(path.join(iconsDir, `icon${size}-recording.png`), buffer);
      console.log(`Generated icons/icon${size}-recording.png`);
    });

    console.log('\nAll icons generated successfully!');
  }

  generateIcons();
} catch (error) {
  console.log('Canvas package not found. Showing instructions instead...\n');
  generateIconInstructions();
}

