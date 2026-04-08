'use client';

import React, { useState, useEffect } from 'react';
import { MoreVertical, Plus, Search, Filter, Mail, Phone, Calendar, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const COLUMNS = ['Nouveau', 'Contacté', 'Audit Planifié', 'Clos'];

export default function KanbanPipeline() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    setLoading(true);
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) console.error('Error fetching leads:', error);
    else setLeads(data || []);
    setLoading(false);
  }

  const updateLeadStatus = async (leadId: string, newStatus: string) => {
    const { error } = await supabase
      .from('leads')
      .update({ status: newStatus })
      .eq('id', leadId);
    
    if (error) {
      console.error('Error updating lead status:', error);
    } else {
      setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
    }
  };

  const filteredLeads = leads.filter(lead => 
    lead.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10">
      {/* Search & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/5 p-6 rounded-[32px] border border-white/5">
        <div className="flex gap-4 items-center flex-1 w-full max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher un prospect..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#06080F]/50 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <button className="p-3 bg-white/5 rounded-2xl border border-white/5 text-white/40 hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
        <button onClick={fetchLeads} className="w-full md:w-auto px-6 py-3 bg-primary text-on-primary rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20">
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
          {loading ? 'Chargement...' : 'Actualiser'}
        </button>
      </div>

      {loading && leads.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
           <Loader2 className="text-primary animate-spin" size={48} />
           <p className="text-white/40 font-black uppercase tracking-widest text-xs">Synchronisation Supabase...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COLUMNS.map((column) => (
            <div key={column} className="space-y-6">
              <div className="flex items-center justify-between px-2">
                 <h3 className="font-headline font-black text-[10px] uppercase tracking-[0.3em] text-white/30">{column}</h3>
                 <span className="px-2 py-0.5 bg-white/5 rounded-full text-[10px] font-black text-white/40">
                   {filteredLeads.filter(l => l.status === column).length}
                 </span>
              </div>
              
              <div className="space-y-4">
                {filteredLeads
                  .filter((lead) => lead.status === column)
                  .map((lead) => (
                    <div 
                      key={lead.id} 
                      className="glass-card p-6 rounded-[32px] border border-white/5 hover:border-primary/20 transition-all group relative shadow-2xl overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-full blur-2xl -mr-8 -mt-8"></div>
                      <div className="flex justify-between items-start mb-4 relative z-10">
                         <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                           lead.intent === 'demande_devis' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'
                         }`}>
                           {lead.intent || 'Prospect'}
                         </span>
                         <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {COLUMNS.filter(c => c !== column).map(nextStatus => (
                              <button 
                                key={nextStatus}
                                onClick={() => updateLeadStatus(lead.id, nextStatus)}
                                className="p-1 px-2 bg-white/5 rounded-lg text-[8px] font-black hover:bg-primary/20 hover:text-primary transition-all border border-white/5"
                                title={`Déplacer vers ${nextStatus}`}
                              >
                                {nextStatus.charAt(0)}
                              </button>
                            ))}
                         </div>
                      </div>
                      
                      <h5 className="font-bold text-white mb-1 group-hover:text-primary transition-colors relative z-10">{lead.name || 'Nom Inconnu'}</h5>
                      <p className="text-[10px] text-white/40 font-black uppercase tracking-tighter mb-4 relative z-10">{lead.company || 'Entreprise non renseignée'}</p>
                      
                      <div className="space-y-3 pt-4 border-t border-white/5 relative z-10">
                         <div className="flex items-center gap-3 text-[11px] text-white/60">
                            <Mail size={12} className="text-white/20" />
                            <span className="truncate">{lead.email}</span>
                         </div>
                         {lead.budget && (
                           <div className="flex items-center gap-3 text-[11px] text-white/60">
                              <ArrowRight size={12} className="text-primary/40" />
                              <span>Budget: <span className="text-white font-bold">{lead.budget}</span></span>
                           </div>
                         )}
                      </div>

                      <div className="mt-6 flex justify-between items-center relative z-10">
                        <div className="flex -space-x-2">
                           <div className="w-6 h-6 rounded-full border-2 border-[#0B0F19] bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                             {lead.name?.charAt(0) || '?'}
                           </div>
                        </div>
                        <span className="text-[9px] text-white/20 font-black uppercase">{new Date(lead.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}

                {filteredLeads.filter(l => l.status === column).length === 0 && (
                  <div className="py-12 border-2 border-dashed border-white/5 rounded-[32px] flex flex-col items-center justify-center opacity-20">
                     <p className="text-[10px] font-black uppercase tracking-widest">Vide</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
