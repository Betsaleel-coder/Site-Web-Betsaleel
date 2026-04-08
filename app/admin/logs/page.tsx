'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, User, Search, Clock, ChevronRight, ChevronLeft, MessageSquare, ShieldAlert, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function LogsIA() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [selectedSession, setSelectedSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [selectedSession]);

  async function fetchSessions() {
    setLoading(true);
    const { data, error } = await supabase
      .from('conversations')
      .select('*, leads(name, email)')
      .order('updated_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching sessions:', error);
    } else {
      setSessions(data || []);
      if (data && data.length > 0) {
        setSelectedSession(data[0]);
      }
    }
    setLoading(false);
  }

  const filteredSessions = sessions.filter(s => 
    s.leads?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.session_id?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-16rem)]">
      {/* Session List */}
      <div className={`lg:col-span-4 flex flex-col space-y-6 ${selectedSession ? 'hidden lg:flex' : 'flex'}`}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher une session..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-white/10">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-4">
              <Loader2 className="animate-spin text-primary" size={32} />
              <p className="text-[10px] font-black uppercase text-white/20 tracking-widest">Chargement...</p>
            </div>
          ) : filteredSessions.length === 0 ? (
            <div className="text-center py-10 text-white/20 text-xs font-black uppercase">Aucune session</div>
          ) : (
            filteredSessions.map((s) => (
              <div 
                key={s.id}
                onClick={() => setSelectedSession(s)}
                className={`p-6 rounded-[32px] border cursor-pointer transition-all ${
                  selectedSession?.id === s.id 
                    ? 'bg-primary/20 border-primary/30 shadow-lg shadow-primary/5 scale-[1.02]' 
                    : 'bg-white/5 border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border transition-colors ${
                    selectedSession?.id === s.id ? 'bg-primary/20 border-primary/20 text-primary' : 'bg-white/5 border-white/5 text-white/20'
                  }`}>
                    <MessageSquare size={18} />
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/10 text-white/40">
                     LIVE
                  </span>
                </div>
                <h5 className="font-bold text-white text-sm mb-1">{s.leads?.name || 'Visiteur'}</h5>
                <p className="text-[11px] text-white/40 truncate mb-4 italic">
                  {s.messages?.[s.messages.length - 1]?.content || 'Pas de message'}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                   <div className="flex items-center gap-2 text-[10px] text-white/30 font-black">
                      <Clock size={10} />
                      <span>{new Date(s.updated_at).toLocaleDateString()}</span>
                   </div>
                   <span className="text-[10px] font-black text-primary">{s.messages?.length || 0} messages</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Message Inspector */}
      <div className={`lg:col-span-8 glass-card rounded-[40px] border border-white/5 overflow-hidden flex flex-col shadow-2xl relative ${!selectedSession ? 'hidden lg:flex' : 'flex'}`}>
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] -z-10 animate-pulse"></div>

        {/* Inspector Header */}
        <div className="p-8 border-b border-white/5 bg-white/[0.02] flex justify-between items-center backdrop-blur-xl">
           <div className="flex items-center gap-4">
              {/* Back Button for mobile */}
              <button 
                onClick={() => setSelectedSession(null)}
                className="lg:hidden w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/20">
                 <Bot size={24} className="text-primary" />
              </div>
              <div>
                 <h4 className="text-lg font-bold text-white line-clamp-1">{selectedSession?.leads?.name || 'Inspection'}</h4>
                 <p className="text-[10px] text-primary uppercase tracking-widest font-black">Analyse du dialogue IA</p>
              </div>
           </div>
           {selectedSession && (
             <div className="flex gap-3">
               <button onClick={fetchSessions} className="p-3 bg-white/5 border border-white/5 rounded-xl text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Loader2 size={18} className={loading ? 'animate-spin' : ''} />
               </button>
               <button className="px-6 py-3 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-primary/20">
                  Exporter
               </button>
             </div>
           )}
        </div>

        {/* Messages Flow */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-thin scrollbar-thumb-white/10 bg-gradient-to-b from-transparent to-primary/5">
           {!selectedSession ? (
             <div className="flex flex-col items-center justify-center h-full text-white/20">
                <div className="w-20 h-20 bg-white/5 rounded-[32px] flex items-center justify-center mb-6 border border-white/5">
                  <MessageSquare size={32} className="opacity-20" />
                </div>
                <p className="text-xs font-black uppercase tracking-widest">Sélectionnez une session</p>
             </div>
           ) : (
             <div className="space-y-8">
               {selectedSession.messages?.map((m: any, i: number) => (
                 <div key={i} className={`flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both ${m.role === 'assistant' ? '' : 'flex-row-reverse'}`} style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 border transition-all ${
                      m.role === 'assistant' ? 'bg-primary/20 border-primary/20 text-primary shadow-sm' : 'bg-white/5 border-white/10 text-white/30'
                    }`}>
                       {m.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
                    </div>
                    <div className={`max-w-[75%] p-6 rounded-[32px] text-sm leading-relaxed shadow-xl border ${
                       m.role === 'assistant' 
                        ? 'bg-white/[0.03] border-white/10 text-white/90 rounded-tl-none' 
                        : 'bg-primary border-primary text-white rounded-tr-none'
                    }`}>
                       {m.content}
                    </div>
                 </div>
               ))}
               <div ref={messagesEndRef} className="h-4" />
             </div>
           )}
        </div>

        {/* Footer Meta */}
        {selectedSession && (
          <div className="p-8 border-t border-white/5 bg-white/[0.01] flex flex-wrap gap-8 items-center">
              <div>
                 <p className="text-[9px] text-white/30 uppercase font-black tracking-tighter">Session ID</p>
                 <p className="text-[10px] font-bold text-white/60 truncate max-w-[200px]">{selectedSession.session_id}</p>
              </div>
              <div>
                 <p className="text-[9px] text-white/30 uppercase font-black tracking-tighter">Email du Lead</p>
                 <p className="text-[10px] font-bold text-white/60">{selectedSession.leads?.email || 'Non renseigné'}</p>
              </div>
              <div>
                 <p className="text-[9px] text-white/30 uppercase font-black tracking-tighter">Dernière Sync</p>
                 <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <p className="text-[10px] font-black text-primary uppercase">CLOUD SYNCED</p>
                 </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
}
