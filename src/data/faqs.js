/**
 * FAQ Database - Core knowledge base for kiosk
 * Contains 5 core FAQs with keywords, responses, and follow-up actions
 */

const faqDatabase = {
  programs_inquiry: {
    id: 'programs_inquiry',
    title: 'Our Programs',
    subtitle: 'Three paths to excellence',
    keywords: ['programs', 'program', 'offer', 'study', 'courses', 'course', 'major', 'track'],
    response: {
      text: 'Great question! Our school offers three main programs: STEM, Arts, and Commerce. Each path is designed for student excellence with hands-on learning and real-world projects. Which program interests you most?',
      audioUrl: null, // Generate with: npm run generate-audio
      duration: 32
    },
    visualElements: {
      icon: '📚',
      color: '#2563EB'
    },
    followUpActions: [
      { label: 'Tell me about STEM', intent: 'stem_details', icon: '🔬' },
      { label: 'Arts program', intent: 'arts_details', icon: '🎨' },
      { label: 'Commerce track', intent: 'commerce_details', icon: '📊' },
      { label: 'How to choose?', intent: 'program_guidance', icon: '❓' }
    ]
  },

  admissions_inquiry: {
    id: 'admissions_inquiry',
    title: 'How to Apply',
    subtitle: 'Your journey starts here',
    keywords: ['apply', 'admission', 'admissions', 'enroll', 'register', 'deadline', 'requirements', 'when'],
    response: {
      text: 'Applications are open from August through December. The process is simple: complete an online form, submit your transcript, and write a short essay about why you want to join us. You\'ll hear back by April. Ready to begin?',
      audioUrl: null, // Generate with: npm run generate-audio
      duration: 28
    },
    visualElements: {
      icon: '📝',
      color: '#10B981'
    },
    followUpActions: [
      { label: 'Timeline', intent: 'admissions_timeline', icon: '📅' },
      { label: 'Requirements', intent: 'admissions_requirements', icon: '📋' },
      { label: 'Essay tips', intent: 'essay_tips', icon: '✍️' },
      { label: 'Apply now', intent: 'application_link', icon: '🚀' }
    ]
  },

  cost_inquiry: {
    id: 'cost_inquiry',
    title: 'Investment in Your Future',
    subtitle: 'Tuition & Financial Aid',
    keywords: ['cost', 'costs', 'fee', 'fees', 'price', 'afford', 'scholarship', 'scholarships', 'financial', 'aid', 'how much'],
    response: {
      text: 'We\'re committed to accessibility. Our annual tuition is competitive, and we offer merit scholarships covering up to 50% for qualified students. We also have flexible payment plans to make education affordable. Let me connect you with our financial advisor for details.',
      audioUrl: null, // Generate with: npm run generate-audio
      duration: 30
    },
    visualElements: {
      icon: '💰',
      color: '#F59E0B'
    },
    followUpActions: [
      { label: 'Scholarship criteria', intent: 'scholarship_details', icon: '🎓' },
      { label: 'Payment plans', intent: 'payment_plans', icon: '💳' },
      { label: 'Financial aid', intent: 'financial_aid', icon: '🤝' },
      { label: 'Contact admissions', intent: 'contact_admissions', icon: '📞' }
    ]
  },

  campus_inquiry: {
    id: 'campus_inquiry',
    title: 'Our Campus',
    subtitle: 'Modern facilities, welcoming environment',
    keywords: ['campus', 'visit', 'tour', 'facility', 'facilities', 'location', 'where', 'building'],
    response: {
      text: 'Our campus is modern and welcoming. We have state-of-the-art science labs, sports facilities, a beautiful library, and collaborative learning spaces. You\'re welcome to visit during school hours. I can give you directions or help you schedule a formal campus tour.',
      audioUrl: null, // Generate with: npm run generate-audio
      duration: 26
    },
    visualElements: {
      icon: '🏫',
      color: '#8B5CF6'
    },
    followUpActions: [
      { label: 'Get directions', intent: 'campus_directions', icon: '🗺️' },
      { label: 'Schedule tour', intent: 'schedule_tour', icon: '📅' },
      { label: 'Virtual tour', intent: 'virtual_tour', icon: '🎥' },
      { label: 'Facilities details', intent: 'facilities_details', icon: '🏗️' }
    ]
  },

  accessibility_inquiry: {
    id: 'accessibility_inquiry',
    title: 'We Support All Learners',
    subtitle: 'Inclusive education for everyone',
    keywords: ['disability', 'disabilities', 'support', 'accessible', 'accessibility', 'special needs', 'accommodations'],
    response: {
      text: 'Absolutely, inclusion is core to our mission. We have accessible facilities in all buildings, assistive technology available, and dedicated support staff. We\'re here to discuss your specific needs and ensure you have everything required to succeed. Tell me more about what would help you thrive.',
      audioUrl: null, // Generate with: npm run generate-audio
      duration: 29
    },
    visualElements: {
      icon: '♿',
      color: '#EF4444'
    },
    followUpActions: [
      { label: 'Accessibility details', intent: 'accessibility_details', icon: '🔍' },
      { label: 'Support services', intent: 'support_services', icon: '👥' },
      { label: 'Contact team', intent: 'contact_accessibility', icon: '📧' },
      { label: 'More questions', intent: 'unknown', icon: '❓' }
    ]
  },

  unknown: {
    id: 'unknown',
    title: 'I\'m Not Sure',
    subtitle: 'Let me help you find what you need',
    keywords: [],
    response: {
      text: 'I didn\'t quite catch that. Here are some topics I can help with: programs we offer, how to apply, costs and scholarships, visiting our campus, and accessibility support. What would you like to know about?',
      audioUrl: null,
      duration: 0
    },
    visualElements: {
      icon: '❓',
      color: '#6B7280'
    },
    followUpActions: [
      { label: 'Programs', intent: 'programs_inquiry', icon: '📚' },
      { label: 'Apply', intent: 'admissions_inquiry', icon: '📝' },
      { label: 'Costs', intent: 'cost_inquiry', icon: '💰' },
      { label: 'Visit', intent: 'campus_inquiry', icon: '🏫' },
      { label: 'Support', intent: 'accessibility_inquiry', icon: '♿' }
    ]
  }
};
