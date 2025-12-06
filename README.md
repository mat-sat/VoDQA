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
1. Open `generate-icons.html` in your web browser
2. Click "Generate Icons" button
3. Right-click each canvas and select "Save image as..."
4. Save them as: `icon16.png`, `icon48.png`, `icon128.png`
5. Click "Generate Recording Icons" button
6. Right-click each canvas and save as: `icon16-recording.png`, `icon48-recording.png`, `icon128-recording.png`

**Alternative Method - Using Python:**
```bash
pip install Pillow  # or use a virtual environment
python3 generate-icons.py
```

**Alternative Method - Using Node.js:**
```bash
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

## Files Structure

- `manifest.json` - Extension configuration
- `background.js` - Handles recording logic and icon clicks
- `content.js` - Manages the recording indicator overlay
- `styles.css` - Styles for the recording indicator
- `icon*.png` - Extension icons (need to be created)

## Creating Icons

The extension requires icon files. You can:

1. Create simple icons using any image editor (16x16, 48x48, 128x128 pixels)
2. Use the provided `generate-icons.html` file in a browser to generate basic icons
3. Download free icons from icon libraries

For the recording state, create red versions of the icons named:
- `icon16-recording.png`
- `icon48-recording.png`
- `icon128-recording.png`

## Permissions

This extension requires the following permissions:
- `tabCapture` - To capture tab content for recording
- `activeTab` - To access the current tab
- `downloads` - To save recordings to Downloads folder
- `storage` - To manage recording state

## Technical Details

- Uses Chrome's `tabCapture` API for screen recording
- Records in WebM format with VP9/VP8 codec
- Saves files using Chrome's `downloads` API
- Content script injects a visual recording indicator

## Troubleshooting

- If recording doesn't start, check the browser console for errors
- Make sure you've granted necessary permissions when prompted
- Some websites may block content script injection - try a different page
- Recordings are saved in WebM format - use a compatible video player

