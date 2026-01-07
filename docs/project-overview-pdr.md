# Project Overview & PDR
**School Information Kiosk - Interactive Prototype**

**Status:** Prototype Phase (Week 1)
**Created:** January 7, 2026
**Version:** 1.0.0-prototype

---

## Executive Summary

The **Maya School Information Kiosk** is an interactive, voice-enabled information system designed to help school visitors (parents, students, guests) get instant answers to common questions through natural conversation.

### Value Proposition
- **24/7 Availability:** Always-on information access without staff dependency
- **Multimodal Interaction:** Voice + touch + keyboard accessibility
- **Warm, Personal Experience:** Persona-based design with welcoming educator
- **Zero-Cost Prototype:** Built with free tools and APIs for rapid validation

### Target Users
- Prospective parents exploring school options
- Students researching programs and admissions
- Campus visitors seeking directions and information
- Staff with accessibility needs (voice-first interface)

---

## Product Development Requirements (PDR)

### Phase 1: Prototype (Current)
**Timeline:** 4-6 hours development + 1 day review
**Budget:** $0-50
**Scope:** 5 core FAQs, voice interaction, mobile-responsive demo

### Phase 2: MVP (Future)
**Timeline:** 4 weeks
**Budget:** $25K
**Scope:** 30 FAQs, admin dashboard, SIS integration, hardware deployment

---

## Core Features (Prototype)

### 1. Voice Input
- Technology: Web Speech API (browser-native)
- Languages: English (prototype), multilingual (MVP)
- Accuracy: ~90% for clear speech
- Fallback: Touch buttons always available

### 2. Voice Output
- Options: Pre-recorded MP3s OR Google Cloud TTS (free tier)
- Voice Persona: Female, 30s-40s, Southeast Asian educator
- Speed: 150 WPM (slightly slower for clarity)
- Tone: Professional, warm, encouraging

### 3. Touch Interface
- Responsive design (mobile, tablet, desktop, kiosk)
- Large touch targets (60x40px minimum)
- Suggested action buttons based on context
- Keyboard navigation support

