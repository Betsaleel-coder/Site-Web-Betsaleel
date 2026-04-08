'use client';

import React, { useEffect, useState } from 'react';
import { Users, MessageSquare, TrendingUp, Zap, Clock, Target } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function AdminDashboardOverview() {
  const [counts, setCounts] = useState({ leads: 0, convs: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const { count: leadCount } = await supabase.from('leads').select('*', { count: 'exact', head: true });
      const { count: convCount } = await supabase.from('conversations').select('*', { count: 'exact', head: true });
      
      setCounts({
        leads: leadCount || 0,
        convs: convCount || 0
      });
      setLoading(false);
    }
    fetchStats();
  }, []);

  const stats = [
    { name: 'Total Leads', value: loading ? '...' : counts.leads.toString(), icon: Users, color: 'text-blue-400', trend: '+12% ce mois' },
    { name: 'Conversations IA', value: loading ? '...' : counts.convs.toString(), icon: MessageSquare, color: 'text-primary', trend: '+24% engagement' },
    { name: 'Taux de Conversion', value: '18.5%', icon: Target, color: 'text-secondary', trend: '+2.1% vs mois dernier' },
    { name: 'Temps Gagné', value: '84h', icon: Clock, color: 'text-purple-400', trend: 'Equiv. 2 employés' },
  ];

  return (
    <div className="space-y-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <h3 className="text-3xl font-black text-white font-headline tracking-tight">Bon retour, Expert.</h3>
           <p className="text-[#afcadf]/60 mt-2">Voici les performances de l'écosystème Betsaleel aujourd'hui.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <button className="flex-1 md:flex-none px-6 py-3 bg-white/5 border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Rapport</button>
           <button className="flex-1 md:flex-none px-6 py-3 bg-primary text-on-primary rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-primary/20">Sync DB</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-8 rounded-[32px] border border-white/5 hover:border-white/10 transition-all flex flex-col group relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-primary/10 transition-colors"></div>
             <div className="flex justify-between items-start mb-6 relative z-10">
                <div className={`p-4 rounded-2xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                   <stat.icon size={24} />
                </div>
                <TrendingUp size={16} className="text-primary/40" />
             </div>
             <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1 relative z-10">{stat.name}</p>
             <h4 className="text-4xl font-black text-white mb-4 tracking-tighter relative z-10">{stat.value}</h4>
             <p className="text-[10px] font-black text-primary/60 uppercase tracking-tighter relative z-10">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Activity / Chart Placeholder */}
        <div className="lg:col-span-8 glass-card rounded-[40px] border border-white/5 p-8 md:p-10 min-h-[400px] flex flex-col">
           <div className="flex justify-between items-center mb-10">
              <h4 className="text-xl font-headline font-bold text-white">Flux de Leads IA</h4>
              <div className="flex gap-2">
                 <div className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] rounded-full font-black">7 JOURS</div>
                 <div className="px-4 py-1.5 bg-white/5 text-white/40 text-[10px] rounded-full font-black">30 JOURS</div>
              </div>
           </div>
           
           <div className="flex-1 border-b border-white/5 flex items-end justify-between pb-10 gap-2 md:gap-4">
              {[60, 45, 80, 55, 90, 75, 95].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-primary/20 to-primary rounded-t-xl group relative cursor-pointer" style={{ height: `${h}%` }}>
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-[#0B0F19] px-2 py-1 rounded text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                      {h}% Sync
                   </div>
                </div>
              ))}
           </div>
           <div className="flex justify-between pt-6 text-[10px] font-black text-white/20 uppercase tracking-widest">
              <span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span>
           </div>
        </div>

        {/* System Health */}
        <div className="lg:col-span-4 glass-card rounded-[40px] border border-white/5 p-8 md:p-10 flex flex-col space-y-8">
           <h4 className="text-xl font-headline font-bold text-white">Santé Système</h4>
           
           <div className="space-y-4">
              {[
                { name: 'N8N Webhook', status: 'Online', color: 'bg-primary' },
                { name: 'Supabase DB', status: 'Online', color: 'bg-primary' },
                { name: 'Claude AI', status: 'Online', color: 'bg-primary' },
                { name: 'SGE Analytics', status: 'Slow', color: 'bg-yellow-500' },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                   <span className="text-xs font-bold text-white/60">{s.name}</span>
                   <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${s.color} animate-pulse`}></span>
                      <span className="text-[10px] font-black uppercase tracking-tighter text-white">{s.status}</span>
                   </div>
                </div>
              ))}
           </div>

           <div className="pt-6 border-t border-white/5">
              <div className="flex items-center gap-4 p-6 bg-primary/10 rounded-3xl border border-primary/20 group hover:bg-primary/20 transition-all cursor-pointer">
                 <Zap className="text-primary group-hover:scale-125 transition-transform" />
                 <div>
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-none">Vitesse IA</p>
                    <p className="text-xl font-black text-primary mt-1">1.2s avg</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
