import React from 'react';
import { motion } from 'framer-motion';
import { Globe, RefreshCw, Zap, Landmark, Award } from 'lucide-react';

const highlights = [
  {
    icon: <Globe className="w-6 h-6 text-brand-cyan" />,
    title: 'International Collaboration',
    description:
      'Actively working with international software development teams based in the UK and USA across 6 different high-impact projects.',
  },
  {
    icon: <Landmark className="w-6 h-6 text-brand-cyan" />,
    title: 'Platform Expertise',
    description:
      'Hands-on experience with enterprise platforms including Salesforce and Zuora (Billing/Subscription management).',
  },
  {
    icon: <RefreshCw className="w-6 h-6 text-brand-emerald" />,
    title: 'Agile Involvement',
    description:
      'Participating in Sprint Planning, daily stand-ups, backlog grooming, and Retrospective meetings to drive continuous process delivery.',
  },
];

const metrics = [
  { value: '6+', label: 'Global Projects' },
  { value: 'UK & USA', label: 'Collaboration Hubs' },
  { value: 'Enterprise', label: 'Salesforce & Zuora' },
  { value: 'SDLC', label: 'Agile Practitioner' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-qa-navy-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-100 dark:text-slate-100 flex items-center justify-center gap-3">
            <span className="text-brand-cyan font-mono">&lt;</span>
            About Me & Global Impact
            <span className="text-brand-cyan font-mono">/&gt;</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-cyan to-brand-emerald mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Text Box (7 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="font-display font-semibold text-2xl text-slate-200">
              Ensuring Top-Tier Quality From A{' '}
              <span className="bg-gradient-to-r from-brand-cyan to-brand-emerald bg-clip-text text-transparent">
                User Perspective
              </span>
            </h3>
            
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
              "Quality-focused and Motivated QA Engineer with global experience collaborating with UK and USA software teams across 6+ major projects. Experienced in domain testing using Salesforce and Zuora, and active participant in Agile methodologies including Sprint Planning and Retrospectives. Dedicated to ensuring top-tier product quality from a user perspective through structured testing and continuous improvement."
            </p>

            {/* Metrics grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-qa-navy-900 border border-qa-navy-800 text-center hover:border-brand-cyan/20 transition-all duration-300"
                >
                  <div className="font-display font-bold text-lg sm:text-xl text-brand-cyan mb-1">
                    {metric.value}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Highlights Cards (5 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-qa-navy-900/60 border border-qa-navy-800/80 hover:border-brand-cyan/35 transition-all duration-305 flex gap-4 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-qa-navy-800 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-slate-200 mb-1.5 group-hover:text-brand-cyan transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
