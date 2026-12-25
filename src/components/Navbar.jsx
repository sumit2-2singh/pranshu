import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowUpRight, Search } from 'lucide-react';

export default function Navbar({ onOpenResume, onOpenSearch, scrollProgress }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { id: 'hero', num: '01', name: 'Overview', href: '#hero' },
    { id: 'pillars', num: '02', name: 'Pillars', href: '#pillars' },
    { id: 'experience', num: '03', name: 'BI & DAX/SQL', href: '#experience' },
    { id: 'projects', num: '04', name: 'Projects', href: '#projects' },
    { id: 'certificates', num: '05', name: 'Credentials', href: '#certificates' },
    { id: 'contact', num: '06', name: 'Contact & CV', href: '#contact' }
  ];

  useEffect(() => {
    const sectionIds = ['hero', 'pillars', 'experience', 'projects', 'certificates', 'contact'];

    const handleScroll = () => {
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      const triggerY = 90;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY && rect.bottom > triggerY) {
            setActiveSection(id);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    if (e) e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navHeight = 64;
      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementTop - navHeight),
        behavior: 'smooth'
      });
      window.history.pushState(null, '', href);
      setActiveSection(targetId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-sm transition-colors">

      {/* Scroll Progress Top Line Indicator */}
      <div
        className="h-[3px] bg-gradient-to-r from-teal-600 via-blue-600 to-amber-500 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand Logo Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-700 via-teal-600 to-blue-700 text-white font-mono font-black text-sm flex items-center justify-center shadow-md shadow-teal-700/25 group-hover:scale-105 transition-transform relative">
              PY
              <span className="w-2 h-2 rounded-full bg-amber-400 border border-white absolute -top-0.5 -right-0.5" />
            </div>
            <div>
              <div className="font-display font-extrabold text-sm tracking-tight text-slate-900 group-hover:text-teal-700 transition-colors">
                PRANSHU YADAV
              </div>
              <div className="text-[10px] font-mono text-slate-600 tracking-wider uppercase font-bold">
                SENIOR DATA ANALYST · POWER BI
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 p-1 bg-slate-100/90 rounded-2xl border border-slate-200/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05),0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-gradient-to-b from-white via-white to-teal-50/70 text-teal-950 font-black shadow-[0_4px_12px_rgba(15,118,110,0.2),0_1px_3px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] border border-teal-500/70 -translate-y-[1px]'
                      : 'text-slate-700 font-bold hover:text-slate-950 hover:bg-white/80'
                  }`}
                >
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b] animate-pulse shrink-0" />
                  )}
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-teal-100 text-teal-900 font-black border border-teal-300'
                      : 'bg-slate-200/80 text-slate-600 font-bold'
                  }`}>
                    {link.num}
                  </span>
                  <span className="text-xs whitespace-nowrap">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 rounded-xl text-xs font-mono bg-slate-100 hover:bg-slate-200/90 text-slate-800 transition-all border border-slate-200 shadow-xs cursor-pointer"
              title="Quick Search (Ctrl+K / ⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-teal-700" />
              <span className="hidden sm:inline text-[10px] font-bold text-slate-600">⌘K</span>
            </button>

            <button
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-white border border-slate-200 text-slate-800 hover:border-teal-500 hover:text-teal-800 hover:bg-teal-50/50 shadow-xs transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-teal-700" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-700 to-blue-700 hover:from-teal-800 hover:to-blue-800 transition-all shadow-md shadow-teal-700/20 cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 animate-fadeIn shadow-xl">
          <nav className="flex flex-col gap-2 font-mono text-xs font-semibold">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2.5 rounded-xl flex items-center justify-between border cursor-pointer transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-50 to-blue-50 border-teal-400 text-teal-950 font-black shadow-xs'
                      : 'bg-slate-50 border-slate-200/80 text-slate-800 hover:text-teal-800 hover:bg-teal-50/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-teal-200/80 text-teal-900 font-bold' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {link.num}
                    </span>
                    <span className="font-bold">{link.name}</span>
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => { onOpenResume(); setMobileMenuOpen(false); }}
              className="w-full py-2.5 rounded-xl font-mono text-xs font-bold bg-slate-50 border border-slate-200 text-slate-800 hover:bg-teal-50 hover:text-teal-900 flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <FileText className="w-4 h-4 text-teal-700" />
              <span>View Resume</span>
            </button>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-teal-700 to-blue-700 hover:from-teal-800 hover:to-blue-800 flex items-center justify-center gap-2 shadow-md shadow-teal-700/20 cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

    </header>
  );
}
