# School Kiosk - Interactive Prototype (Week 1 Delivery)

**Status:** Ready for Claude Code development  
**Timeline:** 4-6 hours of development  
**Deliverable:** Fully interactive demo + PRD for prototype phase  
**Cost:** $0 (free APIs for TTS + voice recognition)  

---

## 🎯 PROTOTYPE SCOPE (NOT Full MVP)

This prototype is **narrow, focused, demo-able** to get stakeholder buy-in and validate interaction patterns.

### What's Included ✅
- Voice input (Web Speech API - browser native, free)
- Natural voice output (Google Fonts voice, free tier)
- Touch interface (responsive, mockable)
- **5 core FAQs** (not 30 yet - just enough to demo interaction flow)
- Background image/GIF (AI-generated or royalty-free)
- Persona visual (simple, effective)
- Conversation state (remembers context)
- Mobile + desktop responsive design

### What's NOT Included (Phase 2+) ❌
- Admin dashboard
- Real-time SIS integration
- Advanced NLU/ML
- Multilingual support
- Video playback
- Printer integration

---

## 💡 DESIGN APPROACH FOR PROTOTYPE

### 1. **Minimal Tech Stack (Free + Simple)**

```
Frontend:     HTML + React (basic, no framework bloat)
Voice In:     Web Speech API (browser native, 100% free)
Voice Out:    Google Cloud Text-to-Speech (free tier: 1M chars/month)
              OR Pico Voice SDK (on-device, free)
              OR Play audio file (pre-recorded, cheapest)
Storage:      LocalStorage (simple for 5 FAQs)
Styling:      Tailwind CSS (CDN link, no build)
Deployment:   GitHub Pages (free) OR Vercel (free tier)
```

### 2. **Pre-Recorded Voice Option (Cheapest)**

**Cost: $0**

Use free TTS service to generate voice responses once:
1. Write 5 FAQ responses
2. Use Google Cloud TTS free tier to generate MP3 files
3. Store MP3s in `public/audio/` folder
4. Kiosk plays pre-recorded audio on demand

**Advantage:** Ultra-fast response time (no API latency), works offline after loading

### 3. **Live TTS Option (Free Tier)**

**Cost: $0 (free tier) → ~$50/month if scaled**

Use Google Cloud Text-to-Speech API:
1. Each user query triggers TTS API call
2. API returns audio stream
3. Browser plays audio
4. Free tier: 1 million characters/month (plenty for demo)

**Advantage:** Dynamic, sounds natural, easy to update responses

### 4. **Background Image/GIF**

**Option A: AI-Generated (Free)**
- Use Stable Diffusion online (free): "Asian female teacher in modern classroom, smiling, welcoming"
- Takes 2-3 min to generate
- Cost: $0

**Option B: Royalty-Free Stock**
- Unsplash.com, Pexels.com, Pixabay.com (all free)
- Search: "Asian teacher classroom" or "educator professional"
- Cost: $0

**Option C: Animated GIF**
- Use Giphy.com (search "teacher welcome") or create simple CSS animation
- Cost: $0

---

## 🏗️ PROTOTYPE ARCHITECTURE (Simple)

```
school-kiosk-prototype/
├── index.html                    # Single HTML file (start simple)
├── style.css                     # Tailwind CDN
├── script.js                     # Core logic (300 lines max)
├── data.js                       # 5 FAQs + school config
├── public/
│   ├── persona-bg.jpg            # Background image/GIF
│   ├── audio/
│   │   ├── faq-1.mp3            # Pre-recorded responses (OR)
│   │   ├── faq-2.mp3            #  Use live TTS instead
│   │   └── ...
│   └── logo.png                 # School logo
└── README.md                     # Setup guide

OR (Modern Approach)
├── pages/
│   └── index.tsx                # Next.js single page
├── components/
│   ├── VoiceInterface.tsx
│   └── PersonaDisplay.tsx
├── utils/
│   └── faqs.json                # 5 FAQs
└── public/
    └── [assets]
```

---

## 🎤 INTERACTION FLOW (Ultra-Simple)

