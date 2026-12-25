import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { certificatesData, projectsData, biDomainsAndModules } from '../data/portfolioData';
import { Award, ShieldCheck, X, ArrowRight, Sparkles, Layers } from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function ShowcaseGrid() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedProjectCategory, setSelectedProjectCategory] = useState('ALL');
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedCert]);

  const marqueeList = [...certificatesData, ...certificatesData];

  const projectCategories = ['ALL', 'Write-Back & Admin', 'Procurement & SLA', 'Automation & AI', 'Finance & Sales'];

  const filteredProjects =
    selectedProjectCategory === 'ALL'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedProjectCategory);

  const domainBadgeClass = (accent) => {
    if (accent === 'amber') return 'bg-amber-50 text-amber-900 border-amber-300';
    if (accent === 'sapphire') return 'bg-blue-50 text-blue-900 border-blue-300';
    return 'bg-teal-50 text-teal-900 border-teal-300';
  };

  return (
    <div className="space-y-16">

      {/* 1. Featured BI Solutions & Projects */}
      <section id="projects" className="scroll-mt-section pt-4 sm:pt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-teal-50 border border-teal-300 text-teal-900 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>04 / SIGNATURE SOLUTIONS &amp; KEY PROJECTS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Enterprise BI Solutions Delivered
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Real-world Power BI implementations delivering two-way write-back, 12% procurement savings, 80% less manual reporting, and 50% faster dashboards.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedProjectCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all border cursor-pointer ${
                selectedProjectCategory === cat
                  ? 'bg-gradient-to-r from-teal-700 to-blue-700 text-white border-transparent font-extrabold shadow-md shadow-teal-700/20'
                  : 'bg-white border-slate-200 text-slate-700 hover:text-teal-800 hover:bg-slate-50 shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl glass-card border border-slate-200/90 p-6 sm:p-8 space-y-6 glass-card-hover group flex flex-col justify-between bg-white/95 shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-50 border border-teal-200 text-teal-900">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-semibold">
                    {project.industry}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-slate-900 group-hover:text-teal-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-bold text-slate-600 mt-1">{project.subtitle}</p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  {project.solution}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 4).map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded text-[11px] font-mono bg-slate-100 border border-slate-200 text-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-500 truncate">ROLE: {project.role}</span>
                <button
                  onClick={() => setActiveProjectModal(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-teal-700 to-blue-700 hover:from-teal-800 hover:to-blue-800 rounded-xl transition-all shadow-md shadow-teal-700/20 cursor-pointer shrink-0"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Industry Domains & Modules Covered */}
        <div className="rounded-2xl glass-card border border-slate-200/90 p-6 sm:p-8 space-y-5 bg-white/95 shadow-sm">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-4 gap-2">
            <div>
              <span className="text-xs font-mono text-teal-700 uppercase tracking-widest font-bold">
                DOMAIN EXPERIENCE
              </span>
              <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 mt-1">
                Industries &amp; Functional Modules Served
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500 font-bold">5 Domains · 15 Modules</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {biDomainsAndModules.domains.map((domain) => (
              <span
                key={domain.name}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-extrabold border ${domainBadgeClass(domain.accent)}`}
              >
                {domain.name}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {biDomainsAndModules.modules.map((mod) => (
              <span
                key={mod.name}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono font-semibold text-slate-700"
              >
                <Layers className="w-3 h-3 text-teal-600" />
                {mod.name}
              </span>
            ))}
          </div>
        </div>

      </section>

      {/* 2. Certifications Marquee */}
      <section id="certificates" className="scroll-mt-section py-8 bg-slate-100/70 border-y border-slate-200/90 transition-colors overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-teal-50 border border-teal-300 text-teal-900 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>05 / CERTIFICATIONS &amp; QUALIFICATIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
              Verified Certifications
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Industry credentials spanning Business Analysis, Excel Analytics, Data Analytics, and Microsoft 365 Data Management.
            </p>
          </div>
        </div>

        <div className="relative w-full overflow-hidden py-4">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-100/90 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-100/90 to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee gap-6">
            {marqueeList.map((cert, idx) => (
              <div
                key={`${cert.id}-${idx}`}
                onClick={() => setSelectedCert(cert)}
                className="w-[300px] sm:w-[340px] shrink-0 rounded-2xl glass-card border border-slate-200/90 p-5 space-y-4 glass-card-hover cursor-pointer group flex flex-col justify-between shadow-xs hover:shadow-xl transition-all bg-white/95"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-700 to-blue-700 text-white flex items-center justify-center group-hover:scale-105 transition-transform font-bold shadow-md shadow-teal-700/20">
                      <Award className="w-5 h-5 text-amber-300" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-extrabold bg-amber-50 border border-amber-200 text-amber-900">
                      {cert.date}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono text-teal-700 uppercase font-bold">{cert.category}</span>
                    <h3 className="text-base font-display font-bold text-slate-900 group-hover:text-teal-700 transition-colors mt-0.5 line-clamp-1">
                      {cert.title}
                    </h3>
                    <div className="text-xs font-semibold text-slate-600 mt-1">{cert.issuer}</div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{cert.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.slice(0, 2).map((s) => (
                      <span key={s} className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-slate-100 border border-slate-200 text-slate-700">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono font-bold text-teal-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {selectedCert && createPortal(
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
        >
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 space-y-4 sm:space-y-5 text-slate-800 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4 gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 border border-teal-200 flex items-center justify-center font-bold shrink-0">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase font-semibold">{selectedCert.category}</span>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 truncate">{selectedCert.title}</h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <span className="text-xs font-mono text-slate-500">Issuer:</span>
                <div className="font-bold text-teal-700 text-xs sm:text-sm">{selectedCert.issuer}</div>
              </div>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">{selectedCert.description}</p>
              <div className="pt-2">
                <span className="text-xs font-mono text-slate-700 block mb-2 font-bold">Skills Covered:</span>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {selectedCert.skills.map((sk) => (
                    <span key={sk} className="px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-mono bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button onClick={() => setSelectedCert(null)} className="px-5 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-xl shadow-sm transition-all cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      <ProjectModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
      />

    </div>
  );
}
