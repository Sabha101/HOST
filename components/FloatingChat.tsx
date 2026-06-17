'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, MessageCircle, HelpCircle, Laptop } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Msg {
  sender: 'user' | 'bot';
  text: string;
}

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { sender: 'bot', text: 'Hi! Welcome to HOSTBABYNA! 👋 I am BabyBot, your cloud hosting advisor. How can I assist you with your hosting, WHM reseller plans, or domain names today?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Msg = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg]
        })
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { sender: 'bot', text: data.text || 'Sorry, I failed to process that request.' }]);
    } catch (e) {
      setMessages((prev) => [...prev, { sender: 'bot', text: 'An error occurred. Please verify your connection status and try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  // Auto-scroll to bottom of chat logs
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3 pointer-events-auto" id="floating-interaction-buttons">
      
      {/* Floating Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="flex h-[480px] w-[340px] flex-col rounded-3xl border border-white/10 bg-slate-900 shadow-2xl overflow-hidden"
            id="ai-bot-chat-drawer"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-700 to-indigo-600 px-4 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative flex h-8.5 w-8.5 items-center justify-center rounded-lg bg-white/20 text-white font-bold">
                  <Sparkles className="h-4.5 w-4.5" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 border border-indigo-600" />
                </div>
                <div>
                  <span className="text-xs tracking-wider text-purple-200 uppercase font-mono">Live Advisor</span>
                  <p className="text-sm font-bold text-white -mt-0.5">HOSTBABYNA Bot</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white transition"
              >
                <span className="hidden">Close</span>
                <MessageSquare className="h-5 w-5 rotate-180" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/40">
              {messages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs ${
                    m.sender === 'user' 
                      ? 'bg-indigo-600 text-white rounded-br-none' 
                      : 'bg-slate-800 text-slate-200 rounded-bl-none border border-white/5 line-clamp-none whitespace-pre-line'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-1.5 rounded-2xl bg-slate-800 px-3.5 py-2.5 border border-white/5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick action badges */}
            <div className="px-3 py-2 border-t border-b border-white/5 bg-slate-950 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
              <button 
                onClick={() => handleQuickQuestion('What is Master Reseller hosting?')}
                className="rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] text-slate-300 hover:bg-white/10 shrink-0 transition"
              >
                Reseller Info
              </button>
              <button 
                onClick={() => handleQuickQuestion('Show me Shared Cloud pricing')}
                className="rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] text-slate-300 hover:bg-white/10 shrink-0 transition"
              >
                Shared Pricing
              </button>
              <button 
                onClick={() => handleQuickQuestion('Do you migrate sites for free?')}
                className="rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] text-slate-300 hover:bg-white/10 shrink-0 transition"
              >
                Free Migrations
              </button>
            </div>

            {/* Input form */}
            <form 
              onSubmit={(e) => { e.preventDefault(); sendMessage(inputText); }}
              className="p-3 bg-slate-900 border-t border-white/10 flex items-center space-x-2 shrink-0"
            >
              <input 
                type="text" 
                placeholder="Ask me anything..." 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 rounded-xl border border-white/5 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
              <button 
                type="submit"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-500"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex space-x-2">
        {/* Support Portal Link */}
        <a 
          href="/support" 
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white shadow-lg transition hover:scale-105 active:scale-95 duration-200"
          title="Open Support Ticket / Active Helpdesk"
          id="support-button-trigger"
        >
          <HelpCircle className="h-5.5 w-5.5" />
        </a>

        {/* Call support WhatsApp simulated */}
        <a 
          href="https://wa.me/18884678222" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:scale-105 active:scale-95"
          title="Instant Help on WhatsApp"
          id="whatsapp-trigger"
        >
          <svg 
            viewBox="0 0 24 24" 
            className="h-5 w-5 fill-current"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.714 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>

        {/* AI helper launcher */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 text-white shadow-xl shadow-purple-500/25 transition hover:scale-105 active:scale-95 duration-200"
          id="ai-advisor-trigger"
        >
          {isOpen ? <MessageSquare className="h-6 w-6 rotate-180" /> : <Sparkles className="h-5 w-5 animate-pulse" />}
        </button>
      </div>

    </div>
  );
}
