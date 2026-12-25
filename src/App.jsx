import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EnterprisePillars from './components/EnterprisePillars';
import ExperienceEcosystem from './components/ExperienceEcosystem';
import ShowcaseGrid from './components/ShowcaseGrid';
import ExecutiveContactFooter from './components/ExecutiveContactFooter';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import MagicCursor from './components/MagicCursor';
import FloatingWidget from './components/FloatingWidget';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Scroll Progress calculation
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Keyboard Shortcuts (Ctrl+K or Cmd+K for Command Palette)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Automatic hash router for direct page links (e.g. #contact, #projects, #experience)
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.replace('#', '');
        const elem = document.getElementById(id);
        if (elem) {
          setTimeout(() => {
            elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 150);
        }
      }
    };
    handleHashScroll();
    window.addEventListener('hashchange', handleHashScroll);
    return () => window.removeEventListener('hashchange', handleHashScroll);
  }, []);

  const handleShowToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  return (
    <div className="w-full min-h-screen bg-[#f8fafc] bg-grid-pattern text-slate-800 relative font-sans selection:bg-teal-100 selection:text-teal-900 overflow-x-hidden">
      
      {/* Magic Cursor Follower */}
      <MagicCursor />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-20 z-50 px-4 py-3 rounded-xl bg-white/95 backdrop-blur-md border border-teal-300 text-teal-900 text-xs font-mono font-bold shadow-2xl animate-bounce flex items-center gap-2 ring-1 ring-teal-500/10">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        scrollProgress={scrollProgress}
      />

      {/* Hero Section */}
      <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

      {/* Master Content Flow */}
      <main className="space-y-6 w-full max-w-full overflow-x-hidden">
        {/* 6 Core Architectural Pillars */}
        <EnterprisePillars />

        {/* 360 ERP Ecosystem, PostgreSQL Studio, RCA Diagnostics & Careers */}
        <ExperienceEcosystem />

        {/* Production Case Studies Dossiers & Credentials */}
        <ShowcaseGrid />

        {/* Executive Consultation & Contact Footer */}
        <ExecutiveContactFooter
          onOpenResume={() => setIsResumeOpen(true)}
          onShowToast={handleShowToast}
        />
      </main>

      {/* Floating Action Widget */}
      <FloatingWidget onOpenResume={() => setIsResumeOpen(true)} />

      {/* Command Palette (Ctrl+K / ⌘K) Spotlight */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenResume={() => {
          setIsSearchOpen(false);
          setIsResumeOpen(true);
        }}
      />

      {/* Resume Viewer Modal */}
      {isResumeOpen && (
        <ResumeModal onClose={() => setIsResumeOpen(false)} />
      )}

    </div>
  );
}
