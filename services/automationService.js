import Consultation from '@/models/Consultation';
import { isValidPhone, normalizePhone } from '@/lib/phone';
import * as out from './outboundService';
import * as C from './flowContent';
import { parseRequestedDateText } from './consultationService';
import { formatConsultationDate, formatConsultationTime } from '@/lib/format';
import { findDemoVideo } from '@/lib/demoVideo';
import { startNewInquiry } from './leadService';

const LIST_CONFIGS = {
  SERVICE_REQUIRED: {
    bodyKey: 'SERVICE_BODY',
    optionsKey: 'SERVICE_OPTIONS',
    prefix: 'sr',
    field: 'requiredServices',
    valuesKey: 'SERVICE_VALUES',
    sectionKey: 'SERVICE_SECTION',
    next: 'LEAD_SOURCE',
  },
  LEAD_SOURCE: {
    bodyKey: 'SOURCE_BODY',
    optionsKey: 'SOURCE_OPTIONS',
    prefix: 'ls',
    field: 'leadSources',
    valuesKey: 'SOURCE_VALUES',
    sectionKey: 'SOURCE_SECTION',
    next: 'DAILY_LEADS',
  },
  CURRENT_CHALLENGES: {
    bodyKey: 'CHALLENGE_BODY',
    optionsKey: 'CHALLENGE_OPTIONS',
    prefix: 'cc',
    field: 'currentChallenges',
    valuesKey: 'CHALLENGE_VALUES',
    sectionKey: 'CHALLENGE_SECTION',
    next: 'PRICING_QUALIFICATION',
  },
};

function contentFor(lead) {
  return C.getFlowContent(lead.language);
}

function callUsButton(content) {
  return { id: 'call_us', title: content.CALL_US_BUTTON_TITLE };
}

function restartButton(content) {
  return { id: 'restart', title: content.RESTART_BUTTON_TITLE };
}

function isRestartMessage(message) {
  return message.replyId === 'restart' || /^\s*restart\s*$/i.test(message.text || '');
}

function pickIndex(message, prefix, count) {
  const byId = message.replyId?.match(new RegExp(`^${prefix}_(\\d+)$`));
  if (byId) return Number(byId[1]);
  const byNumber = /^\s*(\d+)\s*$/.exec(message.text || '');
  if (byNumber) {
    const n = Number(byNumber[1]);
    if (n >= 1 && n <= count) return n - 1;
  }
  return -1;
}

function setAnswers(conversation, patch) {
  conversation.answers = { ...(conversation.answers || {}), ...patch };
}

function goTo(lead, conversation, step) {
  conversation.previousStep = conversation.currentStep;
  conversation.currentStep = step;
  lead.currentConversationStep = step;
}

async function sendListStep(lead, step) {
  const config = LIST_CONFIGS[step];
  const content = contentFor(lead);
  return out.sendList(
    lead,
    content[config.bodyKey],
    content.LIST_BUTTON_TITLE,
    C.listRows(content[config.optionsKey], config.prefix),
    content[config.sectionKey]
  );
}

async function enterStep(lead, conversation, step) {
  const content = contentFor(lead);
  goTo(lead, conversation, step);
  if (LIST_CONFIGS[step]) return sendListStep(lead, step);
  if (step === 'BUSINESS_TYPE') {
    return out.sendList(lead, content.BUSINESS_TYPE_BODY, content.SELECT_TYPE_BUTTON, content.BUSINESS_TYPE_ROWS, content.BUSINESS_TYPE_SECTION);
  }
  if (step === 'DAILY_LEADS') {
    return out.sendList(lead, content.DAILY_BODY, content.SELECT_RANGE_BUTTON, C.localizedDailyRows(lead.language), content.DAILY_SECTION);
  }
  if (step === 'PRICING_QUALIFICATION') {
    return out.sendButtons(lead, content.PRICING_BODY, [
      { id: 'price_yes', title: content.PRICING_YES_BUTTON },
      { id: 'price_no', title: content.PRICING_NO_BUTTON },
    ]);
  }
  if (step === 'DEMO_OFFER') {
    return out.sendButtons(lead, content.DEMO_OFFER_BODY, [
      { id: 'demo_yes', title: content.DEMO_YES_BUTTON },
      { id: 'demo_no', title: content.DEMO_NO_BUTTON },
    ]);
  }
  if (step === 'IMPLEMENTATION_TIMELINE') {
    return out.sendList(lead, content.TIMELINE_BODY, content.SELECT_TIMELINE_BUTTON, C.localizedTimelineRows(lead.language), content.TIMELINE_SECTION);
  }
  if (step === 'FOUNDER_CONSULTATION') {
    return out.sendButtons(lead, content.FOUNDER_OFFER_BODY, [
      { id: 'consult_yes', title: content.FOUNDER_YES_BUTTON },
      { id: 'consult_no', title: content.FOUNDER_NO_BUTTON },
    ]);
  }
  if (step === 'CONSULTATION_DATE') {
    return out.sendText(lead, content.CONSULTATION_DATE_BODY);
  }
  throw new Error(`Unhandled step ${step}`);
}

