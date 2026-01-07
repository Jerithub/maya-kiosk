# System Architecture
**School Information Kiosk - Interactive Prototype**

**Last Updated:** January 7, 2026
**Status:** Pre-Development

---

## Architecture Overview

The Maya School Information Kiosk is designed as a **client-side, browser-based application** with no backend dependencies for the prototype phase. This approach enables rapid development, zero-cost deployment, and offline capability.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User Interface Layer                      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Persona      │  │ Response     │  │ Controls     │      │
│  │ Display      │  │ Panel        │  │ (Mic/Touch)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                    Application Layer                         │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Voice Input  │  │ Intent       │  │ Voice Output │      │
│  │ Handler      │  │ Matcher      │  │ Player       │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  ┌──────────────────────────────────────────────────┐      │
│  │           State Manager (Conversation)            │      │
│  └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                      Data Layer                              │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ FAQ Database │  │ Audio        │  │ School       │      │
│  │ (JSON)       │  │ Files        │  │ Config       │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Browser APIs & Storage                      │
│                                                              │
│  Web Speech API  │  LocalStorage  │  HTML5 Audio            │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### 1. Voice Input Handler

**Responsibility:** Capture user speech and convert to text

**Dependencies:** Web Speech API (`webkitSpeechRecognition`)

**Key Methods:**
- `initializeRecognition()`: Setup speech recognition
- `startListening()`: Begin capturing audio
- `stopListening()`: Stop and return transcript
- `handleResult(event)`: Process speech-to-text output
- `handleError(event)`: Handle recognition failures

**Error Handling:**
- `no-speech`: Show touch fallback
- `not-allowed`: Request microphone permission
- `network`: Show offline message
- `aborted`: User cancelled, reset state

```javascript
class VoiceInputHandler {
  constructor() {
    this.recognition = new webkitSpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';
  }

  onResult(callback) {
    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      callback(transcript);
    };
  }

  onError(callback) {
    this.recognition.onerror = (event) => {
      callback(event.error);
    };
  }

  start() {
    this.recognition.start();
  }

  stop() {
    this.recognition.stop();
  }
}
```

---

### 2. Intent Matcher

**Responsibility:** Detect user intent from speech/text

**Algorithm:** Keyword matching (prototype), NLU (MVP)

**Key Methods:**
- `detectIntent(userInput)`: Match keywords to FAQ
- `getFAQResponse(intent)`: Return FAQ data
- `getSuggestedActions(intent)`: Return follow-up buttons

```javascript
class IntentMatcher {
  constructor(faqDatabase) {
    this.faqDatabase = faqDatabase;
  }

  detectIntent(userInput) {
    const input = userInput.toLowerCase();

    for (const [intent, faq] of Object.entries(this.faqDatabase)) {
      if (this.matchesKeywords(input, faq.keywords)) {
        return intent;
      }
    }

    return 'unknown';
  }

  matchesKeywords(input, keywords) {
    return keywords.some(keyword => input.includes(keyword));
  }

  getResponse(intent) {
    return this.faqDatabase[intent] || this.faqDatabase['unknown'];
  }
}
```

---

### 3. Voice Output Player

**Responsibility:** Play voice responses to user

**Dependencies:** HTML5 Audio API

**Key Methods:**
- `playAudio(url)`: Play MP3 file
- `stopAudio()`: Stop current playback
- `setPlaybackSpeed(rate)`: Adjust playback rate
- `generateSpeech(text)`: (Optional) Live TTS

```javascript
class VoiceOutputPlayer {
  constructor() {
    this.currentAudio = null;
    this.playbackSpeed = 1.0;
  }

  play(url) {
    this.stop();
    this.currentAudio = new Audio(url);
    this.currentAudio.playbackRate = this.playbackSpeed;
    this.currentAudio.play();
  }

  stop() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }
  }

  setSpeed(rate) {
    this.playbackSpeed = rate;
    if (this.currentAudio) {
      this.currentAudio.playbackRate = rate;
    }
  }
}
```

---

### 4. State Manager

**Responsibility:** Manage conversation state and history

**Key Methods:**
- `updateTopic(intent)`: Set current FAQ topic
- `addToHistory(role, content)`: Log Q&A exchange
- `getState()`: Return current state
- `reset()`: Clear conversation history

```javascript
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
  }

  updateTopic(intent) {
    this.state.currentTopic = intent;
    this.state.lastInteraction = Date.now();
  }

  addToHistory(role, content) {
    this.state.conversationHistory.push({
      role,
      content,
      timestamp: Date.now()
    });
  }

  getState() {
    return { ...this.state };
  }

  reset() {
    this.state.currentTopic = null;
    this.state.conversationHistory = [];
    this.state.isListening = false;
    this.state.isPlaying = false;
  }
}
```

