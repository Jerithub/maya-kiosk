/**
 * Voice Output Player - Audio playback handler
 * Plays pre-recorded MP3 audio responses
 */

class VoiceOutputPlayer {
  constructor() {
    this.currentAudio = null;
    this.playbackSpeed = 1.0;
    this.isPlaying = false;

    // Callbacks
    this.onPlayCallback = null;
    this.onEndCallback = null;
    this.onErrorCallback = null;

    // Event handler references for cleanup
    this.playHandler = null;
    this.endHandler = null;
    this.errorHandler = null;
  }

  play(audioUrl) {
    // Clean up previous audio and listeners
    if (this.currentAudio) {
      this.currentAudio.pause();
      if (this.playHandler) this.currentAudio.removeEventListener('play', this.playHandler);
      if (this.endHandler) this.currentAudio.removeEventListener('ended', this.endHandler);
      if (this.errorHandler) this.currentAudio.removeEventListener('error', this.errorHandler);
    }

    this.currentAudio = new Audio(audioUrl);
    this.currentAudio.playbackRate = this.playbackSpeed;

    // Create handler references for proper cleanup
    this.playHandler = () => {
      this.isPlaying = true;
      if (this.onPlayCallback) this.onPlayCallback();
    };

    this.endHandler = () => {
      this.isPlaying = false;
      if (this.onEndCallback) this.onEndCallback();
    };

    this.errorHandler = (error) => {
      this.isPlaying = false;
      if (this.onErrorCallback) this.onErrorCallback(error);
    };

    // Attach event listeners
    this.currentAudio.addEventListener('play', this.playHandler);
    this.currentAudio.addEventListener('ended', this.endHandler);
    this.currentAudio.addEventListener('error', this.errorHandler);

    // Start playback
    this.currentAudio.play().catch(error => {
      if (this.onErrorCallback) this.onErrorCallback(error);
    });
  }

  stop() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.isPlaying = false;

      // Clean up event listeners
      if (this.playHandler) this.currentAudio.removeEventListener('play', this.playHandler);
      if (this.endHandler) this.currentAudio.removeEventListener('ended', this.endHandler);
      if (this.errorHandler) this.currentAudio.removeEventListener('error', this.errorHandler);
    }
  }

  setSpeed(rate) {
    this.playbackSpeed = Math.max(0.5, Math.min(2.0, rate));
    if (this.currentAudio) {
      this.currentAudio.playbackRate = this.playbackSpeed;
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
}