async function startGreeting(lead, conversation) {
  goTo(lead, conversation, 'LANGUAGE_SELECTION');
  setAnswers(conversation, { detailsStage: '' });
  await out.sendButtons(lead, contentFor(lead).GREETING_BODY, C.LANGUAGE_BUTTONS);
}

async function restartFlow(lead, conversation) {
  await startNewInquiry(lead._id);
  Object.assign(lead, {
    businessType: '',
    requiredServices: [],
    leadSources: [],
    dailyLeadVolume: '',
    currentChallenges: [],
    pricingComfortable: null,
    demoRequested: false,
    demoSent: false,
    demoWatched: false,
    implementationPlan: '',
    founderConsultationRequested: false,
    qualificationStatus: 'In Progress',
    conversationCompleted: false,
  });
  conversation.isActive = true;
  conversation.answers = {};
  await startGreeting(lead, conversation);
}

async function askForDetails(lead, conversation) {
  const content = contentFor(lead);
  if (lead.language === 'hi') {
    setAnswers(conversation, { detailsStage: 'fullName' });
    await out.sendText(lead, `${content.DETAILS_INTRO_BODY}\n\n${content.DETAIL_PROMPTS.fullName}`);
    return;
  }
  try {
    await out.sendDetailsForm(lead, C.DETAILS_FLOW_ID, content.DETAILS_INTRO_BODY, C.DETAILS_CTA);
    setAnswers(conversation, { detailsStage: 'form' });
  } catch (err) {
    console.error('Details form could not be sent, asking questions instead', err);
    setAnswers(conversation, { detailsStage: 'fullName' });
    await out.sendText(lead, content.DETAIL_PROMPTS.fullName);
  }
}

async function handleLanguage(ctx) {
  const { lead, conversation, message } = ctx;
  if (message.replyId === 'lang_en' || message.replyId === 'lang_hi') {
    const language = message.replyId === 'lang_hi' ? 'hi' : 'en';
    lead.language = language;
    conversation.language = language;
    goTo(lead, conversation, 'BASIC_DETAILS');
    return askForDetails(lead, conversation);
  }
  return out.sendButtons(lead, contentFor(lead).LANGUAGE_INVALID, C.LANGUAGE_BUTTONS);
}

async function handleDetailsSubmission({ lead, conversation, message }) {
  const content = contentFor(lead);
  const details = message.flowResponse;
  const fullName = String(details.full_name || '').trim();
  const contactNumber = normalizePhone(String(details.contact_number || ''));
  const city = String(details.city || '').trim();
  const businessName = String(details.business_name || '').trim();

  if (fullName.length < 2 || !isValidPhone(contactNumber) || city.length < 2 || businessName.length < 2) {
    await out.sendText(lead, content.DETAILS_INVALID);
    return askForDetails(lead, conversation);
  }

  Object.assign(lead, { fullName, contactNumber, city, businessName });
  setAnswers(conversation, { detailsStage: 'done' });
  return enterStep(lead, conversation, 'BUSINESS_TYPE');
}

async function handleBasicDetails(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);
  if (message.flowResponse) return handleDetailsSubmission(ctx);

  const stage = conversation.answers?.detailsStage || 'form';
  const text = (message.text || '').trim();

  if (stage === 'form' || stage === 'await_start') {
    return askForDetails(lead, conversation);
  }

  if (stage === 'fullName') {
    if (text.length < 2) return out.sendText(lead, content.DETAIL_PROMPTS.fullName);
    lead.fullName = text;
    setAnswers(conversation, { detailsStage: 'contactNumber' });
    return out.sendText(lead, content.DETAIL_PROMPTS.contactNumber);
  }

  if (stage === 'contactNumber') {
    const normalized = normalizePhone(text);
    if (!isValidPhone(normalized)) return out.sendText(lead, content.DETAIL_PROMPTS.contactNumber);
    lead.contactNumber = normalized;
    setAnswers(conversation, { detailsStage: 'city' });
    return out.sendText(lead, content.DETAIL_PROMPTS.city);
  }

  if (stage === 'city') {
    if (text.length < 2) return out.sendText(lead, content.DETAIL_PROMPTS.city);
    lead.city = text;
    setAnswers(conversation, { detailsStage: 'businessName' });
    return out.sendText(lead, content.DETAIL_PROMPTS.businessName);
  }

  if (stage === 'businessName') {
    if (text.length < 2) return out.sendText(lead, content.DETAIL_PROMPTS.businessName);
    lead.businessName = text;
    setAnswers(conversation, { detailsStage: 'done' });
    return enterStep(lead, conversation, 'BUSINESS_TYPE');
  }
}

