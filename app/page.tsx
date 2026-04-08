'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ChatbotWidget from '@/components/ChatbotWidget';
import { ChevronDown, Menu, X } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navigateTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="bg-[#0B0F19] min-h-screen text-[#dfe2f1] font-body selection:bg-primary selection:text-white" suppressHydrationWarning>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/5 backdrop-blur-md shadow-[0_40px_0_0_rgba(49,53,64,0.06)] bg-gradient-to-b from-white/5 to-transparent">
        <div className="flex justify-between items-center px-6 md:px-8 h-20 w-full max-w-screen-2xl mx-auto">
          <a href="/" className="flex items-center">
            <Image 
              src="/logo.png" 
              alt="Betsaleel Logo" 
              width={50} 
              height={50} 
              className="object-contain md:w-[60px] md:h-[60px]"
              priority
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a className="font-headline font-semibold tracking-tight text-[#dfe2f1] hover:text-primary transition-colors" href="#solutions">Solutions</a>
            <a className="font-headline font-semibold tracking-tight text-[#dfe2f1] hover:text-primary transition-colors" href="#methodology">Méthodologie</a>
            <a className="font-headline font-semibold tracking-tight text-[#dfe2f1] hover:text-primary transition-colors" href="#pricing">Tarifs</a>
            <button 
              onClick={() => {
                sendGAEvent('event', 'audit_click', { location: 'navbar' });
                window.dispatchEvent(new CustomEvent('open-chatbot'));
              }}
              className="bg-primary-container text-on-primary px-6 py-2.5 rounded-full font-headline font-bold text-sm hover:scale-105 transition-transform cta-glow"
            >
              Audit IA
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 top-20 bg-[#0B0F19]/98 backdrop-blur-xl z-40 md:hidden transition-all duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col items-center pt-12 pb-24 px-8 space-y-10 overflow-y-auto max-h-[calc(100vh-80px)]">
            <a onClick={(e) => navigateTo(e, 'solutions')} className="text-2xl font-headline font-black uppercase tracking-[.2em] text-white/50" href="#solutions">Solutions</a>
            <a onClick={(e) => navigateTo(e, 'methodology')} className="text-2xl font-headline font-black uppercase tracking-[.2em] text-white/50" href="#methodology">Méthodologie</a>
            <a onClick={(e) => navigateTo(e, 'pricing')} className="text-2xl font-headline font-black uppercase tracking-[.2em] text-white/50" href="#pricing">Tarifs</a>
            
            <div className="w-12 h-px bg-white/10 my-4"></div>
            
            <button 
              onClick={() => {
                closeMenu();
                sendGAEvent('event', 'audit_click', { location: 'mobile_menu' });
                window.dispatchEvent(new CustomEvent('open-chatbot'));
              }}
              className="w-full py-6 bg-primary text-on-primary rounded-2xl font-headline font-black uppercase tracking-[.25em] text-[10px] shadow-2xl shadow-primary/20 transition-transform active:scale-95"
            >
              Lancer l'Audit IA
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-24 px-6 md:px-8 overflow-hidden min-h-screen flex items-center">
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
              
              <h1 className="text-4xl md:text-7xl font-headline font-extrabold text-white leading-[1.1] tracking-tight">
                Ne subissez plus la <span className="text-primary">complexité</span>.<br />
                <span className="opacity-90 text-3xl md:text-6xl">Automatisez votre croissance.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-[#dfe2f1]/70 font-body max-w-2xl leading-relaxed">
                Gagnez du temps, réduisez vos coûts. Nous concevons des écosystèmes IA sur mesure qui transforment vos processus opérationnels en avantages compétitifs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  onClick={() => {
                    sendGAEvent('event', 'audit_click', { location: 'hero' });
                    window.dispatchEvent(new CustomEvent('open-chatbot'));
                  }}
                  className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg cta-glow hover:translate-y-[-2px] transition-all hover:scale-105"
                >
                  Démarrer mon audit gratuit
                </button>
                <button className="px-8 py-4 bg-white/5 border border-outline-variant/15 text-white rounded-xl font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-all">
                  Voir nos solutions
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="glass-card rounded-2xl border border-outline-variant/15 shadow-2xl overflow-hidden h-[500px]">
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
            <div className="md:col-span-8 glass-card rounded-[32px] md:rounded-[40px] border border-outline-variant/15 p-6 md:p-10 flex flex-col justify-end group overflow-hidden relative min-h-[300px] md:min-h-[500px]">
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
            <div className="md:col-span-4 glass-card rounded-[32px] md:rounded-[40px] p-6 md:p-10 flex flex-col group border border-outline-variant/15 hover:bg-white/5 transition-all duration-500">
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
            <div className="md:col-span-5 glass-card rounded-[32px] md:rounded-[40px] border border-outline-variant/15 p-6 md:p-10 flex flex-col justify-between group hover:bg-white/5 transition-all duration-500 min-h-[300px] md:min-h-[400px]">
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
            <div className="md:col-span-7 glass-card rounded-[32px] md:rounded-[40px] border border-outline-variant/15 p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center group hover:bg-white/5 transition-all duration-500">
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
      <section id="pricing" className="py-32 bg-white/5 border-y border-outline-variant/5">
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

            <div 
              onClick={() => sendGAEvent('event', 'booking_intent')}
              className="glass-card rounded-[50px] border border-outline-variant/20 p-2 h-[650px] overflow-hidden shadow-2xl relative cursor-pointer"
            >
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

      <ChatbotWidget />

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
            <a href="/admin" className="text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-primary transition-colors">Accès Cabinet</a>
            <a href="#" className="text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-primary transition-colors">Mentions légales</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
