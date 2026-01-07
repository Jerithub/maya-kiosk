/**
 * Main Application - Maya School Information Kiosk
 * Handles UI rendering, event listeners, and orchestrates voice interaction
 */

// Initialize modules
const voiceInput = new VoiceInputHandler();
const voiceOutput = new VoiceOutputPlayer();
const intentMatcher = new IntentMatcher(faqDatabase);
const stateManager = new StateManager();

// DOM elements
let appContainer;
let responseTitle;
let responseSubtitle;
let responseText;
let suggestedActionsContainer;
let micButton;
let listeningIndicator;
let playbackControls;

// Initialize app
function initializeApp() {
  renderUI();
  setupEventListeners();
  showWelcomeMessage();
}

function renderUI() {
  appContainer = document.getElementById('app');

  appContainer.innerHTML = `
    <!-- Header -->
    <header class="bg-white shadow-md">
      <div class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
            <span class="text-white text-xl font-bold">M</span>
          </div>
          <h1 class="text-2xl font-bold text-gray-800">Maya School Information Kiosk</h1>
        </div>
        <button id="help-button" class="text-blue-600 hover:text-blue-800 transition" aria-label="Help">
          <span class="text-2xl">❓</span>
        </button>
      </div>
    </header>

    <!-- Main Container -->
    <main class="max-w-6xl mx-auto p-4 md:p-6">
      <div class="flex flex-col md:flex-row gap-6">

        <!-- Persona Display -->
        <div class="w-full md:w-2/5 rounded-lg overflow-hidden shadow-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-end"
             style="min-height: 400px; position: relative;">
          <div class="p-6 text-white">
            <h2 class="text-2xl font-bold">Ms. Asha</h2>
            <p class="text-sm opacity-90">Admissions Counselor</p>
          </div>
        </div>

        <!-- Response Panel -->
        <div class="w-full md:w-3/5 bg-white rounded-lg shadow-lg p-6">
          <div class="mb-4">
            <h2 id="response-title" class="text-2xl font-bold text-blue-600 mb-2">Welcome!</h2>
            <p id="response-subtitle" class="text-sm text-gray-600"></p>
          </div>

          <p id="response-text" class="text-lg leading-relaxed text-gray-700 mb-6" aria-live="polite" aria-atomic="true">
            Press the microphone button and ask me anything about our school!
          </p>

          <!-- Playback Controls -->
          <div id="playback-controls" class="hidden mb-4 flex items-center gap-2">
            <span class="text-sm text-gray-600">Speed:</span>
            <button class="speed-btn px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm" data-speed="0.8">0.8x</button>
            <button class="speed-btn px-3 py-1 rounded bg-blue-600 text-white text-sm" data-speed="1.0">1.0x</button>
            <button class="speed-btn px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm" data-speed="1.2">1.2x</button>
          </div>

          <!-- Suggested Actions -->
          <div id="suggested-actions" class="flex flex-wrap gap-2">
            <!-- Buttons will be inserted here -->
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <button id="mic-button"
                class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-xl font-bold transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                aria-label="Press to ask a question">
          <span class="text-3xl">🎤</span>
          <span>Ask a Question</span>
        </button>

        <button id="home-button"
                class="bg-gray-400 hover:bg-gray-500 text-white px-8 py-4 rounded-lg text-xl font-bold transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                aria-label="Go to home">
          <span class="text-2xl">🏠</span>
          <span>Home</span>
        </button>
      </div>

      <!-- Listening Indicator -->
      <div id="listening-indicator" class="hidden text-center mt-6" role="status" aria-live="assertive">
        <p class="text-gray-600 text-lg mb-2">Listening...</p>
        <div class="flex justify-center gap-1">
          <div class="w-2 h-8 bg-blue-600 rounded wave-bar" style="animation-delay: 0s"></div>
          <div class="w-2 h-8 bg-blue-600 rounded wave-bar" style="animation-delay: 0.1s"></div>
          <div class="w-2 h-8 bg-blue-600 rounded wave-bar" style="animation-delay: 0.2s"></div>
          <div class="w-2 h-8 bg-blue-600 rounded wave-bar" style="animation-delay: 0.3s"></div>
          <div class="w-2 h-8 bg-blue-600 rounded wave-bar" style="animation-delay: 0.4s"></div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="mt-12 py-6 bg-gray-100 text-center text-gray-600">
      <p class="text-sm">Maya School Information Kiosk &copy; 2026</p>
      <p class="text-xs mt-1">Powered by Web Speech API</p>
    </footer>
  `;

  // Get DOM references
  responseTitle = document.getElementById('response-title');
  responseSubtitle = document.getElementById('response-subtitle');
  responseText = document.getElementById('response-text');
  suggestedActionsContainer = document.getElementById('suggested-actions');
  micButton = document.getElementById('mic-button');
  listeningIndicator = document.getElementById('listening-indicator');
  playbackControls = document.getElementById('playback-controls');
}

