import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, FileText, ArrowUp, X, Sparkles } from 'lucide-react';

export default function FloatingWidget({ onOpenResume }) {
  const [open, setOpen] = useState(false);
  const widgetRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [open]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <div ref={widgetRef} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">

      {open && (
        <div className="flex flex-col gap-2 mb-2 animate-fadeIn p-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-mono font-bold shadow-xs hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800 transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-teal-700" />
            <span>Scroll To Top</span>
          </button>

          <button
            onClick={() => { onOpenResume(); setOpen(false); }}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-mono font-bold shadow-xs hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4 text-teal-700" />
            <span>View / Print Resume</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              const el = document.getElementById('contact');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                window.history.pushState(null, '', '#contact');
              }
            }}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-blue-700 text-white text-xs font-mono font-bold shadow-md shadow-teal-700/20 hover:from-teal-800 hover:to-blue-800 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Get In Touch</span>
          </a>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-700 to-blue-700 text-white flex items-center justify-center shadow-xl shadow-teal-700/30 hover:scale-105 transition-transform font-bold cursor-pointer ring-4 ring-teal-500/10"
        aria-label="Quick Actions"
        title="Quick Menu"
      >
        {open ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />}
      </button>

    </div>
  );
}
