# School Information Kiosk - PROTOTYPE PHASE PRD

**Phase:** Week 1 Prototype (Proof of Concept)  
**Timeline:** 4-6 hours development + 1 day review/feedback  
**Cost:** $0-50 (free APIs, stock images)  
**Goal:** Interactive demo to validate interaction patterns & get stakeholder buy-in  
**Status:** Ready for Claude Code

---

## EXECUTIVE SUMMARY

**What:** A working, interactive prototype of the school information kiosk that demonstrates core interaction patterns (voice input → response → touch actions).

**Why:** Validate that the concept resonates with stakeholders, test voice interaction in a realistic environment, and gather feedback before committing to the full 30-FAQ MVP.

**Scope:** 5 FAQs (not 30), free/minimal-cost tools, mobile + desktop responsive, fully deployed & shareable via link.

**Outcome:** A clickable, talkable demo that proves the value proposition in 60 seconds.

---

## 1. PROTOTYPE GOALS

| Goal | Success Criteria | Why |
|------|------------------|-----|
| **Demonstrate voice interaction** | Visitor can speak question, kiosk responds with voice + text | Prove voice UX works & feels natural |
| **Show persona connection** | Visitor sees background image + reads warm responses | Prove emotional design approach |
| **Validate interaction flow** | 5 FAQs cover basic topics; buttons trigger responses | Validate state management approach |
| **Build stakeholder confidence** | "Wow, this actually works!" feedback from 3+ stakeholders | Secure buy-in for full MVP |
| **Test technical approach** | Voice recognition + TTS work smoothly; <2 sec latency | Validate tech stack choices |
| **Cost-effective demo** | Built for $0, deployed free, no infrastructure | Prove we can do this efficiently |
| **Mobile + desktop** | Works on phone, tablet, kiosk-sized screen | Prove responsive design approach |

---

## 2. PROTOTYPE SCOPE

### ✅ INCLUDED

**Core Features:**
- ✅ Voice input (Web Speech API, browser native, free)
- ✅ Voice output (Google Cloud TTS free tier OR pre-recorded MP3s)
- ✅ 5 core FAQs (programs, cost, apply, campus, disabilities)
- ✅ Touch interface (responsive buttons, suggested actions)
- ✅ Persona display (background image + warm copy)
- ✅ State management (conversation context, follow-up suggestions)
- ✅ Mobile-responsive design (works on phone/tablet/kiosk)
- ✅ Deployed & shareable (GitHub Pages or Vercel, no hosting costs)

**Visual Polish:**
- ✅ School logo
- ✅ Brand colors
- ✅ Persona background image (AI-generated or stock)
- ✅ Smooth animations (voice waveform, button feedback)

**Quality Standards:**
- ✅ Clean, professional UI (uses Tailwind CSS)
- ✅ Keyboard accessible (basic accessibility)
- ✅ Works offline (local storage for FAQs)
- ✅ Fast (no unnecessary API calls)

### ❌ NOT INCLUDED (Phase 2+)

