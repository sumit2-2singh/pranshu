import React, { useState } from 'react';
import { whatIDo } from '../data/portfolioData';
import { BarChart3, ShieldCheck, Database, Layers, Bot, RefreshCw, ArrowRight, CheckCircle2, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function EnterprisePillars() {
  const [expandedPillar, setExpandedPillar] = useState(null);

  const icons = [BarChart3, ShieldCheck, Database, Layers, Bot, RefreshCw];

  return (
    <section id="pillars" className="scroll-mt-section pt-2 pb-10 sm:pt-4 sm:pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-teal-50 border border-teal-300 text-teal-900 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>02 / 6 CORE BI &amp; ANALYTICS PILLARS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Business Intelligence &amp; Analytics Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From raw multi-source ETL and star-schema modelling to Power BI governance, AI-assisted automation, and two-way database write-back.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {whatIDo.map((pillar, idx) => {
            const Icon = icons[idx % icons.length];
            const isExpanded = expandedPillar === pillar.number;

            return (
              <div
                key={pillar.number}
                className="rounded-2xl glass-card border border-slate-200/90 hover:border-teal-400/80 p-5 sm:p-6 flex flex-col justify-between group bg-white/95 shadow-xs hover:shadow-xl hover:shadow-teal-950/5 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Top Gradient Rim */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500/0 via-amber-500/80 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-700 to-blue-700 text-white flex items-center justify-center font-black shadow-md shadow-teal-700/20 group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xl font-black text-slate-300 group-hover:text-teal-600 transition-colors">
                        {pillar.number}
                      </span>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold bg-amber-50 border border-amber-200 text-amber-800 tracking-wide uppercase">
                      {pillar.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      {pillar.title}
                    </h3>
                    <div className="text-xs font-semibold text-teal-700 mt-0.5 line-clamp-1">
                      {pillar.tagline}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {pillar.description}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                        Key Deliverables:
                      </span>
                      <button
                        onClick={() => setExpandedPillar(isExpanded ? null : pillar.number)}
                        className="text-[10px] font-mono text-teal-700 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Less' : 'Details'}</span>
                        {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>
                    </div>

                    <div className="space-y-1">
                      {(isExpanded ? pillar.deliverables : pillar.deliverables.slice(0, 2)).map((del) => (
                        <div key={del} className="flex items-center gap-2 text-[11px] font-mono text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          <span className="truncate">{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                  <span className="text-[10px] sm:text-[11px] font-mono font-bold text-teal-900 bg-teal-50/90 px-2.5 py-1 rounded-lg border border-teal-200/70">
                    {pillar.metric}
                  </span>

                  <a
                    href="#experience"
                    className="text-xs font-mono font-bold text-slate-500 hover:text-teal-700 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
