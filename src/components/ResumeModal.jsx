import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Printer, Mail, Phone, MapPin, Building2, CheckCircle2, GraduationCap, Languages } from 'lucide-react';
import { personalInfo, detailedExperience, certificatesData, educationAndLanguages } from '../data/portfolioData';

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 text-slate-800 shadow-2xl overflow-hidden my-auto">

        {/* Top Action Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-200 bg-slate-50/95 shrink-0 print:hidden gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping shrink-0" />
            <span className="text-[10px] sm:text-xs font-mono text-teal-800 font-bold uppercase tracking-wider truncate">
              RESUME PREVIEW
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-700 to-blue-700 hover:from-teal-800 hover:to-blue-800 transition-all shadow-md shadow-teal-700/20 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Print / Save as PDF</span>
              <span className="xs:hidden">Print PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl bg-white text-slate-500 hover:text-slate-900 transition-colors border border-slate-200 shadow-xs hover:bg-slate-100 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-4 sm:p-8 md:p-10 overflow-y-auto space-y-6 bg-white text-slate-800 font-sans">

          <div className="border-b border-slate-200 pb-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-display font-black tracking-tight text-slate-900">{personalInfo.name}</h1>
                <div className="text-xs sm:text-sm font-mono text-teal-700 font-bold mt-1">{personalInfo.title}</div>
              </div>

              <div className="text-xs font-mono text-slate-600 space-y-1 sm:text-right">
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin className="w-3.5 h-3.5 text-teal-700" />
                  {personalInfo.currentLocation}
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <Phone className="w-3.5 h-3.5 text-teal-700" />
                  {personalInfo.phone}
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <Mail className="w-3.5 h-3.5 text-teal-700" />
                  {personalInfo.email}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{personalInfo.supportingParagraph}</p>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold text-teal-700 uppercase tracking-widest border-b border-slate-200 pb-1">
              PROFESSIONAL EXPERIENCE
            </h2>

            {detailedExperience.map((exp) => (
              <div key={exp.company} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="font-bold text-sm text-slate-900 flex flex-wrap items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>{exp.role}</span>
                    <span className="text-slate-500 font-normal">— {exp.company}</span>
                  </div>
                  <div className="text-xs font-mono text-teal-700 font-bold shrink-0">{exp.period}</div>
                </div>

                <p className="text-xs text-slate-600">{exp.summary}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 font-mono">
                  {exp.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold text-teal-700 uppercase tracking-widest border-b border-slate-200 pb-1">
              CERTIFICATIONS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {certificatesData.map((c) => (
                <div key={c.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/90">
                  <div className="font-bold text-slate-900">{c.title}</div>
                  <div className="text-teal-700 font-mono text-[11px] font-semibold">{c.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="sm:col-span-2 space-y-1.5">
              <h2 className="text-xs font-mono font-bold text-teal-700 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                EDUCATION
              </h2>
              {educationAndLanguages.education.map((edu) => (
                <div key={edu.degree} className="text-xs pt-1">
                  <div className="font-bold text-slate-900">{edu.degree} ({edu.period})</div>
                  <div className="text-slate-600">{edu.institution}</div>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-bold text-teal-700 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5" />
                LANGUAGES
              </h2>
              <div className="text-xs text-slate-700 pt-1 space-y-1">
                {educationAndLanguages.languages.map((l) => (
                  <div key={l.name}>
                    <span className="font-bold text-slate-900">{l.name}</span> — {l.proficiency}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>,
    document.body
  );
}
