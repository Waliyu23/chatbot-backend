const CONTACT_EMAIL = 'info@husseinwaliyu.com';
const CONTACT_PHONE = '+233 55 660 0270';

export interface AssistantReply {
  text: string;
  suggestions?: string[];
}

const defaultSuggestions = [
  'How can I hire Hussein?',
  'What software talks does he do?',
  'Can he help start a project?',
  'How do I contact him?',
];

function withSuggestions(text: string, suggestions: string[] = defaultSuggestions): AssistantReply {
  return { text, suggestions };
}

export function getAssistantReply(input: string): AssistantReply {
  const query = input.trim().toLowerCase();

  if (!query) {
    return withSuggestions(
      'Ask about Hussein Waliyu’s experience, services, speaking, collaborations, or how to start a project.'
    );
  }

  if (/(hire|hiring|job|recruit|full[ -]?time|contract|freelance|consult)/.test(query)) {
    return withSuggestions(
      `Hussein Waliyu is available for full-time roles, contract work, freelance development, and consulting. The fastest way to discuss hiring is via ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`,
      ['Show his experience', 'What industries has he worked in?', 'How do I contact him?']
    );
  }

  if (/(talk|speaker|speaking|webinar|conference|workshop|presentation)/.test(query)) {
    return withSuggestions(
      'Hussein is available for software talks, webinars, workshops, conference sessions, and developer-focused speaking engagements on full-stack development, digital transformation, IT operations, and project delivery.',
      ['How do I book a talk?', 'What technologies does he use?', 'How do I contact him?']
    );
  }

  if (/(project|mvp|product|start|initiat|roadmap|scope|discovery|build)/.test(query)) {
    return withSuggestions(
      'He can help initiate projects through discovery sessions, MVP scoping, architecture planning, feature prioritization, and technical execution. This fits startups, NGOs, internal business tools, and client-facing platforms.',
      ['What services does he offer?', 'What work has he done?', 'How do I contact him?']
    );
  }

  if (/(collab|partner|partnership|joint|team up|agency)/.test(query)) {
    return withSuggestions(
      'Hussein is open to strategic collaborations, agency support, partnership projects, NGO technology initiatives, and cross-functional build engagements.',
      ['How do I contact him?', 'What industries has he worked in?', 'Can he help start a project?']
    );
  }

  if (/(contact|email|phone|reach|call|message)/.test(query)) {
    return withSuggestions(
      `You can reach Hussein Waliyu at ${CONTACT_EMAIL} or ${CONTACT_PHONE}. You can also connect through GitHub and LinkedIn from the contact section.`,
      ['Hire Hussein', 'Book a software talk', 'Start a project']
    );
  }

  if (/(skill|stack|tech|technology|react|node|django|typescript|wordpress|next)/.test(query)) {
    return withSuggestions(
      'Hussein works across React, TypeScript, Node.js, Next.js, Django, WordPress, REST APIs, frontend systems, IT operations, and digital transformation work.',
      ['Show his experience', 'What projects has he built?', 'Can he help start a project?']
    );
  }

  if (/(experience|background|career|role|worked|company|companies)/.test(query)) {
    return withSuggestions(
      'Current roles include CEO of DigiServe Solution, IT Manager at Better Dream Foundation Ghana, and Developer of Global Service Consult. He has also delivered work across healthcare, wellness, e-commerce, education, NGOs, and consulting environments.',
      ['What projects has he built?', 'Hire Hussein', 'How do I contact him?']
    );
  }

  if (/(project|portfolio|work|works|case study|website)/.test(query)) {
    return withSuggestions(
      'Featured portfolio work includes DigiServe Solution, Better Dream Foundation, Global Service Consult, Aesthetic Montis Clinic, OXYZ International, Yusha’s Collection, Iqra Bookstore, and a 3D interactive portfolio.',
      ['What industries has he worked in?', 'Can he help start a project?', 'How do I contact him?']
    );
  }

  if (/(ghana|location|based|remote|onsite|hybrid)/.test(query)) {
    return withSuggestions(
      'Hussein is based in Ghana and is open to onsite, hybrid, and remote opportunities.'
    );
  }

  return withSuggestions(
    'I can help with hiring, software talks, project initiation, collaborations, experience, skills, and contact details for Hussein Waliyu.'
  );
}
