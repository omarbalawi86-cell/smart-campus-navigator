'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  X,
  Send,
  Sparkles,
  Navigation,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCcw,
  Globe,
} from 'lucide-react';
import { useCampus } from '@/lib/i18n';
import type { AssistantApiResponse, OfficialSourceLink } from '@/lib/types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  buildingId?: string | null;
  sources?: OfficialSourceLink[];
}

function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const segments = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="leading-relaxed">
            {segments.map((seg, idx) => {
              if (seg.startsWith('**') && seg.endsWith('**')) {
                return (
                  <strong key={idx} className="font-bold text-emerald-600 dark:text-emerald-300">
                    {seg.slice(2, -2)}
                  </strong>
                );
              }
              return <React.Fragment key={idx}>{seg}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export function CampusAssistant() {
  const router = useRouter();
  const {
    locale,
    isAr,
    t,
    originBuildingId,
    navigateToBuilding,
    isAssistantOpen,
    setIsAssistantOpen,
  } = useCampus();

  const initialWelcome: ChatMessage = {
    id: 'welcome',
    role: 'assistant',
    text: isAr
      ? 'مرحباً! أنا **مساعد جامعة اليرموك الذكي**. اسألني عن أي موضوع يتعلق بالجامعة، القبول والتسجيل، **الدراسات العليا (الماجستير والدكتوراه)**، **التجسير والشامل**، المكارم الملكية، أو اطلب التوجيه ثلاثي الأبعاد لأي كلية أو قاعة.'
      : 'Hello! I am the **Yarmouk University AI Copilot**. Ask me anything about Yarmouk faculties, SIS registration, **Graduate Studies (Master’s & Ph.D.)**, **Bridging (التجسير)**, scholarships, or 3D walking routes to any hall.',
    sources: [
      {
        id: 'yu-main-init',
        title: { en: 'Yarmouk University (yu.edu.jo)', ar: 'موقع جامعة اليرموك الرسمي' },
        url: 'https://www.yu.edu.jo',
        authority: { en: 'Yarmouk University', ar: 'جامعة اليرموك' },
      },
      {
        id: 'yu-grad-init',
        title: { en: 'Graduate Studies (grad.yu.edu.jo)', ar: 'عمادة الدراسات العليا' },
        url: 'https://grad.yu.edu.jo',
        authority: { en: 'Yarmouk University', ar: 'جامعة اليرموك' },
      },
      {
        id: 'mohe-init',
        title: { en: 'Ministry of Higher Education', ar: 'وزارة التعليم العالي' },
        url: 'https://www.mohe.gov.jo',
        authority: { en: 'MOHE Jordan', ar: 'الأردن' },
      },
    ],
  };

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [providerBadge, setProviderBadge] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([initialWelcome]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, loading, isAssistantOpen]);

  const sendMessage = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { id: String(Date.now()), role: 'user', text };
    const updatedHistory = [...messages, userMsg]
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          message: text,
          locale,
          originId: originBuildingId,
          history: updatedHistory.slice(0, -1),
        }),
      });
      const data: AssistantApiResponse = await res.json();

      if (data.navigateToBuildingId) {
        navigateToBuilding(data.navigateToBuildingId);
      }

      if (data.aiProvider === 'gemini') {
        setProviderBadge('Gemini AI + YU Official');
      } else if (data.aiProvider === 'openai-compatible') {
        setProviderBadge('LLM + YU Official');
      } else {
        setProviderBadge(isAr ? 'قاعدة معرفة اليرموك الرسمية' : 'YU Official Knowledge AI');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          role: 'assistant',
          text: data.reply,
          buildingId: data.navigateToBuildingId,
          sources: data.sources,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          role: 'assistant',
          text: isAr
            ? 'حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.'
            : 'Connection error. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([initialWelcome]);
    setProviderBadge(null);
  };

  const quickPrompts = isAr
    ? [
        'شروط القبول في الماجستير والدكتوراه',
        'كيف أجسّر من الدبلوم التقني BTEC؟',
        'كيف أصل إلى قاعة ر 15؟',
        'تفاصيل المكرمة الملكية وصندوق دعم الطالب',
      ]
    : [
        'Master’s & Ph.D. admission rules',
        'How does BTEC diploma bridging work?',
        'Route to Hall R15',
        'Royal Makruma & MOHE grants',
      ];

  return (
    <>
      <button
        type="button"
        onClick={() => setIsAssistantOpen(!isAssistantOpen)}
        aria-label={isAr ? 'فتح مساعد الحرم الذكي' : 'Toggle AI Campus Copilot'}
        className="fixed bottom-5 end-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 p-3.5 text-slate-950 shadow-2xl shadow-emerald-500/35 transition hover:scale-105 hover:bg-emerald-400"
      >
        {isAssistantOpen ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {isAssistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label={isAr ? 'مساعد جامعة اليرموك الذكي' : 'Yarmouk AI Campus Copilot'}
            className={`glass-panel fixed bottom-20 end-5 z-50 flex flex-col overflow-hidden rounded-3xl shadow-2xl transition-all duration-200 ${
              expanded
                ? 'h-[min(82dvh,680px)] w-[calc(100vw-2.5rem)] max-w-xl'
                : 'h-[510px] w-[calc(100vw-2.5rem)] max-w-md'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-900/10 bg-emerald-500/10 px-4 py-3 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-slate-950">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-xs font-bold">
                    {isAr ? 'مساعد اليرموك الذكي' : 'Yarmouk AI Copilot'}
                  </h2>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400">
                    {providerBadge ||
                      (isAr
                        ? 'مرتبط ببوابة اليرموك الرسمية والخريطة 3D'
                        : 'Linked to YU Official Portals & 3D Map')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title={isAr ? 'محادثة جديدة' : 'New Chat'}
                  aria-label={isAr ? 'محادثة جديدة' : 'New Chat'}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-white/10 hover:text-emerald-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(!expanded)}
                  title={isAr ? 'توسيع / تصغير النافذة' : 'Expand / Compact'}
                  aria-label={isAr ? 'توسيع النافذة' : 'Toggle Window Size'}
                  className="hidden rounded-lg p-1.5 text-slate-500 hover:bg-white/10 hover:text-emerald-400 sm:inline-flex"
                >
                  {expanded ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsAssistantOpen(false)}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollContainerRef}
              className="flex-1 space-y-3.5 overflow-y-auto p-4 text-xs"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-emerald-500 font-medium text-slate-950'
                        : 'bg-slate-900/10 text-slate-800 dark:bg-white/[0.07] dark:text-slate-100'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="leading-relaxed">{msg.text}</p>
                    ) : (
                      <FormattedMessageText text={msg.text} />
                    )}
                  </div>

                  {msg.buildingId && (
                    <button
                      type="button"
                      onClick={() => {
                        navigateToBuilding(msg.buildingId!);
                        router.push('/map');
                      }}
                      className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-600 transition hover:bg-emerald-500/30 dark:text-emerald-300"
                    >
                      <Navigation className="h-3 w-3" />
                      <span>{isAr ? 'عرض المسار على الخريطة 3D' : 'Open Route in 3D Map'}</span>
                    </button>
                  )}

                  {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-1.5 flex max-w-[92%] flex-wrap gap-1.5">
                      {msg.sources.map((src) => (
                        <a
                          key={src.id}
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-slate-900/10 bg-white/70 px-2.5 py-0.5 text-[10px] font-medium text-slate-600 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-emerald-300"
                        >
                          <Globe className="h-2.5 w-2.5 text-emerald-500" />
                          <span>{t(src.title)}</span>
                          <ExternalLink className="h-2.5 w-2.5 opacity-70" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-500">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>
                    {isAr
                      ? 'جاري البحث في مصادر جامعة اليرموك والتعليم العالي...'
                      : 'Querying Yarmouk & Higher Education sources...'}
                  </span>
                </div>
              )}
            </div>

            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-900/10 px-3 py-2 dark:border-white/10">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => sendMessage(qp)}
                  className="shrink-0 rounded-full border border-slate-900/10 bg-slate-900/5 px-2.5 py-1 text-[11px] transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5"
                >
                  {qp}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2 border-t border-slate-900/10 p-3 dark:border-white/10"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isAr
                    ? 'اسأل عن الجامعة، الدراسات العليا، التجسير، أو أي قاعة...'
                    : 'Ask about YU, Graduate Studies, Bridging, or any hall...'
                }
                className="flex-1 rounded-xl border border-slate-900/15 bg-white/80 px-3 py-2 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/90"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label={isAr ? 'إرسال' : 'Send'}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
