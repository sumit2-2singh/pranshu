import React, { useState } from 'react';
import {
  analyticsVisuals,
  biDomainsAndModules,
  queryStudioData,
  rcaScenarios,
  deliveryLifecycle,
  careerTimeline,
  educationAndLanguages
} from '../data/portfolioData';
import {
  BarChart3,
  Database,
  SearchCode,
  Workflow,
  Briefcase,
  Terminal,
  Copy,
  Check,
  Play,
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Languages,
  Sparkles,
  Wrench
} from 'lucide-react';

function SkillsRadarChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 96;
  const levels = [25, 50, 75, 100];
  const n = data.length;

  const getPoint = (angleIdx, value) => {
    const angle = (Math.PI * 2 * angleIdx) / n - Math.PI / 2;
    const r = (value / 100) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const dataPoints = data.map((d, i) => getPoint(i, d.score));
  const polygonPath = dataPoints.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[290px] h-auto overflow-visible">
        {/* Concentric grid rings */}
        {levels.map((lvl) => {
          const pts = data.map((_, i) => getPoint(i, lvl).join(',')).join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill={lvl === 100 ? 'rgba(241, 245, 249, 0.7)' : 'none'}
              stroke="#cbd5e1"
              strokeWidth="0.9"
              strokeDasharray={lvl === 100 ? '' : '3 3'}
            />
          );
        })}

        {/* Axis spokes */}
        {data.map((d, i) => {
          const [x, y] = getPoint(i, 100);
          return <line key={d.skill} x1={cx} y1={cy} x2={x} y2={y} stroke="#cbd5e1" strokeWidth="0.8" />;
        })}

        {/* Data polygon */}
        <polygon
          points={polygonPath}
          fill="rgba(13, 148, 136, 0.22)"
          stroke="#0f766e"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Points & labels */}
        {data.map((d, i) => {
          const [px, py] = dataPoints[i];
          const [lx, ly] = getPoint(i, 126);
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={d.skill}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <circle
                cx={px}
                cy={py}
                r={isHovered ? 6 : 4.2}
                fill={isHovered ? '#d97706' : '#f59e0b'}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={lx}
                y={ly - 4}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={isHovered ? '#0f766e' : '#334155'}
                fontFamily="JetBrains Mono, monospace"
              >
                {d.skill}
              </text>
              <text
                x={lx}
                y={ly + 8}
                textAnchor="middle"
                fontSize="9"
                fontWeight="800"
                fill={isHovered ? '#d97706' : '#0f766e'}
                fontFamily="JetBrains Mono, monospace"
              >
                {d.score}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="text-[11px] font-mono text-slate-500 mt-1">
        {hoveredIdx !== null
          ? `${data[hoveredIdx].skill}: ${data[hoveredIdx].score}/100 proficiency`
          : 'Hover any vertex to inspect proficiency score'}
      </div>
    </div>
  );
}

function ProjectsLedDonut({ led, total, caption }) {
  const radius = 56;
  const stroke = 14;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(led / total, 1);
  const dashOffset = circumference * (1 - ratio);

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="url(#donutGrad)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
          <defs>
            <linearGradient id="donutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-display font-black text-slate-900 leading-none">{led}</span>
          <span className="text-[11px] font-mono font-bold text-teal-700 mt-1">of {total}+</span>
        </div>
      </div>
      <div className="text-xs font-mono text-slate-600 text-center mt-2">{caption}</div>
    </div>
  );
}