```
STEP 1: User Presses Mic Button
   ↓
   Kiosk: "Listening..." [visual waveform animation]
   
STEP 2: User Speaks (e.g., "What programs do you have?")
   ↓
   Browser captures audio via Web Speech API
   
STEP 3: Speech-to-Text (Browser's Web Speech API)
   ↓
   Speech → Text: "What programs do you have?"
   
STEP 4: Intent Matching (Simple Keyword Match)
   ↓
   Detect keywords: "programs"
   Match to FAQ #1: "programs_inquiry"
   
STEP 5: Display Response
   ↓
   Screen shows program info text + image
   Kiosk plays voice response (pre-recorded OR live TTS)
   
STEP 6: Suggested Follow-Up
   ↓
   Show buttons: ["Tell me more", "Cost?", "How to apply?", "Back"]
   
STEP 7: Loop or Exit
   ↓
   User taps button OR speaks again
```

---

## 📝 THE 5 CORE FAQs (Prototype)

Keep it minimal. These 5 cover 70% of typical visitor questions:

```
1. "What programs do you offer?"
   Keywords: ["programs", "offer", "study", "courses", "what can i"]
   Response: "Our school offers STEM, Arts, and Commerce programs. 
             Each is designed for student excellence. Would you like 
             to hear about a specific program?"
   
2. "How do I apply? / When are applications open?"
   Keywords: ["apply", "admission", "register", "enroll", "open", "when"]
   Response: "Applications are open from August through December. 
             The process is simple: fill out our online form, submit 
             your transcript, and write a short essay. You'll hear back 
             by April. Ready to get started?"
   
3. "How much does it cost? / Do you have scholarships?"
   Keywords: ["cost", "fee", "price", "scholarship", "financial", "afford"]
   Response: "Our annual fee is [AMOUNT]. We offer merit scholarships 
             covering up to 50% of tuition for qualified students. 
             Contact our admissions team for details."
   
4. "What's the campus like? / Can I visit?"
   Keywords: ["campus", "visit", "tour", "facility", "facilities", "location"]
   Response: "Our campus is modern and welcoming. We have a new science lab, 
             sports facilities, and a beautiful library. You're welcome 
             to visit during school hours. Would you like directions?"
   
5. "Do you support students with disabilities?"
   Keywords: ["disability", "support", "accessibility", "special needs", "accessible"]
   Response: "Absolutely! We're committed to accessibility. We have ramps, 
             elevators, accessible restrooms, and support services. 
             We'd love to discuss your specific needs."
```

---

## 🎨 UI MOCKUP (Prototype)

```
┌─────────────────────────────────────────────────────────────┐
│  🎓 [Logo]        [School Name] Info Kiosk        [?] Help │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│     [ANIMATED BACKGROUND IMAGE]                             │
│     [Persona Photo / Teacher]                               │
│                              │ [Response Text]             │
│                              │ "Our school offers..."      │
│                              │                             │
│     Warm, welcoming          │ [Play Icon] [Voice Playing]│
│     professional image       │                             │
│                              │ Speed: [Slower | Normal |   │
│                              │         Faster]             │
│                              │                             │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  [🎤 Mic Button]    [Tell me more]  [Cost?]  [Home]        │
│  "Press to ask"     [How to apply?] [Tour]   [Back]        │
│                                                              │
│  Listening indicator: ▁ ▂ ▃ ▄ (animated waveform)          │
│                                                              │
└─────────────────────────────────────────────────────────────┘

Mobile (Stack Vertically):
┌─────────────────────────────┐
│ Logo   Kiosk   Help         │
├─────────────────────────────┤
│    [Persona Photo]          │
│    (smaller on mobile)      │
│                             │
│  [Response Text]            │
│                             │
│  Speed controls             │
│                             │
├─────────────────────────────┤
│  [🎤 Mic Button]            │
│  [Suggested Buttons]        │
│  [Suggested Buttons]        │
│                             │
└─────────────────────────────┘
```

---

## 🛠️ TECHNICAL IMPLEMENTATION (Simplified)

### Core Logic (Pseudo-Code)

