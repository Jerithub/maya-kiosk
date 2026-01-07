# Code Standards & Conventions
**School Information Kiosk - Interactive Prototype**

**Last Updated:** January 7, 2026
**Status:** Pre-Development

---

## Philosophy

This project follows **YAGNI** (You Aren't Gonna Need It), **KISS** (Keep It Simple, Stupid), and **DRY** (Don't Repeat Yourself) principles.

**Core Values:**
- **Simplicity over cleverness:** Clear, readable code over clever tricks
- **Pragmatism over perfection:** Working prototype over perfect architecture
- **Consistency over personal preference:** Team standards over individual style
- **User value over technical purity:** Solve the problem, don't over-engineer

---

## File Organization

### Naming Conventions
- **Files:** `kebab-case.js` (e.g., `voice-input-handler.js`)
- **Components:** `PascalCase.jsx` (e.g., `ResponsePanel.jsx`)
- **Folders:** `kebab-case/` (e.g., `components/`, `utils/`)
- **Constants:** `UPPER_SNAKE_CASE` (e.g., `FAQ_DATABASE.js`)

### Directory Structure (Planned)

```
maya-kiosk/
├── public/                     # Static assets
│   ├── audio/                  # Voice response MP3s
│   ├── images/                 # Logo, persona images
│   └── favicon.ico
│
├── src/                        # Source code (if React/Next.js)
│   ├── components/             # React components
│   │   ├── VoiceInterface.jsx
│   │   ├── PersonaDisplay.jsx
│   │   ├── ResponsePanel.jsx
│   │   └── SuggestedActions.jsx
│   │
│   ├── lib/                    # Core utilities
│   │   ├── voice-input.js      # Speech recognition
│   │   ├── voice-output.js     # Audio playback
│   │   ├── intent-matcher.js   # FAQ detection
│   │   └── state-manager.js    # State handling
│   │
│   ├── data/                   # Static data
│   │   ├── faqs.js             # FAQ database
│   │   └── config.js           # School config
│   │
│   └── styles/                 # Stylesheets
│       └── main.css
│
├── index.html                  # Main entry (if vanilla)
├── script.js                   # Main logic (if vanilla)
├── style.css                   # Styles (if vanilla)
└── package.json                # Dependencies
```

### File Size Guidelines
- **Single file:** Max 300 lines (split if larger)
- **Functions:** Max 50 lines (extract if larger)
- **Components:** Max 200 lines (split if larger)

---

## JavaScript Standards

### Code Style
- **Indentation:** 2 spaces (no tabs)
- **Quotes:** Single quotes for strings, double quotes for HTML attributes
- **Semicolons:** Required (always use)
- **Line length:** Max 100 characters (soft limit)

### Variable Naming
```javascript
// GOOD
const isListening = false;
const currentTopic = 'programs';
const faqDatabase = {};

// BAD
const listening = 0;           // Not descriptive
const x = 'programs';           // Not descriptive
const data = {};                // Too generic
```

### Function Naming
```javascript
// GOOD: Clear, descriptive verbs
function startListening() { }
function detectIntent(userInput) { }
function playVoiceResponse(audioUrl) { }

// BAD: Vague, non-descriptive
function handle() { }
function process() { }
function doIt() { }
```

### Constants
```javascript
// GOOD: UPPER_SNAKE_CASE for constants
const MAX_AUDIO_DURATION = 60000; // ms
const DEFAULT_PLAYBACK_SPEED = 1.0;
const FAQ_KEYWORDS = ['programs', 'cost', 'apply'];

// BAD: lowercase for constants
const maxDuration = 60000;
```

---

## React/JSX Standards (If Using React)

### Component Structure
```jsx
// GOOD: Clear component structure
function ResponsePanel({ title, text, followUpActions }) {
  return (
    <div className="response-panel">
      <h2 className="response-title">{title}</h2>
      <p className="response-text">{text}</p>
      <SuggestedActions actions={followUpActions} />
    </div>
  );
}

// BAD: All logic mixed together
function ResponsePanel(props) {
  const data = fetchSomething();
  return <div onClick={() => doSomething()}>{props.text}</div>;
}
```

### Props Destructuring
```jsx
// GOOD: Destructure props in signature
function PersonaDisplay({ imageUrl, name, title }) { }

// ALSO GOOD: Destructure at top
function PersonaDisplay(props) {
  const { imageUrl, name, title } = props;
}

// BAD: Use props.propName everywhere
function PersonaDisplay(props) {
  return <img src={props.imageUrl} alt={props.name} />;
}
```

