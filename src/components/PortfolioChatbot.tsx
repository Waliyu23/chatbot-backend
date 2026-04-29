import { startTransition, useMemo, useState } from 'react';
import { Bot, MessageSquare, Send, X } from 'lucide-react';
import { getAssistantReply } from '../lib/portfolioAssistant';

interface Message {
  id: number;
  role: 'assistant' | 'user';
  text: string;
  suggestions?: string[];
}

const starterQuestions = [
  'How can I hire Hussein?',
  'What software talks does he do?',
  'Can he help start a project?',
  'How do I contact him?',
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      text: 'I’m Hussein Waliyu’s portfolio assistant. Ask about hiring, software talks, project initiation, collaborations, experience, or contact details.',
      suggestions: starterQuestions,
    },
  ]);

  const latestAssistantMessage = useMemo(() => {
    return [...messages].reverse().find((message) => message.role === 'assistant');
  }, [messages]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      text: trimmed,
    };

    startTransition(() => {
      setMessages((current) => [...current, userMessage]);
      setInput('');
    });

    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!response.ok) {
        throw new Error('AI endpoint unavailable');
      }

      const data = await response.json();
      const text =
        typeof data?.text === 'string' && data.text.trim()
          ? data.text.trim()
          : null;

      if (!text) {
        throw new Error('Empty AI response');
      }

      startTransition(() => {
        setMessages((current) => [
          ...current,
          {
            id: Date.now() + 1,
            role: 'assistant',
            text,
            suggestions: defaultSuggestionsFor(trimmed),
          },
        ]);
      });
    } catch {
      const reply = getAssistantReply(trimmed);
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        text: `${reply.text}\n\nLive AI is not configured yet, so this reply is from the built-in portfolio assistant.`,
        suggestions: reply.suggestions,
      };

      startTransition(() => {
        setMessages((current) => [...current, assistantMessage]);
      });
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = latestAssistantMessage?.suggestions ?? starterQuestions;

  function defaultSuggestionsFor(query: string) {
    const lower = query.toLowerCase();

    if (/(hire|hiring|job|freelance|consult)/.test(lower)) {
      return ['What experience does he have?', 'How do I contact him?', 'Can he lead a project kickoff?'];
    }

    if (/(talk|speaker|workshop|conference|webinar)/.test(lower)) {
      return ['What topics can he speak on?', 'How do I book a talk?', 'What technologies does he use?'];
    }

    if (/(project|mvp|product|start|initiat|roadmap|scope)/.test(lower)) {
      return ['What has he built?', 'Can he handle consulting?', 'How do I contact him?'];
    }

    return starterQuestions;
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3">
      {isOpen ? (
        <div className="w-[min(92vw,380px)] overflow-hidden border border-[#2D3A46] bg-[#101820]/95 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-[#25313C] px-4 py-3">
            <div>
              <p className="font-display text-lg tracking-wide text-[#F5F5F5] uppercase">
                Portfolio Assistant
              </p>
              <p className="font-body text-[11px] tracking-[0.18em] text-[#00B2FF] uppercase">
                Hiring • Talks • Projects • Contact
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-[#8896A3] transition-colors duration-300 hover:text-[#F5F5F5]"
              aria-label="Close portfolio assistant"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="max-h-[420px] space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message) => (
              <div
                key={message.id}
                className={message.role === 'assistant' ? 'pr-8' : 'pl-8'}
              >
                <div
                  className={
                    message.role === 'assistant'
                      ? 'border border-[#25313C] bg-[#131F29] px-3 py-3 text-sm text-[#D9E0E6]'
                      : 'bg-[#00B2FF] px-3 py-3 text-sm text-[#081018]'
                  }
                >
                  {message.text}
                </div>
              </div>
              ))}
            {isLoading ? (
              <div className="pr-8">
                <div className="border border-[#25313C] bg-[#131F29] px-3 py-3 text-sm text-[#D9E0E6]">
                  Thinking...
                </div>
              </div>
            ) : null}
          </div>

          <div className="border-t border-[#25313C] px-4 py-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions?.slice(0, 3).map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="border border-[#2D3A46] px-2.5 py-2 font-body text-[11px] tracking-wide text-[#A9B6C1] transition-colors duration-300 hover:border-[#00B2FF] hover:text-[#F5F5F5]"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about hiring, talks, projects..."
                disabled={isLoading}
                className="flex-1 border border-[#2D3A46] bg-[#0C131A] px-3 py-3 font-body text-sm text-[#F5F5F5] outline-none placeholder:text-[#66727D] focus:border-[#00B2FF]"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="flex h-11 w-11 items-center justify-center bg-[#00B2FF] text-[#081018] transition-colors duration-300 hover:bg-[#35C2FF]"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="group flex items-center gap-3 border border-[#24435A] bg-[#081018]/90 px-4 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors duration-300 hover:border-[#00B2FF]"
        aria-label="Open portfolio assistant"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#27506A] bg-[#102231] text-[#00B2FF]">
          {isOpen ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
        </div>
        <div className="text-left">
          <p className="font-display text-sm tracking-[0.15em] text-[#F5F5F5] uppercase">
            Ask Hussein&apos;s Bot
          </p>
          <p className="font-body text-xs tracking-wide text-[#8FA0AE]">
            Hiring, talks, projects, collaborations
          </p>
        </div>
        <MessageSquare className="h-4 w-4 text-[#5C7385] transition-colors duration-300 group-hover:text-[#00B2FF]" />
      </button>
    </div>
  );
}
