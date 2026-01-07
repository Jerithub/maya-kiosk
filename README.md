# Maya School Information Kiosk
**Interactive Voice-Enabled Information System**

[![Status: Prototype](https://img.shields.io/badge/status-prototype-orange)]()
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)]()
[![Cost: $0](https://img.shields.io/badge/cost-%240-green)]()

---

## Overview

The **Maya School Information Kiosk** is an interactive, voice-enabled information system designed to help school visitors get instant answers to common questions through natural conversation. Built as a rapid prototype to validate interaction patterns and demonstrate value to stakeholders.

### Features

- **Voice Interaction:** Speak questions naturally, get voice + text responses
- **Touch Interface:** Fallback buttons for voice-free navigation
- **Persona-Based Design:** Warm, welcoming educator avatar
- **Mobile Responsive:** Works on phones, tablets, desktops, and kiosks
- **Zero Cost:** Built with free APIs and open-source tools
- **Fast Deployment:** Shareable URL via GitHub Pages or Vercel

---

## Quick Start

### Prerequisites

- Modern browser (Chrome, Safari, Edge) - **Chrome recommended for voice features**
- Microphone access (for voice input)
- Internet connection (for TTS) OR pre-recorded audio files
- HTTPS required for microphone access (automatic on deployment platforms)

### Local Development

**Option 1: Python HTTP Server (Recommended)**
```bash
# Navigate to project directory
cd D:\Projects\maya-kiosk

# Start local server
python -m http.server 8000

# Open browser
# Navigate to: http://localhost:8000
```

**Option 2: Node.js Serve**
```bash
# Install serve globally (one-time)
npm install -g serve

# Navigate to project directory
cd D:\Projects\maya-kiosk

# Start server
serve -p 8000

# Open browser
# Navigate to: http://localhost:8000
```

### Deployment

**Railway (Recommended - Easy Setup):**
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will auto-detect static site
5. Click "Deploy" - Railway provides HTTPS automatically
6. Access at `https://your-project-name.up.railway.app`

**GitHub Pages (Free Alternative):**
1. Push code to GitHub
2. Settings → Pages → Deploy from main branch
3. Access at `https://username.github.io/maya-kiosk`

**Vercel (Alternative):**
1. Go to [vercel.com](https://vercel.com)
2. Connect GitHub repository
3. One-click deploy
4. Access at `https://maya-kiosk.vercel.app`

---

## Project Status

### Current Phase: Prototype Complete (Week 1) ✅

**Completed:**
- ✅ 5 core FAQs (programs, cost, admissions, campus, accessibility)
- ✅ Voice input via Web Speech API
- ✅ Voice output player (audio files ready for generation)
- ✅ Responsive design (mobile + desktop)
- ✅ Touch fallback interface
- ✅ State persistence
- ✅ All core functionality implemented

**Remaining:**
- ⏳ Audio file generation (requires Google Cloud TTS credentials - see below)
- ⏳ Deployment to production
- ⏳ Final testing on deployed URL

**Timeline:** 5 hours development | Ready for deployment

---

## Implementation Summary

### What Was Built

**Core Functionality:**
1. **Voice Input System** (`src/lib/voice-input.js`)
   - Web Speech API integration
   - Real-time speech recognition
   - Error handling (no-speech, not-allowed, network errors)
   - Browser compatibility detection

2. **Voice Output Player** (`src/lib/voice-output.js`)
   - Audio playback system
   - Playback speed control (0.8x, 1.0x, 1.2x)
   - Event handling (play, end, error)
   - Smooth audio transitions

3. **Intent Detection** (`src/lib/intent-matcher.js`)
   - Keyword-based matching
   - 5 core FAQ categories
   - Fallback to "unknown" intent
   - Suggested action retrieval

4. **State Management** (`src/lib/state-manager.js`)
   - Conversation history tracking
   - LocalStorage persistence
   - Session state management
   - Playback preferences

5. **FAQ Database** (`src/data/faqs.js`)
   - 5 fully-defined FAQs with responses
   - Keyword definitions
   - Follow-up actions
   - Visual elements (icons, colors)

6. **Main Application** (`src/app.js`)
   - Responsive UI (mobile/tablet/desktop)
   - Animated listening indicator
   - Touch fallback buttons
   - Keyboard shortcuts (Enter, Escape)
   - Help system

**File Structure:**
```
maya-kiosk/
├── index.html                    # Main entry point (1 file)
├── public/
│   ├── audio/                    # Audio files (to be generated)
│   │   ├── welcome.mp3
│   │   ├── faq-programs.mp3
│   │   ├── faq-admissions.mp3
│   │   ├── faq-cost.mp3
│   │   ├── faq-campus.mp3
│   │   └── faq-accessibility.mp3
│   └── images/
│       └── persona-bg.jpg        # Educator avatar (placeholder)
├── src/
│   ├── app.js                    # Main application (977 lines)
│   ├── lib/
│   │   ├── voice-input.js        # Speech recognition (189 lines)
│   │   ├── voice-output.js       # Audio playback (72 lines)
│   │   ├── intent-matcher.js     # Keyword matching (35 lines)
│   │   └── state-manager.js      # State management (84 lines)
│   └── data/
│       └── faqs.js               # FAQ database (117 lines)
├── docs/                         # Documentation
├── plans/                        # Implementation plans
└── README.md
```

**Total Implementation:**
- **6 JavaScript modules** (1,474 lines of code)
- **5 core FAQs** with full content
- **Responsive design** for all screen sizes
- **Voice + touch** interaction modes
- **State persistence** across sessions

### Audio File Generation

**Required for Voice Output:**

The application needs 6 audio files for voice responses. To generate them:

1. **Install Google Cloud TTS:**
   ```bash
   npm install @google-cloud/text-to-speech
   ```

2. **Set up Google Cloud credentials:**
   - Create Google Cloud project
   - Enable Text-to-Speech API
   - Create service account with TTS permissions
   - Download JSON key file
   - Set environment variable: `export GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json`

3. **Generate audio files:**
   ```bash
   # Run the generation script (already created in plan.md)
   node scripts/generate-audio.js
   ```

4. **Verify files:**
   Check that `public/audio/` contains 6 MP3 files:
   - `welcome.mp3`
   - `faq-programs.mp3`
   - `faq-admissions.mp3`
   - `faq-cost.mp3`
   - `faq-campus.mp3`
   - `faq-accessibility.mp3`

**Note:** If you don't have Google Cloud credentials, the app still works in **text-only mode** with full touch interaction.

### How to Use

**1. Start the application:**
   ```bash
   # Navigate to project
   cd D:\Projects\maya-kiosk

   # Start server
   python -m http.server 8000
   ```

**2. Open in browser:**
   - Navigate to `http://localhost:8000`
   - Allow microphone access when prompted

**3. Interact with the kiosk:**
   - **Voice Mode:** Click microphone button 🎤, ask a question
   - **Touch Mode:** Click any suggested action button
   - **Reset:** Click Home button 🏠 to start over

**4. Example questions:**
   - "What programs do you offer?"
   - "How do I apply?"
   - "How much does it cost?"
   - "Can I visit the campus?"
   - "Do you support students with disabilities?"

**5. Keyboard shortcuts:**
   - `Enter` - Start voice input
   - `Escape` - Reset conversation

---

### Future Phases

**Week 2-4: MVP**
- Expand to 30 FAQs
- Add admin dashboard
- Integrate real school data
- Deploy to kiosk hardware

**Month 2+: Production**
- Advanced NLU for intent detection
- Multilingual support
- Analytics dashboard
- Video playback capabilities

---

## Documentation

| Document | Description |
|----------|-------------|
| [Project Overview & PDR](docs/project-overview-pdr.md) | Project goals, requirements, success criteria |
| [Codebase Summary](docs/codebase-summary.md) | Technical stack, modules, architecture overview |
| [Code Standards](docs/code-standards.md) | Coding conventions, best practices, guidelines |
| [System Architecture](docs/system-architecture.md) | Detailed architecture, components, data flow |
| [Prototype PRD](references/PROTOTYPE_PRD.md) | Full product requirements document |
| [Quick Start Guide](references/PROTOTYPE_QUICK_START.md) | Rapid development guide for prototype |

---

## The 5 Core FAQs

### 1. Programs
> "What programs do you offer?"

**Response:** "Our school offers three main programs: STEM, Arts, and Commerce. Each path is designed for student excellence with hands-on learning and real-world projects."

**Follow-ups:** STEM, Arts, Commerce, How to choose?

### 2. Admissions
> "How do I apply?"

**Response:** "Applications are open from August through December. Complete our online form, submit your transcript, and write a short essay. You'll hear back by April."

**Follow-ups:** Application form, Transcript requirements, Essay tips

### 3. Cost & Scholarships
> "How much does it cost?"

**Response:** "Our annual tuition is competitive. We offer merit scholarships covering up to 50% for qualified students. Flexible payment plans available."

**Follow-ups:** Scholarship criteria, Payment plans, Financial aid

### 4. Campus & Visit
> "Can I visit the campus?"

**Response:** "Our campus is modern and welcoming with science labs, sports facilities, and a beautiful library. You're welcome to visit during school hours."

**Follow-ups:** Get directions, Schedule tour, Virtual tour

### 5. Accessibility
> "Do you support students with disabilities?"

**Response:** "Absolutely! We have accessible facilities, assistive technology, and dedicated support staff. We'd love to discuss your specific needs."

**Follow-ups:** Accessibility details, Support services, Contact team

---

## Technology Stack

| Component | Technology | Cost |
|-----------|-----------|------|
| Frontend | HTML/JS or React | $0 |
| Voice Input | Web Speech API | $0 |
| Voice Output | Pre-recorded MP3 or Google TTS | $0-50 |
| Storage | LocalStorage/JSON | $0 |
| Styling | Tailwind CSS | $0 |
| Deployment | GitHub Pages or Vercel | $0 |

---

## Development Workflow

### Phase 1: Setup (15 min)
```bash
# Initialize project
npm init -y
# Setup Tailwind CSS
# Create basic HTML structure
```

### Phase 2: Voice Integration (30 min)
```bash
# Implement Web Speech API
# Setup audio playback
# Test voice recognition
```

### Phase 3: UI Components (60 min)
```bash
# Build persona display
# Create response panel
# Add microphone button
# Implement suggested actions
```

### Phase 4: Content Integration (30 min)
```bash
# Write 5 FAQ responses
# Generate voice audio files
# Create keyword matching
```

### Phase 5: Deploy (15 min)
```bash
# Test responsive design
# Deploy to Vercel/GitHub Pages
# Share URL with stakeholders
```

**Total Time:** ~3-4 hours

---

## Contributing

This project is currently in the prototype phase. Contributions will be accepted after the initial prototype is reviewed and approved by stakeholders.

### Development Guidelines
- Follow [Code Standards](docs/code-standards.md)
- Write clear commit messages
- Test on Chrome + Safari
- Ensure mobile responsiveness
- Validate accessibility (WCAG 2.1 A)

---

## License

MIT License - See LICENSE file for details

---

## Contact & Support

**Project Lead:** Development Team
**Documentation:** See `docs/` directory
**Issues:** GitHub Issues (after prototype phase)

---

## Acknowledgments

- **Web Speech API:** Browser-native voice recognition
- **Google Cloud TTS:** Natural-sounding voice synthesis
- **Tailwind CSS:** Rapid UI development
- **Vercel/GitHub Pages:** Free deployment platforms

---

**Status:** Ready for Development
**Created:** January 7, 2026
**Version:** 1.0.0-prototype

---

> **Note:** This is a proof-of-concept prototype. The full MVP will include 30 FAQs, admin dashboard, real-time data integration, and hardware deployment. See [Project Overview](docs/project-overview-pdr.md) for details.