---

## Data Architecture

### FAQ Database Structure

```javascript
const faqDatabase = {
  programs_inquiry: {
    id: 'programs_inquiry',
    title: 'Our Programs',
    subtitle: 'Three paths to excellence',
    keywords: ['programs', 'offer', 'study', 'courses', 'major', 'track'],
    response: {
      text: 'Great question! Our school offers three main programs: STEM, Arts, and Commerce. Each path is designed for student excellence with hands-on learning and real-world projects. Which program interests you most?',
      audioUrl: '/audio/faq-programs.mp3',
      duration: 32
    },
    visualElements: {
      icon: 'book',
      color: '#2563EB'
    },
    followUpActions: [
      {
        label: 'Tell me about STEM',
        intent: 'stem_details',
        icon: 'flask'
      },
      {
        label: 'Arts program',
        intent: 'arts_details',
        icon: 'palette'
      },
      {
        label: 'Commerce track',
        intent: 'commerce_details',
        icon: 'chart-line'
      },
      {
        label: 'How to choose?',
        intent: 'program_guidance',
        icon: 'question-circle'
      }
    ]
  },

  // ... 4 more FAQs

  unknown: {
    id: 'unknown',
    title: 'I\'m not sure',
    response: {
      text: 'I didn\'t quite catch that. Here are some topics I can help with:',
      audioUrl: '/audio/fallback.mp3'
    },
    followUpActions: [
      { label: 'Programs', intent: 'programs_inquiry' },
      { label: 'Cost', intent: 'cost_inquiry' },
      { label: 'Admissions', intent: 'admissions_inquiry' }
    ]
  }
};
```

### School Configuration

```javascript
const schoolConfig = {
  name: 'Maya International School',
  logoUrl: '/logo.png',
  colors: {
    primary: '#2563EB',
    secondary: '#F0F9FF',
    accent: '#DC2626',
    text: '#1F2937',
    background: '#FFFFFF'
  },
  persona: {
    name: 'Ms. Asha',
    title: 'Admissions Counselor',
    imageUrl: '/persona-bg.jpg'
  },
  contact: {
    address: '123 Education Lane, City, Country',
    phone: '+1-234-567-8900',
    email: 'admissions@mayaschool.edu'
  }
};
```

---

## User Interaction Flow

```
┌─────────────────┐
│ User Approaches │
└────────┬────────┘
         ↓
┌─────────────────┐
│ Sees Welcome    │
│ Screen + Persona│
└────────┬────────┘
         ↓
    ┌────────┐
    │ User   │
    │ Action │
    └───┬────┘
        ↓
   ┌────────────────┐
   │ Voice OR Touch │
   └────┬──────┬────┘
        ↓      ↓
   ┌────────┐ ┌────────┐
   │ Speak  │ │ Tap    │
   │ Button │ │ Button │
   └───┬────┘ └───┬────┘
       │          │
       ↓          ↓
   ┌────────────────────────┐
   │ Capture Input          │
   │ (Speech-to-Text OR     │
   │  Button Click)         │
   └────────────┬───────────┘
                ↓
        ┌───────────────┐
        │ Intent Match  │
        │ (Keywords)    │
        └───────┬───────┘
                ↓
        ┌───────────────┐
        │ Get FAQ Data  │
        │ (Text+Audio)  │
        └───────┬───────┘
                ↓
        ┌───────────────────────┐
        │ Update UI + Play Audio│
        │ + Show Follow-ups     │
        └───────────┬───────────┘
                    ↓
            ┌───────────────┐
            │ User Satisfied│
            │ OR Continues  │
            └───────┬───────┘
                    ↓
            ┌───────────────┐
            │ Reset or Exit │
            └───────────────┘
```

---

## Technology Stack Details

### Frontend Options

#### Option A: Vanilla HTML/JS (Prototype - Recommended)
```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  <!-- UI Components -->
  <script src="data/faqs.js"></script>
  <script src="lib/voice-input.js"></script>
  <script src="lib/voice-output.js"></script>
  <script src="lib/intent-matcher.js"></script>
  <script src="lib/state-manager.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

**Pros:**
- Fastest to build (3-4 hours)
- Simple to understand
- Easy to deploy (GitHub Pages)
- No build step

**Cons:**
- Harder to scale to MVP
- Manual DOM manipulation
- No component reusability

#### Option B: React/Next.js (MVP - Recommended)
```jsx
// pages/index.tsx
import { useState } from 'react';
import VoiceInterface from '../components/VoiceInterface';
import PersonaDisplay from '../components/PersonaDisplay';

