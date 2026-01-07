/**
 * Audio Generation Script - Google Cloud Text-to-Speech
 * Generates MP3 audio files for kiosk voice responses
 *
 * Prerequisites:
 * 1. Install: npm install @google-cloud/text-to-speech
 * 2. Set GOOGLE_APPLICATION_CREDENTIALS environment variable
 * 3. Run: node scripts/generate-audio.js
 */

const textToSpeech = require('@google-cloud/text-to-speech');
const fs = require('fs');
const path = require('path');

const client = new textToSpeech.TextToSpeechClient();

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
  const request = {
    input: { text },
    voice: {
      languageCode: 'en-US',
      name: 'en-US-Neural2-C',
      ssmlGender: 'FEMALE'
    },
    audioConfig: {
      audioEncoding: 'MP3',
      speakingRate: 0.9,
      pitch: 0.0,
      volumeGainDb: 0.0,
      sampleRateHertz: 44100
    }
  };

  const [response] = await client.synthesizeSpeech(request);
  const outputPath = path.join(__dirname, '..', 'public', 'audio', `${filename}.mp3`);

  fs.writeFileSync(outputPath, response.audioContent, 'binary');
  console.log(`✓ Generated: ${filename}.mp3`);
}

async function main() {
  console.log('Generating audio files...\n');

  for (const item of audioFiles) {
    await generateAudio(item.text, item.filename);
  }

  console.log('\n✓ All audio files generated successfully!');
  console.log('\nNote: Update faqs.js to set audioUrl to null for files not generated.');
}

main().catch(console.error);