```javascript
// 1. Voice Input
function startListening() {
  const recognition = new window.webkitSpeechRecognition();
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    handleUserInput(transcript);
  };
  recognition.start();
}

// 2. Intent Matching (Simple Keyword Match)
function detectIntent(userInput) {
  const input = userInput.toLowerCase();
  
  if (input.includes('program') || input.includes('offer')) {
    return 'programs_inquiry';
  }
  if (input.includes('cost') || input.includes('fee')) {
    return 'cost_inquiry';
  }
  if (input.includes('apply') || input.includes('admission')) {
    return 'admissions_inquiry';
  }
  // ... etc
  
  return 'unknown';
}

// 3. Get Response
function getResponse(intent) {
  const faqDatabase = {
    'programs_inquiry': {
      text: "Our school offers STEM, Arts, and Commerce programs...",
      audioUrl: '/audio/programs.mp3',  // OR generate via TTS
      followUp: ['Tell me more', 'Cost?', 'How to apply?']
    },
    // ... other FAQs
  };
  return faqDatabase[intent] || faqDatabase['unknown'];
}

// 4. Play Voice Response
async function playVoiceResponse(audioUrl) {
  const audio = new Audio(audioUrl);
  audio.play();
}

// 5. Display on Screen
function displayResponse(response) {
  document.getElementById('response-text').innerText = response.text;
  document.getElementById('suggested-actions').innerHTML = response.followUp
    .map(action => `<button onclick="handleButton('${action}')">${action}</button>`)
    .join('');
}
```

### State Management (Ultra-Simple)

```javascript
const conversationState = {
  currentTopic: null,
  history: [],
  isListening: false,
  isSpeaking: false
};

// Update state on user action
function handleUserInput(input) {
  conversationState.history.push({ role: 'user', input });
  const intent = detectIntent(input);
  conversationState.currentTopic = intent;
  
  const response = getResponse(intent);
  playVoiceResponse(response.audioUrl);
  displayResponse(response);
}
```

---

## 🎙️ VOICE SETUP (Choose One)

### Option A: Pre-Recorded Audio (Simplest, Fastest)

**Setup (15 minutes):**

1. Write 5 FAQ responses
2. Go to Google Cloud TTS (free): `https://cloud.google.com/text-to-speech`
3. Paste each response → select voice → download MP3
4. Save to `public/audio/faq-1.mp3`, etc.
5. Reference in code: `playAudio('/audio/faq-1.mp3')`

**Cost:** Free (Google free tier)  
**Speed:** Instant (no API calls, just local MP3 playback)  
**Quality:** Excellent (pre-generated, no compression)  

### Option B: Live TTS (More Dynamic)

**Setup (20 minutes):**

1. Create Google Cloud account → enable Text-to-Speech API
2. Generate API key
3. Install `@google-cloud/text-to-speech` npm package
4. Call API on user response:
```javascript
async function generateSpeech(text) {
  const response = await ttsClient.synthesizeSpeech({
    input: { text: text },
    voice: { languageCode: 'en-US', name: 'en-US-Neural2-C' },
    audioConfig: { audioEncoding: 'MP3' }
  });
  const audio = new Audio(response.audioContent);
  audio.play();
}
```

**Cost:** Free tier (1M chars/month); ~$16 per 1M chars after  
**Speed:** 1-2 sec latency (API call + generation)  
**Quality:** Excellent (natural-sounding voices)  

### Option C: Browser Native (Built-in, No Cost)

**Setup (5 minutes):**

```javascript
function playVoiceResponse(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = window.speechSynthesis
    .getVoices()
    .find(v => v.name.includes('Google UK English Female'));
  utterance.rate = 0.9; // Slightly slower for clarity
  window.speechSynthesis.speak(utterance);
}
```

**Cost:** $0 (built-in to browser)  
**Speed:** Instant (no API call)  
**Quality:** Fair (sounds slightly robotic, but acceptable for demo)  

**Recommendation for Prototype:** Option A (pre-recorded) or Option B (live TTS free tier). Both sound great.

---

## 🖼️ BACKGROUND IMAGE/PERSONA

### Quick Setup (Choose One)

**Option 1: AI-Generated (2 min)**
1. Go to Stable Diffusion online (free): `https://huggingface.co/spaces/stabilityai/stable-diffusion-2`
2. Prompt: "Professional Asian female teacher standing in modern classroom, smiling warmly, wearing professional dress, high quality, welcoming expression"
3. Download image → save to `public/persona-bg.jpg`
4. Use as CSS background-image

