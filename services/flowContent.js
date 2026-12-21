import { BUSINESS_TYPES, IMPLEMENTATION_PLANS } from '@/lib/leadOptions';

export const GREETING_BODY =
  '👋 Hello! Welcome to Astex AI.\n\nWe help Real Estate businesses generate more leads, automate customer interactions, manage enquiries and increase property site visits using AI & Automation.\n\nTo get started, please select your preferred language. 😊\n\n━━━━━━━━━━━━━━━━━━\n\n👋 नमस्कार! Astex AI में आपका स्वागत है।\n\nहम AI और ऑटोमेशन की मदद से रियल एस्टेट व्यवसायों को अधिक संभावित ग्राहकों (लीड्स) प्राप्त करने, ग्राहकों के साथ बातचीत को स्वचालित बनाने, पूछताछ को बेहतर तरीके से मैनेज करने और प्रॉपर्टी साइट विज़िट बढ़ाने में मदद करते हैं।\n\nशुरुआत करने के लिए, कृपया अपनी पसंदीदा भाषा चुनें। 😊';

export const LANGUAGE_BUTTONS = [
  { id: 'lang_en', title: '🇬🇧 English' },
  { id: 'lang_hi', title: '🇮🇳 हिंदी' },
];

export const DETAILS_INTRO_BODY =
  "Great! Let's get to know you and your business first.\n\nPlease fill in the details below to get started. 👇";

export const DETAILS_FLOW_ID = '3853508994791998';

export const DETAILS_CTA = 'Fill Form';

export const DETAILS_INVALID = 'Some of the details look incomplete. Please fill in the form again.';

export const DETAIL_PROMPTS = {
  fullName: 'Please type your full name.',
  contactNumber: 'Please type your contact number (for example: 9098343508).',
  city: 'Please type the city where your business operates.',
  businessName: 'Please type your business name.',
};

export const BUSINESS_TYPE_BODY = 'What type of Real Estate business do you operate?';

export const SERVICE_OPTIONS = [
  'Generate More Leads',
  'WhatsApp Automation',
  'Lead Management CRM',
  'Automated Follow-ups',
  'Increase Site Visits',
  'Complete Business Automation (Leads generation to Site Visits)',
];

export const SOURCE_OPTIONS = [
  'Facebook & Instagram Ads',
  'Instagram Organic',
  'Google Ads',
  'Property Portals (99acres, Magicbricks, Housing.com, etc.)',
  'Website / Google Business Profile',
  'References / Channel Partners',
  'Other Sources',
];

export const DAILY_LEAD_OPTIONS = ['0–5 Leads', '5–15 Leads', '15–30 Leads', '30–50 Leads', '50+ Leads'];

export const CHALLENGE_OPTIONS = [
  'Not Getting Enough Quality Leads',
  'Delayed Response to Enquiries',
  'Leads Not Converting into Site Visits',
  'Too Many Unqualified Leads',
  'Difficulty Managing & Following Up',
  'Missing Potential Leads',
];

export const SERVICE_BODY = 'What are you mainly looking to improve in your business?';
export const SOURCE_BODY = 'Where do you currently get most of your property enquiries from?';
export const DAILY_BODY = 'Approximately how many new leads or enquiries do you receive per day?';
export const CHALLENGE_BODY = "What is the biggest challenge you're currently facing in your Real Estate business?";

export const PRICING_BODY =
  'Thank you for sharing your business requirements! 🙌\n\nAt Astex AI, our solutions are customized according to your business needs.\n\nOur services start from ₹40,000, with final pricing depending on your requirements and project scope.\n\nWe also work with a limited number of qualified businesses to ensure dedicated attention and quality delivery.\n\nWould you be comfortable investing in a solution starting from ₹40,000?';

export const PRICING_NO_BODY =
  "No worries! We completely understand. 😊\n\nThank you for considering Astex AI. We'd be happy to connect with you whenever you're ready to explore our solutions.\n\nHave a great day!";

export const DEMO_OFFER_BODY =
  'Great! 😊\n\nWould you like to watch a short demo video of our WhatsApp Automation system?\n\nSee how it can automatically handle enquiries, qualify leads, manage follow-ups and help schedule property site visits.';