function ToolsGrowthChart({ data }) {
  const maxVal = Math.max(...data.map((d) => d.count));
  return (
    <div className="flex flex-col justify-end h-44 pt-4 px-2">
      <div className="flex items-end justify-around gap-4 flex-1 border-b border-slate-200 pb-2">
        {data.map((bar) => {
          const heightPct = Math.round((bar.count / maxVal) * 100);
          return (
            <div key={bar.year} className="flex flex-col items-center gap-1.5 flex-1 h-full justify-end group">
              <span className="text-xs font-mono font-black text-slate-900 group-hover:text-teal-700 transition-colors">
                {bar.count}
              </span>
              <div
                className="w-full max-w-[54px] rounded-t-xl transition-all duration-300 group-hover:opacity-90 shadow-sm"
                style={{
                  height: `${heightPct}%`,
                  background: bar.color
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-around gap-4 pt-2 text-center">
        {data.map((bar) => (
          <div key={bar.year} className="flex-1 min-w-0">
            <div className="text-[11px] font-mono font-bold text-slate-800">{bar.year}</div>
            <div className="text-[10px] font-mono text-slate-500 truncate">{bar.company}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ExperienceEcosystem() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedQueryIdx, setSelectedQueryIdx] = useState(0);
  const [isQueryRunning, setIsQueryRunning] = useState(false);
  const [queryOutputVisible, setQueryOutputVisible] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeRcaIdx, setActiveRcaIdx] = useState(0);
  const [selectedWorkflow, setSelectedWorkflow] = useState(deliveryLifecycle[0]);
  const [selectedCareerIdx, setSelectedCareerIdx] = useState(2);
  const [selectedModuleGroup, setSelectedModuleGroup] = useState('All');

  const activeQuery = queryStudioData.queries[selectedQueryIdx];
  const activeRca = rcaScenarios[activeRcaIdx];

  const moduleGroups = ['All', 'Finance', 'Commercial', 'Supply Chain', 'Operations'];
  const filteredModules =
    selectedModuleGroup === 'All'
      ? biDomainsAndModules.modules
      : biDomainsAndModules.modules.filter((m) => m.group === selectedModuleGroup);

  const handleRunQuery = () => {
    setIsQueryRunning(true);
    setTimeout(() => {
      setIsQueryRunning(false);
      setQueryOutputVisible(true);
    }, 350);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeQuery.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const tabs = [
    { id: 'overview', label: 'Analytics Overview', icon: BarChart3 },
    { id: 'studio', label: 'DAX & SQL Studio', icon: Database },
    { id: 'rca', label: 'Performance & Refresh RCA', icon: SearchCode },
    { id: 'lifecycle', label: '8-Step BI Delivery', icon: Workflow },
    { id: 'timeline', label: 'Career & Education', icon: Briefcase }
  ];

  return (
    <section id="experience" className="pt-4 pb-12 sm:pt-6 sm:pb-14 scroll-mt-section relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-teal-50 border border-teal-300 text-teal-900 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>03 / BI ANALYTICS DASHBOARD &amp; TECHNICAL DEPTH</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Interactive Analytics Profile &amp; Query Studio
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Explore skill proficiency charts, 18 tools &amp; platforms, illustrative DAX/SQL/M patterns, optimization walkthroughs, and career progression.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-10">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-mono font-bold transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-700 to-blue-700 text-white border-transparent font-extrabold shadow-md shadow-teal-700/20'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-teal-800 hover:border-slate-300 hover:bg-slate-50 shadow-xs'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Analytics Overview (Radar + Donut + Growth Bar + Tools + Domains/Modules) */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Skills Radar */}
              <div className="lg:col-span-5 rounded-2xl glass-card border border-slate-200 p-5 sm:p-6 bg-white/95 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-teal-700 uppercase tracking-widest">PROFICIENCY</span>
                    <h3 className="text-lg font-display font-bold text-slate-900">Skills Radar</h3>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">
                    8 CORE AXES
                  </span>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <SkillsRadarChart data={analyticsVisuals.skillsRadar} />
                </div>
              </div>

              {/* Right Column: Projects Led Donut + Growth Bar */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-2xl glass-card border border-slate-200 p-5 sm:p-6 bg-white/95 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-teal-700 uppercase tracking-widest">LEADERSHIP</span>
                    <h3 className="text-lg font-display font-bold text-slate-900">Projects Led</h3>
                  </div>
                  <ProjectsLedDonut
                    led={analyticsVisuals.projectsLed.led}
                    total={analyticsVisuals.projectsLed.total}
                    caption={analyticsVisuals.projectsLed.caption}
                  />
                </div>

                <div className="rounded-2xl glass-card border border-slate-200 p-5 sm:p-6 bg-white/95 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest">PROGRESSION</span>
                    <h3 className="text-lg font-display font-bold text-slate-900">Tools &amp; Platforms per Role</h3>
                  </div>
                  <ToolsGrowthChart data={analyticsVisuals.toolsGrowth} />
                </div>

                {/* Tools & Platforms Grid */}
                <div className="sm:col-span-2 rounded-2xl glass-card border border-slate-200 p-5 bg-white/95 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-teal-700" />
                      <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider">
                        Tools &amp; Platforms Stack
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-500">
                      {analyticsVisuals.toolsAndPlatforms.length} TECHNOLOGIES
                    </span>
                  </div>
                  <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-6 gap-2">
                    {analyticsVisuals.toolsAndPlatforms.map((tool) => (
                      <div
                        key={tool.name}
                        className="p-2 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-white hover:border-teal-400 transition-all text-center group"
                      >
                        <div className="w-2 h-2 rounded-full mx-auto mb-1" style={{ backgroundColor: tool.accent }} />
                        <div className="text-[11px] font-bold text-slate-800 group-hover:text-teal-800 truncate">{tool.name}</div>
                        <div className="text-[9px] font-mono text-slate-500 truncate">{tool.category}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Reporting Modules & Domains Explorer */}
            <div className="rounded-2xl glass-card border border-slate-200 p-5 sm:p-6 bg-white/95 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold text-teal-700 uppercase tracking-widest">
                    DOMAINS &amp; REPORTING COVERAGE
                  </span>
                  <h3 className="text-lg font-display font-bold text-slate-900">15 Reporting Modules Across 5 Enterprise Domains</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {moduleGroups.map((grp) => (
                    <button
                      key={grp}
                      onClick={() => setSelectedModuleGroup(grp)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all border cursor-pointer ${
                        selectedModuleGroup === grp
                          ? 'bg-slate-900 text-amber-300 border-slate-900'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {grp}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {filteredModules.map((mod) => (
                  <div key={mod.name} className="p-3 rounded-xl bg-slate-50/90 border border-slate-200 hover:border-teal-400 hover:bg-white transition-all">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">{mod.name}</span>
                      <span className="text-[9px] font-mono font-bold text-teal-700 uppercase">{mod.group}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{mod.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: DAX & SQL Live Studio */}
        {activeTab === 'studio' && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-teal-50 via-blue-50 to-amber-50/60 border border-teal-200 text-center shadow-xs">
              <div className="text-xs font-mono text-teal-800 uppercase tracking-widest mb-1.5 font-bold">
                ANALYTICS ENGINEERING APPROACH
              </div>
              <blockquote className="text-base sm:text-lg font-bold text-slate-900 max-w-4xl mx-auto italic">
                "{queryStudioData.signatureStatement}"
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {queryStudioData.queries.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => {
                    setSelectedQueryIdx(idx);
                    setQueryOutputVisible(true);
                  }}
                  className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                    selectedQueryIdx === idx
                      ? 'bg-slate-900 text-amber-300 border-slate-900 shadow-md'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs'
                  }`}
                >
                  <span>{q.name}</span>
                </button>
              ))}
            </div>

            {activeQuery && (
              <div className="rounded-2xl bg-white border border-slate-300 overflow-hidden shadow-xl font-mono text-xs text-slate-800">
                <div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-teal-700" />
                    <span className="text-slate-900 font-bold">{activeQuery.id}.{activeQuery.lang.toLowerCase()}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
                      {activeQuery.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRunQuery}
                      disabled={isQueryRunning}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold text-[11px] shadow-sm transition-all cursor-pointer"
                    >
                      <Play className={`w-3 h-3 ${isQueryRunning ? 'animate-spin' : ''}`} />
                      <span>{isQueryRunning ? 'Running...' : 'Preview Sample Output'}</span>
                    </button>

                    <button
                      onClick={handleCopyCode}
                      className="flex items-center gap-1 px-2.5 py-1 rounded bg-white text-slate-700 hover:text-slate-900 border border-slate-300 text-[11px] shadow-xs cursor-pointer"
                    >
                      {copiedCode ? <Check className="w-3 h-3 text-teal-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 overflow-x-auto text-slate-800 leading-relaxed bg-[#f8fafc] max-w-full text-[11px] sm:text-xs">
                  <pre><code>{activeQuery.code}</code></pre>
                </div>

                <div className="px-4 py-2.5 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 font-mono">
                  <div className="truncate">
                    <span className="text-slate-400 font-semibold">NOTE: </span>
                    <span className="text-slate-700 font-medium">{activeQuery.note}</span>
                  </div>
                  <div className="text-teal-700 font-bold shrink-0">
                    Illustrative · {activeQuery.runtime}
                  </div>
                </div>

                {queryOutputVisible && (
                  <div className="border-t border-slate-200 bg-white">
                    <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                      Illustrative Output Preview ({activeQuery.rows.length} sample rows):
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-[11px]">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/50">
                            {activeQuery.headers.map((h) => (
                              <th key={h} className="px-3.5 py-2 font-bold text-slate-600 whitespace-nowrap">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {activeQuery.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-3.5 py-2 text-slate-800 whitespace-nowrap">
                                  {cell === 'SLA_BREACH' || cell === 'NEGOTIATE' ? (
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-200">{cell}</span>
                                  ) : cell === 'DUE_SOON' || cell === 'CONSOLIDATE' ? (
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">{cell}</span>
                                  ) : cell === 'ABOVE_TARGET' || cell === 'ENABLED' || cell === 'ON_SCHEDULE' || cell === 'ON_TRACK' ? (
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">{cell}</span>
                                  ) : (
                                    cell
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Performance & Refresh RCA */}
        {activeTab === 'rca' && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {rcaScenarios.map((sc, sIdx) => (
                <button
                  key={sc.title}
                  onClick={() => setActiveRcaIdx(sIdx)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                    activeRcaIdx === sIdx
                      ? 'bg-gradient-to-r from-teal-700 to-blue-700 text-white border-transparent font-extrabold shadow-md shadow-teal-700/20'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs'
                  }`}
                >
                  <span>Case {sIdx + 1}: {sc.title}</span>
                </button>
              ))}
            </div>

            <div className="rounded-2xl glass-card border border-slate-200 p-6 sm:p-8 space-y-6 bg-white/95 shadow-md">
              <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-teal-700 uppercase tracking-widest font-bold">
                    BI ROOT CAUSE ANALYSIS (RCA)
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">{activeRca.title}</h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200 shrink-0">
                  Focus: {activeRca.module}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-mono font-bold text-rose-700 uppercase">01. Symptom</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{activeRca.userIssue}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-mono font-bold text-amber-700 uppercase">02. Analyzer / Admin Audit</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{activeRca.appTrace}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-mono font-bold text-blue-700 uppercase">03. Query / Source Check</div>
                  <p className="text-xs text-slate-700 leading-relaxed font-mono">{activeRca.sqlTrace}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-mono font-bold text-purple-700 uppercase">04. Model / Gateway State</div>
                  <p className="text-xs text-slate-700 leading-relaxed font-mono">{activeRca.dbState}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-mono font-bold text-indigo-700 uppercase">05. Root Cause</div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold">{activeRca.rootCause}</p>
                </div>
                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-300 space-y-2">
                  <div className="text-xs font-mono font-bold text-teal-900 uppercase flex items-center justify-between">
                    <span>06. Resolution</span>
                    <CheckCircle2 className="w-4 h-4 text-teal-700" />
                  </div>
                  <p className="text-xs text-teal-950 leading-relaxed font-semibold">{activeRca.resolution}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: 8-Step BI Delivery Lifecycle */}
        {activeTab === 'lifecycle' && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {deliveryLifecycle.map((wf) => (
                <button
                  key={wf.id}
                  onClick={() => setSelectedWorkflow(wf)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                    selectedWorkflow.id === wf.id
                      ? 'bg-gradient-to-r from-teal-700 to-blue-700 text-white border-transparent font-extrabold shadow-md shadow-teal-700/20'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs'
                  }`}
                >
                  {wf.title}
                </button>
              ))}
            </div>

            <div className="rounded-2xl glass-card border border-slate-200 p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 bg-white/95 shadow-md">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-xs font-mono text-teal-700 uppercase tracking-widest font-bold">
                  END-TO-END PROCESS
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                  {selectedWorkflow.title} — {selectedWorkflow.subtitle}
                </h3>
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedWorkflow.steps.map((step, idx) => (
                  <div
                    key={step.name}
                    className="p-4 rounded-xl bg-slate-50/90 border border-slate-200 space-y-2 hover:border-teal-400 hover:bg-white hover:shadow-md transition-all shadow-xs"
                  >
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-teal-700">
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900">0{idx + 1}</span>
                      {idx < selectedWorkflow.steps.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
                      )}
                    </div>
                    <div className="font-bold text-xs text-slate-900">{step.name}</div>
                    <div className="text-[11px] text-slate-600 leading-snug">{step.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Career Timeline, Education & Languages */}
        {activeTab === 'timeline' && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {careerTimeline.map((item, idx) => {
                const isSelected = selectedCareerIdx === idx;
                return (
                  <button
                    key={item.year + item.company}
                    onClick={() => setSelectedCareerIdx(idx)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-teal-50 border-teal-500 shadow-sm text-teal-950 font-bold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-mono text-sm font-bold ${isSelected ? 'text-teal-700' : 'text-slate-500'}`}>
                        {item.year}
                      </span>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-300 font-extrabold">
                        {item.badge}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 truncate">{item.company}</div>
                    <div className="text-[11px] text-slate-600 truncate">{item.role}</div>
                  </button>
                );
              })}
            </div>

            {careerTimeline[selectedCareerIdx] && (
              <div className="rounded-2xl glass-card border border-teal-200 p-6 sm:p-8 shadow-md bg-white/95 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-teal-700 text-white">
                    {careerTimeline[selectedCareerIdx].period}
                  </span>
                  <span className="text-xs font-mono text-slate-600 flex items-center gap-1 font-semibold">
                    <Building2 className="w-3.5 h-3.5 text-teal-700" />
                    {careerTimeline[selectedCareerIdx].company}
                  </span>
                </div>

                <h3 className="text-2xl font-display font-bold text-slate-900">
                  {careerTimeline[selectedCareerIdx].role}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {careerTimeline[selectedCareerIdx].description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-100">
                  {careerTimeline[selectedCareerIdx].highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2 text-xs font-mono text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div className="md:col-span-2 p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-teal-700 uppercase tracking-widest">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                {educationAndLanguages.education.map((edu) => (
                  <div key={edu.degree} className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-slate-900 text-base">{edu.degree}</h4>
                      <span className="text-xs font-mono text-amber-800 font-bold px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
                        {edu.period}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-700">{edu.institution}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{edu.detail}</p>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 uppercase tracking-widest">
                  <Languages className="w-4 h-4" />
                  <span>Languages</span>
                </div>
                <div className="space-y-2">
                  {educationAndLanguages.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-xs font-bold text-slate-900">{lang.name}</span>
                      <span className="text-[11px] font-mono font-bold text-teal-700">{lang.proficiency}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
