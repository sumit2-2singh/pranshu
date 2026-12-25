import React, { useState } from 'react';
import { personalInfo, whyMePoints } from '../data/portfolioData';
import { Mail, Phone, Copy, Check, Send, FileText, ArrowUp, Sparkles, MapPin, Briefcase, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ExecutiveContactFooter({ onOpenResume, onShowToast }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Power BI & Dashboard Development',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const inquiryTopics = [
    'Power BI & Dashboard Development',
    'BI Service Admin & RLS',
    'Senior Data Analyst Role',
    'Automation & Write-Back'
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    if (onShowToast) onShowToast(`Email copied: ${personalInfo.email}`);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    if (onShowToast) onShowToast(`Phone copied: ${personalInfo.phone}`);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSubmitted(true);
    if (onShowToast) onShowToast('Message prepared for Pranshu Yadav!');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sitemapLinks = {
    overview: [
      { name: '01 Profile & BI Pipeline', href: '#hero' },
      { name: '02 6 Core BI Pillars', href: '#pillars' },
      { name: '03 Skills Radar & Charts', href: '#experience' },
      { name: '03 DAX & SQL Studio', href: '#experience' },
      { name: '03 8-Step BI Delivery', href: '#experience' }
    ],
    projects: [
      { name: '04 Two-Way Write-Back', href: '#projects' },
      { name: '04 Vendor Spend Tool (-12%)', href: '#projects' },
      { name: '04 SLA Monitoring & Alerts', href: '#projects' },
      { name: '04 Finance & Sales Suite', href: '#projects' },
      { name: '05 Certifications', href: '#certificates' }
    ],
    expertise: [
      { name: 'Power BI & Service Admin', href: '#pillars' },
      { name: 'DAX, Power Query (M) & SQL', href: '#experience' },
      { name: 'SAP HANA, Oracle, AWS & Azure', href: '#experience' },
      { name: 'Row-Level Security & Gateways', href: '#experience' },
      { name: 'Python & AI-Assisted Alerts', href: '#pillars' }
    ]
  };

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 64;
      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementTop - navHeight),
        behavior: 'smooth'
      });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <footer
      id="contact"
      className="pt-6 pb-12 sm:pt-8 sm:pb-16 scroll-mt-section relative bg-gradient-to-b from-slate-100/60 via-slate-100/90 to-slate-200/70 border-t border-slate-200/90 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">

        {/* 1. Differentiators */}
        <div className="space-y-4">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-teal-50 border border-teal-300 text-teal-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>KEY VALUE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 tracking-tight">
              Why Teams Work With Pranshu Yadav
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whyMePoints.map((point) => (
              <div
                key={point.number}
                className="p-5 sm:p-6 rounded-2xl glass-card border border-slate-200/90 hover:border-teal-400/80 space-y-3 shadow-xs hover:shadow-lg bg-white/95 transition-all duration-200 relative overflow-hidden group hover:-translate-y-0.5"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500/0 via-amber-500/80 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-black text-teal-700">{point.number}</span>
                  <span className="w-2 h-2 rounded-full bg-amber-400/70 group-hover:bg-amber-500 transition-colors" />
                </div>
                <h4 className="text-base font-display font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                  {point.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{point.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Printable Resume Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-teal-800 via-teal-700 to-blue-800 border border-teal-700 p-6 sm:p-8 text-white shadow-xl shadow-teal-950/10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-2 text-center md:text-left z-10">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-white/15 backdrop-blur-md text-amber-200 border border-white/20">
              PRINT-READY CV
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-white">
              Need a Printable Resume?
            </h3>
            <p className="text-xs sm:text-sm text-teal-100 max-w-xl leading-relaxed">
              Open Pranshu Yadav's formatted resume overlay with one-click print / Save as PDF, full career history, certifications, and education.
            </p>
          </div>

          <button
            onClick={onOpenResume}
            className="px-6 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-black bg-white text-teal-900 hover:bg-amber-50 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shrink-0 flex items-center gap-2 cursor-pointer z-10"
          >
            <FileText className="w-4 h-4 text-teal-700" />
            <span>VIEW RESUME</span>
            <ArrowRight className="w-4 h-4 text-teal-700" />
          </button>
        </div>

        {/* 3. Contact Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-50 border border-teal-300 text-teal-900">
                <span>06 / CONTACT &amp; CONSULTATION</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight">
                Let's Talk Data &amp; BI
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Reach out for Power BI development, service administration, analytics leadership roles, or reporting automation.
              </p>
            </div>

            {/* Email Card */}
            <div className="p-4 sm:p-5 rounded-2xl glass-card border border-slate-200/90 flex items-center justify-between gap-2 shadow-xs bg-white/95">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-700 to-blue-700 text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Email</div>
                  <div className="font-bold text-slate-900 text-xs sm:text-sm truncate select-all">{personalInfo.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/90 text-slate-700 border border-slate-200 text-xs flex items-center gap-1 font-mono font-bold transition-all cursor-pointer"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
                <a
                  href={`mailto:${personalInfo.email}?subject=Data%20Analytics%20%2F%20Power%20BI%20Inquiry`}
                  className="px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-mono font-bold transition-all flex items-center gap-1 shadow-xs"
                >
                  <span>Email</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-4 sm:p-5 rounded-2xl glass-card border border-slate-200/90 flex items-center justify-between gap-2 shadow-xs bg-white/95">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Phone</div>
                  <div className="font-bold text-slate-900 text-xs sm:text-sm truncate select-all">{personalInfo.phone}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={handleCopyPhone}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/90 text-slate-700 border border-slate-200 text-xs flex items-center gap-1 font-mono font-bold transition-all cursor-pointer"
                  title="Copy Phone"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
                <a
                  href={personalInfo.phoneHref}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-mono font-bold transition-all flex items-center gap-1 shadow-xs"
                >
                  <span>Call</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl glass-card border border-slate-200 flex items-center gap-3 bg-white/95 shadow-2xs">
                <MapPin className="w-5 h-5 text-teal-700 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-500 font-bold">LOCATION</div>
                  <div className="font-bold text-xs text-slate-900 truncate">{personalInfo.currentLocation}</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl glass-card border border-slate-200 flex items-center gap-3 bg-white/95 shadow-2xs">
                <Briefcase className="w-5 h-5 text-amber-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-500 font-bold">EXPERIENCE</div>
                  <div className="font-bold text-xs text-slate-900 truncate">5+ Years · 50+ Projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl glass-card border border-slate-200/90 p-6 sm:p-7 shadow-sm bg-white/95 space-y-4">
              <div>
                <h3 className="text-lg font-display font-bold text-slate-900">Send a Message</h3>
                <p className="text-xs text-slate-600 mt-0.5">Share your reporting challenge, BI project scope, or role details.</p>
              </div>

              {submitted ? (
                <div className="text-center py-8 space-y-3 bg-teal-50/50 rounded-xl border border-teal-200/80 p-6">
                  <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 border border-teal-300 flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-slate-900">Message Received!</h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    Thank you, <span className="font-bold text-slate-900">{formState.name}</span>. You can also reach Pranshu directly at{' '}
                    <a href={`mailto:${personalInfo.email}`} className="font-bold text-teal-700 underline">{personalInfo.email}</a> or{' '}
                    <a href={personalInfo.phoneHref} className="font-bold text-teal-700 underline">{personalInfo.phone}</a>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-xs font-mono font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg shadow-xs transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-slate-700 font-bold block">Select Topic:</label>
                    <div className="flex flex-wrap gap-1.5">
                      {inquiryTopics.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setFormState({ ...formState, subject: topic })}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all border cursor-pointer ${
                            formState.subject === topic
                              ? 'bg-teal-100/90 border-teal-400 text-teal-950 font-bold'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-700 font-semibold">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rohan Mehta"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 focus:outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-700 font-semibold">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-700 font-semibold">Details *</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Outline your dashboards, data sources, or requirements..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 focus:outline-none resize-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-xl font-mono text-xs font-bold text-white bg-gradient-to-r from-teal-700 to-blue-700 hover:from-teal-800 hover:to-blue-800 transition-all flex items-center justify-center gap-2 shadow-md shadow-teal-700/20 cursor-pointer active:scale-[0.99]"
                  >
                    <Send className="w-4 h-4" />
                    <span>SEND INQUIRY</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* 4. Sitemap */}
        <div className="pt-8 border-t border-slate-200/90 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
          <div className="space-y-2.5">
            <h5 className="font-mono text-[11px] font-black text-slate-900 uppercase tracking-wider">Overview</h5>
            <ul className="space-y-1.5 font-mono text-slate-600">
              {sitemapLinks.overview.map((item) => (
                <li key={item.name}>
                  <a href={item.href} onClick={(e) => handleSmoothScroll(e, item.href)} className="hover:text-teal-700 transition-colors block truncate">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h5 className="font-mono text-[11px] font-black text-slate-900 uppercase tracking-wider">Projects</h5>
            <ul className="space-y-1.5 font-mono text-slate-600">
              {sitemapLinks.projects.map((item) => (
                <li key={item.name}>
                  <a href={item.href} onClick={(e) => handleSmoothScroll(e, item.href)} className="hover:text-teal-700 transition-colors block truncate">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h5 className="font-mono text-[11px] font-black text-slate-900 uppercase tracking-wider">Expertise</h5>
            <ul className="space-y-1.5 font-mono text-slate-600">
              {sitemapLinks.expertise.map((item) => (
                <li key={item.name}>
                  <a href={item.href} onClick={(e) => handleSmoothScroll(e, item.href)} className="hover:text-teal-700 transition-colors block truncate">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h5 className="font-mono text-[11px] font-black text-slate-900 uppercase tracking-wider">Profile</h5>
            <div className="space-y-2 text-slate-600 font-mono text-[11px]">
              <p className="leading-relaxed">
                <span className="font-bold text-slate-900">{personalInfo.name}</span> — Senior Data Analyst &amp; Power BI Service Administrator.
              </p>
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-300 text-teal-900 font-bold hover:bg-teal-100 transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume (PDF)</span>
              </button>
            </div>
          </div>
        </div>

        {/* 5. Pipeline Strip & Copyright */}
        <div className="pt-6 border-t border-slate-200/90 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex flex-wrap items-center justify-center gap-1.5 font-bold text-[10px] sm:text-[11px]">
            <span className="text-slate-900">SOURCES</span>
            <span className="text-teal-600">→</span>
            <span>ETL / M</span>
            <span className="text-teal-600">→</span>
            <span>MODEL</span>
            <span className="text-teal-600">→</span>
            <span>POWER BI</span>
            <span className="text-teal-600">→</span>
            <span>RLS</span>
            <span className="text-teal-600">→</span>
            <span>AUTOMATION</span>
            <span className="text-teal-600">→</span>
            <span className="text-amber-700 font-black">DECISIONS</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px]">© {new Date().getFullYear()} PRANSHU YADAV • ALL RIGHTS RESERVED</span>
            <button
              onClick={scrollToTop}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-teal-500 text-slate-700 hover:text-teal-800 flex items-center gap-1 transition-all shadow-2xs cursor-pointer font-bold"
              title="Scroll to Top"
            >
              <ArrowUp className="w-3 h-3 text-teal-700" />
              <span>TOP</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
