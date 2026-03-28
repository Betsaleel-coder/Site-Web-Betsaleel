'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useChat } from 'ai/react';
import Image from 'next/image';
import { Send, Bot, User, X, MessageSquare, ChevronDown, Zap } from 'lucide-react';

export default function LandingPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();
  const [isChatOpen, setIsChatOpen] = useState(false);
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

  return (
    <div className="bg-[#0B0F19] min-h-screen text-[#dfe2f1] font-body selection:bg-primary selection:text-white" suppressHydrationWarning>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/5 backdrop-blur-md shadow-[0_40px_0_0_rgba(49,53,64,0.06)] bg-gradient-to-b from-white/5 to-transparent">
        <div className="flex justify-between items-center px-8 h-20 w-full max-w-screen-2xl mx-auto">
          <a href="/" className="flex items-center">
            <Image 
              src="/logo.png" 
              alt="Betsaleel Logo" 
              width={60} 
              height={60} 
              className="object-contain"
              priority
            />
          </a>
          <div className="hidden md:flex items-center space-x-8">
            <a className="font-headline font-semibold tracking-tight text-[#dfe2f1] hover:text-primary transition-colors" href="#solutions">Solutions</a>
            <a className="font-headline font-semibold tracking-tight text-[#dfe2f1] hover:text-primary transition-colors" href="#methodology">Méthodologie</a>
            <a className="font-headline font-semibold tracking-tight text-[#dfe2f1] hover:text-primary transition-colors" href="#pricing">Tarifs</a>
            <button className="bg-primary-container text-on-primary px-6 py-2.5 rounded-full font-headline font-bold text-sm hover:scale-105 transition-transform cta-glow">
              Audit IA
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-8 overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-outline-variant/15 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                <span className="text-xs font-bold tracking-[0.2em] font-headline uppercase text-[#afcadf]">Technologie IA de pointe</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-white leading-[1.1] tracking-tight">
                Ne subissez plus la <span className="text-primary">complexité</span>.<br />
                <span className="opacity-90 text-4xl md:text-6xl">Automatisez votre croissance.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-[#dfe2f1]/70 font-body max-w-2xl leading-relaxed">
                Gagnez du temps, réduisez vos coûts. Nous concevons des écosystèmes IA sur mesure qui transforment vos processus opérationnels en avantages compétitifs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg cta-glow hover:translate-y-[-2px] transition-all hover:scale-105">
                  Démarrer mon audit gratuit
                </button>
                <button className="px-8 py-4 bg-white/5 border border-outline-variant/15 text-white rounded-xl font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-all">
                  Voir nos solutions
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative glass-card rounded-2xl border border-outline-variant/15 shadow-2xl overflow-hidden h-[500px]">
                <Image 
                  alt="Corporate Tech Premium" 
                  fill
                  className="rounded-xl object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiLMGbttmK0_9a4IiliSQIOtmuogEDXfnDQ0qOJ78RRiSFjvvZjFo0271eVNj-Ywp_7pMddo6ID9FfK50WUYUAwEF2ABx4EYlr4hh-fYYpTT8hHFyi4iKJxXDtYcGMD2sQxwfoKr0Tcu2UR8C9Wjir3MYNKJVjMTXCSDq71Chv6Cl-mVVhHEjKheeuB29-E1TbjjOUqq7zaQzRZjoZSZakNjdkcKlmo2_OabkhY_Fg-EQUZKf5v_ZDqVTD_zdm3VgPlEn10giLag"
                  priority
                />
                <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-xl border border-outline-variant/15 max-w-[200px] shadow-[0_0_30px_rgba(28,180,160,0.3)]">
                  <div className="text-primary font-black text-3xl">94%</div>
                  <div className="text-[10px] text-[#afcadf] uppercase tracking-tighter font-bold">De réduction des tâches répétitives</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Partners */}
      <div className="bg-white/5 border-y border-outline-variant/10 py-12 relative overflow-hidden">
        <div className="flex space-x-20 animate-scroll whitespace-nowrap">
          {[1, 2].map(i => (
            <div key={i} className="flex items-center space-x-20 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-default">
              {['ARK', 'iecd', 'Musala', 'NEXT GEN', 'ZENITH', 'HORIZON'].map((partner, index) => (
                <span key={index} className="text-3xl font-black font-headline tracking-tighter text-white uppercase italic">
                  {partner}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Solutions Grid */}
      <section id="solutions" className="py-32 px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">Solutions <span className="text-primary">Ecosystème IA</span></h2>
            <p className="text-[#dfe2f1]/60 max-w-xl">Une approche holistique pour intégrer l'intelligence artificielle au cœur de votre architecture métier.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
            {/* Item 1: Transformation Globale */}
            <div className="md:col-span-8 glass-card rounded-[40px] border border-outline-variant/15 p-10 flex flex-col justify-end group overflow-hidden relative min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 z-0">
                <Image 
                  alt="Transformation" 
                  fill
                  className="object-cover scale-105 group-hover:scale-110 transition-transform duration-700 opacity-40"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbPmVhnsZjcs6L081zl8Eo1dU01h1vyApqgu-I9E0RKYRdM5HYQHQQn-H0P1-0m2DKAvsg9O7q06fgYhLd6TzLBZwAL71NBDxgL4itJZFUhiYpHpxJ0xIbNPcPMXa5ZRauWR808n4UxxGXxdoaMi1VUx6m5E7gEjb2rDSMVLWfTd4dAgiXlGM0X5mCMjBWqivRJdRhj6BAVIzcQuhtrXVKU5_u0yvh2tF8b8JbT-etVXPwSIxKtA7dr8HUKo1qHn29kKr3dfSMlQ"
                />
              </div>
              <div className="relative z-20 space-y-4">
                <span className="material-symbols-outlined text-primary text-5xl">hub</span>
                <h3 className="text-3xl font-bold font-headline">Transformation Globale</h3>
                <p className="text-[#dfe2f1]/60 max-w-md">Refonte complète de vos systèmes hérités par une architecture moderne, fluide et centrée sur la donnée.</p>
                <div className="pt-4 flex gap-2">
                  <span className="px-4 py-1.5 bg-white/5 rounded-full text-xs font-bold text-primary border border-primary/20 uppercase tracking-widest">Audit</span>
                  <span className="px-4 py-1.5 bg-white/5 rounded-full text-xs font-bold text-primary border border-primary/20 uppercase tracking-widest">Migration</span>
                </div>
              </div>
            </div>

            {/* Item 2: Betsaleel Workflows */}
            <div className="md:col-span-4 glass-card rounded-[40px] p-10 flex flex-col group border border-outline-variant/15 hover:bg-white/5 transition-all duration-500">
              <div className="mb-auto">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20 group-hover:scale-110 transition-transform duration-500">
                  <span className="material-symbols-outlined text-primary text-3xl">smart_toy</span>
                </div>
                <h3 className="text-2xl font-bold font-headline mb-4">Betsaleel Workflows</h3>
                <p className="text-[#dfe2f1]/60 leading-relaxed">Agents IA autonomes capables d'orchestrer des processus complexes 24/7 sans intervention humaine.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-outline-variant/10">
                <ul className="space-y-4">
                  <li className="flex items-center text-sm gap-3 font-bold text-[#dfe2f1]/80">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    Support client prédictif
                  </li>
                  <li className="flex items-center text-sm gap-3 font-bold text-[#dfe2f1]/80">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    Automatisation RH & Ops
                  </li>
                </ul>
              </div>
            </div>

            {/* Item 3: Architecture MCP */}
            <div className="md:col-span-5 glass-card rounded-[40px] border border-outline-variant/15 p-10 flex flex-col justify-between group hover:bg-white/5 transition-all duration-500 min-h-[400px]">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4 border border-secondary/20 group-hover:scale-110 transition-transform duration-500">
                  <span className="material-symbols-outlined text-secondary text-3xl">settings_input_component</span>
                </div>
                <h3 className="text-2xl font-bold font-headline">Architecture MCP</h3>
                <p className="text-[#dfe2f1]/60">Modèle de Connectivité Premium pour une interopérabilité sans faille entre vos outils existants.</p>
              </div>
              <div className="h-32 w-full bg-white/5 rounded-2xl mt-8 relative flex items-center justify-center overflow-hidden">
                <div className="absolute w-24 h-24 bg-secondary/20 rounded-full blur-2xl"></div>
                <div className="flex gap-4">
                  <div className="w-12 h-2 bg-secondary/40 rounded-full"></div>
                  <div className="w-16 h-2 bg-secondary rounded-full"></div>
                  <div className="w-10 h-2 bg-secondary/20 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Item 4: Formation */}
            <div className="md:col-span-7 glass-card rounded-[40px] border border-outline-variant/15 p-10 grid md:grid-cols-2 gap-8 items-center group hover:bg-white/5 transition-all duration-500">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold font-headline">Formation & Acculturation</h3>
                <p className="text-[#dfe2f1]/60">Parce que l'outil ne vaut rien sans la maîtrise. Nous formons vos équipes à l'ère de l'IA.</p>
                <button className="text-primary font-bold inline-flex items-center group-hover:translate-x-2 transition-transform">
                  Découvrir nos programmes
                  <span className="material-symbols-outlined ml-2">arrow_forward</span>
                </button>
              </div>
              <div className="rounded-[30px] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 h-full min-h-[200px] relative">
                <Image 
                  alt="Team Formation" 
                  fill
                  className="object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8vyDVbTy-WLkcorGQICvSe0oTU-N0N4i8HsP5d9g7GLF92go4FtbcFetF51DuVq_3Z6OaCBn6EyYKV3t-w24IaWTArGKCxatr-byOQujvZzGks89zDteMrFS8Tk0v8kUVqQ-pRCL0V-kcFxsH48rqLTD_0KW4YZuHL5HFcLVP2H0JK82LqNcxvhFN1IfP9TxCOKpvVtV8DDQS82VzkDlg4qZiqKzCzLwmUoRsa_4-8WeguvdrN6ySdg6Zk5-SGwzgy31K0ks92g"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI & Case Studies */}
      <section id="cases" className="py-32 bg-white/5 border-y border-outline-variant/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-32">
            <div className="text-center p-8 glass-card rounded-[40px] border border-outline-variant/10">
              <div className="text-6xl font-black text-primary mb-4 tracking-tighter">350%</div>
              <div className="text-[#afcadf] uppercase tracking-[0.2em] text-xs font-bold">ROI moyen observé</div>
            </div>
            <div className="text-center p-8 glass-card rounded-[40px] border border-outline-variant/10">
              <div className="text-6xl font-black text-secondary mb-4 tracking-tighter">-40%</div>
              <div className="text-[#afcadf] uppercase tracking-[0.2em] text-xs font-bold">Temps de cycle</div>
            </div>
            <div className="text-center p-8 glass-card rounded-[40px] border border-outline-variant/10">
              <div className="text-6xl font-black text-primary mb-4 tracking-tighter">12k+</div>
              <div className="text-[#afcadf] uppercase tracking-[0.2em] text-xs font-bold">Heures économisées / an</div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-white">Impact Réel</h2>
              <p className="text-[#dfe2f1]/60 max-w-xl text-lg">Découvrez comment nous transformons les défis opérationnels en victoires technologiques.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-50 cursor-not-allowed">
                <span className="material-symbols-outlined">chevron_left</span>
              </div>
              <div className="w-12 h-12 rounded-full border border-primary text-primary flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Case 1 */}
            <div className="bg-white/5 p-1 rounded-[45px] border border-outline-variant/10 group">
              <div className="bg-[#0B0F19] rounded-[42px] p-10 h-full border border-white/5">
                <div className="flex items-center justify-between mb-10">
                  <span className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] rounded-full border border-primary/20 uppercase font-black tracking-widest">Logistique</span>
                  <span className="text-[#afcadf] font-body text-xs italic opacity-40">Étude de cas #042</span>
                </div>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-primary font-black mb-3">Problème</h4>
                    <p className="text-[#dfe2f1]/80 text-lg leading-relaxed">Traitement manuel de 2000 factures complexes par mois avec 15% d'erreurs.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#afcadf] font-black mb-3">Solution</h4>
                    <p className="text-[#dfe2f1]/80 text-lg leading-relaxed">Implémentation de Betsaleel Workflows avec extraction OCR cognitive et validation croisée.</p>
                  </div>
                  <div className="pt-8 border-t border-outline-variant/10">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-primary font-black mb-4">Résultat</h4>
                    <p className="text-2xl font-black font-headline text-white leading-tight">Précision de 99.8% et traitement en <span className="text-primary">&lt; 2 secondes.</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case 2 */}
            <div className="bg-white/5 p-1 rounded-[45px] border border-outline-variant/10 group">
              <div className="bg-[#0B0F19] rounded-[42px] p-10 h-full border border-white/5">
                <div className="flex items-center justify-between mb-10">
                  <span className="px-4 py-1.5 bg-secondary/10 text-secondary text-[10px] rounded-full border border-secondary/20 uppercase font-black tracking-widest">SaaS B2B</span>
                  <span className="text-[#afcadf] font-body text-xs italic opacity-40">Étude de cas #051</span>
                </div>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-secondary font-black mb-3">Problème</h4>
                    <p className="text-[#dfe2f1]/80 text-lg leading-relaxed">Temps de réponse support client moyen de 14h, causant un churn élevé.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#afcadf] font-black mb-3">Solution</h4>
                    <p className="text-[#dfe2f1]/80 text-lg leading-relaxed">Déploiement d'un agent IA contextuel intégré via notre Architecture MCP.</p>
                  </div>
                  <div className="pt-8 border-t border-outline-variant/10">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-secondary font-black mb-4">Résultat</h4>
                    <p className="text-2xl font-black font-headline text-white leading-tight">Réduction du churn de <span className="text-secondary">22% en 3 mois.</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-24 text-center text-white">Notre Méthodologie</h2>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-white/10 -z-10 -translate-y-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
              {[
                { step: '01', title: 'Diagnostic', desc: 'Analyse de vos flux de données et identification des frictions.' },
                { step: '02', title: 'Architecture', desc: 'Design sur mesure de votre infrastructure IA sécurisée.' },
                { step: '03', title: 'Déploiement', desc: 'Intégration fluide sans interruption de service.' },
                { step: '04', title: 'Formation', desc: 'Transfert de compétences à vos équipes opérationnelles.' },
                { step: '05', title: 'Optimisation', desc: 'Amélioration continue basée sur les performances réelles.' }
              ].map((item, idx) => (
                <div key={idx} className="relative group text-center">
                  <div className="w-16 h-16 bg-[#0B0F19] rounded-full flex items-center justify-center border-2 border-primary/30 mb-8 mx-auto relative z-10 group-hover:scale-110 group-hover:border-primary transition-all duration-500 shadow-2xl">
                    <span className="text-primary font-black text-xl">{item.step}</span>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-black text-xl text-white font-headline">{item.title}</h4>
                    <p className="text-sm text-[#afcadf] px-4 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-32 px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <h2 className="text-5xl md:text-6xl font-headline font-black leading-tight text-white">
                Prêt à franchir le cap de <br/>
                <span className="text-primary italic">l'hyper-croissance ?</span>
              </h2>
              <p className="text-xl text-[#dfe2f1]/70 leading-relaxed font-body">
                Réservez une session stratégique de 30 minutes avec nos experts IA. Pas de pitch commercial, uniquement de la valeur concrète.
              </p>
              
              <ul className="space-y-6">
                {[
                  'Analyse de votre stack technologique actuelle.',
                  'Identification de 3 piliers d\'automatisation immédiats.',
                  'Chiffrage estimatif du ROI potentiel.'
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1 flex-shrink-0">
                      <span className="material-symbols-outlined text-primary text-sm font-black">check</span>
                    </div>
                    <span className="text-lg text-[#dfe2f1]/90 font-medium">{text}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-10 flex items-center gap-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-14 h-14 rounded-full border-4 border-[#0B0F19] bg-white/10 overflow-hidden shadow-2xl">
                      <Image 
                        src={`https://i.pravatar.cc/150?u=betsaleel${i}`} 
                        alt="Expert" 
                        width={56}
                        height={56}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm text-white font-bold">Experts Betsaleel Disponibles</p>
                  <p className="text-xs text-[#afcadf] mt-1 tracking-widest uppercase font-black">Rejoignez +150 entreprises</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-[50px] border border-outline-variant/20 p-2 h-[650px] overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 bg-primary/5 -z-10 animate-pulse"></div>
              {/* Cal.com Placeholder simulated UI */}
              <div className="w-full h-full bg-[#0B0F19]/50 rounded-[42px] flex flex-col p-10">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <span className="text-[10px] text-white/30 uppercase font-black tracking-widest">Cal.com scheduler</span>
                </div>
                
                <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(28,180,160,0.2)]">
                    <span className="material-symbols-outlined text-primary text-4xl">calendar_month</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">Interface de Réservation</h3>
                  <p className="text-[#afcadf] text-sm max-w-xs leading-relaxed">Choisissez un créneau qui vous convient pour parler de votre projet avec un ingénieur.</p>
                  
                  <div className="w-full max-w-sm space-y-4 pt-8">
                    <div className="h-14 w-full bg-white/5 rounded-2xl border border-white/5 flex items-center px-6 text-white/20 text-sm">Sélectionner une date...</div>
                    <div className="h-14 w-full bg-white/5 rounded-2xl border border-white/5 flex items-center px-6 text-white/20 text-sm">Fuseau horaire (GMT+1)...</div>
                    <div className="h-40 w-full bg-white/5 rounded-2xl border border-white/5 p-6 grid grid-cols-3 gap-3">
                      {[1,2,3,4,5,6,7,8,9].map(i => <div key={i} className="bg-white/5 rounded-lg"></div>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Chatbot */}
      {mounted && (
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
                  <p className="text-[10px] uppercase tracking-widest text-primary font-bold mt-1">Expert IA en ligne</p>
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
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSubmit} className="p-6 bg-[#0B0F19] border-t border-outline-variant/10">
              <div className="relative flex items-center gap-2">
                <input
                  value={input}
                  onChange={handleInputChange}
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
    )}

      {/* Footer */}
      <footer className="bg-[#080B13] pt-32 pb-12 px-8 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 max-w-7xl mx-auto mb-24">
          <div className="col-span-2 lg:col-span-2 space-y-8">
            <Image 
              src="/logo.png" 
              alt="Betsaleel Logo" 
              width={60} 
              height={60} 
              className="object-contain"
            />
            <p className="text-lg text-[#afcadf] max-w-xs leading-relaxed font-label">
              Redéfinir le possible par l'automatisation intelligente et l'expertise en ingénierie IA.
            </p>
            <div className="flex gap-4">
              {['facebook', 'share', 'language'].map((icon, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all cursor-pointer group">
                  <span className="material-symbols-outlined text-[#afcadf] text-sm group-hover:text-primary">{icon}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase tracking-widest text-xs">Solutions</h4>
            <ul className="space-y-4">
              {['Audit IA', 'Workflows', 'Architecture', 'Stratégie', 'Formations'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-[#afcadf] hover:text-primary transition-colors hover:translate-x-1 inline-block">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase tracking-widest text-xs">Bureaux</h4>
            <ul className="space-y-4 text-sm text-[#afcadf]">
              <li className="font-bold text-white">Brazzaville, Congo</li>
              <li>Avenue de l'Indépendance</li>
              <li className="font-bold text-white mt-4">Pointe-Noire, Congo</li>
              <li>Centre-Ville, Port</li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase tracking-widest text-xs">Société</h4>
            <ul className="space-y-4">
              {['À propos', 'Études de cas', 'Contact', 'Carrières', 'Blog'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-[#afcadf] hover:text-primary transition-colors hover:translate-x-1 inline-block">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs font-black text-white/20 tracking-[0.4em] uppercase">
            © 2026 Betsaleel Ingénierie.
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-primary transition-colors">Politique de confidentialité</a>
            <a href="#" className="text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-primary transition-colors">Mentions légales</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