function setupEventListeners() {
  // Microphone button
  micButton.addEventListener('click', handleMicButtonClick);

  // Home button
  document.getElementById('home-button').addEventListener('click', resetConversation);

  // Help button
  document.getElementById('help-button').addEventListener('click', showHelp);

  // Voice input handlers
  voiceInput.onStart(() => {
    stateManager.setListening(true);
    listeningIndicator.classList.remove('hidden');
    micButton.disabled = true;
    micButton.classList.add('opacity-50', 'cursor-not-allowed');
  });

  voiceInput.onEnd(() => {
    stateManager.setListening(false);
    listeningIndicator.classList.add('hidden');
    micButton.disabled = false;
    micButton.classList.remove('opacity-50', 'cursor-not-allowed');
  });

  voiceInput.onResult((transcript, confidence) => {
    handleUserInput(transcript);
  });

  voiceInput.onError((error) => {
    handleVoiceError(error);
  });

  // Voice output handlers
  voiceOutput.onPlay(() => {
    stateManager.setPlaying(true);
  });

  voiceOutput.onEnd(() => {
    stateManager.setPlaying(false);
  });

  voiceOutput.onError((error) => {
    // Silent error handling - audio failure is gracefully degraded
  });

  // Playback speed buttons
  document.querySelectorAll('.speed-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const speed = parseFloat(btn.dataset.speed);
      voiceOutput.setSpeed(speed);
      stateManager.setPlaybackSpeed(speed);

      // Update active button
      document.querySelectorAll('.speed-btn').forEach(b => {
        b.classList.remove('bg-blue-600', 'text-white');
        b.classList.add('bg-gray-200');
      });
      btn.classList.add('bg-blue-600', 'text-white');
      btn.classList.remove('bg-gray-200');
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !stateManager.getState().isListening) {
      handleMicButtonClick();
    }
    if (e.key === 'Escape') {
      resetConversation();
    }
  });
}

function handleMicButtonClick() {
  if (!voiceInput.supported) {
    alert('Voice input is not supported in your browser. Please try Chrome or Safari.');
    return;
  }

  voiceInput.start();
}

function handleUserInput(transcript) {
  // Input validation - sanitize transcript
  const sanitized = transcript.trim().slice(0, 500); // Limit length
  if (!sanitized || sanitized.length < 2) {
    // Invalid input - silently ignore
    return;
  }

  // Add to conversation history
  stateManager.addToHistory('user', sanitized);

  // Detect intent
  const intent = intentMatcher.detectIntent(sanitized);

  // Update current topic
  stateManager.updateTopic(intent);

  // Get response
  const response = intentMatcher.getResponse(intent);

  // Display response
  displayResponse(response);

  // Play voice
  if (response.response.audioUrl) {
    voiceOutput.play(response.response.audioUrl);
  }

  // Add to history
  stateManager.addToHistory('assistant', response.response.text, intent);
}

function displayResponse(faqData) {
  // Update title
  responseTitle.textContent = faqData.title;
  responseTitle.style.color = faqData.visualElements.color;

  // Update subtitle
  responseSubtitle.textContent = faqData.subtitle;

  // Update response text
  responseText.textContent = faqData.response.text;

  // Show playback controls if audio is available
  if (faqData.response.audioUrl) {
    playbackControls.classList.remove('hidden');
  } else {
    playbackControls.classList.add('hidden');
  }

  // Update suggested actions
  renderSuggestedActions(faqData.followUpActions);

  // Focus management - move focus to title for screen reader announcement
  responseTitle.setAttribute('tabindex', '-1');
  responseTitle.focus();
}

function renderSuggestedActions(actions) {
  suggestedActionsContainer.innerHTML = '';
  actions.forEach(action => {
    const button = document.createElement('button');
    button.className = 'px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition flex items-center gap-2 text-sm font-medium';
    button.setAttribute('aria-label', action.label);

    const iconSpan = document.createElement('span');
    iconSpan.textContent = action.icon;

    const labelSpan = document.createElement('span');
    labelSpan.textContent = action.label;

    button.appendChild(iconSpan);
    button.appendChild(labelSpan);

    button.addEventListener('click', () => handleSuggestedAction(action.intent));
    suggestedActionsContainer.appendChild(button);
  });
}

function handleSuggestedAction(intent) {
  const response = intentMatcher.getResponse(intent);
  displayResponse(response);

  if (response.response.audioUrl) {
    voiceOutput.play(response.response.audioUrl);
  }

  stateManager.updateTopic(intent);
  stateManager.addToHistory('user', `[Button: ${intent}]`);
  stateManager.addToHistory('assistant', response.response.text, intent);
}

function showWelcomeMessage() {
  const welcomeData = {
    title: 'Welcome!',
    subtitle: 'Your school information assistant',
    visualElements: { icon: '👋', color: '#2563EB' },
    response: {
      text: 'Press the microphone button and ask me anything about our school!',
      audioUrl: null // Generate with: npm run generate-audio
    },
    followUpActions: [
      { label: 'Programs', intent: 'programs_inquiry', icon: '📚' },
      { label: 'Apply', intent: 'admissions_inquiry', icon: '📝' },
      { label: 'Costs', intent: 'cost_inquiry', icon: '💰' },
      { label: 'Visit', intent: 'campus_inquiry', icon: '🏫' }
    ]
  };

  displayResponse(welcomeData);
}

function resetConversation() {
  stateManager.reset();
  voiceOutput.stop();
  showWelcomeMessage();
}

function handleVoiceError(error) {
  let message = 'Something went wrong. Please try again.';

  switch (error) {
    case 'no-speech':
      message = 'I didn\'t hear anything. Please try again or tap a button below.';
      break;
    case 'not-allowed':
      message = 'Microphone access is required. Please enable it in your browser settings.';
      break;
    case 'network':
      message = 'Network error. Please check your connection and try again.';
      break;
  }

  alert(message);
}

function showHelp() {
  alert(`How to use this kiosk:

1. Press the microphone button 🎤
2. Ask your question (e.g., "What programs do you offer?")
3. Listen to the response
4. Tap suggested buttons for more information
5. Press Home 🏠 to start over

You can also adjust playback speed if needed.

Keyboard shortcuts:
- Enter: Start listening
- Escape: Go home`);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeApp);

