import { useEffect, useRef, useState } from 'react';
import {
  X,
  Send,
  Sprout,
  RotateCcw,
  AlertCircle,
  Database,
  Loader2,
} from 'lucide-react';
import { CROPS, FieldFilters, Language } from '../data/agrosenseData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AgroChatDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  filters: FieldFilters;
}

const STARTER_PROMPTS: Record<Language, string[]> = {
  en: [
    'Why are these the top crops for my field right now?',
    'Which Rabi crop uses the least water?',
    'Give me the NPK ratio and pest watch for Chilli.',
    'Compare Cotton vs Maize yield and net return.',
  ],
  te: [
    'నా ప్రస్తుత పొలానికి ఈ పంటలు ఎందుకు ఉత్తమం?',
    'రబీ సీజన్‌లో తక్కువ నీరు అవసరమయ్యే పంట ఏది?',
    'మిరపకు NPK ఎరువులు మరియు సస్యరక్షణ చెప్పండి.',
    'పత్తి మరియు మొక్కజొన్న దిగుబడి, ఆదాయం పోల్చండి.',
  ],
};

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return (
    <div className="flex flex-col gap-1.5 text-[13.5px] leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={i} className="h-1" />;
        }

        const isBullet = /^[-*•]\s+/.test(trimmed);
        const content = isBullet ? trimmed.replace(/^[-*•]\s+/, '') : trimmed;
        const parts = content.split(/(\*\*[^*]+\*\*)/g);

        const rendered = parts.map((part, idx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={idx} className="font-semibold text-text-main">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={idx}>{part}</span>;
        });

        if (isBullet) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-leaf mt-2 shrink-0" />
              <span>{rendered}</span>
            </div>
          );
        }

        return <p key={i}>{rendered}</p>;
      })}
    </div>
  );
}

