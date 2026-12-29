'use client';

import { Loader2, Mail, MessageCircle, Send, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { OPEN_CV_CHAT_EVENT } from '@/components/OpenChatButton';
import { CV_AI_QUOTA_MESSAGE, CV_ASSISTANT_EMAIL } from '@/lib/cv-knowledge';

type ChatMessage = {
  id: number;
  role: 'assistant' | 'user';
  text: string;
};

const SUGGESTIONS = [
  'Summarize his ERP experience',
  'Does he know Semantic Kernel?',
  'What AI projects has he worked on?',
  'How can I contact him?',
];

const INITIAL_MESSAGE =
  "Ask about Vimal's experience, ERP and .NET work, AI projects or how to contact him.";

export default function CvChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: 'assistant', text: INITIAL_MESSAGE },
  ]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const closeAssistant = useCallback(() => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      const opener = openerRef.current;
      (opener?.isConnected ? opener : launcherRef.current)?.focus();
    });
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const active = document.activeElement;
      // Safari does not focus clicked buttons; fall back to the launcher then.
      openerRef.current = active instanceof HTMLElement && active !== document.body ? active : null;
      setIsOpen(true);
      inputRef.current?.focus();
    };

    window.addEventListener(OPEN_CV_CHAT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CV_CHAT_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAssistant();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeAssistant]);

  const handleTextareaKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  };

  const sendMessage = async (message: string) => {
    const question = message.trim();

    if (!question || isLoading) {
      return;
    }

    setInput('');
    setIsOpen(true);
    setIsLoading(true);
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: question }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: question }),
      });
      const payload = (await response.json()) as { answer?: string; error?: string };
      const answer =
        payload.answer ??
        payload.error ??
        `I could not answer that right now. Please contact me by email: ${CV_ASSISTANT_EMAIL}`;

      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: 'assistant', text: answer },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: CV_AI_QUOTA_MESSAGE,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6 print:hidden">
      {isOpen ? (
        <section
          role="dialog"
          aria-labelledby="cv-assistant-title"
          className="border-input bg-background text-foreground flex h-[min(34rem,calc(100vh-2rem))] w-[min(calc(100vw-2rem),24rem)] flex-col overflow-hidden border"
        >
          <header className="border-border flex items-center justify-between border-b py-1 pr-1 pl-4">
            <h2 id="cv-assistant-title" className="truncate font-semibold">
              CV assistant
            </h2>
            <button
              type="button"
              onClick={closeAssistant}
              className="text-ink-2 hover:text-foreground flex h-11 w-11 items-center justify-center"
              aria-label="Close CV assistant"
              title="Close"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] text-sm leading-relaxed ${
                    message.role === 'user' ? 'bg-muted px-3 py-2' : ''
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {isLoading ? (
              <div className="flex justify-start">
                <div className="text-ink-2 flex items-center gap-2 text-sm">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  Thinking
                </div>
              </div>
            ) : null}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-border border-t p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  disabled={isLoading}
                  className="border-input text-ink-2 hover:bg-muted hover:text-foreground min-h-7 border px-2.5 py-1 text-xs disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {suggestion}
                </button>
              ))}
            </div>
            <form
              className="flex items-end gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage(input);
              }}
            >
              <label htmlFor="cv-chat-message" className="sr-only">
                Ask a question about Vimal
              </label>
              <textarea
                ref={inputRef}
                id="cv-chat-message"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleTextareaKeyDown}
                rows={1}
                maxLength={400}
                placeholder="Ask about experience..."
                className="border-input bg-background placeholder:text-ink-2 min-h-11 flex-1 resize-none border px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-primary text-primary-foreground hover:bg-link flex h-11 w-11 shrink-0 items-center justify-center disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Send message"
                title="Send"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <a
              href={`mailto:${CV_ASSISTANT_EMAIL}`}
              className="text-ink-2 hover:text-link mt-2 flex items-center gap-1.5 py-1 text-xs"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {CV_ASSISTANT_EMAIL}
            </a>
          </div>
        </section>
      ) : null}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => {
          openerRef.current = launcherRef.current;
          setIsOpen(true);
        }}
        className={`bg-primary text-primary-foreground hover:bg-link h-12 w-12 items-center justify-center text-sm font-semibold sm:w-auto sm:px-4 ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Ask about my CV"
      >
        <MessageCircle className="h-5 w-5 sm:hidden" aria-hidden="true" />
        <span className="hidden sm:inline">Ask about my CV</span>
      </button>
    </div>
  );
}