### 4. Visual Design
- Persona: Asian female educator (AI-generated or stock photo)
- Colors: Professional blue (#2563EB primary)
- Typography: Inter/Roboto, 16px minimum for readability
- Animations: Voice waveform, button feedback, smooth transitions

### 5. Content (5 Core FAQs)

#### FAQ 1: Programs
**Keywords:** programs, offer, study, courses, major, track
**Response:** "Great question! Our school offers three main programs: STEM, Arts, and Commerce. Each path is designed for student excellence with hands-on learning and real-world projects. Which program interests you most?"
**Follow-ups:** STEM, Arts, Commerce, How to choose?

#### FAQ 2: Admissions
**Keywords:** apply, admission, enroll, register, deadline, requirements
**Response:** "Our admissions process is straightforward. Applications open in August and close in December. You'll complete an online form, submit your transcript, and write a short essay about why you want to join us. We notify students by April. Ready to begin?"
**Follow-ups:** Application form, Transcript requirements, Essay tips

#### FAQ 3: Cost & Scholarships
**Keywords:** cost, fee, price, afford, scholarship, financial aid
**Response:** "We're committed to accessibility. Our annual tuition is competitive, and we offer merit scholarships covering up to 50% for qualified students. We also have payment plans to make it affordable. Let me connect you with our financial advisor for details."
**Follow-ups:** Scholarship criteria, Payment plans, Financial aid

#### FAQ 4: Campus & Visit
**Keywords:** campus, visit, tour, facility, facilities, location, where
**Response:** "Our campus is modern and welcoming. We have state-of-the-art science labs, sports facilities, a beautiful library, and collaborative learning spaces. You're welcome to visit during school hours. I can give you directions or help you schedule a formal campus tour."
**Follow-ups:** Get directions, Schedule tour, Virtual tour

#### FAQ 5: Accessibility & Support
**Keywords:** disability, disabilities, support, accessible, accessibility, special needs
**Response:** "Absolutely, inclusion is core to our mission. We have accessible facilities in all buildings, assistive technology available, and dedicated support staff. We're here to discuss your specific needs and ensure you have everything required to succeed. Tell me more about what would help you thrive."
**Follow-ups:** Accessibility details, Support services, Contact team

---

## Technical Stack (Prototype)

| Component | Technology | Cost | Rationale |
|-----------|-----------|------|-----------|
| Frontend | HTML/JS or React | $0 | Simple to demo; scalable |
| Voice Input | Web Speech API | $0 | Browser-native, works offline |
| Voice Output | Pre-recorded MP3 or Google TTS | $0-50 | Natural-sounding; free tier sufficient |
| Storage | LocalStorage/JSON | $0 | Simple, offline-capable |
| Styling | Tailwind CSS (CDN) | $0 | Professional look in minutes |
| Deployment | GitHub Pages or Vercel | $0 | Free, instant, auto-update |

---

## Success Criteria (Prototype)

### Must-Have
- ✅ Voice input recognized, response displayed
- ✅ Natural-sounding voice output (not robotic)
- ✅ Response time < 2 seconds
- ✅ Accessible via voice + touch + keyboard
- ✅ Responsive on mobile, tablet, desktop
- ✅ Shareable URL works in any browser
- ✅ Demo-able in 30 seconds

### Nice-to-Have
- 🎁 Animated waveform during voice input
- 🎁 Smooth transitions between responses
- 🎁 Welcome animation/greeting
- 🎁 Offline-capable (cached FAQ data)
- 🎁 Fullscreen mode for kiosk

### Success Metrics
- 3+ stakeholders say "This works! Let's move forward"
- Visitor completes interaction in < 3 minutes
- Voice recognition accuracy > 85%
- Zero crashes/errors during demo
- Mobile version works smoothly

---

## User Journey (Prototype)

### Scenario 1: Voice-First User
```
Visitor approaches kiosk
  → Sees persona image + welcome message
  → Presses mic button
  → Asks: "What programs do you have?"
  → Kiosk recognizes speech
  → Displays programs response + plays voice
  → Shows suggested buttons
  → Visitor taps "STEM"
  → Gets STEM-specific information
```

### Scenario 2: Touch-First User
```
Visitor approaches kiosk
  → Hesitant about voice input
  → Reads on-screen prompt
  → Taps "Tell me about programs" button
  → Kiosk displays response + plays voice
  → Taps follow-up buttons to navigate
  → Never needs to use voice
```

### Scenario 3: Mobile User
```
Parent opens kiosk URL on phone
  → Same interface, stacked vertically
  → Speaks OR taps buttons
  → Gets identical experience
  → Can share link with others
  → Available 24/7 from anywhere
```

---

## Architecture Overview (Prototype)

```
┌─────────────────────────────────────────┐
│        Browser Layer                    │
│                                         │
│  UI Layer (HTML/Tailwind)               │
│  ├─ Persona Display                     │
│  ├─ Response Panel                      │
│  └─ Touch Controls                     │
│                                         │
│  Voice Layer                            │
│  ├─ Web Speech API (input)              │
│  └─ Audio Player (output)               │
│                                         │
│  State Management                       │
│  ├─ Current topic                       │
│  ├─ Conversation history                │
│  └─ Follow-up suggestions               │
│                                         │
│  Data Layer                             │
│  ├─ 5 FAQs (JSON)                       │
│  ├─ School config                       │
│  └─ Audio files                         │
└─────────────────────────────────────────┘
```

---

## Non-Functional Requirements

### Performance
- Page load: < 2 seconds
- Voice input latency: < 1 second
- Response playback: < 1 second (pre-recorded)
- Button click: Instant

### Accessibility (WCAG 2.1 A)
- Keyboard navigation (Tab, Enter, Esc)
- Focus indicators visible (3px outline)
- High contrast (4.5:1 text-to-background)
- Screen reader support (aria-labels)
- Multiple input methods (voice, touch, keyboard)

### Browser Compatibility
- Chrome: Full support (best Web Speech API)
- Safari: Full support
- Edge: Full support (Chromium-based)
- Firefox: Partial (touch fallback)
- Mobile (iOS/Android): Full support

### Security
- No personal data collection
- No server-side storage
- HTTPS required for microphone access
- API keys in environment variables (if using cloud TTS)

---

## Open Questions

1. **School Branding:** What are the official school colors, logo, and name?
2. **Tuition Amount:** What is the actual annual tuition cost?
3. **Campus Address:** What is the physical address for directions?
4. **Voice Preference:** Pre-recorded MP3s vs. live TTS?
5. **Persona Image:** Use AI-generated or stock photo? Any specific requirements?

---

## Next Steps (Post-Prototype)

### Immediate (Week 1-2)
- Present prototype to stakeholders
- Gather feedback on voice, UX, content
- Refine FAQ responses based on feedback
- Test with actual users (parents, students)

### Short-term (Week 3-4)
- Expand to 30 FAQs
- Add admin dashboard for content management
- Integrate real school data (SIS, admissions)
- Deploy to actual kiosk hardware

### Long-term (Month 2+)
- Advanced NLU for better intent recognition
- Multilingual support
- Analytics dashboard
- Video playback capabilities
- Printer integration

---

## References

- **Full PRD:** `references/PROTOTYPE_PRD.md`
- **Quick Start:** `references/PROTOTYPE_QUICK_START.md`
- **Project Brief:** `references/prototype_brief.md`

---

**Document Status:** Draft - Ready for review
**Last Updated:** January 7, 2026
**Maintained By:** Development Team
