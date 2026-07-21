import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckSquare, Layers } from 'lucide-react';

const experiences = [
  {
    role: 'Junior QA Engineer Level 1',
    company: 'alqa',
    period: 'Jul 2025 – Present',
    description: [
      'Collaborating directly with UK & USA software engineering teams across 3 high-impact project tracks.',
      'Performing platform workflow validation on Salesforce and Zuora Billing/Subscription integrations.',
      'Performing requirements analysis, creating RTM documents, and deploying test runs in TestRail and Google Sheets.',
      'Managing defect bug reports in Jira; certifying regression hotfixes and developer patches.',
      'Participating actively in Scrum ceremonies: Sprint Planning, Daily Stand-ups, and Retrospectives.',
      'Testing across multiple product domains: E-commerce, Mobile Apps, Insurance Systems, News Platforms, and Current Affairs Magazine websites.',
      'Analyzing network parameters with Charles and Fiddler, and collecting logs via RDP and SSH terminals.',
    ],
    tags: ['Salesforce', 'Zuora', 'TestRail', 'Charles', 'Fiddler', 'Jira', 'RDP/SSH', 'E-commerce', 'Mobile Apps'],
  },
  {
    role: 'Junior SQA Engineer',
    company: 'TechSpire Labs Inc.',
    period: 'Feb 2025 – Jun 2025',
    description: [
      'Participating in stakeholder synchronization, translating customer requirements, and supporting deployment handovers.',
      'Executing smoke, functional, non-functional, user interface, and system regression test suites.',
      'Validating quality benchmarks for 3 E-commerce platforms and 1 Android/iOS Mobile App.',
      'Tracking issues and validating bug fixes via ClickUp and Jira boards.',
    ],
    tags: ['E-commerce', 'Mobile QA', 'Jira', 'ClickUp', 'Regression Testing', 'Functional Testing'],
  },
  {
    role: 'SQA Intern',
    company: 'Giga Tech Limited',
    period: 'Nov 2024 – Jan 2025',
    description: [
      'Executing system End-to-End testing for the government database project FSMMS using SAP platform integrations.',
      'Drafting structured test scenarios and test cases mapped dynamically to user story metrics under the RTM.',
    ],
    tags: ['SAP', 'FSMMS Project', 'RTM Mappings', 'E2E Testing', 'Test Scenarios'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-qa-navy-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-100 flex items-center justify-center gap-3">
            <span className="text-brand-cyan font-mono">&lt;</span>
            Work Experience
            <span className="text-brand-cyan font-mono">/&gt;</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-cyan to-brand-emerald mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-0">
          {/* Vertical central bar */}
          <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-qa-navy-800" />
          {/* Mobile left vertical bar */}
          <div className="sm:hidden absolute left-3 top-0 bottom-0 w-0.5 bg-qa-navy-800" />

          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className={`relative mb-16 flex flex-col ${
                  isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                } items-start justify-between`}
              >
                {/* Timeline center bubble */}
                <div className="absolute left-[-22px] sm:left-1/2 sm:-translate-x-1/2 top-1.5 w-11 h-11 rounded-xl bg-qa-navy-900 border-2 border-brand-cyan p-1.5 flex items-center justify-center shadow-lg shadow-brand-cyan/20 z-10">
                  <Briefcase className="w-5 h-5 text-brand-cyan" />
                </div>

                {/* Timeline Content Block */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className={`w-full sm:w-[45%] bg-qa-navy-900 border border-qa-navy-800/80 hover:border-brand-cyan/20 rounded-2xl p-6 shadow-xl relative transition-all duration-300`}
                >
                  {/* Period tag */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-qa-navy-800 text-brand-cyan mb-4">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </div>

                  <h3 className="font-display font-bold text-xl text-slate-100 mb-0.5">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-sm text-brand-emerald font-semibold mb-4">
                    @{exp.company}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {exp.description.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                        <CheckSquare className="w-4 h-4 text-brand-emerald mt-0.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-qa-navy-800/65">
                    {exp.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-qa-navy-950 border border-qa-navy-800 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
                
                {/* Visual empty spacer for layout symmetry */}
                <div className="hidden sm:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
