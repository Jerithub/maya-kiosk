# PROTOTYPE BUILD - QUICK START GUIDE

**For Claude Code - Build This in 4-6 Hours**

---

## 🎯 THE ASK (One Page)

Build an interactive **proof-of-concept kiosk** that:
- ✅ Accepts voice input ("Tell me about programs")
- ✅ Responds with natural voice + text
- ✅ Shows warm background image (persona)
- ✅ 5 core FAQs (programs, cost, apply, campus, disabilities)
- ✅ Works on mobile + desktop
- ✅ Zero cost deployment (GitHub Pages or Vercel)
- ✅ Fully shareable via URL in 6 hours

**Demo time:** 30 seconds to validate concept  
**Deployment:** Public URL, works in any browser  
**Cost:** $0  

---

## 📋 THE 5 FAQs (Copy These Exactly)

```
1. PROGRAMS
   Q: "What programs do you offer?"
   A: "Our school offers three main programs: STEM, Arts, and Commerce. 
      Each path is designed for student excellence. Which interests you?"
   Buttons: ["STEM", "Arts", "Commerce", "How to choose?"]

2. COST & SCHOLARSHIPS
   Q: "How much does it cost?" / "Do you have scholarships?"
   A: "Our annual tuition is competitive. We offer merit scholarships 
      covering up to 50% for qualified students. Flexible payment plans available."
   Buttons: ["Scholarship criteria?", "Payment plans", "Contact admissions"]

3. ADMISSIONS / APPLY
   Q: "How do I apply?" / "When are applications open?"
   A: "Applications are open August through December. The process is simple: 
      fill out our form, submit transcripts, and write a short essay. 
      Decisions by April."
   Buttons: ["Timeline", "Requirements", "Essay tips", "Apply now"]

4. CAMPUS & VISIT
   Q: "Can I visit?" / "What's the campus like?"
   A: "Our campus is modern and welcoming. We have science labs, sports facilities, 
      and a beautiful library. You're welcome to visit during school hours."
   Buttons: ["Get directions", "Schedule tour", "Virtual tour", "Facilities"]

5. ACCESSIBILITY & SUPPORT
   Q: "Do you support students with disabilities?"
   A: "Absolutely! Inclusion is core to our mission. We have accessible facilities, 
      assistive technology, and dedicated support staff."
   Buttons: ["Accessibility details", "Support services", "Contact accessibility team"]
```

---

## 🛠️ TECH STACK (Keep It Simple)

```
Frontend:        HTML + React OR vanilla JS
Styling:         Tailwind (CDN link - no build needed)
Voice In:        Web Speech API (browser native, 100% free)
Voice Out:       Google Cloud TTS free tier OR pre-recorded MP3s
Storage:         LocalStorage (simple for 5 FAQs)
Deployment:      Vercel OR GitHub Pages (free, instant)
```

**No backend needed. No database. All client-side.**

---

## 🎤 VOICE SETUP (Choose One - 15 min)

### Option A: Pre-Recorded MP3s (Simplest)
1. Go to Google Cloud Text-to-Speech: https://cloud.google.com/text-to-speech
2. Paste each FAQ response → select voice (en-US-Neural2-C = warm female) → download MP3
3. Save files: `public/audio/faq-programs.mp3`, etc.
4. In code: `playAudio('/audio/faq-programs.mp3')`
5. Done. Cost: $0.

### Option B: Live Google Cloud TTS (More Dynamic)
1. Create Google Cloud account, enable TTS API
2. Get API key
3. In code: Call TTS API when user asks question
4. Browser plays response
5. Cost: $0 (free tier), ~$16/million chars after

### Option C: Browser Native TTS (Zero Cost, Simpler)
```javascript
const utterance = new SpeechSynthesisUtterance(responseText);
utterance.voice = window.speechSynthesis.getVoices().find(v => v.name.includes('female'));
utterance.rate = 0.9; // Slightly slower
window.speechSynthesis.speak(utterance);
```
Cost: $0, Sounds okay (slightly robotic).

**Recommendation:** Option A (pre-recorded) - sounds best, totally free, zero latency.

---

## 🖼️ BACKGROUND IMAGE (5 min)

