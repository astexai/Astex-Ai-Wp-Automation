import * as outbound from './outboundService';
import { istToInstant, formatConsultationDate, formatConsultationTime } from '@/lib/format';

const MEETING_LINK = 'https://meet.google.com/pwf-qxyt-uhv';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const HINDI_MONTHS = {
  जनवरी: 'jan',
  फरवरी: 'feb',
  फ़रवरी: 'feb',
  मार्च: 'mar',
  अप्रैल: 'apr',
  मई: 'may',
  जून: 'jun',
  जुलाई: 'jul',
  अगस्त: 'aug',
  सितंबर: 'sep',
  सितम्बर: 'sep',
  अक्टूबर: 'oct',
  नवंबर: 'nov',
  नवम्बर: 'nov',
  दिसंबर: 'dec',
  दिसम्बर: 'dec',
};

function toTwentyFourHour(hour, minute, meridiem) {
  let h = hour;
  if (meridiem) {
    const pm = meridiem.toLowerCase() === 'pm';
    if (h < 1 || h > 12) return null;
    if (pm && h !== 12) h += 12;
    if (!pm && h === 12) h = 0;
  }
  if (h > 23 || minute > 59) return null;
  return { h, min: minute };
}

function buildParsed(year, monthIndex, day, time) {
  if (!time || monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) return null;
  const probe = new Date(Date.UTC(year, monthIndex, day));
  if (probe.getUTCDate() !== day) return null;
  const ymd = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const hm = `${String(time.h).padStart(2, '0')}:${String(time.min).padStart(2, '0')}`;
  return { instant: istToInstant(ymd, hm), hm };
}

