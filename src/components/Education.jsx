import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const educationData = [
  {
    degree: 'Master of Science (M.Sc.) in Information Technology',
    institution: 'Jahangirnagar University',
    year: 'Passing Year: 2025',
    cgpa: '3.55',
    scale: '4.00',
    details: 'Advanced specialization in information networks, database validation systems, and advanced software design models.',
  },
  {
    degree: 'Bachelor of Science (B.Sc.) in Software Engineering',
    institution: 'Daffodil International University',
    year: 'Passing Year: 2023',
    cgpa: '3.76',
    scale: '4.00',
    details: 'Comprehensive grounding in Software Development Lifecycles (SDLC), Software Testing Lifecycles (STLC), database engines, and software architecture.',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-qa-navy-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-100 flex items-center justify-center gap-3">
            <span className="text-brand-cyan font-mono">&lt;</span>
            Education
            <span className="text-brand-cyan font-mono">/&gt;</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-cyan to-brand-emerald mx-auto mt-4 rounded-full" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationData.map((edu, index) => {
            // Calculate percentage of CGPA for the progress bar
            const percent = (parseFloat(edu.cgpa) / parseFloat(edu.scale)) * 100;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="p-6 rounded-2xl bg-qa-navy-900 border border-qa-navy-800 hover:border-brand-cyan/20 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top info */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan flex-shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    {/* Circle Loader for CGPA */}
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-slate-500 font-mono tracking-wider">CGPA</span>
                      <span className="text-lg font-bold font-display text-brand-cyan">
                        {edu.cgpa} <span className="text-xs text-slate-500">/ {edu.scale}</span>
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-slate-100 mb-2 leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="font-mono text-sm text-brand-emerald font-semibold mb-4">
                    {edu.institution}
                  </p>
                  
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {edu.details}
                  </p>
                </div>

                {/* Progress bar and year */}
                <div className="space-y-4 pt-4 border-t border-qa-navy-800">
                  {/* Progress Line */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono text-slate-500">
                      <span>Performance Index</span>
                      <span>{Math.round(percent)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-qa-navy-950 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-brand-cyan to-brand-emerald rounded-full"
                      />
                    </div>
                  </div>

                  {/* Date Flag */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>{edu.year}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
