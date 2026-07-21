import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, CheckCircle2, ChevronRight, ShieldAlert } from 'lucide-react';

const categories = [
  { id: 'platforms', name: 'Platforms & Tools' },
  { id: 'methodologies', name: 'Testing Methodologies' },
  { id: 'languages', name: 'Languages & Databases' },
  { id: 'agile', name: 'Agile & Documentation' },
];

const skillData = {
  platforms: [
    { name: 'Salesforce', level: 'Advanced', desc: 'Enterprise integration & CRM testing' },
    { name: 'Zuora', level: 'Advanced', desc: 'Billing, invoicing, & subscription billing assurance' },
    { name: 'Postman', level: 'Advanced', desc: 'Comprehensive REST API automated/manual testing' },
    { name: 'Charles Proxy', level: 'Intermediate', desc: 'Web debugging & network traffic analysis/throttling' },
    { name: 'Fiddler', level: 'Intermediate', desc: 'HTTP debug interception & request manipulation' },
    { name: 'DevTools', level: 'Advanced', desc: 'Chrome console, DOM inspection, networking analysis' },
    { name: 'BrowserStack', level: 'Intermediate', desc: 'Cross-browser & mobile compatibility verification' },
    { name: 'Jira', level: 'Advanced', desc: 'Scrum agile board & QA bug tracking lifecycle' },
    { name: 'Testmo', level: 'Advanced', desc: 'Test suite deployment, case organization & reporting' },
    { name: 'TestRail', level: 'Advanced', desc: 'Execution plans, test scenarios mapping & reporting' },
    { name: 'ClickUp', level: 'Intermediate', desc: 'Task allocation & bug verification management' },
    { name: 'Phoenix Code', level: 'Advanced', desc: 'Quality reports generation' },
    { name: 'SAP', level: 'Intermediate', desc: 'Government project FSMMS system workflows QA' },
    { name: 'VirtualBox', level: 'Intermediate', desc: 'Cross-environment setup & VM network simulation' },
  ],
  methodologies: [
    { name: 'Functional Testing', level: 'Expert', desc: 'Validating software inputs against output criteria' },
    { name: 'Regression Testing', level: 'Expert', desc: 'Ensuring legacy features remain fully operational' },
    { name: 'Smoke Testing', level: 'Expert', desc: 'Critical path health checks post-deployment' },
    { name: 'UAT Support', level: 'Advanced', desc: 'Supporting users during final client acceptance testing' },
    { name: 'System Testing', level: 'Advanced', desc: 'Verifying end-to-end multi-tier platform workflows' },
    { name: 'Non-Functional (NFT)', level: 'Intermediate', desc: 'Compatibility & resilience validation' },
    { name: 'Compatibility Testing', level: 'Advanced', desc: 'Cross-OS, cross-browser, & responsive layout audits' },
    { name: 'SDLC & STLC', level: 'Expert', desc: 'Rigorous engineering standards throughout lifecycles' },
    { name: 'Network Interception', level: 'Advanced', desc: 'Mocking requests, inspecting headers, proxy checks' },
    { name: 'Remote Access (SSH/RDP)', level: 'Intermediate', desc: 'Server logs collection and virtual box debugging' },
  ],
  languages: [
    { name: 'JavaScript', level: 'Advanced', desc: 'API scripting, QA logic' },
    { name: 'Python', level: 'Intermediate', desc: 'QA scripts, automated checklists' },
    { name: 'HTML & CSS', level: 'Advanced', desc: 'DOM mapping, UI bug triage' },
    { name: 'C Language', level: 'Academic', desc: 'Algorithmic fundamentals' },
    { name: 'MySQL', level: 'Advanced', desc: 'Structured database statements & schemas validation' },
    { name: 'NoSQL Queries', level: 'Intermediate', desc: 'Database validation in non-relational indexes' },
  ],
  agile: [
    { name: 'Sprint Planning', level: 'Expert', desc: 'Estimating task scopes, QA timelines & edge cases' },
    { name: 'Retrospective Meetings', level: 'Advanced', desc: 'Continuous deployment retros for quality sprints' },
    { name: 'Backlog Refinement', level: 'Advanced', desc: 'Grooming tickets & outlining explicit acceptance criteria' },
    { name: 'Test Cases & Scenarios', level: 'Expert', desc: 'Drafting structured execution scenarios' },
    { name: 'RTM (Requirements Traceability)', level: 'Expert', desc: 'Mapping user stories to test coverages' },
    { name: 'Defect and Quality Reports', level: 'Advanced', desc: 'Comprehensive metric-driven status updates' },
  ],
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('platforms');

  return (
    <section id="skills" className="py-24 bg-qa-navy-950 relative">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-brand-cyan/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-100 flex items-center justify-center gap-3">
            <span className="text-brand-cyan font-mono">&lt;</span>
            Skills & Toolkit
            <span className="text-brand-cyan font-mono">/&gt;</span>
          </h2>
          <p className="text-slate-450 text-sm mt-3 font-mono">
            Structured categorization of platforms, testing frameworks, and languages
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-cyan to-brand-emerald mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Buttons Container */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 bg-qa-navy-900/60 p-2 rounded-2xl border border-qa-navy-800/80 max-w-4xl mx-auto">
          {categories.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 rounded-xl font-display font-medium text-sm transition-all duration-300 relative cursor-pointer ${
                  isSelected
                    ? 'text-qa-navy-950 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-gradient-to-r from-brand-cyan to-brand-emerald rounded-xl -z-0"
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  />
                )}
                <span className="relative z-10">{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="relative min-h-[380px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {skillData[activeTab].map((skill, index) => {
                const getLabelColor = (level) => {
                  switch (level) {
                    case 'Expert':
                      return 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20';
                    case 'Advanced':
                      return 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/20';
                    default:
                      return 'bg-slate-500/10 text-slate-450 border-slate-500/20';
                  }
                };

                return (
                  <div
                    key={index}
                    className="p-5 rounded-xl bg-qa-navy-900 border border-qa-navy-800 hover:border-brand-cyan/30 hover:shadow-lg hover:shadow-brand-cyan/5 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Title & Badge */}
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <h4 className="font-display font-semibold text-slate-200 group-hover:text-brand-cyan transition-colors">
                          {skill.name}
                        </h4>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border ${getLabelColor(skill.level)}`}>
                          {skill.level}
                        </span>
                      </div>
                      
                      {/* Description */}
                      <p className="text-sm text-slate-450 leading-relaxed mb-4">
                        {skill.desc}
                      </p>
                    </div>

                    {/* Skill footer line marker */}
                    <div className="flex items-center gap-1.5 text-xs font-mono text-brand-cyan opacity-40 group-hover:opacity-100 transition-opacity">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald" />
                      <span>Verified QA Skill</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
