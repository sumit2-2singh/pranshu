import React, { useEffect, useRef, useState } from 'react';
import { personalInfo, snapshotStats } from '../data/portfolioData';
import { ArrowRight, FileText, Layers, Award, Zap, Gauge } from 'lucide-react';

export default function HeroSection({ onOpenResume }) {
  const canvasRef = useRef(null);
  const [activeNodeId, setActiveNodeId] = useState('PowerBI');

  const nodeDetails = {
    Sources: {
      label: "Enterprise Data Sources",
      desc: "SAP HANA, Oracle, SQL Server (SSMS), PostgreSQL, MySQL, AWS, Azure, SharePoint & REST/Web APIs.",
      color: "#0f766e"
    },
    ETL: {
      label: "ETL & Power Query (M)",
      desc: "Dataflows, cleansing, query-folding-safe transforms, incremental refresh & multi-source harmonization.",
      color: "#2563eb"
    },
    Model: {
      label: "Star-Schema Data Model",
      desc: "Tabular models, Snowflake/Star schemas, advanced DAX measures, T-SQL / PL/SQL & query tuning.",
      color: "#0284c7"
    },
    PowerBI: {
      label: "Power BI Dashboards & Write-Back",
      desc: "Custom financial statements (BS, P&L, Cash Flow), KPI visuals & two-way database write-back.",
      color: "#d97706"
    },
    Admin: {
      label: "RLS & Service Administration",
      desc: "Dynamic Row-Level Security, workspaces, deployment pipelines, gateways, refresh & capacity monitoring.",
      color: "#0d9488"
    },
    Automation: {
      label: "AI-Assisted Automation & Alerts",
      desc: "Python scripts, SQL procedures, daily emailed reports, trigger-based SLA alerts & 80% less manual effort.",
      color: "#7c3aed"
    },
    Decisions: {
      label: "Real-Time Business Decisions",
      desc: "Live visibility across Automobile, FMCG, Pharma, Manufacturing & Telecom driving measurable ROI.",
      color: "#059669"
    }
  };

  const [typewriterText, setTypewriterText] = useState('');
  const [titleIdx, setTitleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [counts, setCounts] = useState(snapshotStats.map(() => 0));

  const icons = [Layers, Award, Zap, Gauge];

  useEffect(() => {
    const titles = personalInfo.typewriterTitles;
    const currentFullText = titles[titleIdx % titles.length];
    let typingSpeed = isDeleting ? 40 : 75;

    if (!isDeleting && typewriterText === currentFullText) {
      typingSpeed = 2200;
    } else if (isDeleting && typewriterText === '') {
      setIsDeleting(false);
      setTitleIdx((prev) => prev + 1);
      typingSpeed = 400;
    }

    const timer = setTimeout(() => {
      setTypewriterText((prev) => {
        if (!isDeleting) {
          if (prev === currentFullText) {
            setIsDeleting(true);
            return prev;
          }
          return currentFullText.substring(0, prev.length + 1);
        }
        return currentFullText.substring(0, prev.length - 1);
      });
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typewriterText, isDeleting, titleIdx]);

  useEffect(() => {
    const duration = 1600;
    const steps = 40;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts(
        snapshotStats.map((s) => {
          const target = parseFloat(s.value);
          if (isNaN(target)) return s.value;
          return Math.min(Math.round(target * progress), target);
        })
      );
      if (step >= steps) clearInterval(timer);
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || 300);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 300;
    };
    window.addEventListener('resize', handleResize);

    const nodes = [
      { id: 'Sources', label: 'SOURCES', x: 0.16, y: 0.24, color: '#0f766e' },
      { id: 'ETL', label: 'ETL / M', x: 0.50, y: 0.19, color: '#2563eb' },
      { id: 'Model', label: 'DATA MODEL', x: 0.83, y: 0.28, color: '#0284c7' },
      { id: 'PowerBI', label: 'POWER BI', x: 0.36, y: 0.56, color: '#d97706' },
      { id: 'Admin', label: 'RLS / ADMIN', x: 0.68, y: 0.58, color: '#0d9488' },
      { id: 'Automation', label: 'ALERTS & AI', x: 0.22, y: 0.82, color: '#7c3aed' },
      { id: 'Decisions', label: 'DECISIONS', x: 0.78, y: 0.82, color: '#059669' }
    ];

    const connections = [
      ['Sources', 'ETL'],
      ['ETL', 'Model'],
      ['Sources', 'PowerBI'],
      ['Model', 'PowerBI'],
      ['Model', 'Admin'],
      ['PowerBI', 'Admin'],
      ['PowerBI', 'Automation'],
      ['Admin', 'Decisions'],
      ['Automation', 'Decisions'],
      ['PowerBI', 'Decisions']
    ];

    const pulses = connections.map(([fromId, toId]) => ({
      from: fromId,
      to: toId,
      progress: Math.random(),
      speed: 0.003 + Math.random() * 0.004
    }));

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      connections.forEach(([fromId, toId]) => {
        const fromNode = nodes.find((n) => n.id === fromId);
        const toNode = nodes.find((n) => n.id === toId);
        if (!fromNode || !toNode) return;

        const x1 = fromNode.x * width;
        const y1 = fromNode.y * height;
        const x2 = toNode.x * width;
        const y2 = toNode.y * height;

        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, fromNode.color + '44');
        grad.addColorStop(1, toNode.color + '44');

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      pulses.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;

        const fromNode = nodes.find((n) => n.id === p.from);
        const toNode = nodes.find((n) => n.id === p.to);
        if (!fromNode || !toNode) return;

        const px = fromNode.x * width + (toNode.x * width - fromNode.x * width) * p.progress;
        const py = fromNode.y * height + (toNode.y * height - fromNode.y * height) * p.progress;

        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = fromNode.color;
        ctx.shadowColor = fromNode.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      nodes.forEach((n) => {
        const nx = n.x * width;
        const ny = n.y * height;
        const dist = Math.hypot(mouseX - nx, mouseY - ny);
        const isHovered = dist < 45;

        ctx.beginPath();
        ctx.arc(nx, ny, isHovered ? 18 : 12, 0, Math.PI * 2);
        ctx.fillStyle = n.color + '1c';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, isHovered ? 8 : 6, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = isHovered ? 12 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = isHovered ? '#0f172a' : '#475569';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, nx, ny + 24);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="hero" className="relative pt-24 pb-6 sm:pb-8 lg:pt-28 overflow-hidden scroll-mt-section">

      {/* Subtle Ambient Analytics Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-teal-500/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[340px] h-[340px] bg-amber-400/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Main Hero Copy */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-100 text-teal-900 border border-teal-300 shadow-xs">
                01 / ANALYTICS PROFILE
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-900 text-white shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                POWER BI SERVICE ADMIN
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 border border-amber-300 text-amber-900 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                5+ Years Experience
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] sm:text-xs font-mono text-teal-700 tracking-widest uppercase font-extrabold">
                {personalInfo.brand}
              </div>
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-display font-black text-slate-900 tracking-tight leading-[1.1] break-words">
                {personalInfo.name.toUpperCase()}
              </h1>

              {/* Typewriter Line */}
              <div className="text-lg xs:text-xl sm:text-2xl font-display font-bold min-h-[44px] sm:min-h-[38px] flex flex-wrap items-baseline gap-1.5">
                <span className="text-slate-600 font-normal shrink-0">I am a </span>
                <span className="text-teal-700 font-extrabold border-b-2 border-amber-500 pb-0.5 inline-block">
                  {typewriterText}
                </span>
                <span className="w-0.5 h-5 sm:h-6 bg-amber-500 animate-pulse shrink-0 self-center" />
              </div>
            </div>

            <p className="text-lg sm:text-xl lg:text-2xl font-display font-bold text-slate-900 leading-snug">
              "{personalInfo.coreStatement}"
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
              {personalInfo.supportingParagraph}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3 sm:gap-4 pt-2 w-full xs:w-auto">
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-700 to-blue-700 hover:from-teal-800 hover:to-blue-800 rounded-xl transition-all shadow-md shadow-teal-700/20 group cursor-pointer"
              >
                <span>EXPLORE BI DASHBOARD</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 hover:border-teal-500 hover:text-teal-800 rounded-xl transition-all shadow-xs cursor-pointer"
              >
                <FileText className="w-4 h-4 text-teal-700" />
                <span>VIEW / PRINT RESUME</span>
              </button>
            </div>

          </div>

          {/* Right Hero BI Pipeline Visualization Card */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl glass-card border border-slate-200/90 p-3.5 sm:p-4 shadow-xl overflow-hidden bg-white/95">

              <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3 px-1 sm:px-2 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-500 ml-1 font-semibold truncate">
                    bi_analytics_pipeline.live
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold shrink-0 whitespace-nowrap">
                  DATA FLOW
                </span>
              </div>

              <div className="relative w-full h-[260px] xs:h-[280px] sm:h-[300px] rounded-xl bg-slate-50/90 overflow-hidden border border-slate-200/80 shadow-inner">
                <canvas ref={canvasRef} className="w-full h-full cursor-crosshair block" />
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5 justify-center">
                {Object.keys(nodeDetails).map((key) => {
                  const isActive = activeNodeId === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveNodeId(key)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-slate-900 text-amber-300 shadow-xs scale-105'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>

              {nodeDetails[activeNodeId] && (
                <div className="mt-2.5 p-2.5 rounded-xl bg-teal-50/80 border border-teal-200 text-xs transition-all animate-fadeIn">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900">{nodeDetails[activeNodeId].label}</span>
                    <span
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: nodeDetails[activeNodeId].color }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-mono">
                    {nodeDetails[activeNodeId].desc}
                  </p>
                </div>
              )}

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 sm:p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80">
                  <div className="text-slate-500 font-mono text-[10px] uppercase font-semibold">Current Company</div>
                  <div className="font-bold text-slate-900 truncate">{personalInfo.currentCompany}, Noida</div>
                </div>
                <div className="p-2 sm:p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80">
                  <div className="text-slate-500 font-mono text-[10px] uppercase font-semibold">Based In</div>
                  <div className="font-bold text-slate-900">{personalInfo.currentLocation}</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Executive KPI Proof Counter Bar */}
        <div className="rounded-2xl glass-card border border-slate-200/90 p-4 sm:p-6 shadow-xl bg-white/95">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {snapshotStats.map((stat, idx) => {
              const Icon = icons[idx % icons.length];
              const isAmber = idx === 0 || idx === 3;
              return (
                <div
                  key={stat.label}
                  className="p-3.5 sm:p-4 rounded-xl bg-slate-50/80 border border-slate-200/90 hover:border-teal-500/50 hover:bg-white hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-slate-900 tracking-tight group-hover:text-teal-700 transition-colors">
                      {counts[idx]}
                      {stat.suffix}
                    </span>
                    <div
                      className={`p-2 sm:p-2.5 rounded-xl text-white shadow-sm ${
                        isAmber
                          ? 'bg-gradient-to-br from-amber-500 to-amber-600 shadow-amber-500/20'
                          : 'bg-gradient-to-br from-teal-700 to-blue-700 shadow-teal-700/20'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-700 leading-tight">
                    {stat.label}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono text-teal-700 font-bold mt-1">
                    {stat.highlight}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