async function handleBusinessType(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);
  const index = pickIndex(message, 'bt', content.BUSINESS_TYPE_ROWS.length);
  if (index < 0) return enterStep(lead, conversation, 'BUSINESS_TYPE');
  lead.businessType = content.BUSINESS_TYPE_VALUES[index];
  return enterStep(lead, conversation, 'SERVICE_REQUIRED');
}

async function handleListChoice(ctx, step) {
  const { lead, conversation, message } = ctx;
  const config = LIST_CONFIGS[step];
  const content = contentFor(lead);
  const index = pickIndex(message, config.prefix, content[config.optionsKey].length);
  if (index < 0) return sendListStep(lead, step);
  if (lead.language === 'hi') {
    const selected = [...(lead[config.field] || [])];
    const value = content[config.valuesKey][index];
    if (!selected.includes(value)) selected.push(value);
    lead[config.field] = selected;
    const selectedLabels = selected
      .map((item) => content[config.valuesKey].indexOf(item))
      .filter((itemIndex) => itemIndex >= 0)
      .map((itemIndex) => content[config.optionsKey][itemIndex]);
    return out.sendButtons(lead, `चुने गए विकल्प: ${selectedLabels.join(', ')}\n\nऔर विकल्प चुनें या आगे बढ़ें।`, [
      { id: 'select_more', title: content.MORE_OPTIONS_BUTTON },
      { id: 'select_done', title: content.FINISH_OPTIONS_BUTTON },
    ]);
  }
  lead[config.field] = [content[config.valuesKey][index]];
  return enterStep(lead, conversation, config.next);
}

async function handleDailyLeads(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);
  const index = pickIndex(message, 'dl', content.DAILY_LEAD_OPTIONS.length);
  if (index < 0) return enterStep(lead, conversation, 'DAILY_LEADS');
  lead.dailyLeadVolume = content.DAILY_VALUES[index];
  return enterStep(lead, conversation, 'CURRENT_CHALLENGES');
}

async function handlePricing(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);
  const replyText = String(message.text || '').toLowerCase().replace(/[^a-z]/g, '');
  if (message.replyId === 'price_yes' || replyText === 'yesimcomfortable') {
    lead.pricingComfortable = true;
    if (lead.leadStatus === 'New Lead') lead.leadStatus = 'Qualified';
    return enterStep(lead, conversation, 'DEMO_OFFER');
  }
  if (message.replyId === 'price_no') {
    lead.pricingComfortable = false;
    lead.qualificationStatus = 'Not Qualified';
    goTo(lead, conversation, 'CLOSED');
    conversation.isActive = false;
    return out.sendButtons(lead, content.PRICING_NO_BODY, [callUsButton(content)]);
  }
  return enterStep(lead, conversation, 'PRICING_QUALIFICATION');
}

async function handleDemoOffer(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);

  if (message.replyId === 'demo_yes') {
    lead.demoRequested = true;
    await out.sendText(lead, content.DEMO_WATCH_INTRO);
    const demoPath = findDemoVideo();
    let demoSent = false;
    if (demoPath) {
      try {
        await out.sendDemoVideo(
          lead,
          demoPath,
          lead.language === 'hi' ? 'Astex AI WhatsApp ऑटोमेशन डेमो' : 'Astex AI WhatsApp Automation demo'
        );
        demoSent = true;
      } catch (err) {
        console.error('Demo video could not be sent', err);
      }
    }
    if (demoSent) {
      lead.demoSent = true;
      await out.sendList(
        lead,
        `${content.DEMO_WATCHED_TIMELINE_INTRO}\n\n${content.TIMELINE_BODY}`,
        content.SELECT_TIMELINE_BUTTON,
        C.localizedTimelineRows(lead.language),
        content.TIMELINE_SECTION
      );
    } else {
      await out.sendText(lead, content.DEMO_UNAVAILABLE);
      await out.sendList(lead, content.TIMELINE_BODY, content.SELECT_TIMELINE_BUTTON, C.localizedTimelineRows(lead.language), content.TIMELINE_SECTION);
    }
    return goTo(lead, conversation, 'IMPLEMENTATION_TIMELINE');
  }

  if (message.replyId === 'demo_no') {
    lead.demoRequested = false;
    goTo(lead, conversation, 'IMPLEMENTATION_TIMELINE');
    return out.sendList(
      lead,
      `${content.DEMO_SKIP_INTRO}\n\n${content.TIMELINE_BODY}`,
      content.SELECT_TIMELINE_BUTTON,
      C.localizedTimelineRows(lead.language),
      content.TIMELINE_SECTION
    );
  }

  return enterStep(lead, conversation, 'DEMO_OFFER');
}

