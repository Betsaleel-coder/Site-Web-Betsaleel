'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, X, MessageSquare, Zap } from 'lucide-react';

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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) throw new Error('Failed to fetch response');

      const data = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.text || "Désolé, je n'ai pas pu obtenir de réponse de N8N.",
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
    <div style={{ position: 'fixed', bottom: '32px', right: '32px', zIndex: 100 }} className="flex flex-col items-end">
      {!isChatOpen ? (
        <button
          onClick={() => setIsChatOpen(true)}
          className="w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 cta-glow"
        >
          <Zap size={30} fill="currentColor" />
        </button>
      ) : (
        <div className="w-96 h-[600px] glass-card rounded-[32px] border border-outline-variant/20 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Chat Header */}
          <div className="bg-primary/10 p-6 flex justify-between items-center border-b border-outline-variant/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <Bot className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-headline font-bold text-white leading-none text-sm">Assistant Betsaleel</h3>
                <p className="text-[10px] uppercase tracking-widest text-primary font-bold mt-1">Orchestré par N8N</p>
              </div>
            </div>
            <button 
              onClick={() => setIsChatOpen(false)}
              className="text-white/40 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="text-primary/40" size={32} />
                </div>
                <p className="text-white/60 text-sm">Bonjour ! Je suis l'assistant IA de Betsaleel. Comment puis-je vous aider à automatiser votre croissance aujourd'hui ?</p>
              </div>
            )}
            {messages.map((m) => (
              <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  m.role === 'user' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'
                }`}>
                  {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`max-w-[70%] p-3.5 rounded-2xl text-[13px] leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-secondary/20 border border-secondary/20 text-white rounded-tr-none shadow-lg' 
                    : 'bg-white/5 border border-outline-variant/10 text-[#dfe2f1] rounded-tl-none shadow-md'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center animate-pulse">
                  <Bot size={16} />
                </div>
                <div className="bg-white/5 border border-outline-variant/10 text-[#dfe2f1]/50 p-3.5 rounded-2xl rounded-tl-none text-[13px] italic">
                  N8N réfléchit...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <form onSubmit={sendMessage} className="p-6 bg-[#0B0F19] border-t border-outline-variant/10">
            <div className="relative flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question..."
                className="w-full bg-white/5 border border-outline-variant/20 rounded-full py-3 px-6 text-[13px] text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-colors"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-primary text-on-primary w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-50 hover:scale-105 transition-transform flex-shrink-0"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-[9px] text-white/20 text-center mt-4 uppercase tracking-widest font-black">Propulsé par Betsaleel Intelligence</p>
          </form>
        </div>
      )}
    </div>
  );
}
