import React from 'react';
import { Compass, BarChart3, Award, Layers, Mail } from 'lucide-react';

export default function QuickExplorer({ activePerspective, onSelectPerspective }) {
  const perspectives = [
    { id: 'all', label: 'All Profile', icon: Compass, target: '#hero' },
    { id: 'bi', label: 'BI & DAX/SQL', icon: BarChart3, target: '#experience' },
    { id: 'certificates', label: 'Certifications', icon: Award, target: '#certificates' },
    { id: 'projects', label: 'Projects', icon: Layers, target: '#projects' },
    { id: 'contact', label: 'Contact & CV', icon: Mail, target: '#contact' }
  ];

  const handleSelect = (p) => {
    onSelectPerspective(p.id);
    const element = document.querySelector(p.target);
    if (element) {
      const headerOffset = 145;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="sticky top-[64px] z-30 py-2.5 bg-white/90 backdrop-blur-xl border-y border-slate-200/90 mb-8 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-[11px] font-mono text-teal-700 uppercase tracking-wider whitespace-nowrap font-bold">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>WHAT DO YOU WANT TO EXPLORE?</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          {perspectives.map((p) => {
            const Icon = p.icon;
            const isActive = activePerspective === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handleSelect(p)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-700 to-blue-700 text-white border-transparent font-extrabold shadow-sm shadow-teal-700/20'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-800 hover:bg-teal-50/50 shadow-xs cursor-pointer'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
