'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Trash2, Send, RefreshCw, Lock, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { ChatMessage } from '@/types/chat';
import { getStoredChatMessages, saveChatMessages, clearChatStorage } from '@/lib/chat-storage';
import { useLocation } from '@/context/LocationContext';

export interface QuickOption {
  label: string;
  actionId: string;
}

const DEFAULT_STARTER_OPTIONS: QuickOption[] = [
  { label: 'Something happened', actionId: 'something_happened' },
  { label: 'What should I do?', actionId: 'what_should_i_do' },
  { label: 'I need some advice', actionId: 'i_need_advice' },
  { label: 'I just need to talk', actionId: 'just_need_to_talk' },
];

export const GlobalChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [currentQuickOptions, setCurrentQuickOptions] = useState<QuickOption[]>(DEFAULT_STARTER_OPTIONS);
  const [isLoaded, setIsLoaded] = useState(false);

  const { location } = useLocation();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load persistent conversation on mount
  useEffect(() => {
    const saved = getStoredChatMessages();
    setMessages(saved);
    setIsLoaded(true);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen && messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading, currentQuickOptions]);

  // Handle submitting user text
  const submitMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    saveChatMessages(updatedMessages);
    setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          locationContext: location,
        }),
      });

      const data = await res.json();
      const replyContent = data?.content || "I'm having trouble connecting right now. You can still use WhatNow guides for help.";
      const replySource = data?.source || 'deterministic_fallback';
      const returnedOptions: QuickOption[] = Array.isArray(data?.quickOptions) ? data.quickOptions : [];

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toISOString(),
        source: replySource,
      };

      const finalMessages = [...updatedMessages, assistantMsg];
      setMessages(finalMessages);
      saveChatMessages(finalMessages);

      if (returnedOptions.length > 0) {
        setCurrentQuickOptions(returnedOptions);
      } else {
        setCurrentQuickOptions([
          { label: 'What do I do next?', actionId: 'ask_next_action' },
          { label: 'Explain that simply', actionId: 'explain_simply' },
        ]);
      }
    } catch (err) {
      console.warn('Chat request failed:', err);
      const errorMsg: ChatMessage = {
        id: `assistant-err-${Date.now()}`,
        role: 'assistant',
        content: "I'm having trouble connecting right now. You can still use the WhatNow emergency guides for immediate help.",
        timestamp: new Date().toISOString(),
        source: 'deterministic_fallback',
      };
      const finalMessages = [...updatedMessages, errorMsg];
      setMessages(finalMessages);
      saveChatMessages(finalMessages);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMessage(inputText);
  };

  const handleQuickOptionClick = (option: QuickOption) => {
    submitMessage(option.label);
  };

  // Handle explicit conversation deletion
  const handleConfirmDelete = () => {
    clearChatStorage();
    setMessages([]);
    setCurrentQuickOptions(DEFAULT_STARTER_OPTIONS);
    setShowConfirmDelete(false);
  };

  // Safe Formatting helper to render bold text and bullet points cleanly
  const renderFormattedContent = (content: string) => {
    const paragraphs = content.split('\n\n');
    return (
      <div className="space-y-2">
        {paragraphs.map((para, pIdx) => {
          const lines = para.split('\n');
          return (
            <div key={pIdx} className="space-y-1">
              {lines.map((line, lIdx) => {
                const trimmed = line.trim();
                if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                  const bulletContent = trimmed.substring(2);
                  return (
                    <div key={lIdx} className="flex items-start gap-1.5 pl-1 my-0.5">
                      <span className="text-amber-600 font-bold shrink-0 mt-0.5">•</span>
                      <span>{renderBoldText(bulletContent)}</span>
                    </div>
                  );
                }
                return <p key={lIdx}>{renderBoldText(line)}</p>;
              })}
            </div>
          );
        })}
      </div>
    );
  };

  const renderBoldText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-bold text-charcoal-950">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  if (!isLoaded) return null;

  return (
    // Outer container MUST be pointer-events-none so underlying website stays 100% interactive!
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 pointer-events-none flex flex-col items-end">
      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="pointer-events-auto w-[calc(100vw-32px)] sm:w-[430px] h-[570px] max-h-[82vh] mb-3 bg-white rounded-3xl border border-stone-200/90 shadow-soft-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 transition-all">
          {/* Header */}
          <div className="px-4 py-3.5 bg-warm-100/90 border-b border-stone-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 rounded-full bg-amber-500 text-charcoal-900 flex items-center justify-center font-bold text-xs shadow-soft-xs">
                <Sparkles className="w-4.5 h-4.5 text-charcoal-900" />
              </div>
              <div>
                <h3 className="font-extrabold text-charcoal-900 text-sm sm:text-base leading-tight flex items-center gap-1.5">
                  <span>WhatNow Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                </h3>
                <p className="text-[10px] sm:text-[11px] text-stone-500">Empathy + Emergency Guidance</p>
              </div>
            </div>

            {/* Header Controls (Delete button only — assistant is closed via floating circular button below) */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowConfirmDelete(true)}
                title="Delete conversation"
                className="p-2 text-stone-400 hover:text-red-600 rounded-lg hover:bg-stone-100 transition-colors"
                aria-label="Delete conversation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Delete Confirmation Dialog */}
          {showConfirmDelete && (
            <div className="p-4 bg-red-50 border-b border-red-200 text-red-950 text-xs space-y-2 shrink-0 animate-in fade-in">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <span>Delete this conversation?</span>
              </div>
              <p className="text-[11px] text-red-800">
                This will permanently clear stored local chat messages on this device.
              </p>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  onClick={() => setShowConfirmDelete(false)}
                  className="px-3 py-1 rounded-lg bg-white border border-stone-300 text-stone-700 font-bold text-xs hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-3 py-1 rounded-lg bg-red-600 text-white font-bold text-xs hover:bg-red-700 shadow-soft-xs"
                >
                  Delete
                </button>
              </div>
            </div>
          )}

          {/* Message List Area — Scrollbar enabled ONLY when messages exist and fill up area */}
          <div
            className={`flex-1 p-4 text-xs ${
              messages.length > 0
                ? 'overflow-y-auto space-y-4'
                : 'overflow-hidden flex flex-col items-center justify-center'
            }`}
          >
            {messages.length === 0 ? (
              /* Empty Chat State */
              <div className="flex flex-col items-center justify-center text-center p-4 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center shadow-soft-sm">
                  <Sparkles className="w-6 h-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="font-extrabold text-charcoal-900 text-base mb-1">
                    Tell me what happened.
                  </h4>
                  <p className="text-stone-600 font-medium text-xs leading-relaxed max-w-xs">
                    I&apos;m here to help. Ask what to do next, explain the situation, or just talk it out.
                  </p>
                </div>

                {/* Initial Quick Options */}
                <div className="w-full pt-2 flex flex-wrap justify-center gap-1.5">
                  {DEFAULT_STARTER_OPTIONS.map((opt) => (
                    <button
                      key={opt.actionId}
                      onClick={() => handleQuickOptionClick(opt)}
                      className="px-3 py-1.5 rounded-xl bg-warm-100 hover:bg-amber-100 text-charcoal-900 font-bold text-xs border border-stone-200 shadow-soft-xs transition-all active:scale-95 flex items-center gap-1"
                    >
                      <span>{opt.label}</span>
                      <ArrowRight className="w-3 h-3 text-amber-700" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-amber-500 text-charcoal-900 font-medium shadow-soft-xs rounded-tr-none'
                        : 'bg-stone-100 text-charcoal-900 border border-stone-200/80 shadow-soft-xs rounded-tl-none'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      renderFormattedContent(msg.content)
                    )}
                  </div>
                  <span className="text-[9px] text-stone-400 mt-1 px-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            )}

            {/* Contextual Quick Options Chips */}
            {messages.length > 0 && !isLoading && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {currentQuickOptions.map((opt) => (
                  <button
                    key={opt.actionId}
                    onClick={() => handleQuickOptionClick(opt)}
                    className="px-2.5 py-1 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-[11px] border border-amber-200 shadow-soft-xs transition-all active:scale-95 flex items-center gap-1"
                  >
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-stone-100 border border-stone-200 text-stone-600 text-xs w-fit">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-700" />
                <span className="font-semibold text-stone-700">Thinking & gathering guide data...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Privacy Microcopy */}
          <div className="px-4 py-1.5 bg-stone-50 border-t border-stone-100 text-[10px] text-stone-500 flex items-center justify-between shrink-0">
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-stone-400" />
              <span>Chat saved locally on this device</span>
            </span>
            <span className="text-stone-400">Gemini-backed</span>
          </div>

          {/* Input Bar */}
          <form onSubmit={handleFormSubmit} className="p-3 bg-white border-t border-stone-200 flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type what happened..."
              disabled={isLoading}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-100 text-xs text-charcoal-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-charcoal-900 font-bold transition-all shadow-soft-xs active:scale-95 shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto p-3.5 sm:p-4 rounded-full bg-amber-500 hover:bg-amber-600 text-charcoal-900 font-bold shadow-soft-xl border border-amber-400 transition-all active:scale-95 flex items-center gap-2 group"
        aria-label={isOpen ? 'Close chat' : 'Open WhatNow assistant'}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-charcoal-900" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6 text-charcoal-900" />
            <span className="hidden sm:inline text-xs font-extrabold pr-1">
              Tell me what happened
            </span>
          </>
        )}
      </button>
    </div>
  );
};