export default function KioskPage() {
  const [conversation, setConversation] = useState([]);

  return (
    <div>
      <PersonaDisplay />
      <VoiceInterface onInteraction={setConversation} />
    </div>
  );
}
```

**Pros:**
- Component-based architecture
- Easier to scale
- Built-in routing
- Better for 30 FAQ MVP

**Cons:**
- Slower for prototype
- Build step required
- More complex setup

---

## Deployment Architecture

### GitHub Pages (Vanilla HTML)
```
GitHub Repository
  ↓
Push to main branch
  ↓
GitHub Actions (auto-deploy)
  ↓
GitHub Pages CDN
  ↓
https://username.github.io/maya-kiosk
```

**Configuration:**
```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

### Vercel (Next.js)
```
GitHub Repository
  ↓
Push to main branch
  ↓
Vercel webhook triggered
  ↓
Build + Deploy to Edge
  ↓
https://maya-kiosk.vercel.app
```

**Configuration:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "out",
  "devCommand": "npm run dev"
}
```

---

## Security Architecture

### Data Privacy
- **No personal data collection:** All conversation stored in LocalStorage (client-side)
- **No server logging:** No backend to store user queries
- **HTTPS required:** For microphone access
- **API key protection:** Environment variables for TTS (if using live generation)

### Browser Security
```javascript
// Check for HTTPS before enabling microphone
if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
  alert('Voice features require HTTPS');
  disableVoiceFeatures();
}

// Request microphone permission explicitly
navigator.mediaDevices.getUserMedia({ audio: true })
  .then(() => enableVoiceFeatures())
  .catch(() => showTouchOnlyMode());
```

---

## Performance Architecture

### Asset Loading Strategy
```
Critical Assets (Load Immediately):
- index.html
- main.css (Tailwind CDN)
- app.js
- persona-bg.jpg

Lazy Load Assets:
- Audio files (load on demand)
- FAQ images (load when displayed)

Preload Assets (If Time Permits):
- welcome.mp3 (first audio played)
- logo.png (displayed immediately)
```

### Caching Strategy
```javascript
// Cache FAQ data in LocalStorage
function cacheFAQData() {
  localStorage.setItem('faqDatabase', JSON.stringify(faqDatabase));
}

// Retrieve from cache on load
function loadFAQData() {
  const cached = localStorage.getItem('faqDatabase');
  return cached ? JSON.parse(cached) : faqDatabase;
}

// Cache audio files using Service Worker (Future MVP)
```

---

## Scalability Architecture (Prototype → MVP)

### Phase 1: Prototype (Current)
```
Client-Side Only
├── 5 FAQs (hardcoded JSON)
├── LocalStorage (conversation history)
├── Pre-recorded MP3s (voice output)
└── GitHub Pages/Vercel (deployment)
```

### Phase 2: MVP (Future)
```
Client-Side + Backend
├── 30 FAQs (database)
├── Admin Dashboard (update FAQs)
├── SIS Integration (real-time data)
├── Analytics (usage tracking)
├── Auth (admin access)
└── Kiosk Hardware Deployment
```

### Phase 3: Production (Future)
```
Full-Stack Application
├── Microservices Architecture
├── Redis Cache (FAQ responses)
├── PostgreSQL (user analytics)
├── ML/NLU (intent detection)
├── CDN (static assets)
├── Load Balancer (traffic)
└── Multiple Kiosk Locations
```

---

## Monitoring & Analytics (Future MVP)

### Metrics to Track
```javascript
// Event tracking (Future)
analytics.track('faq_accessed', {
  intent: 'programs_inquiry',
  inputMethod: 'voice', // or 'touch'
  responseTime: 1200, // ms
  userSatisfied: true // based on follow-up actions
});

// Error tracking
Sentry.captureException(new Error('Voice recognition failed'));

// Performance monitoring
performance.mark('faq-response-start');
// ... play audio
performance.mark('faq-response-end');
performance.measure('faq-response-time', 'faq-response-start', 'faq-response-end');
```

---

## Open Questions

1. **Framework Decision:** Vanilla HTML/JS or React/Next.js for prototype?
2. **Voice Output:** Pre-recorded MP3s or live TTS?
3. **State Persistence:** LocalStorage or session-only?
4. **Offline Support:** PWA with Service Worker?
5. **Analytics:** Include usage tracking in prototype?

---

## References

- **Project Overview:** `docs/project-overview-pdr.md`
- **Codebase Summary:** `docs/codebase-summary.md`
- **Code Standards:** `docs/code-standards.md`

---

**Document Status:** Draft - Architecture Planning
**Last Updated:** January 7, 2026
**Maintained By:** Development Team
