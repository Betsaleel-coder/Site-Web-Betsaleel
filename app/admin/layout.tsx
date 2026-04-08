'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, MessageSquare, BarChart3, Settings, LogOut, ShieldCheck, Menu, X } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Fermeture automatique du menu lors d'un changement de page
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const navItems = [
    { name: 'Vue d\'ensemble', icon: LayoutDashboard, href: '/admin' },
    { name: 'Pipeline Leads', icon: Users, href: '/admin/pipeline' },
    { name: 'Logs IA', icon: MessageSquare, href: '/admin/logs' },
    { name: 'Analytiques', icon: BarChart3, href: '/admin/analytics' },
  ];

  return (
    <div className="flex h-screen bg-[#06080F] text-[#dfe2f1]">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 md:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar - Fixe sur Tablettes (md+) et Drawer sur Mobile (sm) */}
      <aside className={`fixed md:relative inset-y-0 left-0 w-72 border-r border-white/5 bg-[#0B0F19] flex flex-col shadow-2xl z-50 transform transition-transform duration-300 md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-10 border-b border-white/5 bg-gradient-to-br from-primary/5 to-transparent flex items-center justify-between">
          <Link href="/admin" onClick={closeSidebar} className="flex items-center gap-4 group">
             <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(28,180,160,0.2)]">
                <ShieldCheck className="text-primary" size={28} />
             </div>
             <div>
                <h2 className="font-headline font-bold text-lg tracking-tight text-white leading-none">BETSALEEL</h2>
                <p className="text-[10px] text-primary uppercase font-black mt-1 tracking-widest">Expert CRM</p>
             </div>
          </Link>
          <button onClick={closeSidebar} className="md:hidden text-white/30 hover:text-white">
             <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 p-8 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-black mb-4">Navigation</p>
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href}
              onClick={closeSidebar}
              className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/5 transition-all group border border-transparent hover:border-white/5"
            >
              <item.icon size={22} className="text-white/30 group-hover:text-primary transition-colors" />
              <span className="text-[14px] font-bold text-white/50 group-hover:text-white transition-colors">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-8 border-t border-white/5 space-y-8 bg-gradient-to-t from-primary/5 to-transparent">
           <div className="flex items-center gap-4 px-2">
              <div className="w-10 h-10 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center overflow-hidden">
                 <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                 <p className="text-xs font-bold text-white truncate">Expert Betsaleel</p>
                 <p className="text-[9px] text-[#afcadf] uppercase tracking-tighter">Administrateur</p>
              </div>
              <button className="text-white/20 hover:text-red-400 transition-colors">
                <LogOut size={18} />
              </button>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#06080F] relative overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

        <header className="h-20 md:h-24 flex items-center justify-between px-6 md:px-12 z-30 border-b border-white/5 md:border-none">
           <div className="flex items-center gap-4">
              <button 
                onClick={toggleSidebar}
                className="md:hidden p-2 bg-white/5 rounded-xl border border-white/10 text-white/50 hover:text-white transition-colors"
              >
                <Menu size={24} />
              </button>
              <div>
                <h1 className="font-headline font-black text-lg md:text-2xl uppercase tracking-[0.1em] md:tracking-widest text-white italic leading-none">Cabinet Dashboard</h1>
                <p className="hidden md:block text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mt-1">Système d'orchestration Leads & IA</p>
              </div>
           </div>
           
           <div className="flex items-center gap-4 md:gap-6">
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-[10px] text-primary uppercase font-black tracking-widest leading-none">Temps réel</p>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                   <p className="text-[10px] font-bold text-white/60">Connecté</p>
                </div>
              </div>
              <div className="hidden md:block w-px h-10 bg-white/10"></div>
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                 <Settings size={20} className="text-white/40" />
              </div>
           </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-12 scrollbar-thin scrollbar-thumb-white/10">
          {children}
        </div>
      </main>
    </div>
  );
}
