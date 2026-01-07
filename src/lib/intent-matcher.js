/**
 * Intent Matcher - Keyword-based intent detection
 * Maps user questions to FAQ intents using keyword matching
 */

class IntentMatcher {
  constructor(faqDatabase) {
    this.faqDatabase = faqDatabase;
  }

  detectIntent(userInput) {
    const input = userInput.toLowerCase().trim();

    // Iterate through FAQs to find matching keywords
    for (const [intent, faq] of Object.entries(this.faqDatabase)) {
      if (this.matchesKeywords(input, faq.keywords)) {
        return intent;
      }
    }

    return 'unknown';
  }

  matchesKeywords(input, keywords) {
    return keywords.some(keyword => input.includes(keyword.toLowerCase()));
  }

  getResponse(intent) {
    const faq = this.faqDatabase[intent];
    if (!faq) {
      return this.faqDatabase['unknown'];
    }
    return faq;
  }

  getSuggestedActions(intent) {
    const faq = this.faqDatabase[intent];
    return faq?.followUpActions || [];
  }
}
