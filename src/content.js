let recordingIndicator = null;

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startRecording') {
    showRecordingIcon();
  } else if (request.action === 'stopRecording') {
    hideRecordingIcon();
  }
});

function showRecordingIcon() {
  // Remove existing indicator if any
  if (recordingIndicator) {
    recordingIndicator.remove();
  }

  // Create recording indicator
  recordingIndicator = document.createElement('div');
  recordingIndicator.id = 'recording-indicator';
  recordingIndicator.innerHTML = `
    <div class="recording-dot"></div>
    <span class="recording-text">Recording</span>
  `;

  document.body.appendChild(recordingIndicator);
}

function hideRecordingIcon() {
  if (recordingIndicator) {
    recordingIndicator.remove();
    recordingIndicator = null;
  }
}

// Clean up on page unload
window.addEventListener('beforeunload', () => {
  if (recordingIndicator) {
    recordingIndicator.remove();
  }
});