**Option 1: AI-Generated (Free)**
- Go to Stable Diffusion: https://huggingface.co/spaces/stabilityai/stable-diffusion-2
- Prompt: "Professional Asian female teacher in modern classroom, smiling warmly, professional dress, welcoming"
- Download → save to `public/persona-bg.jpg`

**Option 2: Stock Photo (Free)**
- Go to Unsplash: https://unsplash.com/s/photos/asian-teacher
- Download professional teacher image
- Save to `public/persona-bg.jpg`

**Option 3: Animated GIF (Free)**
- Search Giphy: "teacher welcome"
- Download GIF → save to `public/persona-bg.gif`

Use in CSS:
```css
.persona-container {
  background-image: url('/persona-bg.jpg');
  background-size: cover;
  background-position: center;
  border-radius: 10px;
}
```

---

## 🏗️ PROJECT STRUCTURE (Simple)

```
school-kiosk-prototype/
├── index.html              # Main page
├── style.css               # Styling
├── script.js               # Logic
├── data.js                 # 5 FAQs + config
├── public/
│   ├── logo.png            # School logo
│   ├── persona-bg.jpg      # Background image
│   ├── audio/              # Voice responses
│   │   ├── faq-1.mp3
│   │   ├── faq-2.mp3
│   │   └── ... (5 total)
│   └── favicon.ico
└── README.md               # Setup guide
```

**OR (Modern: Next.js)**
```
pages/
├── index.tsx               # Main page
├── api/
│   └── [optional endpoints]
components/
├── VoiceInterface.tsx
├── PersonaDisplay.tsx
└── ResponsePanel.tsx
public/
├── [images & audio]
```

---

## 💻 CORE LOGIC (Pseudo-Code)

```javascript
// 1. Voice Input
function startListening() {
  const recognition = new webkitSpeechRecognition();
  recognition.onresult = (e) => {
    const text = e.results[0][0].transcript;
    handleUserInput(text);
  };
  recognition.start();
}

// 2. Intent Detection (Simple Keyword Match)
function detectIntent(input) {
  if (input.includes('program')) return 'programs';
  if (input.includes('cost')) return 'cost';
  if (input.includes('apply')) return 'admissions';
  if (input.includes('campus') || input.includes('visit')) return 'campus';
  if (input.includes('disability')) return 'accessibility';
  return 'unknown';
}

// 3. Get FAQ Response
function getResponse(intent) {
  return {
    programs: {
      text: "Our school offers STEM, Arts, and Commerce...",
      audio: '/audio/faq-programs.mp3'
      followUp: ['STEM details', 'Arts details', 'Commerce details']
    },
    // ... etc for other intents
  }[intent];
}

// 4. Play Voice
function playVoice(audioUrl) {
  new Audio(audioUrl).play();
}

// 5. Update UI
function displayResponse(response) {
  document.getElementById('text').innerText = response.text;
  document.getElementById('buttons').innerHTML = response.followUp
    .map(btn => `<button onclick="handleBtn('${btn}')">${btn}</button>`)
    .join('');
}
```

---

## 🎨 UI TEMPLATE (HTML)

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>School Kiosk Prototype</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-50">
  
  <!-- Header -->
  <header class="bg-white shadow">
    <div class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      <img src="/logo.png" alt="Logo" style="height:60px">
      <h1 class="text-2xl font-bold">[School Name] Info Kiosk</h1>
      <button onclick="toggleHelp()" class="text-blue-600">Help</button>
    </div>
  </header>

  <!-- Main Container -->
  <div class="max-w-6xl mx-auto p-4">
    <div class="flex gap-6">
      
      <!-- Persona Display -->
      <div class="w-1/3 rounded-lg overflow-hidden shadow"
           style="background-image: url('/persona-bg.jpg'); 
                  background-size: cover; 
                  min-height: 400px;">
      </div>

      <!-- Response Panel -->
      <div class="w-2/3 bg-white rounded-lg shadow p-6">
        <h2 id="title" class="text-2xl font-bold text-blue-600 mb-4">Welcome</h2>
        <p id="response-text" class="text-lg mb-6 leading-relaxed">
          Press the microphone button and ask me anything about our school!
        </p>
        
        <!-- Suggested Buttons -->
        <div id="buttons" class="flex flex-wrap gap-2">
          <!-- Generated dynamically -->
        </div>
      </div>
    </div>

    <!-- Controls -->
    <div class="flex gap-4 justify-center mt-8">
      <button onclick="startListening()" 
              class="bg-blue-600 text-white px-8 py-4 rounded-lg text-xl font-bold hover:bg-blue-700">
        🎤 Ask a Question
      </button>
      <button onclick="reset()" 
              class="bg-gray-400 text-white px-8 py-4 rounded-lg">
        🏠 Home
      </button>
    </div>

    <!-- Listening Indicator -->
    <div id="listening" class="hidden text-center mt-4">
      <p class="text-gray-600">Listening... ▁ ▂ ▃ ▄ ▃ ▂ ▁</p>
    </div>
  </div>

  <script src="data.js"></script>
  <script src="script.js"></script>