async function handleTimeline(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);
  const index = pickIndex(message, 'tl', content.TIMELINE_OPTIONS.length);
  if (index < 0) return enterStep(lead, conversation, 'IMPLEMENTATION_TIMELINE');
  lead.implementationPlan = content.TIMELINE_VALUES[index];
  return enterStep(lead, conversation, 'FOUNDER_CONSULTATION');
}

async function handleFounderOffer(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);
  if (message.replyId === 'consult_yes') {
    lead.founderConsultationRequested = true;
    return enterStep(lead, conversation, 'CONSULTATION_DATE');
  }
  if (message.replyId === 'consult_no') {
    lead.founderConsultationRequested = false;
    lead.qualificationStatus = 'Completed';
    lead.conversationCompleted = true;
    goTo(lead, conversation, 'CLOSED');
    conversation.isActive = false;
    return out.sendButtons(lead, content.FOUNDER_DECLINE_BODY, [callUsButton(content), restartButton(content)]);
  }
  return enterStep(lead, conversation, 'FOUNDER_CONSULTATION');
}

async function handleConsultationDate(ctx) {
  const { lead, conversation, message } = ctx;
  const content = contentFor(lead);
  const parsed = parseRequestedDateText(message.text);
  if (!parsed) return out.sendText(lead, content.CONSULTATION_DATE_INVALID);
  if (parsed.instant.getTime() <= Date.now()) return out.sendText(lead, content.CONSULTATION_DATE_PAST);

  await Consultation.create({
    leadId: lead._id,
    requestedDate: parsed.instant,
    requestedTime: parsed.hm,
    status: 'Pending',
  });

  lead.leadStatus = 'Consultation';
  lead.qualificationStatus = 'Completed';
  lead.conversationCompleted = true;
  goTo(lead, conversation, 'COMPLETED');
  return out.sendText(lead, C.consultationReceived(formatConsultationDate(parsed.instant), formatConsultationTime(parsed.hm), lead.language));
}

async function handleCallUs(lead) {
  return out.sendText(lead, contentFor(lead).CALL_US_REPLY);
}

const STEP_HANDLERS = {
  LANGUAGE_SELECTION: handleLanguage,
  BASIC_DETAILS: handleBasicDetails,
  BUSINESS_TYPE: handleBusinessType,
  SERVICE_REQUIRED: (ctx) => handleListChoice(ctx, 'SERVICE_REQUIRED'),
  LEAD_SOURCE: (ctx) => handleListChoice(ctx, 'LEAD_SOURCE'),
  DAILY_LEADS: handleDailyLeads,
  CURRENT_CHALLENGES: (ctx) => handleListChoice(ctx, 'CURRENT_CHALLENGES'),
  PRICING_QUALIFICATION: handlePricing,
  DEMO_OFFER: handleDemoOffer,
  IMPLEMENTATION_TIMELINE: handleTimeline,
  FOUNDER_CONSULTATION: handleFounderOffer,
  CONSULTATION_DATE: handleConsultationDate,
};

export async function processIncomingMessage({ lead, conversation, message, isNewLead }) {
  if (isRestartMessage(message)) {
    return restartFlow(lead, conversation);
  }

  if (isNewLead) {
    return startGreeting(lead, conversation);
  }

  if (conversation.isPaused) return;

  if (message.replyId === 'call_us') {
    return handleCallUs(lead);
  }

  if (conversation.currentStep === 'CLOSED') {
    const content = contentFor(lead);
    return out.sendButtons(lead, content.CLOSED_MESSAGE, [restartButton(content)]);
  }

  if (conversation.currentStep === 'COMPLETED') {
    return out.sendText(lead, contentFor(lead).COMPLETED_MESSAGE);
  }

  const multiSelectConfig = LIST_CONFIGS[conversation.currentStep];
  if (lead.language === 'hi' && multiSelectConfig && (message.replyId === 'select_more' || message.replyId === 'select_done')) {
    if (message.replyId === 'select_more') return sendListStep(lead, conversation.currentStep);
    if (!lead[multiSelectConfig.field]?.length) return sendListStep(lead, conversation.currentStep);
    return enterStep(lead, conversation, multiSelectConfig.next);
  }

  const handler = STEP_HANDLERS[conversation.currentStep];
  if (!handler) return startGreeting(lead, conversation);
  return handler({ lead, conversation, message });
}