// Accepts "5 Nov 2026, 11:00 AM", "5 November 2026 11am", "2026-11-05 14:30".
export function parseRequestedDateText(text) {
  let cleaned = String(text || '').trim().replace(/\s+/g, ' ');
  cleaned = cleaned.replace(/जनवरी|फ़रवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|सितम्बर|अक्टूबर|नवंबर|नवम्बर|दिसंबर|दिसम्बर/g, (month) => HINDI_MONTHS[month]);
  cleaned = cleaned.replace(/(सुबह|प्रातः?|दोपहर|शाम|रात)\s*(\d{1,2})(?::(\d{2}))?\s*बजे?/g, (_, period, hour, minute = '00') => {
    const meridiem = period === 'सुबह' || period.startsWith('प्रात') ? 'AM' : 'PM';
    return `${hour}:${minute} ${meridiem}`;
  });

  let match = cleaned.match(/^(\d{1,2})[\s\-/]+([a-zA-Z]{3,9})[\s\-/,]+(\d{4})[\s,]*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (match) {
    const time = toTwentyFourHour(Number(match[4]), Number(match[5] || 0), match[6]);
    return buildParsed(Number(match[3]), MONTHS.indexOf(match[2].slice(0, 3).toLowerCase()), Number(match[1]), time);
  }

  match = cleaned.match(/^(\d{4})-(\d{2})-(\d{2})[\s,T]+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (match) {
    const time = toTwentyFourHour(Number(match[4]), Number(match[5] || 0), match[6]);
    return buildParsed(Number(match[1]), Number(match[2]) - 1, Number(match[3]), time);
  }

  return null;
}

function founderDetails(language = 'en') {
  return {
    name: process.env.FOUNDER_NAME || 'Aditya Patel',
    title: language === 'hi' ? 'Founder और CEO – Astex AI' : process.env.FOUNDER_TITLE || 'Founder & CEO - Astex AI',
  };
}

function hindiDate(date) {
  const monthNames = {
    Jan: 'जनवरी', Feb: 'फ़रवरी', Mar: 'मार्च', Apr: 'अप्रैल', May: 'मई', Jun: 'जून',
    Jul: 'जुलाई', Aug: 'अगस्त', Sep: 'सितंबर', Oct: 'अक्टूबर', Nov: 'नवंबर', Dec: 'दिसंबर',
  };
  return formatConsultationDate(date).replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/, (month) => monthNames[month]);
}

function hindiTime(hm) {
  if (!hm) return '-';
  const [hour, minute] = hm.split(':').map(Number);
  const period = hour < 12 ? 'सुबह' : hour < 17 ? 'दोपहर' : hour < 20 ? 'शाम' : 'रात';
  const hour12 = hour % 12 || 12;
  return `${period} ${hour12}:${String(minute).padStart(2, '0')} बजे`;
}

function scheduleLines(consultation, language = 'en') {
  if (language === 'hi') {
    return `📅 तारीख: ${hindiDate(consultation.confirmedDate)}\n⏰ समय: ${hindiTime(consultation.confirmedTime)}\n🔗 मीटिंग लिंक: ${MEETING_LINK}`;
  }
  return `📅 Date: ${formatConsultationDate(consultation.confirmedDate)}\n⏰ Time: ${formatConsultationTime(consultation.confirmedTime)}\n🔗 Meeting Link: ${MEETING_LINK}`;
}

function confirmationText(consultation, lead) {
  if (lead.language === 'hi') {
    const founder = founderDetails('hi');
    return `🎉 बहुत अच्छी खबर! आपकी निःशुल्क परामर्श बैठक सफलतापूर्वक शेड्यूल हो गई है!\n\nआपकी मीटिंग की जानकारी नीचे दी गई है:\n\n${scheduleLines(consultation, 'hi')}\n\n👤 किसके साथ मीटिंग होगी:\n${founder.name}\n${founder.title}\n\nइस परामर्श बैठक के दौरान हम आपके व्यवसाय की आवश्यकताओं, वर्तमान चुनौतियों और इस बात पर चर्चा करेंगे कि Astex AI आपको अधिक लीड्स प्राप्त करने, व्यवसाय के कार्यों को ऑटोमेट करने और अपने रियल एस्टेट व्यवसाय को आगे बढ़ाने में कैसे मदद कर सकता है।\n\n📞 हम आपसे बात करने के लिए उत्सुक हैं!\nAstex AI को चुनने के लिए आपका धन्यवाद। 🚀`;
  }
  const founder = founderDetails();
  return `🎉 Great News! Your Free Consultation Has Been Successfully Scheduled!\n\nYour meeting details are below:\n\n${scheduleLines(consultation)}\n\n👤 Meeting With:\n${founder.name}\n${founder.title}\n\nDuring this consultation, we'll discuss your business requirements, current challenges and how Astex AI can help you improve your lead generation, automate operations and grow your Real Estate business.\n\n📞 We look forward to speaking with you!\n\nThank you for choosing Astex AI. 🚀`;
}

function rescheduleText(consultation, lead) {
  if (lead.language === 'hi') {
    return `🔄 आपकी निःशुल्क परामर्श बैठक का समय बदल दिया गया है। मीटिंग की नई जानकारी:\n\n${scheduleLines(consultation, 'hi')}\n\nहम आपसे बात करने के लिए उत्सुक हैं!`;
  }
  return `🔄 Your free consultation has been rescheduled. Here are your updated meeting details:\n\n${scheduleLines(consultation)}\n\nWe look forward to speaking with you!`;
}

function completionText(language) {
  if (language === 'hi') {
    return '🎉 आपकी निःशुल्क परामर्श मीटिंग सफलतापूर्वक पूरी हो गई है!\n\nAstex AI के साथ जुड़ने और अपने व्यवसाय से जुड़ी आवश्यकताओं पर चर्चा करने के लिए धन्यवाद।\n\nहमें उम्मीद है कि यह परामर्श आपके व्यवसाय को आगे बढ़ाने और बेहतर परिणाम प्राप्त करने में मददगार साबित होगा।\n\nAstex AI पर भरोसा करने के लिए धन्यवाद! 🚀';
  }
  return '🎉 Your free consultation meeting has been successfully completed!\n\nThank you for connecting with Astex AI and discussing your business requirements with us.\n\nWe hope this consultation helps you take your business forward and achieve better results.\n\nThank you for choosing Astex AI! 🚀';
}

function cancellationText(language) {
  if (language === 'hi') {
    return '❌ आपकी निःशुल्क परामर्श मीटिंग रद्द कर दी गई है।\n\nयदि आप अपनी मीटिंग दोबारा शेड्यूल करना चाहते हैं, तो कृपया नीचे दिए गए नंबर पर हमारी टीम से संपर्क करें।\n\n📞 संपर्क नंबर: +91 9098343508\n\nहम आपसे जल्द ही जुड़ने की उम्मीद करते हैं!\n\nAstex AI चुनने के लिए धन्यवाद! 🚀';
  }
  return '❌ Your free consultation meeting has been cancelled.\n\nIf you would like to reschedule your meeting, please contact our team using the number below.\n\n📞 Contact Number: +91 9098343508\n\nWe look forward to connecting with you soon!\n\nThank you for choosing Astex AI! 🚀';
}

// Returns an error message string if the lead could not be notified, otherwise null.
export async function notifyConsultationChange(lead, previous, next) {
  const dateChanged = previous.confirmedDate?.getTime() !== next.confirmedDate?.getTime();
  const timeChanged = previous.confirmedTime !== next.confirmedTime;
  const becameScheduled = next.status === 'Scheduled' && previous.status !== 'Scheduled';
  const becameCompleted = next.status === 'Completed' && previous.status !== 'Completed';
  const isActiveSchedule = next.status === 'Scheduled' || next.status === 'Rescheduled';

  let text = null;
  if (next.status === 'Cancelled' && previous.status !== 'Cancelled') {
    text = cancellationText(lead.language);
  } else if (becameCompleted) {
    text = completionText(lead.language);
  } else if (becameScheduled) {
    text = confirmationText(next, lead);
  } else if (isActiveSchedule && (dateChanged || timeChanged)) {
    text = rescheduleText(next, lead);
  }

  if (!text) return null;

  try {
    await outbound.sendText(lead, text);
    return null;
  } catch (err) {
    return `The change was saved, but the WhatsApp message could not be delivered: ${err.message}`;
  }
}