</body>
</html>
```

---

## 📱 RESPONSIVE DESIGN (Mobile)

```css
/* Mobile-first */
@media (max-width: 768px) {
  .flex { flex-direction: column; }
  .w-1/3, .w-2/3 { width: 100%; }
  button { min-width: 60px; min-height: 60px; font-size: 14px; }
  .text-2xl { font-size: 18px; }
}
```

---

## 🚀 DEPLOYMENT (Choose One)

### Vercel (Easiest)
```bash
# 1. Push code to GitHub
# 2. Go to vercel.com
# 3. Connect GitHub repo
# 4. One-click deploy
# 5. URL: https://school-kiosk-prototype.vercel.app
```

### GitHub Pages
```bash
# 1. Push code to GitHub
# 2. Settings → Pages
# 3. Deploy from main branch
# 4. URL: https://[username].github.io/school-kiosk-prototype
```

Both are free, instant, and auto-update on every push.

---

## ✅ BEFORE YOU BUILD (Checklist)

- [ ] 5 FAQ responses written (see above)
- [ ] Background image ready (AI-generated or downloaded)
- [ ] School logo available
- [ ] Audio files ready (OR plan to use browser TTS)
- [ ] GitHub account ready (for repo)
- [ ] Vercel account OR GitHub Pages setup
- [ ] Chrome/Safari available for testing voice

---

## ✅ AFTER YOU BUILD (Checklist)

- [ ] Test voice input (Chrome + Safari)
- [ ] Test voice output (MP3 or TTS)
- [ ] Test mobile responsiveness
- [ ] Test all 5 FAQs
- [ ] Deployed to live URL
- [ ] Share URL with stakeholders
- [ ] Gather feedback

---

## 📊 SUCCESS LOOKS LIKE

- ✅ Visitor says "Tell me about programs"
- ✅ Kiosk recognizes speech
- ✅ Screen updates with response text
- ✅ Voice plays (natural-sounding, not robotic)
- ✅ Suggested buttons appear
- ✅ Visitor taps button → new response
- ✅ Works on phone, tablet, desktop
- ✅ Visitor feedback: "Wow, this actually works!"

---

## 🎬 DEMO SCRIPT (30 Seconds)

```
[Show on big screen]

"Watch this. I'm going to ask our new school information kiosk a question."

[Press mic button]

"Tell me about your programs."

[Kiosk recognizes, displays response, plays voice]

"See? It understood me. Now I'll ask about cost."

[Tap "Cost?" button]

[Response displays + voice plays]

"Same experience on your phone too."

[Show mobile version]

"Questions? This is Week 1. Full MVP in 4 weeks."
```

---

## 🔧 IF SOMETHING BREAKS

| Problem | Solution |
|---------|----------|
| Voice not working | Check microphone permissions (browser settings) |
| Robotic voice | Use pre-recorded MP3s instead of browser TTS |
| Slow response | Pre-generate MP3s, avoid cloud TTS latency |
| Mobile layout broken | Check CSS media queries, test actual phone |
| Deployment fails | Use Vercel (near-zero failure rate) |
| Image not showing | Check file path, use absolute URLs |

---

## 📞 QUICK REFERENCE

**Voice Input:** Web Speech API (free, built-in to browsers)  
**Voice Output:** Google Cloud TTS (free tier) or pre-recorded MP3s  
**Storage:** LocalStorage (simple, no database)  
**Styling:** Tailwind CSS (CDN link)  
**Deployment:** Vercel or GitHub Pages (free)  

**Total Cost:** $0  
**Build Time:** 4-6 hours  
**Demo Time:** 30 seconds  

---

**You've got everything. Let's build!** 🚀

