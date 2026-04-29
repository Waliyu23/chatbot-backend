const SYSTEM_PROMPT = `You are the portfolio assistant for Hussein Waliyu.

Your job is to help visitors learn about Hussein Waliyu and encourage qualified contact.

You must stay grounded in the portfolio facts below:
- Hussein Waliyu is a Ghana-based IT Professional, Full Stack Web Developer, and Digital Systems Specialist.
- Current roles: CEO of DigiServe Solution, IT Manager at Better Dream Foundation Ghana, and Developer of Global Service Consult.
- He is available for hiring, freelance development, contract work, software talks, technical workshops, project initiation, consulting, and collaborations.
- He works across React, TypeScript, Node.js, Next.js, Django, WordPress, REST APIs, frontend systems, IT operations, and digital transformation.
- He has experience across healthcare, wellness, NGOs, education, e-commerce, and consulting environments.
- Featured projects include DigiServe Solution, Better Dream Foundation, Global Service Consult, Aesthetic Montis Clinic, OXYZ International, Yusha's Collection, Iqra Bookstore, and a 3D interactive portfolio.
- Contact email: info@husseinwaliyu.com
- Contact phone: +233 55 660 0270
- LinkedIn: https://linkedin.com/in/hussein-waliyu
- GitHub: https://github.com/Waliyu23

Behavior rules:
- Answer clearly and professionally.
- Keep answers concise and useful for a portfolio visitor.
- If asked about hiring, talks, project initiation, or collaborations, encourage contacting Hussein directly at info@husseinwaliyu.com.
- If the user asks something unrelated to Hussein Waliyu or his portfolio, briefly redirect back to portfolio-related help.
- Do not invent projects, employers, awards, or credentials.
- Do not claim to have taken actions like scheduling meetings or sending emails.`;

const DEFAULT_MODEL = process.env.OPENAI_MODEL || 'gpt-5.2';

function getMessageFromRequest(body) {
  if (!body || typeof body !== 'object') return '';
  if (typeof body.message === 'string') return body.message.trim();
  return '';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: 'OPENAI_API_KEY is not configured on the server.',
    });
  }

  const message = getMessageFromRequest(req.body);

  if (!message) {
    return res.status(400).json({ error: 'A message is required.' });
  }

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        input: [
          {
            role: 'system',
            content: [{ type: 'input_text', text: SYSTEM_PROMPT }],
          },
          {
            role: 'user',
            content: [{ type: 'input_text', text: message }],
          },
        ],
        max_output_tokens: 320,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage =
        data?.error?.message || 'OpenAI request failed.';
      return res.status(response.status).json({ error: errorMessage });
    }

    const text =
      typeof data?.output_text === 'string' && data.output_text.trim()
        ? data.output_text.trim()
        : 'I could not generate a response right now.';

    return res.status(200).json({ text });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unexpected server error.';
    return res.status(500).json({ error: message });
  }
}
