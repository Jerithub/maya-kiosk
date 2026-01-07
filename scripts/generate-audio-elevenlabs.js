/**
 * ElevenLabs Audio Generation Script
 * Generates MP3 audio files for kiosk voice responses using ElevenLabs API
 *
 * Usage: node scripts/generate-audio-elevenlabs.js
 * Prerequisites: npm install node-fetch
 */

const fs = require('fs');
const path = require('path');

// ElevenLabs API configuration
const API_KEY = 'sk_d44dac302624259989a2732914e6baad4ea355e723d3b636';
const VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel - warm, professional, American
const API_URL = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;

// Audio files to generate
const audioFiles = [
  {
    filename: 'welcome',
    text: 'Welcome! Press the microphone and ask me anything about our school!'
  },
  {
    filename: 'faq-programs',
    text: 'Great question! Our school offers three main programs: STEM, Arts, and Commerce. Each path is designed for student excellence with hands-on learning and real-world projects. Which program interests you most?'
  },
  {
    filename: 'faq-admissions',
    text: 'Applications are open from August through December. The process is simple: complete an online form, submit your transcript, and write a short essay about why you want to join us. You\'ll hear back by April. Ready to begin?'
  },
  {
    filename: 'faq-cost',
    text: 'We\'re committed to accessibility. Our annual tuition is competitive, and we offer merit scholarships covering up to 50% for qualified students. We also have flexible payment plans to make education affordable. Let me connect you with our financial advisor for details.'
  },
  {
    filename: 'faq-campus',
    text: 'Our campus is modern and welcoming. We have state-of-the-art science labs, sports facilities, a beautiful library, and collaborative learning spaces. You\'re welcome to visit during school hours. I can give you directions or help you schedule a formal campus tour.'
  },
  {
    filename: 'faq-accessibility',
    text: 'Absolutely, inclusion is core to our mission. We have accessible facilities in all buildings, assistive technology available, and dedicated support staff. We\'re here to discuss your specific needs and ensure you have everything required to succeed. Tell me more about what would help you thrive.'
  }
];

async function generateAudio(text, filename) {
  console.log(`Generating ${filename}.mp3...`);

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': API_KEY
    },
    body: JSON.stringify({
      text: text,
      model_id: 'eleven_turbo_v2_5',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75
      }
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to generate ${filename}: ${response.status} ${error}`);
  }

  const audioBuffer = await response.arrayBuffer();
  const outputPath = path.join(__dirname, '..', 'public', 'audio', `${filename}.mp3`);

  fs.writeFileSync(outputPath, Buffer.from(audioBuffer));
  console.log(`✓ Generated: ${filename}.mp3`);
}

async function main() {
  console.log('ElevenLabs Audio Generation\n');
  console.log(`Voice: Rachel (21m00Tcm4TlvDq8ikWAM)`);
  console.log(`Files: ${audioFiles.length}\n`);

  // Ensure audio directory exists
  const audioDir = path.join(__dirname, '..', 'public', 'audio');
  if (!fs.existsSync(audioDir)) {
    fs.mkdirSync(audioDir, { recursive: true });
  }

  for (const item of audioFiles) {
    await generateAudio(item.text, item.filename);
  }

  console.log('\n✓ All audio files generated successfully!');
  console.log('\nNext: Update src/data/faqs.js to set audioUrl values');
}

main().catch(error => {
  console.error('\n✗ Error:', error.message);
  process.exit(1);
});