**Option 2: Stock Photo (1 min)**
1. Go to Unsplash: `https://unsplash.com/s/photos/teacher`
2. Search "Asian teacher professional"
3. Download → save to `public/persona-bg.jpg`

**Option 3: Animated GIF (5 min)**
1. Go to Giphy: `https://giphy.com/search/teacher-welcome`
2. Find a welcome/teaching GIF
3. Download → save to `public/persona-bg.gif`
4. Use as background-image

**CSS to Display:**
```css
.persona-container {
  background-image: url('/public/persona-bg.jpg');
  background-size: cover;
  background-position: center;
  height: 400px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Optional: Overlay for text readability */
.persona-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
}
```

---

## 📱 RESPONSIVE DESIGN

### Mobile-First Approach

```css
/* Mobile (default) */
.kiosk-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
}

.persona-display {
  height: 300px;
  width: 100%;
}

.response-panel {
  height: auto;
}

/* Tablet (750px+) */
@media (min-width: 750px) {
  .kiosk-container {
    flex-direction: row;
    gap: 2rem;
  }
  
  .persona-display {
    width: 40%;
    flex-shrink: 0;
  }
  
  .response-panel {
    flex: 1;
  }
}

/* Desktop/Kiosk (1200px+) */
@media (min-width: 1200px) {
  .kiosk-container {
    height: 100vh;
  }
  
  .persona-display {
    width: 35%;
  }
  
  button {
    padding: 1rem 2rem;
    font-size: 1.2rem;
  }
}
```

---

## 🚀 DEPLOYMENT (Choose One)

### Option 1: GitHub Pages (Simplest)

**Cost:** $0  
**Setup:** 5 minutes  

1. Create repo on GitHub
2. Push code
3. Settings → Pages → Deploy from main branch
4. Access at `https://yourusername.github.io/school-kiosk-prototype`

### Option 2: Vercel (Recommended for Next.js)

**Cost:** $0 (free tier)  
**Setup:** 2 minutes  

1. Go to `https://vercel.com`
2. Connect GitHub repo
3. One-click deploy
4. Auto-deployed on every push

### Option 3: Netlify

**Cost:** $0 (free tier)  
**Setup:** 2 minutes  

1. Connect GitHub to Netlify
2. Auto-deploys on push
3. Custom domain (paid) or free Netlify domain

**Recommendation for Prototype:** Vercel (easiest if using Next.js) or GitHub Pages (easiest if vanilla HTML).

---

## 📊 PROTOTYPE SUCCESS CRITERIA

✅ Demo-able in 30 seconds (visitor can interact without explanation)  
✅ Voice input works (can speak and be understood)  
✅ Voice output sounds natural (not robotic)  
✅ Persona visible (background image + welcoming design)  
✅ Responsive (works on phone, tablet, kiosk screen)  
✅ No server required (can run locally or on free tier)  
✅ Cost < $100 (realistically $0 for MVP)  

---

## 🛣️ PROTOTYPE → PRODUCTION PATH

### Week 1 (This Prototype)
- ✅ 5 FAQs (demo interaction patterns)
- ✅ Voice input/output
- ✅ Responsive UI
- ✅ Basic state management
- ✅ Deployed & shareable

### Week 2-3 (Refinement)
- Gather stakeholder feedback
- Adjust voice speed/tone
- Test voice recognition accuracy
- Collect user flows

### Week 4+ (Full MVP)
- Expand to 30 FAQs
- Add real SIS integration
- Advanced NLU
- Admin dashboard
- Analytics

---

## 📦 DELIVERABLES FOR THIS PROTOTYPE

### GitHub Repo Structure
```
school-kiosk-prototype/
├── README.md                  # "How to run locally"
├── index.html                 # Main page (if vanilla)
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind config
├── public/
│   ├── persona-bg.jpg
│   ├── logo.png
│   ├── audio/
│   │   ├── faq-1.mp3
│   │   ├── faq-2.mp3
│   │   └── ...
│   └── favicon.ico
├── src/ (if Next.js)
│   ├── pages/
│   │   └── index.tsx
│   ├── components/
│   │   ├── VoiceInterface.tsx
│   │   ├── PersonaDisplay.tsx
│   │   └── ResponsePanel.tsx
│   ├── data/
│   │   └── faqs.json
│   └── styles/
│       └── globals.css
├── .env.local                 # API keys (if using live TTS)
└── .gitignore
```

