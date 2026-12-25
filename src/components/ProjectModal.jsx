import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, Database, ShieldCheck } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('summary');

  useEffect(() => {
    setActiveTab('summary');
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  if (!project) return null;

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 text-slate-800 shadow-2xl overflow-hidden my-auto">

        <div className="p-4 sm:p-6 border-b border-slate-200 bg-slate-50/95 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono font-extrabold bg-teal-50 border border-teal-200 text-teal-900">
                  {project.category}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-slate-500 font-semibold truncate">
                  {project.industry}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 mt-1">{project.title}</h2>
              <div className="text-[11px] sm:text-xs font-bold text-slate-600 mt-0.5">{project.subtitle}</div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200 shadow-xs cursor-pointer shrink-0"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mt-4 pt-3 border-t border-slate-200/80">
            {[
              { id: 'summary', label: 'Impact & Summary' },
              { id: 'architecture', label: 'Pipeline Flow' },
              { id: 'datamodel', label: 'Data Model & Governance' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-sm leading-relaxed bg-white">
          {activeTab === 'summary' && (
            <div className="space-y-4 animate-fadeIn">
              {project.roiMetrics && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {project.roiMetrics.map((m) => (
                    <div key={m.label} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <div className="text-lg sm:text-xl font-display font-black text-teal-700">{m.value}</div>
                      <div className="text-[10px] font-mono text-slate-500 font-bold uppercase mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200/80 space-y-0.5">
                <span className="text-[11px] font-mono text-teal-800 uppercase font-bold">ROLE</span>
                <div className="font-bold text-slate-900 text-xs sm:text-sm">{project.role}</div>
              </div>

              <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200/70 space-y-1">
                <h3 className="text-xs font-mono font-bold text-rose-700 uppercase tracking-widest">BUSINESS CHALLENGE</h3>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">{project.problem}</p>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/70 space-y-1">
                <h3 className="text-xs font-mono font-bold text-blue-800 uppercase tracking-widest">DELIVERED BI SOLUTION</h3>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">{project.solution}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <h3 className="text-xs font-mono font-bold text-slate-700 uppercase tracking-widest">KEY CAPABILITIES</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.capabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-xs font-mono text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs font-mono text-teal-700 uppercase tracking-wider font-bold block">
                  END-TO-END DATA &amp; REPORTING FLOW:
                </span>
                <div className="space-y-2.5">
                  {project.architectureFlow.map((step, idx) => (
                    <div key={step} className="flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200/80 shadow-xs">
                      <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-mono text-xs font-black flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="text-xs font-bold text-slate-800 leading-snug">{step}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <h3 className="text-xs font-mono font-bold text-slate-700 uppercase tracking-widest">STACK USED</h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'datamodel' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-800 uppercase">
                  <Database className="w-4 h-4 text-teal-700" />
                  <span>DATA MODEL &amp; PERFORMANCE APPROACH</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-mono">{project.dataModelHighlights}</p>
              </div>

              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-300 space-y-2">
                <div className="text-xs font-mono font-bold text-teal-900 uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  <span>GOVERNANCE &amp; SECURITY CONTROLS</span>
                </div>
                <ul className="text-xs text-slate-700 space-y-1.5 font-mono list-disc list-inside">
                  <li>Dynamic Row-Level Security (RLS) &amp; role-based workspace access.</li>
                  <li>Star-schema tabular modelling with incremental refresh optimization.</li>
                  <li>Gateway orchestration, refresh monitoring &amp; automated failure alerts.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50/90 flex items-center justify-between shrink-0">
          <span className="text-[11px] font-mono text-slate-500 font-semibold">Pranshu Yadav · BI Solution Overview</span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl text-xs font-extrabold text-white bg-teal-700 hover:bg-teal-800 shadow-md shadow-teal-700/20 transition-all cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}
