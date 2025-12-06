let isRecording = false;
let currentTabId = null;
let offscreenDocumentId = null;

// Helper function to safely set icon with error handling
// Disabled icon change due to Chrome extension path issues - visual indicator on page is sufficient
function setIconSafely(iconPaths, tabId = null) {
  // Icon change disabled - the red recording indicator on the page provides visual feedback
  // This avoids "Failed to fetch" errors that don't affect functionality
  return Promise.resolve();
  
  /* Original implementation (disabled due to path issues):
  return new Promise((resolve) => {
    const iconOptions = { path: iconPaths };
    if (tabId) {
      iconOptions.tabId = tabId;
    }
    
    chrome.action.setIcon(iconOptions, () => {
      if (chrome.runtime.lastError) {
        console.debug('Icon change failed (non-critical):', chrome.runtime.lastError.message);
      }
      resolve();
    });
  });
  */
}

// Handle extension icon click
chrome.action.onClicked.addListener(async (tab) => {
  if (!isRecording) {
    // Start recording
    await startRecording(tab);
  } else {
    // Stop recording
    await stopRecording();
  }
});

// Handle messages from offscreen document
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'saveRecording') {
    saveRecording(message.dataUrl, message.filename);
    sendResponse({ success: true });
  }
});

async function startRecording(tab) {
  try {
    currentTabId = tab.id;
    
    // Ensure the tab is active
    await chrome.tabs.update(tab.id, { active: true });
    
    // Get the media stream ID
    const streamId = await new Promise((resolve, reject) => {
      chrome.tabCapture.getMediaStreamId({
        targetTabId: tab.id
      }, (id) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else if (id) {
          resolve(id);
        } else {
          reject(new Error('Failed to get media stream ID'));
        }
      });
    });

    // Create or get offscreen document
    await createOffscreenDocument();
    
    // Wait a bit for offscreen document to be ready
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Send message to offscreen document to start recording
    const response = await new Promise((resolve) => {
      chrome.runtime.sendMessage({
        action: 'startRecording',
        streamId: streamId
      }, (response) => {
        resolve(response);
      });
    });

    if (!response || !response.success) {
      throw new Error(response?.error || 'Failed to start recording');
    }

    isRecording = true;

    // Notify content script to show recording icon
    chrome.tabs.sendMessage(tab.id, { action: 'startRecording' }).catch(() => {
      // Ignore errors if content script isn't loaded
    });

    // Update icon to indicate recording state (non-blocking, fire-and-forget)
    setIconSafely({
      16: 'icons/icon16-recording.png',
      48: 'icons/icon48-recording.png',
      128: 'icons/icon128-recording.png'
    }, tab.id).catch(() => {
      // Silently ignore icon errors - recording is more important
    });

  } catch (error) {
    console.error('Error starting recording:', error);
    isRecording = false;
    currentTabId = null;
  }
}

async function stopRecording() {
  if (!isRecording) return;

  try {
    // Send message to offscreen document to stop recording
    await new Promise((resolve) => {
      chrome.runtime.sendMessage({
        action: 'stopRecording'
      }, (response) => {
        resolve(response);
      });
    });

    isRecording = false;

    // Notify all tabs to hide recording icon
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, { action: 'stopRecording' }).catch(() => {
          // Ignore errors for tabs that don't have content script
        });
      });
    });

    // Reset icon (non-blocking, fire-and-forget)
    setIconSafely({
      16: 'icons/icon16.png',
      48: 'icons/icon48.png',
      128: 'icons/icon128.png'
    }).catch(() => {
      // Silently ignore icon errors
    });

    currentTabId = null;
  } catch (error) {
    console.error('Error stopping recording:', error);
  }
}

async function createOffscreenDocument() {
  // Check if offscreen document already exists
  const clients = await chrome.offscreen.hasDocument();
  if (clients) {
    return;
  }

  // Create offscreen document
  await chrome.offscreen.createDocument({
    url: 'src/offscreen.html',
    reasons: ['USER_MEDIA'],
    justification: 'Recording browser tab content'
  });
}

function saveRecording(dataUrl, filename) {
  // Use chrome.downloads API to save to Downloads folder
  chrome.downloads.download({
    url: dataUrl,
    filename: filename,
    saveAs: false
  }, (downloadId) => {
    if (chrome.runtime.lastError) {
      console.error('Error saving recording:', chrome.runtime.lastError);
    } else {
      console.log('Recording saved with ID:', downloadId);
    }
  });
}