export const DEMO_WATCH_INTRO =
  "Here's a quick look at our WhatsApp Automation system! 🚀\n\nWatch how we help Real Estate businesses automate their customer interactions and manage enquiries more efficiently.";

export const DEMO_UNAVAILABLE =
  "Our demo video is being prepared and will be shared with you shortly. Let's continue.";

export const DEMO_SKIP_INTRO = "No problem! Let's move ahead. 😊\n\nWe'd like to understand your plans so we can guide you better.";

export const TIMELINE_BODY =
  'How soon are you looking to implement a solution like this in your business?';

export const DEMO_WATCHED_TIMELINE_INTRO =
  "Now that you've seen how our system works, we'd love to understand your plans.";

export const FOUNDER_OFFER_BODY =
  "Thank you for sharing! 😊\n\nWe'd love to understand your business in more detail and discuss how Astex AI can help you achieve your goals.\n\nWould you like to schedule a FREE consultation with our Founder?";

export const FOUNDER_DECLINE_BODY =
  "Absolutely! No problem. 😊\n\nThank you for your interest in Astex AI.\n\nIf you need any assistance in the future, feel free to reach out. We'd be happy to help!\n\nHave a great day! 🚀";

export const CONSULTATION_DATE_BODY =
  "Perfect! 🎉\n\nLet's schedule your free consultation.\n\nPlease select your preferred date for the meeting.\n\nExample: 5 Nov 2026, 11:00 AM (Simply type and send).";

export const CONSULTATION_DATE_INVALID =
  "We couldn't read that date and time. Please send it in this format: 5 Nov 2026, 11:00 AM";

export const CONSULTATION_DATE_PAST =
  'That date and time has already passed. Please send another preferred date and time, for example: 5 Nov 2026, 11:00 AM';

export function consultationReceived(dateText, timeText, language = 'en') {
  if (language === 'hi') {
    return `🎉 आपकी निःशुल्क परामर्श के लिए अनुरोध सफलतापूर्वक सबमिट हो गया है!\n\n📅 पसंदीदा तारीख: ${dateText}\n⏰ पसंदीदा समय: ${timeText}\n\nहमारी टीम आपके द्वारा चुनी गई तारीख और समय की जाँच करेगी और जल्द ही WhatsApp के माध्यम से आपकी मीटिंग की पुष्टि करेगी।\n\nAstex AI को चुनने के लिए आपका धन्यवाद! 🚀`;
  }
  return `🎉 Your free consultation request has been successfully submitted!\n\n📅 Preferred Date: ${dateText}\n⏰ Preferred Time: ${timeText}\n\nOur team will review your requested date and time and confirm your consultation through WhatsApp shortly.\n\nThank you for choosing Astex AI! 🚀`;
}

export const RESTART_MESSAGE = "No problem! Let's start again. 😊";

export const CLOSED_MESSAGE =
  'This conversation has ended. Tap Restart below or type "restart" if you would like to begin again.';

export const UNKNOWN_IN_STEP_HINT = 'Sorry, that response is not valid here. Please select one of the options shown above.';

export const BUSINESS_TYPE_ROWS = BUSINESS_TYPES.map((label, index) => ({ id: `bt_${index}`, title: label }));

export const DAILY_ROWS = DAILY_LEAD_OPTIONS.map((label, index) => ({ id: `dl_${index}`, title: label }));

export const TIMELINE_ROWS = ['Immediately', 'Within 15 Days', 'Within 30 Days', 'Just Exploring'].map((label, index) => ({
  id: `tl_${index}`,
  title: label,
}));

const BUSINESS_CONTACT_NUMBER = '+91 9098343508';

export const CALL_US_REPLY = `You can reach the Astex AI team on ${BUSINESS_CONTACT_NUMBER}.`;

