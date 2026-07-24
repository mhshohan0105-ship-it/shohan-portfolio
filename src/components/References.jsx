import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Copy, Check, Users } from 'lucide-react';

const references = [
  {
    name: 'Ms. Nusrat Jahan',
    designation: 'Department Head & Assistant Professor',
    department: 'Department of IT and Management',
    institution: 'Daffodil International University',
    email: 'headitm@daffodilvarsity.edu.bd',
    phone: '+88 01847334996',
  },
  {
    name: 'Ms. Fatama Binta Rafiq',
    designation: 'Lecturer (Senior Scale)',
    department: 'Department of Software Engineering',
    institution: 'Daffodil International University',
    email: 'fatama.swe@diu.edu.bd',
    phone: '+88 01516187007',
  },
];

export default function References() {
  const [copiedText, setCopiedText] = useState(null);

  const copyToClipboard = (text, type, index) => {
    navigator.clipboard.writeText(text);
    const key = `${type}-${index}`;
    setCopiedText(key);
    setTimeout(() => {
      setCopiedText(null);
    }, 2000);
  };

  return (
    <section id="references" className="py-24 bg-qa-navy-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-100 flex items-center justify-center gap-3">
            <span className="text-brand-cyan font-mono">&lt;</span>
            References
            <span className="text-brand-cyan font-mono">/&gt;</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-cyan to-brand-emerald mx-auto mt-4 rounded-full" />
        </div>

        {/* References Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {references.map((ref, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-6 rounded-2xl bg-qa-navy-900 border border-qa-navy-800 hover:border-brand-emerald/20 hover:shadow-xl transition-all duration-300 relative"
            >
              {/* Header Title with Avatar Graphic Icon */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald uppercase font-display font-bold text-lg">
                  {ref.name.split(' ').slice(-2).map(n => n[0]).join('') || 'REF'}
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-100">{ref.name}</h3>
                  <p className="text-xs text-brand-cyan font-mono">{ref.designation}</p>
                </div>
              </div>

              {/* Institution details */}
              <div className="space-y-1 mb-6 text-sm text-slate-400">
                <p className="font-semibold text-slate-300">{ref.department}</p>
                <p>{ref.institution}</p>
              </div>

              {/* Contact Information block */}
              <div className="space-y-3 pt-5 border-t border-qa-navy-800">
                {/* Email row */}
                <div className="flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-2.5 truncate text-slate-400">
                    <Mail className="w-4 h-4 text-brand-emerald flex-shrink-0" />
                    <a href={`mailto:${ref.email}`} className="hover:text-brand-cyan transition-colors truncate">
                      {ref.email}
                    </a>
                  </div>
                  <button
                    onClick={() => copyToClipboard(ref.email, 'email', idx)}
                    className="p-1.5 rounded bg-qa-navy-950 hover:bg-qa-navy-800 border border-qa-navy-800 text-slate-500 hover:text-slate-200 transition-colors relative group cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedText === `email-${idx}` ? (
                      <Check className="w-3.5 h-3.5 text-brand-emerald animate-pulse" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {/* Tooltip */}
                    <AnimatePresence>
                      {copiedText === `email-${idx}` && (
                        <motion.span
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute -top-8 right-0 text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-emerald text-qa-navy-950 font-bold whitespace-nowrap shadow-md shadow-brand-emerald/10 z-10"
                        >
                          Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Phone row */}
                <div className="flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-2.5 text-slate-400">
                    <Phone className="w-4 h-4 text-brand-emerald flex-shrink-0" />
                    <a href={`tel:${ref.phone.replace(/\s+/g, '')}`} className="hover:text-brand-cyan transition-colors">
                      {ref.phone}
                    </a>
                  </div>
                  <button
                    onClick={() => copyToClipboard(ref.phone, 'phone', idx)}
                    className="p-1.5 rounded bg-qa-navy-950 hover:bg-qa-navy-800 border border-qa-navy-800 text-slate-500 hover:text-slate-200 transition-colors relative group cursor-pointer"
                    title="Copy Phone Number"
                  >
                    {copiedText === `phone-${idx}` ? (
                      <Check className="w-3.5 h-3.5 text-brand-emerald animate-pulse" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {/* Tooltip */}
                    <AnimatePresence>
                      {copiedText === `phone-${idx}` && (
                        <motion.span
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute -top-8 right-0 text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-emerald text-qa-navy-950 font-bold whitespace-nowrap shadow-md shadow-brand-emerald/10 z-10"
                        >
                          Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