---

## 💻 HOW TO BUILD (For Claude Code)

### Start Point

**Option 1: Vanilla HTML + JS (Fastest for Demo)**
```html
<!DOCTYPE html>
<html>
<head>
  <title>School Kiosk Prototype</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-900">
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div class="flex justify-between items-center p-4 bg-white rounded">
      <h1 class="text-2xl font-bold">[School Name] Info Kiosk</h1>
      <button onclick="toggleHelp()" class="text-blue-600">Help</button>
    </div>
    
    <!-- Main Container -->
    <div class="flex gap-4 mt-4">
      <!-- Persona Display -->
      <div class="w-1/3 bg-cover rounded" style="background-image: url('/persona-bg.jpg')">
        <!-- Persona will be displayed here -->
      </div>
      
      <!-- Response Panel -->
      <div class="w-2/3 bg-white p-6 rounded">
        <h2 id="response-title" class="text-xl font-bold mb-4">Welcome</h2>
        <p id="response-text" class="text-lg mb-4">Press the microphone button and ask me anything about our school!</p>
        
        <!-- Suggested Actions -->
        <div id="suggested-actions" class="flex flex-wrap gap-2 mb-4">
          <!-- Buttons will be inserted here -->
        </div>
      </div>
    </div>
    
    <!-- Controls -->
    <div class="flex gap-4 mt-4 justify-center">
      <button onclick="startListening()" class="bg-blue-600 text-white px-6 py-3 rounded text-xl">
        🎤 Ask Question
      </button>
      <button onclick="resetConversation()" class="bg-gray-400 text-white px-6 py-3 rounded">
        🏠 Home
      </button>
    </div>
  </div>
  
  <script src="script.js"></script>
</body>
</html>
```

**Option 2: Next.js (Modern, Scalable)**
- Cleaner for production
- Component-based
- Built-in API routes
- Easier to expand to full MVP

**Recommendation:** Start with vanilla HTML (faster demo), then upgrade to Next.js for full MVP.

---

## ⏱️ BUILD TIMELINE (Claude Code)

| Phase | Time | What |
|-------|------|------|
| Setup | 15 min | Repo, Tailwind, basic structure |
| Voice I/O | 30 min | Web Speech API + TTS setup |
| FAQs | 20 min | 5 responses, intent matching |
| UI | 60 min | Persona display, response panel, controls |
| Styling | 30 min | Responsive design, animations |
| Testing | 30 min | Voice test, responsive check, deploy |
| **TOTAL** | **~3-4 hours** | **Fully functional prototype** |

---

## 🎯 PROTOTYPE DEMO SCRIPT

*How to show this to stakeholders in 5 minutes:*

1. **Welcome (30 sec)**
   - "This is our new interactive school information kiosk"
   - Show the persona image, explain the branding

2. **Voice Interaction (2 min)**
   - Say: "Tell me about your programs"
   - Kiosk responds with voice + text
   - Show suggested follow-up buttons

3. **Touch Interaction (1 min)**
   - Tap "Cost?" button
   - Kiosk responds with cost/scholarship info

4. **Mobile Responsive (30 sec)**
   - Show same experience on phone
   - Explain 24/7 availability (can be accessed from anywhere)

5. **Close (1 min)**
   - "This is Week 1. By Week 4, we'll expand to 30 FAQs, add real data, and deploy to hardware."
   - Ask for feedback

---

## 🎁 BONUS: ACCESSIBILITY QUICK WINS

Add these for accessibility (takes 10 min):

```javascript
// 1. Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') startListening();
  if (e.key === 'Escape') resetConversation();
});

// 2. Screen Reader Support
document.getElementById('mic-button').setAttribute('aria-label', 'Press to ask a question');

// 3. High Contrast Mode
document.documentElement.style.fontSize = '18px'; // Larger default

// 4. Focus Indicators
button:focus-visible {
  outline: 3px solid blue;
  outline-offset: 2px;
}
```

---

**You're Ready to Build!**

Hand this + the full PRD to Claude Code and you'll have a working prototype in 4-6 hours.