### Hooks Usage
```jsx
// GOOD: Hooks at top, clear dependencies
function VoiceInterface() {
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    // setup
    return () => cleanup();
  }, []); // Empty deps = run once

  const startListening = useCallback(() => {
    // logic
  }, []);
}

// BAD: Hooks mixed with logic, missing deps
function VoiceInterface() {
  const [listening, setListening] = useState(false);
  someOtherCode();
  useEffect(() => {
    // what are the dependencies?
  });
}
```

---

## CSS/Tailwind Standards

### Tailwind Utility Classes
```html
<!-- GOOD: Use Tailwind utilities -->
<div class="bg-white rounded-lg shadow-md p-6 max-w-2xl">
  <h2 class="text-2xl font-bold text-blue-600">Welcome</h2>
</div>

<!-- BAD: Custom styles when Tailwind works -->
<div class="custom-container">
  <h2 class="title">Welcome</h2>
</div>
```

### Custom CSS (When Needed)
```css
/* GOOD: BEM-like naming for custom styles */
.persona-display {
  background-image: url('/persona-bg.jpg');
  background-size: cover;
  background-position: center;
}

.persona-display--animated {
  animation: pulse 2s infinite;
}

/* BAD: Generic names */
.container { }
.box { }
.wrapper { }
```

### Responsive Design
```html
<!-- GOOD: Mobile-first, Tailwind responsive prefixes -->
<div class="w-full md:w-2/3 lg:w-1/2 p-4 md:p-6">
  Content
</div>

<!-- BAD: Desktop-first, hard to maintain -->
<div class="w-1/2 p-6">
  Content
</div>
```

---

## Voice/Audio Standards

### Audio File Naming
```
public/audio/
├── faq-programs.mp3
├── faq-cost.mp3
├── faq-admissions.mp3
├── faq-campus.mp3
├── faq-accessibility.mp3
└── welcome.mp3
```

