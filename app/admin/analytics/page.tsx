'use client';

import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Clock, Zap, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function AnalyticsDashboard() {
  const kpis = [
    { name: 'ROI Généré Est.', value: '142,500$', icon: DollarSign, color: 'text-green-400', trend: '+15.2%', positive: true },
    { name: 'Temps Économisé', value: '1,240h', icon: Clock, color: 'text-blue-400', trend: '+8.4%', positive: true },
    { name: 'Taux de Clôture', value: '24%', icon: Target, color: 'text-primary', trend: '-2.1%', positive: false },
    { name: 'Engagement IA', value: '88%', icon: Zap, color: 'text-secondary', trend: '+5.6%', positive: true },
  ];

  return (
    <div className="space-y-12">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <div key={i} className="glass-card p-8 rounded-[40px] border border-white/5 flex flex-col group relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
             <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${kpi.color}`}>
                   <kpi.icon size={22} />
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter ${kpi.positive ? 'text-green-400' : 'text-red-400'}`}>
                   {kpi.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                   {kpi.trend}
                </div>
             </div>
             <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">{kpi.name}</p>
             <h4 className="text-3xl font-black text-white tracking-tighter">{kpi.value}</h4>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Growth Chart Placeholder */}
        <div className="lg:col-span-8 glass-card rounded-[50px] border border-white/5 p-12 min-h-[500px] flex flex-col">
           <div className="flex justify-between items-center mb-16">
              <div>
                 <h4 className="text-2xl font-black text-white">Croissance du Hub</h4>
                 <p className="text-[10px] text-[#afcadf] uppercase font-black tracking-widest mt-1">Comparaison revenus vs automatisation</p>
              </div>
              <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-[10px] font-black text-white uppercase tracking-widest focus:outline-none">
                 <option>Année 2026</option>
                 <option>Année 2025</option>
              </select>
           </div>
           
           <div className="flex-1 flex items-end gap-4 pb-10">
              {[40, 65, 50, 85, 70, 95, 120, 110, 130, 125, 145, 160].map((v, i) => (
                <div key={i} className="flex-1 group relative">
                   <div 
                    className="w-full bg-gradient-to-t from-primary/10 via-primary/40 to-primary rounded-t-xl transition-all duration-700 hover:brightness-125"
                    style={{ height: `${(v / 160) * 100}%` }}
                   ></div>
                   <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-[#0B0F19] px-3 py-1.5 rounded-lg text-[10px] font-black opacity-0 group-hover:opacity-100 transition-all shadow-xl pointer-events-none">
                      +{v}% ROI
                   </div>
                </div>
              ))}
           </div>
           <div className="flex justify-between pt-8 text-[9px] font-black text-white/20 uppercase tracking-widest px-2">
              {['Jan', 'Féb', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'].map(m => <span key={m}>{m}</span>)}
           </div>
        </div>

        {/* Breakdown Panel */}
        <div className="lg:col-span-4 space-y-8">
           <div className="glass-card rounded-[40px] border border-white/5 p-10 space-y-8">
              <h4 className="text-lg font-bold text-white mb-6">Répartition Intentions</h4>
              <div className="space-y-6">
                 {[
                   { label: 'Demande Devis', value: 65, color: 'bg-primary' },
                   { label: 'Support / Aide', value: 25, color: 'bg-secondary' },
                   { label: 'Général', value: 10, color: 'bg-white/20' },
                 ].map((item, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[11px] font-black uppercase tracking-tighter">
                         <span className="text-white/60">{item.label}</span>
                         <span className="text-white">{item.value}%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                         <div className={`${item.color} h-full rounded-full transition-all duration-1000`} style={{ width: `${item.value}%` }}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="glass-card rounded-[40px] border border-white/5 p-10 bg-gradient-to-br from-secondary/10 to-transparent">
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-10 h-10 rounded-2xl bg-secondary/20 flex items-center justify-center">
                    <TrendingUp size={20} className="text-secondary" />
                 </div>
                 <h4 className="text-lg font-bold text-white leading-none">Insight Expert</h4>
              </div>
              <p className="text-xs text-[#afcadf]/80 leading-relaxed italic">
                "Le taux de clôture a légèrement baissé ce mois-ci, mais la valeur moyenne des leads est en hausse de 40% grâce à une meilleure qualification de l'IA."
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
