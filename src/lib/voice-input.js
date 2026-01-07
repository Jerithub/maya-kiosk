/**
 * Voice Input Handler - Web Speech API wrapper
 * Captures user speech using browser's native speech recognition
 */

class VoiceInputHandler {
  constructor() {
    // Check browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.supported = false;
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';
    this.recognition.maxAlternatives = 1;

    this.supported = true;
    this.isListening = false;

    // Callbacks
    this.onResultCallback = null;
    this.onErrorCallback = null;
    this.onStartCallback = null;
    this.onEndCallback = null;
  }

  start() {
    if (!this.supported || this.isListening) return;

    try {
      this.recognition.start();
      this.isListening = true;
      if (this.onStartCallback) this.onStartCallback();
    } catch (error) {
      if (this.onErrorCallback) this.onErrorCallback('start-failed');
    }
  }

  stop() {
    if (!this.supported || !this.isListening) return;
    this.recognition.stop();
    this.isListening = false;
  }

  onResult(callback) {
    this.onResultCallback = callback;
    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      callback(transcript, confidence);
    };
  }

  onError(callback) {
    this.onErrorCallback = callback;
    this.recognition.onerror = (event) => {
      this.isListening = false;
      callback(event.error);
    };
  }

  onStart(callback) {
    this.onStartCallback = callback;
  }

  onEnd(callback) {
    this.onEndCallback = callback;
    this.recognition.onend = () => {
      this.isListening = false;
      callback();
    };
  }
}
