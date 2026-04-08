'use client';

import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, ArrowRight, Zap } from 'lucide-react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Identifiants invalides');
      } else {
        router.push('/admin');
      }
    } catch (err) {
      setError('Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06080F] flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(28,180,160,0.05),transparent_50%)]"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-12">
           <div className="w-20 h-20 bg-primary/10 rounded-[32px] border border-primary/20 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(28,180,160,0.1)]">
              <ShieldCheck size={40} className="text-primary" />
           </div>
           <h1 className="text-3xl font-black text-white font-headline tracking-tight uppercase italic">Accès Master</h1>
           <p className="text-[#afcadf]/40 mt-2 uppercase tracking-[.3em] text-[10px] font-black">Betsaleel Engineering Cabinet</p>
        </div>

        <div className="glass-card p-10 rounded-[48px] border border-white/5 shadow-2xl relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
           
           <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-widest p-4 rounded-2xl text-center">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Identifiant Expert</label>
                 <div className="relative">
                    <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="admin@betsaleel.ai" 
                      className="w-full bg-[#06080F]/80 border border-white/5 rounded-3xl py-4 pl-16 pr-6 text-sm text-white placeholder:text-white/10 focus:outline-none focus:border-primary/50 transition-all shadow-inner"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Clé de Sécurité</label>
                 <div className="relative">
                    <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="••••••••••••" 
                      className="w-full bg-[#06080F]/80 border border-white/5 rounded-3xl py-4 pl-16 pr-6 text-sm text-white placeholder:text-white/10 focus:outline-none focus:border-primary/50 transition-all shadow-inner"
                    />
                 </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-5 bg-primary text-on-primary rounded-3xl font-black uppercase tracking-[.25em] text-xs flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20 group disabled:opacity-50"
              >
                 {loading ? 'Authentification...' : 'Démarrer la Session'}
                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
           </form>

           <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                 <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Postgres Secure</span>
              </div>
              <div className="w-1 h-1 bg-white/5 rounded-full"></div>
              <div className="flex items-center gap-2">
                 <Zap size={10} className="text-secondary" />
                 <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">N8N Orchestrated</span>
              </div>
           </div>
        </div>

        <p className="text-center mt-12 text-[9px] text-white/10 uppercase font-black tracking-widest leading-relaxed">
           Propriété de Betsaleel Ingénierie. <br />
           Toute tentative d'accès non autorisée sera tracée par l'IA.
        </p>
      </div>
    </div>
  );
}