- ❌ 30 FAQs (only 5 for demo)
- ❌ Admin dashboard (school can't edit responses)
- ❌ Real-time data (static FAQs only)
- ❌ Advanced NLU (simple keyword matching only)
- ❌ Multilingual support
- ❌ Analytics dashboard
- ❌ Video playback
- ❌ Printer integration
- ❌ Hardware deployment (web app only)

---

## 3. THE 5 CORE FAQs (Prototype)

These 5 questions cover ~70% of typical school visitor inquiries:

### FAQ #1: Programs (Programs_Inquiry)
**Keywords:** "programs", "offer", "study", "courses", "have", "major", "track"

**Voice Response:**
"Great question! Our school offers three main programs: STEM, Arts, and Commerce. Each path is designed for student excellence with hands-on learning and real-world projects. Which program interests you most?"

**Text Display:**
- Title: "Our Programs"
- Subtitle: "Three paths to excellence"
- Details: Brief description of STEM, Arts, Commerce with student outcomes
- Follow-up buttons: ["Tell me about STEM", "Arts program", "Commerce track", "How to choose?"]

---

### FAQ #2: Admissions (Admissions_Inquiry)
**Keywords:** "apply", "admission", "enroll", "register", "when", "deadline", "requirements"

**Voice Response:**
"Our admissions process is straightforward. Applications open in August and close in December. You'll complete an online form, submit your transcript, and write a short essay about why you want to join us. We notify students by April. Ready to begin?"

**Text Display:**
- Title: "How to Apply"
- Timeline graphic: Aug (opens) → Dec (closes) → Apr (decisions)
- Steps: 1. Online form 2. Transcript 3. Essay
- Follow-up buttons: ["See application", "Transcript required?", "Essay tips", "Back"]

---

### FAQ #3: Cost & Scholarships (Cost_Inquiry)
**Keywords:** "cost", "fee", "price", "afford", "scholarship", "financial", "aid", "how much"

**Voice Response:**
"We're committed to accessibility. Our annual tuition is competitive, and we offer merit scholarships covering up to 50% for qualified students. We also have payment plans to make it affordable. Let me connect you with our financial advisor for details."

**Text Display:**
- Title: "Investment in Your Future"
- Annual cost: [AMOUNT, clearly displayed]
- Scholarships: "Up to 50% merit scholarships available"
- Payment options: Yearly, quarterly, monthly installments
- Follow-up buttons: ["Scholarship criteria?", "Payment plans", "Financial aid", "Contact admissions"]

---

### FAQ #4: Campus & Visit (Campus_Inquiry)
**Keywords:** "campus", "visit", "tour", "facility", "facilities", "location", "where", "building"

**Voice Response:**
"Our campus is modern and welcoming. We have state-of-the-art science labs, sports facilities, a beautiful library, and collaborative learning spaces. You're welcome to visit during school hours. I can give you directions or help you schedule a formal campus tour."

**Text Display:**
- Title: "Our Campus"
- Features: Labs, Sports, Library, Arts spaces (with icons)
- Location: [School address]
- Visit options: Walk-in welcome OR book a tour
- Follow-up buttons: ["Get directions", "Schedule a tour", "Virtual tour", "Facilities details"]

---

### FAQ #5: Accessibility & Support (Accessibility_Inquiry)
**Keywords:** "disability", "disabilities", "support", "accessible", "accessibility", "special needs", "accommodations"

**Voice Response:**
"Absolutely, inclusion is core to our mission. We have accessible facilities in all buildings, assistive technology available, and dedicated support staff. We're here to discuss your specific needs and ensure you have everything required to succeed. Tell me more about what would help you thrive."

**Text Display:**
- Title: "We Support All Learners"
- Services: Accessible facilities, assistive tech, support staff, flexible scheduling
- Commitment: "Every student deserves to succeed"
- Follow-up buttons: ["Accessibility details", "Support services", "Contact accessibility team", "More questions"]

---

## 4. TECHNICAL SPECIFICATION (PROTOTYPE)

### 4.1 Tech Stack

| Component | Technology | Rationale | Cost |
|-----------|-----------|-----------|------|
| **Frontend** | HTML/CSS/JS OR React | Simple to demo; React if scaling | $0 |
| **Voice Input** | Web Speech API | Browser-native, free, works offline | $0 |
| **Voice Output** | Google Cloud TTS (free tier) OR pre-recorded MP3s | Natural-sounding; free tier sufficient | $0-50 |
| **Storage** | LocalStorage / JSON | Simple, offline-capable, no DB needed | $0 |
| **Styling** | Tailwind CSS (CDN) | Professional look in minutes | $0 |
| **Deployment** | GitHub Pages OR Vercel | Free, no infrastructure, instant updates | $0 |

### 4.2 Architecture

```
┌─────────────────────────────────────────┐
│        Prototype (Week 1)                │
│                                         │
│  HTML Interface (Responsive)            │
│  ├─ Voice Input (Web Speech API)        │
│  ├─ Voice Output (TTS API or MP3)       │
│  ├─ Response Display (text + visual)    │
│  └─ Touch Controls (buttons, keyboard)  │
│                                         │
│  State Management                       │
│  ├─ Current topic (programs, cost...)   │
│  ├─ Conversation history                │
│  └─ Follow-up suggestions               │
│                                         │
│  Data Layer                             │
│  ├─ 5 FAQs (JSON in LocalStorage)       │
│  ├─ School config (logo, colors)        │
│  └─ Persona settings                    │
│                                         │
│  Deployment                             │
│  ├─ GitHub Pages (free)                 │
│  └─ Browser: Chrome, Safari, Firefox    │
└─────────────────────────────────────────┘
```

### 4.3 Key Implementation Decisions

**Voice Input (Web Speech API):**
- Browser-native, no API keys needed, free
- Works in Chrome, Safari, Edge
- Accuracy: ~90% for clear English speech
- Fallback: User can tap buttons instead if voice fails

**Voice Output (Choose One):**

| Option | Pros | Cons | Cost |
|--------|------|------|------|
| **Pre-recorded MP3** | Zero latency, sounds perfect, offline | Need to pre-generate 5 audio files | $0 (use free TTS to generate) |
| **Google Cloud TTS** | Dynamic, sounds natural, real-time | 1-2 sec API latency, requires key | $0 (free tier: 1M chars/month) |
| **Browser TTS** | Zero cost, instant, no API | Sounds robotic, less natural | $0 |

**Recommendation:** Use pre-recorded MP3s OR Google Cloud TTS free tier (both are free).

**Intent Matching:**
- Simple keyword matching (not ML/NLU)
- If user says "programs" or "offer" → return programs_response
- If no keywords match → return "I'm not sure, but here are topics I can help with..."

**State Management:**
- Simple object tracking conversation
- Stores: currentTopic, history, suggestedActions
- Reset on user clicking "Home" button
- No database needed (everything in browser)

---

## 5. USER INTERFACE

### 5.1 Layout (Desktop & Mobile)

```
DESKTOP (1200px+):
┌──────────────────────────────────────────────┐
│ Logo  School Name Kiosk        Help          │
├──────────────────────────────────────────────┤
│                                               │
│  [Persona Background Image]  | Welcome Text │
│  [Asian Teacher Photo]       | Response     │
│  [40% width]                 | [60% width]  │
│                              | Suggested    │
│                              | Buttons      │
│                              | Volume ctrl  │
├──────────────────────────────────────────────┤
│  [🎤 Ask]  [Home]  [Suggested...] [......]   │
│                                               │
└──────────────────────────────────────────────┘

MOBILE (< 750px):
┌─────────────────────────┐
│ Logo  School Kiosk  Help │
├─────────────────────────┤
│  [Persona Image]         │
│  (smaller, full width)   │
│                         │
│  Welcome Text            │
│  Response               │
│  Suggested Buttons      │
│                         │
├─────────────────────────┤
│ [🎤 Ask]  [Home]         │
│                         │
└─────────────────────────┘
```

### 5.2 Component Specs

**Header:**
- School logo (60x60px)
- Title: "[School Name] Information Kiosk" (h1, 24px)
- Right side: Help button (?, 20px)
- Background: White or school color
- Height: 60-80px

**Persona Display (Left Panel - Desktop Only):**
- Background image of Asian female educator
- Size: 300-400px wide, 400-500px tall
- Border-radius: 10px
- Image options:
  - AI-generated (Stable Diffusion)
  - Stock photo (Unsplash, Pexels)
  - Animated GIF
- Overlay text optional: "Ms. Asha" (persona name) or empty

**Response Panel (Right Panel):**
- Title: "Our Programs", "How to Apply", etc. (h2, 20px)
- Response text: Main FAQ answer (body, 16px)
- Visual elements: Icons, mini-graphics, color-coded sections
- Response text color: Primary school color or dark gray
- Background: White with subtle shadow

**Controls:**
- Microphone button: Large (80x80px), blue, centered
- Label: "🎤 Press to Ask" (16px)
- Visual feedback: Pulse animation when listening
- Fallback text: "Or tap a button below"

**Suggested Actions (Buttons):**
- 3-4 buttons in a row (mobile: stacked)
- Size: 60x40px minimum (touch-friendly)
- Style: Secondary color background, dark text
- Spacing: 8-12px between buttons
- Hover effect: Slight color change, cursor pointer

**Voice Feedback:**
- Text: "Listening..." (while recording)
- Waveform animation: ▁ ▂ ▃ ▄ ▃ ▂ ▁ (visual feedback)
- Playing: ▶️ Audio icon + duration "0:32/0:45"
- Error: "Didn't catch that. Try again?" with red highlight

### 5.3 Color Palette

**Option 1: Professional Blue (Default)**
- Primary: #2563EB (blue, buttons)
- Secondary: #F0F9FF (light blue, backgrounds)
- Accent: #DC2626 (red, errors)
- Text: #1F2937 (dark gray)
- Background: #FFFFFF (white)

**Option 2: School-Branded (Customize)**
- Primary: [School's primary color]
- Secondary: [School's secondary color]
- Use school logo colors throughout

### 5.4 Typography

- **Logo/Title:** 24-32px, bold (600), school font (or Inter/Roboto)
- **H2 (FAQ title):** 20px, semibold (600), primary color
- **Body text:** 16px, regular (400), dark gray
- **Button text:** 14-16px, medium (500)
- **Help text:** 12-14px, gray, lighter weight
- **Accessibility:** Minimum 16px for body text (mobile readability)

---

## 6. INTERACTION FLOWS (5 Scenarios)

### Scenario 1: Happy Path (Voice Input)

```
[Visitor approaches kiosk]

System: "Hello! Welcome to [School]. Press the mic and ask me anything!"

Visitor: [Taps microphone button]
System: "Listening... ▁ ▂ ▃ ▄ ▃ ▂ ▁"

Visitor: [Speaks] "What programs do you have?"

System: [Speech-to-text: "What programs do you have?"]
        [Intent detected: programs_inquiry]
        [Displays programs response + voice]

Persona (voice): "Great question! Our school offers three main programs..."
Screen: Shows program titles + descriptions
Buttons: ["Tell me about STEM", "Arts program", "Commerce track", "Back"]

Visitor: [Taps "Tell me about STEM"]

System: [Detects topic context: STEM is part of "programs"]
        [Could show STEM-specific follow-up or ask for clarification]

Persona (voice): "STEM is our flagship program... [30-second explanation]"
Buttons: ["Enrollment numbers", "How to apply?", "Other programs", "Back"]

Visitor: [Taps "How to apply?"]

System: [Recognizes context shift: Now in admissions]
        [Shows application process]

Persona (voice): "Applications open August through December..."
Buttons: ["Timeline", "Requirements", "Essay tips", "Back"]

[Visitor satisfied, clicks "Home" to reset or leaves]
```

### Scenario 2: Voice Recognition Fails

```
Visitor: [Taps mic button]
System: "Listening..."

Visitor: [Speaks unclearly / background noise]

System: [Speech-to-text fails: confidence < 70%]
        [Display: "Sorry, didn't catch that."]
        [Suggestion: "Did you ask about programs, costs, or admissions?"]
        [Show 3 buttons matching common intents]

Visitor: [Taps "Programs" button]

System: [User confirmed intent via touch]
        [Shows programs response]

Persona (voice): "Our programs include..."
```

**Key:** Touch is always available as fallback. No dead ends.

### Scenario 3: Touch-Primary User

```
Visitor: [Approaches kiosk, hesitant about voice]

System: "Welcome! You can ask me anything by tapping buttons below."

Visitor: [Reads on-screen, taps "Tell me about programs"]

System: [Displays programs response]
        [Persona image smiles welcoming]

Persona (voice): "Great question! Our school offers..."
[User can follow along on screen while listening]

Visitor: [Reads suggested buttons, taps "Cost?"]

System: [Shows cost information, plays voice response]

[No voice input required; fully accessible via touch + listening]
```

**Key:** Voice input is optional. Touch is always primary control.

### Scenario 4: Conversation Context Matters

```
Visitor: [Asks "Which is best for me?"]

System: [FAQ doesn't directly address this]
        [But system remembers visitor just asked about STEM & Arts]
        [System infers context-aware response]

Persona (voice): "That depends on your interests! If you love robotics, STEM is perfect. 
                 If you prefer creative expression, Arts is your path..."

[System shows comparison: STEM vs Arts]

Buttons: ["More about STEM", "More about Arts", "Scholarship info", "Apply now"]
```

**Key:** State management enables personalized responses.

### Scenario 5: Mobile Experience (Different Device)

```
Visitor: [Arrives with parent on parent's phone]

Parent: [Opens same kiosk URL: https://school-kiosk-prototype.vercel.app]

System: [Detects mobile device, stacks layout vertically]

[Persona image smaller, centered]
[Response text below]
[Buttons stacked vertically]

Parent: [Speaks OR taps buttons]
System: [Same experience as desktop, but optimized for phone]

[Fullscreen mode available for immersive experience]
```

**Key:** Single codebase works on all devices.

---

## 7. VOICE SPECIFICATION

### 7.1 Voice Persona (for TTS)

When generating voice responses, use these settings:

**Voice Characteristics:**
- Gender: Female
- Age: 30s-40s (mature, authoritative but warm)
- Accent: Southeast Asian (friendly, familiar)
- Tone: Professional educator (patient, encouraging)
- Pace: 150 WPM (slightly slower than natural, for comprehension)
- Energy: Moderate-high (engaging, not monotone)

**Service Recommendations:**
- Google Cloud Text-to-Speech (free tier, high quality)
  - Voice: `en-US-Neural2-C` (warm female voice)
- ElevenLabs (paid but excellent, free trial)
  - Choose "Asian English" preset
- Murf.ai (free demo, voice cloning)

**What to Avoid:**
- ❌ Corporate tone (too formal, cold)
- ❌ Sarcasm or humor (doesn't translate)
- ❌ Very rapid speech (hard for non-native speakers)
- ❌ Regional idioms or colloquialisms

### 7.2 Voice Testing (Pre-Deployment)

Before finalizing prototype, test voice with:
1. Native English speakers (clarity check)
2. Non-native speakers (comprehension check)
3. Older adults (audio quality, pace)
4. General gut feel: "Does this voice represent our school well?"

If voice doesn't feel right: Try different service or voice ID.

---

## 8. TECHNICAL REQUIREMENTS

### 8.1 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Best Web Speech API support |
| Safari | ✅ Full | Good Web Speech API support |
| Edge | ✅ Full | Chromium-based, full support |
| Firefox | ⚠️ Partial | Web Speech API limited; fallback to touch |
| Mobile (iOS Safari) | ✅ Full | Web Speech API works |
| Mobile (Android Chrome) | ✅ Full | Best mobile support |

### 8.2 Internet Requirements

- **Minimum:** Kiosk needs internet for TTS API calls (if using live Google Cloud TTS)
- **Offline Option:** Use pre-recorded MP3s → works completely offline
- **Hybrid:** Cache common responses locally; stream others from cloud

### 8.3 Performance Targets

| Metric | Target | Rationale |
|--------|--------|-----------|
| **Page load** | <2 sec | User attention span |
| **Voice input latency** | <1 sec | User barely notices delay |
| **Response playback** | <1 sec (if pre-recorded) | Immediate feedback |
| **Button click response** | Instant | Smooth interaction |
| **Mobile load** | <3 sec | Slower networks |

### 8.4 Accessibility (WCAG 2.1 A)

- ✅ Keyboard navigation (Tab, Enter, Esc)
- ✅ Focus indicators visible (3px outline)
- ✅ High contrast (4.5:1 text-to-bg)
- ✅ Screen reader basics (aria-labels on buttons)
- ✅ Voice + touch + keyboard (3 input methods)
- ✅ Responsive (works on all screen sizes)

---

## 9. DEPLOYMENT & HOSTING

### 9.1 Deployment Options

**Option 1: GitHub Pages (Recommended)**
- Cost: $0
- Setup: 5 minutes
- Process: Push to GitHub → auto-deploy
- URL: `https://[username].github.io/school-kiosk-prototype`
- Suitable for: Static HTML/Next.js export

**Option 2: Vercel (For Next.js)**
- Cost: $0 (free tier)
- Setup: 2 minutes (connect GitHub)
- Process: Push → auto-deploy
- URL: `https://school-kiosk-prototype.vercel.app`
- Suitable for: Next.js projects with API routes

**Option 3: Netlify**
- Cost: $0 (free tier)
- Setup: 2 minutes
- Process: Connect GitHub
- URL: Auto-generated or custom domain
- Suitable for: Static or serverless

**Recommendation:** Vercel (easiest if using Next.js) or GitHub Pages (easiest if vanilla HTML).

### 9.2 Environment Setup (Local Development)

For vanilla HTML:
```bash
# Clone repo
git clone <repo-url>
cd school-kiosk-prototype

# Run local server
python -m http.server 8000
# Open: http://localhost:8000
```

For Next.js:
```bash
npm install
npm run dev
# Open: http://localhost:3000
```

### 9.3 Deployment Checklist

- [ ] All 5 FAQs written & tested
- [ ] Voice responses recorded/generated
- [ ] Background image selected & optimized
- [ ] Logo/branding assets added
- [ ] Mobile responsive tested
- [ ] Voice input/output tested in Chrome + Safari
- [ ] Deployed & shareable URL created
- [ ] Tested on actual kiosk-sized screen (if available)
- [ ] README with setup instructions written
- [ ] Demo script prepared for stakeholder preview

---

## 10. SUCCESS CRITERIA (PROTOTYPE)

### Must-Have (MVP Prototype)

- ✅ **Works:** Voice input recognized, response displayed
- ✅ **Sounds natural:** Voice output not robotic
- ✅ **Fast:** Response within 2 seconds
- ✅ **Accessible:** Works via voice + touch + keyboard
- ✅ **Responsive:** Looks good on mobile, tablet, desktop
- ✅ **Deployable:** Shareable URL, works in any browser
- ✅ **Demo-able:** Takes 30 seconds to demonstrate core flow

### Nice-to-Have (Bonus)

- 🎁 Animated waveform during voice input
- 🎁 Smooth transitions between responses
- 🎁 Welcome animation or persona greeting
- 🎁 Offline-capable (cached FAQ data)
- 🎁 Mobile "fullscreen mode"

### Success Metrics (Post-Demo)

- 3+ stakeholders say "This is great! Let's move forward"
- Visitor can complete interaction (ask Q → get answer) in <3 min
- Voice recognition accuracy >85% for clear English
- No crashes or error states during demo
- Mobile version works smoothly

---

## 11. TIMELINE (4-6 hours)

| Phase | Time | What | Owner |
|-------|------|------|-------|
| Setup | 30 min | Repo, Tailwind, basic structure | Dev |
| Voice I/O | 60 min | Web Speech API + TTS setup | Dev |
| UI/Components | 90 min | Persona display, response panel, controls | Dev |
| 5 FAQs | 30 min | Write content, integrate into state | PM |
| Styling | 60 min | Responsive, animations, polish | Dev |
| Testing | 30 min | Voice test, mobile check, fix bugs | Dev |
| Deployment | 15 min | Deploy to Vercel/GitHub Pages | Dev |
| Documentation | 15 min | README, setup guide, demo script | PM |
| **TOTAL** | **~5-6 hours** | **Fully functional demo** | |

**Parallelizable:** PM writes FAQs while Dev builds UI. No blocking dependencies.

---

## 12. DELIVERABLES

### Code Repository
```
school-kiosk-prototype/
├── README.md                    # Setup guide + demo instructions
├── package.json                 # Dependencies
├── public/
│   ├── logo.png                 # School logo
│   ├── persona-bg.jpg           # Background image
│   ├── audio/
│   │   ├── welcome.mp3
│   │   ├── faq-programs.mp3
│   │   ├── faq-cost.mp3
│   │   ├── faq-apply.mp3
│   │   ├── faq-campus.mp3
│   │   └── faq-accessibility.mp3
│   └── favicon.ico
├── src/ (or just index.html)
│   ├── index.html               # Main page
│   ├── script.js                # Core logic
│   ├── style.css                # Custom styles
│   └── data.js                  # 5 FAQs + config
├── .gitignore
├── .env.local                   # API keys (if using cloud TTS)
└── vercel.json                  # Deployment config
```

### Documentation Files
1. **README.md** - Setup instructions, demo script
2. **DEMO_SCRIPT.md** - How to demo in 5 minutes
3. **FAQ_TEMPLATE.md** - How to add/edit FAQs
4. **PROTOTYPE_PRD.md** - This document (expanded)

### Live Demo URL
`https://school-kiosk-prototype.vercel.app` (or GitHub Pages equivalent)

---

## 13. POST-PROTOTYPE (Phase 2: Full MVP)

**If prototype gets stakeholder approval:**

- Expand from 5 FAQs → 30 FAQs
- Add admin dashboard (update responses without code)
- Integrate real school data (SIS, admissions system)
- Deploy to actual kiosk hardware
- Advanced analytics & feedback collection

**Transition Plan:**
- Week 1: Prototype approval + feedback gathering
- Week 2-4: Expand to full 30 FAQ MVP
- Week 5-7: Hardware testing, refinement
- Week 8: Launch in school lobby

---

## 14. CONSTRAINTS & ASSUMPTIONS

### Constraints
- **Time:** Must complete in 4-6 hours (tight timeline)
- **Cost:** Must be free (demo budget minimal)
- **Scope:** Only 5 FAQs (not full coverage)
- **Infrastructure:** No backend required (client-side only)

### Assumptions
- School provides 5 FAQ responses (or PM/Dev writes them)
- Background image available or AI-generated
- Logo provided or found royalty-free
- Chrome/Safari access for testing voice
- Internet connection available (for live TTS) OR MP3s pre-generated

---

## 15. RISK MITIGATION

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Voice recognition fails | Low | High | Fallback to touch always available |
| Voice sounds robotic | Low | Medium | Test voice before deploying; use high-quality TTS |
| Mobile doesn't work | Low | Medium | Test on actual phone during dev |
| Deployment fails | Very Low | High | Use Vercel (near-zero deployment issues) |
| Stakeholders unimpressed | Low | High | Nail the demo (clear, smooth interaction) |

---

## 16. DEMO SCRIPT (5 Minutes)

```
[Show prototype on large screen]

"This is our interactive school information kiosk. Let me show you how it works."

[INTRO - 30 sec]
- Point to persona image: "This is our school representative"
- Explain voice + touch interaction

[DEMO - 3 min]
- Say: "Tell me about your programs"
- Kiosk recognizes speech → displays response + plays voice
- Tap "Cost?" button
- Kiosk shows cost/scholarship info
- Show mobile version: "Works on phones too"

[CLOSE - 1:30 min]
- "This is Week 1. By Week 4, we'll have 30 FAQs, real data, and deploy it to the lobby."
- "The prototype cost us $0. The full MVP will be $25K."
- "Feedback?"

```

---

**You're ready to build! Hand this + Full PRD to Claude Code.**

Questions? Reference the full `school_kiosk_prd.md` for detailed specs.

---

**Generated:** January 7, 2026  
**Status:** Ready for Claude Code development  
**Estimated Completion:** 6 hours from start  
**Cost:** $0 (free APIs + open source)
