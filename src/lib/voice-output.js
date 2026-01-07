/**
 * Voice Output Player - Web Speech API speechSynthesis
 * Synthesizes speech from text using browser's built-in TTS
 */

class VoiceOutputPlayer {
  constructor() {
    // Check browser support
    this.synth = window.speechSynthesis;
    this.supported = !!this.synth;

    this.currentUtterance = null;
    this.playbackSpeed = 1.0;
    this.isPlaying = false;
    this.selectedVoice = null;

    // Callbacks
    this.onPlayCallback = null;
    this.onEndCallback = null;
    this.onErrorCallback = null;

    // Load voices when available
    this.voicesLoaded = false;
    if (this.supported) {
      this.loadVoices();
      // Handle async voice loading (Chrome)
      this.synth.onvoiceschanged = () => this.loadVoices();
    }
  }

  loadVoices() {
    const voices = this.synth.getVoices();
    if (voices.length > 0) {
      this.voicesLoaded = true;
      // Try to find a good female voice
      this.selectedVoice = voices.find(voice =>
        voice.name.includes('Female') ||
        voice.name.includes('Google US English') ||
        voice.name.includes('Samantha') ||
        (voice.lang.startsWith('en') && voice.name.includes('Female'))
      ) || voices.find(voice => voice.lang.startsWith('en-US')) || voices[0];
    }
  }

  play(text) {
    if (!this.supported) return;

    // Stop any current speech
    this.stop();

    this.currentUtterance = new SpeechSynthesisUtterance(text);
    this.currentUtterance.rate = this.playbackSpeed;
    this.currentUtterance.pitch = 1.0;
    this.currentUtterance.volume = 1.0;

    // Set voice if available
    if (this.selectedVoice) {
      this.currentUtterance.voice = this.selectedVoice;
    }

    // Event handlers
    this.currentUtterance.onstart = () => {
      this.isPlaying = true;
      if (this.onPlayCallback) this.onPlayCallback();
    };

    this.currentUtterance.onend = () => {
      this.isPlaying = false;
      if (this.onEndCallback) this.onEndCallback();
    };

    this.currentUtterance.onerror = (event) => {
      this.isPlaying = false;
      if (this.onErrorCallback) this.onErrorCallback(event);
    };

    // Start speaking
    this.synth.speak(this.currentUtterance);
  }

  stop() {
    if (!this.supported) return;

    if (this.synth.speaking) {
      this.synth.cancel();
    }
    this.isPlaying = false;
  }

  setSpeed(rate) {
    this.playbackSpeed = Math.max(0.5, Math.min(2.0, rate));
    // Update if currently speaking
    if (this.isPlaying && this.currentUtterance) {
      // Need to restart with new speed
      const currentText = this.currentUtterance.text;
      this.stop();
      this.play(currentText);
    }
  }

  onPlay(callback) {
    this.onPlayCallback = callback;
  }

  onEnd(callback) {
    this.onEndCallback = callback;
  }

  onError(callback) {
    this.onErrorCallback = callback;
  }

  // Method to get available voices (for settings/debugging)
  getVoices() {
    return this.supported ? this.synth.getVoices() : [];
  }
}
