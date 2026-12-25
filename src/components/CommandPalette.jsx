import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, BarChart3, Database, FileText, Mail, Phone, Award, Layers, CornerDownLeft } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onOpenResume }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = [
    {
      category: 'Navigation',
      items: [
        { title: 'Analytics Overview & Skills Radar', subtitle: 'Skills chart, projects led & tools growth', icon: BarChart3, target: '#experience' },
        { title: 'DAX & SQL Live Studio', subtitle: 'Inspect illustrative DAX, SQL & M patterns', icon: Database, target: '#experience' },
        { title: 'BI Solutions & Key Projects', subtitle: 'Write-back, vendor spend & SLA dashboards', icon: Layers, target: '#projects' },
        { title: 'Certifications', subtitle: 'Skill Up & LinkedIn verified credentials', icon: Award, target: '#certificates' },
        { title: 'Contact & Consultation', subtitle: 'Direct email & phone details', icon: Mail, target: '#contact' }
      ]
    },
    {
      category: 'Quick Actions',
      items: [
        { title: 'View / Print Resume', subtitle: 'Open print-ready PDF resume overlay', icon: FileText, action: 'resume' },
        { title: 'Copy Email Address', subtitle: personalInfo.email, icon: Mail, action: 'copy_email' },
        { title: 'Copy Phone Number', subtitle: personalInfo.phone, icon: Phone, action: 'copy_phone' }
      ]
    }
  ];

  const allItems = actions.flatMap((cat) =>
    cat.items.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase())
    )
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (allItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (allItems.length || 1)) % (allItems.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (allItems[selectedIndex]) {
          executeItem(allItems[selectedIndex]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, allItems]);

  const executeItem = (item) => {
    if (item.action === 'resume') {
      onOpenResume();
    } else if (item.action === 'copy_email') {
      navigator.clipboard.writeText(personalInfo.email);
    } else if (item.action === 'copy_phone') {
      navigator.clipboard.writeText(personalInfo.phone);
    } else if (item.target) {
      const el = document.querySelector(item.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    onClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white border border-slate-200 text-slate-800 shadow-2xl overflow-hidden flex flex-col">

        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50/90">
          <Search className="w-5 h-5 text-teal-700 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Search Power BI, DAX, projects, resume..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm font-sans font-semibold text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-900 cursor-pointer text-xs font-mono"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
          {allItems.length === 0 ? (
            <div className="p-6 text-center text-xs font-mono text-slate-500">
              No matching commands found for "{query}".
            </div>
          ) : (
            allItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === idx;
              return (
                <div
                  key={item.title}
                  onClick={() => executeItem(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-teal-50 text-teal-950 font-bold border border-teal-300'
                      : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{item.title}</div>
                      <div className="text-[11px] font-normal text-slate-500 truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                    {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-teal-700" />}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-[10px] font-mono text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-xs">↑</kbd>{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-xs">↓</kbd> Navigate
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-xs">↵</kbd> Select
            </span>
          </div>
          <span className="text-teal-700 font-bold">Pranshu Yadav · BI Portfolio</span>
        </div>

      </div>
    </div>,
    document.body
  );
}
