# Browser Activity Recorder Chrome Extension

A Chrome extension that records browser activities with a simple click. No popup required - just click the extension icon to start/stop recording.

## Features

- **One-click recording**: Click the extension icon to start recording, click again to stop
- **No popup**: Recording starts immediately without any popup dialogs
- **Visual indicator**: A red recording icon appears in the top-right corner of the page
- **Auto-save**: Recordings are automatically saved to your Downloads folder

## Installation

### Step 1: Generate Icons (Required)

Before installing the extension, you need to create the icon files:

**Easiest Method - Using HTML Generator:**
1. Open `tools/generate-icons.html` in your web browser
2. Click "Generate Icons" button
3. Right-click each canvas and select "Save image as..."
4. Save them in the `icons/` directory as: `icon16.png`, `icon48.png`, `icon128.png`
5. Click "Generate Recording Icons" button
6. Right-click each canvas and save in the `icons/` directory as: `icon16-recording.png`, `icon48-recording.png`, `icon128-recording.png`

**Alternative Method - Using Python:**
```bash
cd tools
pip install Pillow  # or use a virtual environment
python3 generate-icons.py
```

**Alternative Method - Using Node.js:**
```bash
cd tools
npm install canvas
node generate-icons.js
```

### Step 2: Install Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in the top-right corner)
3. Click "Load unpacked"
4. Select the folder containing this extension
5. The extension icon should now appear in your Chrome toolbar

## Usage

1. Navigate to any webpage you want to record
2. Click the extension icon in the Chrome toolbar to start recording
3. A red recording indicator will appear in the top-right corner
4. Click the extension icon again to stop recording
5. The recording will be automatically saved to your Downloads folder as `browser-recording-[timestamp].webm`

## Project Structure

```
VoDQA/
├── manifest.json          # Extension configuration
├── src/                   # Extension source files
│   ├── background.js      # Service worker - handles recording logic
│   ├── content.js         # Content script - manages recording indicator
│   ├── offscreen.js       # Offscreen document - handles MediaRecorder
│   ├── offscreen.html     # Offscreen document HTML
│   └── styles.css         # Styles for recording indicator
├── icons/                  # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   ├── icon128.png
│   ├── icon16-recording.png
│   ├── icon48-recording.png
│   └── icon128-recording.png
├── tools/                  # Utility scripts for icon generation
│   ├── generate-icons.html
│   ├── generate-icons.js
│   └── generate-icons.py
├── README.md
└── package.json
```

## Creating Icons

The extension requires icon files in the `icons/` directory. You can:

1. Use the provided tools in the `tools/` directory (see Step 1 above)
2. Create simple icons using any image editor (16x16, 48x48, 128x128 pixels)
3. Download free icons from icon libraries

All icons should be placed in the `icons/` directory:
- `icons/icon16.png`, `icons/icon48.png`, `icons/icon128.png` (default state)
- `icons/icon16-recording.png`, `icons/icon48-recording.png`, `icons/icon128-recording.png` (recording state)

## Permissions

This extension requires the following permissions:
- `tabCapture` - To capture tab content for recording
- `activeTab` - To access the current tab
- `downloads` - To save recordings to Downloads folder
- `storage` - To manage recording state

## Technical Details

- **Manifest V3** compatible extension
- Uses Chrome's `tabCapture` API for screen recording
- Uses offscreen document for MediaRecorder (required in Manifest V3)
- Records in WebM format with VP9/VP8 codec
- Saves files using Chrome's `downloads` API to Downloads folder
- Content script injects a visual recording indicator overlay

## Troubleshooting

- If recording doesn't start, check the browser console for errors
- Make sure you've granted necessary permissions when prompted
- Some websites may block content script injection - try a different page
- Recordings are saved in WebM format - use a compatible video player

