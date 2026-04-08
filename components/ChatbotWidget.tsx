'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, X, MessageSquare, Zap } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatbotWidget() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    // Gestion du sessionId persistant
    let id = localStorage.getItem('betsaleel_session_id');
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem('betsaleel_session_id', id);
    }
    setSessionId(id);
  }, []);

  useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    window.addEventListener('open-chatbot', handleOpenChat);
    return () => window.removeEventListener('open-chatbot', handleOpenChat);
  }, []);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      const container = messagesEndRef.current.parentElement;
      if (container) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth'
        });
      }
    }
  };

  useEffect(() => {
    // Petit délai pour laisser le temps au DOM de se mettre à jour
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages, isLoading]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Tracking GA4 : Engagement IA
    sendGAEvent('event', 'chat_engagement', {
      session_id: sessionId,
      message_length: input.length
    });

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          sessionId: sessionId
        }),
      });

      if (!response.ok) throw new Error('Failed to fetch response');

      const data = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.text || "Désolé, je n'ai pas pu obtenir de réponse.",
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Une erreur est survenue lors de la communication avec l'IA. Veuillez réessayer plus tard.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div 
      className={`fixed z-[100] transition-all duration-500 ease-out ${
        isChatOpen 
          ? 'bottom-0 right-0 w-full h-[100dvh] md:bottom-8 md:right-8 md:w-[420px] md:h-[650px] md:max-h-[85vh]' 
          : 'bottom-8 right-8 w-16 h-16'
      }`}
    >
      {!isChatOpen ? (
        <button
          onClick={() => {
            setIsChatOpen(true);
            sendGAEvent('event', 'chat_open', { session_id: sessionId });
          }}
          className="w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cta-glow group"
        >
          <Zap size={30} className="group-hover:rotate-12 transition-transform" fill="currentColor" />
        </button>
      ) : (
        <div className="w-full h-full bg-[#0B0F19]/95 backdrop-blur-2xl md:rounded-[32px] border-none md:border md:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-10 duration-500 relative">
          {/* Chat Header */}
          <div className="bg-white/[0.05] p-5 flex justify-between items-center border-b border-white/5 backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30">
                <Bot className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Assistant IA</h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <p className="text-[9px] uppercase font-black text-white/40 tracking-widest">Disponible</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsChatOpen(false)}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-red-500/20 hover:border-red-500/50 transition-all duration-300 group"
              aria-label="Fermer la conversation"
            >
              <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-none sm:scrollbar-thin scrollbar-thumb-white/10 bg-gradient-to-b from-transparent to-primary/5">
            {messages.length === 0 && (
              <div className="text-center py-12 px-6">
                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-primary/20 rotate-3">
                  <MessageSquare className="text-primary" size={40} />
                </div>
                <h4 className="text-white font-bold mb-2">Comment puis-je vous aider ?</h4>
                <p className="text-white/40 text-xs leading-relaxed">Posez n'importe quelle question sur l'automatisation de votre croissance.</p>
              </div>
            )}
            
            {messages.map((m, idx) => (
              <div 
                key={m.id} 
                className={`flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both ${
                  m.role === 'user' ? 'flex-row-reverse' : ''
                }`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 border shadow-sm ${
                  m.role === 'user' ? 'bg-secondary/20 border-secondary/20 text-secondary' : 'bg-primary/20 border-primary/20 text-primary'
                }`}>
                  {m.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className={`max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed shadow-xl ${
                  m.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white/[0.03] border border-white/10 text-white/90 rounded-tl-none backdrop-blur-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-4 animate-in fade-in duration-300">
                <div className="w-10 h-10 rounded-2xl bg-primary/20 border border-primary/20 text-primary flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-3xl rounded-tl-none flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>

          {/* Chat Input */}
          <form onSubmit={sendMessage} className="p-6 bg-white/[0.02] border-t border-white/5 backdrop-blur-2xl">
            <div className="relative flex items-center gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Écrivez votre message..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-primary text-white w-12 h-12 rounded-2xl flex items-center justify-center disabled:opacity-50 disabled:grayscale hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 flex-shrink-0"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