### Audio Quality Standards
- **Format:** MP3
- **Bitrate:** 128 kbps (balance quality/size)
- **Sample rate:** 44.1 kHz
- **Channels:** Mono (voice doesn't need stereo)
- **Duration:** 20-60 seconds per FAQ

### Voice Generation Settings (Google Cloud TTS)
```javascript
const voiceConfig = {
  languageCode: 'en-US',
  name: 'en-US-Neural2-C',      // Warm female voice
  speakingRate: 0.9,             // Slightly slower
  pitch: 0.0,                    // Neutral pitch
  volumeGainDb: 0.0,             // Standard volume
  sampleRateHertz: 44100
};
```

---

## Error Handling Standards

### Voice Recognition Errors
```javascript
// GOOD: Specific error handling with fallback
function handleRecognitionError(event) {
  switch (event.error) {
    case 'no-speech':
      showFallbackButtons();
      break;
    case 'not-allowed':
      showMicPermissionMessage();
      break;
    case 'network':
      showOfflineMessage();
      break;
    default:
      showGenericError();
  }
}

// BAD: Generic error handling
function handleRecognitionError(event) {
  console.log('Error:', event.error);
}
```

### Audio Playback Errors
```javascript
// GOOD: Handle audio errors gracefully
function playAudioWithFallback(url) {
  const audio = new Audio(url);

  audio.addEventListener('error', () => {
    // Fallback to text-to-speech
    speakText(faqResponse.text);
  });

  audio.play();
}
```

---

## Accessibility Standards

### ARIA Labels
```html
<!-- GOOD: Descriptive ARIA labels -->
<button
  aria-label="Ask a question using voice"
  onClick={startListening}
>
  🎤 Ask
</button>

<!-- BAD: Missing or generic labels -->
<button onClick={startListening}>🎤</button>
```

### Keyboard Navigation
```javascript
// GOOD: Support keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') startListening();
  if (e.key === 'Escape') resetConversation();
  if (e.key === ' ' && e.ctrlKey) togglePlayback();
});

// GOOD: Visible focus indicators
button:focus-visible {
  outline: 3px solid #2563EB;
  outline-offset: 2px;
}
```

### Screen Reader Support
```html
<!-- GOOD: Live regions for dynamic content -->
<div aria-live="polite" aria-atomic="true">
  {responseText}
</div>

<!-- GOOD: Announce listening state -->
<div role="status" aria-live="assertive">
  {isListening ? 'Listening...' : 'Ready'}
</div>
```

---

## Performance Standards

### Code Splitting (If React)
```javascript
// GOOD: Lazy load components
const ResponsePanel = lazy(() => import('./components/ResponsePanel'));

// GOOD: Dynamic imports for large modules
const generateSpeech = async (text) => {
  const { default: TTS } = await import('./lib/tts-generator');
  return TTS.generate(text);
};
```

### Asset Optimization
```javascript
// GOOD: Lazy load images
const personaImage = new Image();
personaImage.loading = 'lazy';
personaImage.src = '/persona-bg.jpg';

// GOOD: Preload critical audio
const criticalAudio = new Audio();
criticalAudio.preload = 'auto';
criticalAudio.src = '/audio/welcome.mp3';
```

### Memoization (If React)
```jsx
// GOOD: Memoize expensive computations
const suggestedActions = useMemo(() => {
  return generateFollowUpActions(currentTopic);
}, [currentTopic]);

// GOOD: Memoize callbacks
const handleButtonClick = useCallback((action) => {
  processAction(action);
}, []);
```

---

## Testing Standards

### Unit Testing (Future MVP)
```javascript
// GOOD: Clear test names and assertions
describe('Intent Detection', () => {
  test('detects program inquiry from keywords', () => {
    const intent = detectIntent('What programs do you offer?');
    expect(intent).toBe('programs_inquiry');
  });

  test('returns unknown for unrecognized input', () => {
    const intent = detectIntent('xyz abc');
    expect(intent).toBe('unknown');
  });
});
```

### Integration Testing (Future MVP)
```javascript
// GOOD: Test complete flows
describe('Voice Interaction Flow', () => {
  test('user speaks question, receives response', async () => {
    const userSpeech = 'Tell me about programs';
    const response = await handleVoiceInput(userSpeech);

    expect(response.title).toBe('Our Programs');
    expect(response.audioUrl).toBeTruthy();
  });
});
```

---

## Documentation Standards

### Code Comments
```javascript
// GOOD: Explain WHY, not WHAT
// We use keyword matching instead of NLU for prototype speed
// This will be replaced with ML-based intent detection in MVP
function detectIntent(userInput) {
  const input = userInput.toLowerCase();
  // ...
}

// BAD: Restating the obvious
// This function detects intent
function detectIntent(userInput) {
  // ...
}
```

### JSDoc for Functions
```javascript
/**
 * Detects FAQ intent from user input using keyword matching
 * @param {string} userInput - The user's spoken or typed question
 * @returns {string} The detected intent key (e.g., 'programs_inquiry')
 * @example
 * detectIntent('What programs do you offer?')
 * // => 'programs_inquiry'
 */
function detectIntent(userInput) {
  // ...
}
```

---

## Git Commit Standards

### Commit Message Format
```
type(scope): description

# Type: feat, fix, docs, style, refactor, test, chore
# Scope: voice, ui, data, deployment
# Description: Imperative mood, max 50 chars

# Examples:
feat(voice): add speech recognition error handling
fix(ui): correct mobile layout padding
docs(readme): update setup instructions
```

### Branch Naming
```
feature/voice-integration
feature/response-panel
bugfix/audio-playback-error
docs/update-readme
```

---

## Code Review Checklist

Before marking code as complete, verify:

- [ ] Code follows naming conventions
- [ ] Functions are small and focused
- [ ] No duplicated logic (DRY)
- [ ] Error handling in place
- [ ] Accessibility attributes present
- [ ] Performance considered (lazy loading, etc.)
- [ ] Comments explain WHY, not WHAT
- [ ] No console.log statements left in
- [ ] Tested on Chrome + Safari
- [ ] Mobile responsive verified

---

## Tools & Configuration

### ESLint (Recommended)
```json
{
  "extends": ["eslint:recommended"],
  "env": {
    "browser": true,
    "es2021": true
  },
  "rules": {
    "no-console": "warn",
    "no-unused-vars": "error",
    "semi": ["error", "always"],
    "quotes": ["error", "single"]
  }
}
```

### Prettier (Recommended)
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

---

## References

- **Project Overview:** `docs/project-overview-pdr.md`
- **Codebase Summary:** `docs/codebase-summary.md`
- **System Architecture:** `docs/system-architecture.md`

---

**Document Status:** Draft - Ready for Implementation
**Last Updated:** January 7, 2026
**Maintained By:** Development Team