// NOTE: WhatsApp list row titles must be <= 24 characters and descriptions <= 72.
const SHORT_LABELS = {
  'Complete Business Automation (Leads generation to Site Visits)': 'Full Business Automation',
  'Property Portals (99acres, Magicbricks, Housing.com, etc.)': 'Property Portals',
  'Website / Google Business Profile': 'Website / GBP',
  'References / Channel Partners': 'References / Partners',
  'Not Getting Enough Quality Leads': 'No Quality Leads',
  'Delayed Response to Enquiries': 'Delayed Enquiry Response',
  'Leads Not Converting into Site Visits': 'Low Site Visit Bookings',
  'Too Many Unqualified Leads': 'No Qualification System',
  'Difficulty Managing & Following Up': 'Difficulty Following Up',
};

export function listRows(options, prefix) {
  return options.map((label, index) => {
    const title = SHORT_LABELS[label] || label;
    return title === label
      ? { id: `${prefix}_${index}`, title }
      : { id: `${prefix}_${index}`, title, description: label };
  });
}

const HINDI_CONTENT = {
  LANGUAGE_INVALID: 'कृपया नीचे दिए गए बटन से अपनी पसंदीदा भाषा चुनें। 😊',
  DETAILS_INTRO_BODY: 'बहुत अच्छा! आइए, सबसे पहले आपके और आपके व्यवसाय के बारे में थोड़ा जान लेते हैं।\n\nशुरुआत करने के लिए, कृपया नीचे दी गई जानकारी भरें। 👇',
  DETAILS_INVALID: 'दी गई जानकारी अधूरी या अमान्य है। कृपया दोबारा जानकारी भरें।',
  DETAIL_PROMPTS: {
    fullName: 'कृपया अपना पूरा नाम लिखें।',
    contactNumber: 'कृपया अपना संपर्क नंबर दर्ज करें (उदाहरण: 9098343508)।',
    city: 'कृपया उस शहर का नाम दर्ज करें जहाँ आपका व्यवसाय संचालित होता है।',
    businessName: 'कृपया अपने व्यवसाय का नाम दर्ज करें।',
  },
  BUSINESS_TYPE_BODY: 'आप किस प्रकार का रियल एस्टेट व्यवसाय संचालित करते हैं?',
  BUSINESS_TYPE_ROWS: ['प्रॉपर्टी डीलर/ब्रोकर', 'रियल एस्टेट एजेंसी', 'बिल्डर/डेवलपर', 'चैनल पार्टनर', 'प्रॉपर्टी कंसल्टेंट', 'अन्य'].map((title, index) => ({ id: `bt_${index}`, title })),
  SERVICE_BODY: 'आप अपने व्यवसाय में मुख्य रूप से किन चीज़ों में सुधार करना चाहते हैं? (एक से अधिक विकल्प चुन सकते हैं।)',
  SERVICE_OPTIONS: ['अधिक लीड्स', 'WhatsApp ऑटोमेशन', 'लीड मैनेजमेंट CRM', 'ऑटोमेटेड फॉलो-अप', 'साइट विज़िट/बिक्री', 'पूरा बिज़नेस ऑटोमेशन'],
  SOURCE_BODY: 'वर्तमान में आपको अपनी प्रॉपर्टी से जुड़ी सबसे अधिक पूछताछ किन माध्यमों से प्राप्त होती है? (एक से अधिक विकल्प चुन सकते हैं।)',
  SOURCE_OPTIONS: ['Facebook/Instagram Ads', 'Instagram ऑर्गेनिक', 'Google Ads', 'पोर्टल: 99acres आदि', 'वेबसाइट/Google Business', 'रेफरेंस/चैनल पार्टनर', 'अन्य माध्यम'],
  DAILY_BODY: 'आपको प्रतिदिन लगभग कितनी नई लीड्स या पूछताछ प्राप्त होती हैं?',
  DAILY_LEAD_OPTIONS: ['0–5 लीड्स', '5–15 लीड्स', '15–30 लीड्स', '30–50 लीड्स', '50+ लीड्स'],
  CHALLENGE_BODY: 'वर्तमान में आपके रियल एस्टेट व्यवसाय की सबसे बड़ी चुनौती क्या है? (एक से अधिक विकल्प चुन सकते हैं।)',
  CHALLENGE_OPTIONS: [
    'अच्छी लीड्स कम मिलना',
    'प्रति लीड अधिक खर्च',
    'जवाब देने में देरी',
    'साइट विज़िट न मिलना',
    'अनुपयुक्त लीड्स मिलना',
    'लीड/फॉलो-अप मैनेज करना',
    'संभावित लीड्स छूटना',
    'डील फाइनल की दिक्कत',
  ],
  PRICING_BODY: 'आपके व्यवसाय की आवश्यकताएँ हमारे साथ साझा करने के लिए धन्यवाद! 🙌\n\nAstex AI में हम आपके व्यवसाय की ज़रूरतों के अनुसार कस्टमाइज़्ड समाधान प्रदान करते हैं।\n\nहमारी सेवाओं की शुरुआत ₹40,000 से होती है। अंतिम कीमत आपकी आवश्यकताओं और प्रोजेक्ट के दायरे के आधार पर तय की जाती है।\n\nहम सीमित संख्या में योग्य व्यवसायों के साथ काम करते हैं, ताकि प्रत्येक व्यवसाय को पूरा ध्यान और बेहतर गुणवत्ता वाली सेवाएँ प्रदान की जा सकें।\n\nक्या आप ₹40,000 से शुरू होने वाले समाधान में निवेश करने के लिए सहज हैं?',
  PRICING_NO_BODY: 'बिल्कुल! कोई बात नहीं। 😊\n\nAstex AI में रुचि दिखाने के लिए आपका धन्यवाद।\n\nभविष्य में यदि आपको किसी भी प्रकार की सहायता की आवश्यकता हो, तो बेझिझक हमसे संपर्क करें। हमें आपकी मदद करके खुशी होगी!\n\nआपका दिन शुभ हो! 🚀',
  DEMO_OFFER_BODY: 'बहुत बढ़िया! 😊\n\nक्या आप हमारे WhatsApp ऑटोमेशन सिस्टम का छोटा-सा डेमो देखना चाहेंगे?\n\nदेखें कि यह पूछताछ को कैसे संभालता है, लीड्स को योग्य बनाता है, फॉलो-अप मैनेज करता है और प्रॉपर्टी साइट विज़िट शेड्यूल करने में मदद करता है।',
  DEMO_WATCH_INTRO: 'यह रहा हमारे WhatsApp ऑटोमेशन सिस्टम का एक छोटा डेमो! 🚀\n\nदेखें कि हम रियल एस्टेट व्यवसायों को ग्राहकों से बातचीत ऑटोमेट करने और पूछताछ बेहतर तरीके से मैनेज करने में कैसे मदद करते हैं।',
  DEMO_UNAVAILABLE: 'हमारा डेमो वीडियो तैयार किया जा रहा है और जल्द ही आपके साथ साझा किया जाएगा। आइए आगे बढ़ते हैं।',
  DEMO_SKIP_INTRO: 'कोई बात नहीं! 😊\n\nआइए, आपकी योजनाओं को बेहतर तरीके से समझते हैं, ताकि हम आपको सही मार्गदर्शन दे सकें।',
  TIMELINE_BODY: 'आप अपने व्यवसाय में इस तरह का समाधान कब लागू करना चाहते हैं?',
  DEMO_WATCHED_TIMELINE_INTRO: 'अब जब आपने हमारा सिस्टम देख लिया है, तो हम आपकी योजनाओं को समझना चाहेंगे।',
  FOUNDER_OFFER_BODY: 'जानकारी साझा करने के लिए धन्यवाद! 😊\n\nहम आपके व्यवसाय को विस्तार से समझना और यह चर्चा करना चाहेंगे कि Astex AI आपके लक्ष्यों को प्राप्त करने में कैसे मदद कर सकता है।\n\nक्या आप हमारे Founder के साथ निःशुल्क परामर्श बैठक शेड्यूल करना चाहेंगे?',
  FOUNDER_DECLINE_BODY: 'बिल्कुल! कोई बात नहीं। 😊\n\nAstex AI में रुचि दिखाने के लिए आपका धन्यवाद।\n\nभविष्य में यदि आपको किसी भी प्रकार की सहायता की आवश्यकता हो, तो बेझिझक हमसे संपर्क करें। हमें आपकी मदद करके खुशी होगी!\n\nआपका दिन शुभ हो! 🚀',
  CONSULTATION_DATE_BODY: 'बहुत बढ़िया! 🎉\n\nआइए, आपकी निःशुल्क परामर्श बैठक शेड्यूल करते हैं।\n\nकृपया मीटिंग के लिए अपनी पसंदीदा तारीख और समय चुनें।\n\nउदाहरण: 5 नवंबर 2026, सुबह 11:00 बजे\n\n(बस तारीख और समय टाइप करके भेजें।)',
  CONSULTATION_DATE_INVALID: 'हम तारीख और समय समझ नहीं पाए। कृपया इस प्रारूप में भेजें: 5 नवंबर 2026, सुबह 11:00 बजे',
  CONSULTATION_DATE_PAST: 'यह तारीख और समय बीत चुका है। कृपया भविष्य की तारीख और समय भेजें, उदाहरण: 5 नवंबर 2026, सुबह 11:00 बजे।',
  CALL_US_REPLY: `आप +91 9098343508 पर Astex AI की टीम से संपर्क कर सकते हैं।`,
  CALL_US_BUTTON_TITLE: 'हमें कॉल करें',
  RESTART_BUTTON_TITLE: 'फिर से शुरू करें',
  LIST_BUTTON_TITLE: 'विकल्प चुनें',
  BUSINESS_TYPE_SECTION: 'व्यवसाय का प्रकार',
  SERVICE_SECTION: 'सेवाएँ',
  SOURCE_SECTION: 'लीड के स्रोत',
  CHALLENGE_SECTION: 'चुनौतियाँ',
  DAILY_SECTION: 'दैनिक पूछताछ',
  TIMELINE_SECTION: 'समय-सीमा',
  SELECT_TYPE_BUTTON: 'प्रकार चुनें',
  SELECT_RANGE_BUTTON: 'संख्या चुनें',
  SELECT_TIMELINE_BUTTON: 'समय चुनें',
  PRICING_YES_BUTTON: 'हाँ, तैयार हूँ',
  PRICING_NO_BUTTON: 'नहीं, अभी नहीं',
  DEMO_YES_BUTTON: 'हाँ, डेमो दिखाएँ',
  DEMO_NO_BUTTON: 'नहीं, छोड़ें',
  FOUNDER_YES_BUTTON: 'हाँ, मीटिंग रखें',
  FOUNDER_NO_BUTTON: 'नहीं, बाद में',
  MORE_OPTIONS_BUTTON: 'और विकल्प चुनें',
  FINISH_OPTIONS_BUTTON: 'आगे बढ़ें',
  TIMELINE_OPTIONS: ['तुरंत', '15 दिनों में', '30 दिनों में', 'अभी जानकारी ले रहे हैं'],
  RESTART_MESSAGE: 'कोई बात नहीं! आइए, फिर से शुरू करते हैं। 😊',
  CLOSED_MESSAGE: 'यह बातचीत समाप्त हो गई है। नीचे "फिर से शुरू करें" चुनें या दोबारा शुरू करने के लिए "restart" लिखें।',
  COMPLETED_MESSAGE: 'हमारी टीम आपके परामर्श अनुरोध की समीक्षा कर रही है और जल्द ही इसकी पुष्टि करेगी। प्रतीक्षा करने के लिए धन्यवाद!',
  UNKNOWN_IN_STEP_HINT: 'यह जवाब इस चरण के लिए मान्य नहीं है। कृपया दिखाए गए विकल्पों में से चुनें।',
};