export function AgroChatDrawer({
  open,
  onClose,
  lang,
  filters,
}: AgroChatDrawerProps) {
  const isTe = lang === 'te';
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => textareaRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, error]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    setError(null);
    setLastFailedText(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          lang,
          filters,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            (isTe
              ? 'సమాధానం పొందడంలో సమస్య వచ్చింది. దయచేసి మళ్లీ ప్రయత్నించండి.'
              : 'Unable to get a response right now. Please try again.')
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : isTe
            ? 'నెట్‌వర్క్ సమస్య. మళ్లీ ప్రయత్నించండి.'
            : 'Network error. Please try again.';
      setError(msg);
      setLastFailedText(text);
      // Roll back the failed user turn only when retrying cleanly
      setMessages(messages);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
    setLastFailedText(null);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agro-chat-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#1A1D1A]/35 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-[440px] h-full bg-page-bg border-l border-border-subtle flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-brand-forest text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-[10px] bg-white/15 flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" strokeWidth={1.9} />
            </span>
            <div className="min-w-0">
              <h2 id="agro-chat-title" className="text-[16px] font-bold leading-tight truncate">
                {isTe ? 'AgroSense సలహాదారు' : 'AgroSense Advisor'}
              </h2>
              <p className="text-[12px] text-white/80 truncate mt-0.5">
                {isTe
                  ? `${CROPS.length} ANGRAU & PJTSAU రకాల ఆధారంగా`
                  : `Grounded in ${CROPS.length} ANGRAU & PJTSAU cultivars`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                title={isTe ? 'చాట్ క్లియర్ చేయండి' : 'Clear chat'}
                aria-label={isTe ? 'చాట్ క్లియర్ చేయండి' : 'Clear chat'}
                className="w-8 h-8 rounded-[8px] bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isTe ? 'మూసివేయి' : 'Close chat'}
              className="w-8 h-8 rounded-[8px] bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Dataset Context Strip */}
        <div className="px-4 py-2.5 bg-card-surface border-b border-border-subtle flex items-center gap-2 text-[12px] text-text-muted shrink-0">
          <Database className="w-3.5 h-3.5 text-accent-leaf shrink-0" />
          <span className="truncate font-medium">
            <strong className="text-text-main">{filters.district}</strong> · {filters.season} ·{' '}
            {filters.soil} · <span className="font-mono tabular-nums">pH {filters.ph.toFixed(1)}</span> ·{' '}
            <span className="font-mono tabular-nums">{filters.humidity}% RH</span>
          </span>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto thin-scroll px-4 py-5 flex flex-col gap-4">
          {messages.length === 0 ? (
            <div className="flex flex-col gap-4 my-auto">
              <div className="bg-card-surface border border-border-subtle rounded-[14px] p-4">
                <p className="text-[14px] font-semibold text-text-main">
                  {isTe
                    ? 'మీ పొలం మరియు పంట డేటాసెట్ గురించి ఏదైనా అడగండి.'
                    : 'Ask anything about your field and our crop dataset.'}
                </p>
                <p className="text-[12.5px] text-text-muted mt-1 leading-relaxed">
                  {isTe
                    ? 'నేను మీ ప్రస్తుత జిల్లా, సీజన్, నేల, pH మరియు 12 ప్రామాణిక పంట రకాల గణాంకాల ఆధారంగా సమాధానాలు ఇస్తాను.'
                    : 'I answer using your selected district, season, soil, pH, humidity, and our curated 12-cultivar AP-TS dataset (yield, water need, NPK, pests, and calendars).'}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[11.5px] font-semibold text-text-muted px-1">
                  {isTe ? 'ప్రయత్నించండి:' : 'Suggested questions:'}
                </span>
                {STARTER_PROMPTS[lang].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-left px-3.5 py-2.5 rounded-[12px] bg-card-surface border border-border-subtle hover:border-harvest-amber/60 hover:bg-harvest-amber-soft/50 text-[13px] font-medium text-text-main transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-[14px] px-4 py-3 ${
                    m.role === 'user'
                      ? 'bg-brand-forest text-white text-[13.5px] leading-relaxed'
                      : 'bg-card-surface border border-border-subtle text-text-main'
                  }`}
                >
                  {m.role === 'user' ? m.text : renderFormattedText(m.text)}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-card-surface border border-border-subtle rounded-[14px] px-4 py-3 flex items-center gap-2 text-[13px] text-text-muted">
                <Loader2 className="w-4 h-4 animate-spin text-accent-leaf" />
                <span>
                  {isTe ? 'డేటాసెట్ పరిశీలిస్తున్నాను…' : 'Checking dataset…'}
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-[#FDF1F0] border border-[#EBC4C0] rounded-[12px] p-3.5 flex flex-col gap-2 text-[12.5px] text-[#8F241E]">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
              {lastFailedText && (
                <button
                  type="button"
                  onClick={() => sendMessage(lastFailedText)}
                  className="self-start px-3 py-1 rounded-[8px] bg-white border border-[#EBC4C0] text-[#8F241E] font-semibold hover:bg-[#FAF5F5] cursor-pointer"
                >
                  {isTe ? 'మళ్లీ ప్రయత్నించండి' : 'Retry'}
                </button>
              )}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Composer */}
        <div className="p-4 bg-card-surface border-t border-border-subtle shrink-0">
          <div className="flex items-end gap-2">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isTe
                  ? 'పంటలు, NPK, నీటి అవసరం గురించి అడగండి…'
                  : 'Ask about crops, NPK, water need, pests…'
              }
              className="flex-1 resize-none max-h-28 min-h-[42px] px-3.5 py-2.5 rounded-[10px] border border-border-subtle bg-page-bg text-[13.5px] text-text-main placeholder:text-text-muted focus:border-brand-forest focus:bg-card-surface focus:outline-none focus:ring-2 focus:ring-brand-forest/15 transition-colors"
            />
            <button
              type="button"
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              aria-label={isTe ? 'పంపండి' : 'Send message'}
              className="w-[42px] h-[42px] rounded-[10px] bg-brand-forest hover:bg-brand-forest-hover disabled:opacity-45 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
          <p className="text-[11px] text-text-muted mt-2">
            {isTe
              ? 'ANGRAU & PJTSAU డేటాసెట్ ఆధారిత AI సహాయకుడు. తుది నిర్ణయాలకు రైతు వేదికను సంప్రదించండి.'
              : 'AI responses are grounded in the AgroSense AP-TS dataset. Verify locally with Rythu Vedika.'}
          </p>
        </div>
      </aside>
    </div>
  );
}
