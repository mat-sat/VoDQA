// Offscreen document for handling MediaRecorder in Manifest V3
let mediaRecorder = null;
let recordedChunks = [];
let stream = null;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'startRecording') {
    startRecording(message.streamId).then(() => {
      sendResponse({ success: true });
    }).catch((error) => {
      sendResponse({ success: false, error: error.message });
    });
    return true; // Keep channel open for async response
  } else if (message.action === 'stopRecording') {
    stopRecording().then(() => {
      sendResponse({ success: true });
    }).catch((error) => {
      sendResponse({ success: false, error: error.message });
    });
    return true;
  }
});

async function startRecording(streamId) {
  try {
    // Get the media stream using getUserMedia with the stream ID
    // Format for tab capture in Chrome extensions
    const constraints = {
      audio: {
        mandatory: {
          chromeMediaSource: 'tab',
          chromeMediaSourceId: streamId
        }
      },
      video: {
        mandatory: {
          chromeMediaSource: 'tab',
          chromeMediaSourceId: streamId
        }
      }
    };
    
    stream = await navigator.mediaDevices.getUserMedia(constraints);

    // Create MediaRecorder
    const options = {
      mimeType: 'video/webm;codecs=vp9',
      videoBitsPerSecond: 2500000
    };

    // Fallback to VP8 if VP9 is not supported
    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
      options.mimeType = 'video/webm;codecs=vp8';
    }

    // Fallback to default if VP8 is not supported
    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
      options.mimeType = 'video/webm';
    }

    mediaRecorder = new MediaRecorder(stream, options);
    recordedChunks = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = async () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      await saveRecording(blob);
      
      // Stop all tracks
      stream.getTracks().forEach(track => track.stop());
      stream = null;
    };

    // Start recording
    mediaRecorder.start(1000); // Collect data every second

  } catch (error) {
    console.error('Error starting recording in offscreen:', error);
    throw error;
  }
}

async function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
}

async function saveRecording(blob) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  const filename = `browser-recording-${timestamp}.webm`;

  // Convert blob to data URL
  const reader = new FileReader();
  reader.onloadend = () => {
    const dataUrl = reader.result;

    // Send to background script to save
    chrome.runtime.sendMessage({
      action: 'saveRecording',
      dataUrl: dataUrl,
      filename: filename
    });
  };
  reader.readAsDataURL(blob);
}