const ENGLISH_CONTENT = {
  LANGUAGE_INVALID: 'Please select your preferred language using the buttons below. 😊',
  GREETING_BODY,
  LANGUAGE_BUTTONS,
  DETAILS_INTRO_BODY,
  DETAILS_INVALID,
  DETAIL_PROMPTS,
  BUSINESS_TYPE_BODY,
  BUSINESS_TYPE_ROWS,
  BUSINESS_TYPE_VALUES: BUSINESS_TYPES,
  SERVICE_VALUES: SERVICE_OPTIONS,
  SOURCE_VALUES: SOURCE_OPTIONS,
  CHALLENGE_VALUES: [
    'Not Getting Enough Quality Leads',
    'High Cost Per Lead',
    'Delayed Response to Enquiries',
    'Leads Not Converting into Site Visits',
    'Too Many Unqualified Leads',
    'Difficulty Managing & Following Up',
    'Missing Potential Leads',
    'Difficulty Closing Deals',
  ],
  DAILY_VALUES: DAILY_LEAD_OPTIONS,
  TIMELINE_VALUES: IMPLEMENTATION_PLANS,
  SERVICE_BODY,
  SERVICE_OPTIONS,
  SOURCE_BODY,
  SOURCE_OPTIONS,
  DAILY_BODY,
  DAILY_LEAD_OPTIONS,
  CHALLENGE_BODY,
  CHALLENGE_OPTIONS,
  PRICING_BODY,
  PRICING_NO_BODY,
  DEMO_OFFER_BODY,
  DEMO_WATCH_INTRO,
  DEMO_UNAVAILABLE,
  DEMO_SKIP_INTRO,
  TIMELINE_BODY,
  DEMO_WATCHED_TIMELINE_INTRO,
  FOUNDER_OFFER_BODY,
  FOUNDER_DECLINE_BODY,
  CONSULTATION_DATE_BODY,
  CONSULTATION_DATE_INVALID,
  CONSULTATION_DATE_PAST,
  CALL_US_REPLY,
  CALL_US_BUTTON_TITLE: 'Call Us',
  RESTART_BUTTON_TITLE: 'Restart',
  LIST_BUTTON_TITLE: 'Choose',
  BUSINESS_TYPE_SECTION: 'Business Type',
  SERVICE_SECTION: 'Services',
  SOURCE_SECTION: 'Sources',
  CHALLENGE_SECTION: 'Challenges',
  DAILY_SECTION: 'Daily Enquiries',
  TIMELINE_SECTION: 'Timeline',
  SELECT_TYPE_BUTTON: 'Select Business Type',
  SELECT_RANGE_BUTTON: 'Select Range',
  SELECT_TIMELINE_BUTTON: 'Select Timeline',
  PRICING_YES_BUTTON: "Yes, I'm Comfortable",
  PRICING_NO_BUTTON: 'No, Not Right Now',
  DEMO_YES_BUTTON: 'Yes, Show Demo',
  DEMO_NO_BUTTON: 'No, Skip Demo',
  FOUNDER_YES_BUTTON: 'Yes, Schedule a Call',
  FOUNDER_NO_BUTTON: 'No, Maybe Later',
  MORE_OPTIONS_BUTTON: 'Choose More',
  FINISH_OPTIONS_BUTTON: 'Continue',
  TIMELINE_OPTIONS: ['Immediately', 'Within 15 Days', 'Within 30 Days', 'Just Exploring'],
  SERVICE_VALUES: SERVICE_OPTIONS,
  SOURCE_VALUES: SOURCE_OPTIONS,
  CHALLENGE_VALUES: CHALLENGE_OPTIONS,
  DAILY_VALUES: DAILY_LEAD_OPTIONS,
  TIMELINE_VALUES: IMPLEMENTATION_PLANS,
  RESTART_MESSAGE,
  CLOSED_MESSAGE,
  COMPLETED_MESSAGE: 'Our team is reviewing your consultation request and will confirm it shortly. Thank you for your patience!',
  UNKNOWN_IN_STEP_HINT,
};

export function getFlowContent(language = 'en') {
  if (language !== 'hi') return ENGLISH_CONTENT;
  return {
    ...ENGLISH_CONTENT,
    ...HINDI_CONTENT,
    BUSINESS_TYPE_VALUES: BUSINESS_TYPES,
    LANGUAGE_BUTTONS,
  };
}

export function localizedDailyRows(language = 'en') {
  return getFlowContent(language).DAILY_LEAD_OPTIONS.map((title, index) => ({ id: `dl_${index}`, title }));
}

export function localizedTimelineRows(language = 'en') {
  return getFlowContent(language).TIMELINE_OPTIONS.map((title, index) => ({ id: `tl_${index}`, title }));
}
