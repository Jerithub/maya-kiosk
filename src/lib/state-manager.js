/**
 * State Manager - Conversation state and history
 * Manages conversation state and history with localStorage persistence
 */

class StateManager {
  constructor() {
    this.state = {
      currentTopic: null,
      conversationHistory: [],
      isListening: false,
      isPlaying: false,
      playbackSpeed: 1.0,
      lastInteraction: Date.now()
    };

    // Load from localStorage if available
    this.loadState();
  }

  updateTopic(intent) {
    this.state.currentTopic = intent;
    this.state.lastInteraction = Date.now();
    this.saveState();
  }

  addToHistory(role, content, intent = null) {
    this.state.conversationHistory.push({
      role,
      content,
      intent,
      timestamp: Date.now()
    });
    this.saveState();
  }

  setListening(isListening) {
    this.state.isListening = isListening;
  }

  setPlaying(isPlaying) {
    this.state.isPlaying = isPlaying;
  }

  setPlaybackSpeed(speed) {
    this.state.playbackSpeed = speed;
    this.saveState();
  }

  getState() {
    return { ...this.state };
  }

  reset() {
    this.state = {
      currentTopic: null,
      conversationHistory: [],
      isListening: false,
      isPlaying: false,
      playbackSpeed: 1.0,
      lastInteraction: Date.now()
    };
    this.saveState();
  }

  saveState() {
    try {
      localStorage.setItem('kioskState', JSON.stringify(this.state));
    } catch (error) {
      // Silent failure - state persistence is not critical
    }
  }

  loadState() {
    try {
      const saved = localStorage.getItem('kioskState');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with defaults to handle version changes
        this.state = { ...this.state, ...parsed };
        // Reset listening/playing states (session-specific)
        this.state.isListening = false;
        this.state.isPlaying = false;
      }
    } catch (error) {
      // Silent failure - fallback to default state
    }
  }
}
