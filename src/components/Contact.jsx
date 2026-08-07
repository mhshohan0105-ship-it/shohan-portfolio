import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, Hammer } from 'lucide-react';

const Linkedin = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    
    // Quick validation
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Mandatory inputs missing: Please populate Name, Email, and Message.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg('Fail Code: Invalid email format detected.');
      return;
    }

    setIsSubmitting(true);

    // Mock API Submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-qa-navy-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-100 flex items-center justify-center gap-3">
            <span className="text-brand-cyan font-mono">&lt;</span>
            Get In Touch
            <span className="text-brand-cyan font-mono">/&gt;</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-cyan to-brand-emerald mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Left Column: Brief Details card (5 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-qa-navy-900 border border-qa-navy-800 space-y-8">
              <h3 className="font-display font-bold text-xl text-slate-200">
                QA Contact Nodes
              </h3>
              
              <div className="space-y-6">
                {/* Email Info */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-slate-500 font-bold mb-0.5">SMTP Endpoint</h4>
                    <a href="mailto:medihasanshohan07@gmail.com" className="text-sm font-semibold text-slate-300 hover:text-brand-cyan transition-colors">
                      medihasanshohan07@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Info */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-slate-500 font-bold mb-0.5">Cell Gateway</h4>
                    <a href="tel:+8801786666393" className="text-sm font-semibold text-slate-300 hover:text-brand-cyan transition-colors">
                      +8801786666393
                    </a>
                  </div>
                </div>

                {/* LinkedIn Info */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan flex-shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-slate-500 font-bold mb-0.5">Professional Network</h4>
                    <a href="https://www.linkedin.com/in/mehedi-hasan-shohan-720102395" target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-300 hover:text-brand-cyan transition-colors">
                      Mehedi Hasan Shohan
                    </a>
                  </div>
                </div>

                {/* Location Info */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-slate-500 font-bold mb-0.5">Geographic Location</h4>
                    <p className="text-sm font-semibold text-slate-300">
                      Shyamoli, Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form box (7 columns) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-qa-navy-900 border border-qa-navy-800/80 rounded-2xl p-6 shadow-xl relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-qa-navy-800 pb-3 mb-4">
                    <h3 className="font-display font-medium text-slate-300 flex items-center gap-2 text-base">
                      <Hammer className="w-4 h-4 text-brand-cyan" />
                      Submit QA Defect / Message Report
                    </h3>
                    <span className="text-[10px] font-mono bg-qa-navy-950 px-2 py-0.5 rounded border border-qa-navy-800 text-slate-500">
                      STATUS: IDLE
                    </span>
                  </div>

                  {errorMsg && (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-3 rounded-lg bg-red-950/45 border border-red-500/20 text-xs font-mono text-red-400 flex items-center gap-2.5"
                    >
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-slate-500 block">reporterName *</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. John Doe"
                        className="w-full bg-qa-navy-950 border border-qa-navy-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-cyan/60 transition-colors"
                        required
                      />
                    </div>
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-slate-500 block">reporterEmail *</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. client@domain.com"
                        className="w-full bg-qa-navy-950 border border-qa-navy-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-cyan/60 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-mono text-slate-500 block">ticketSubject</label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Project Consultation / QA Collaboration"
                      className="w-full bg-qa-navy-950 border border-qa-navy-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-cyan/60 transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-slate-500 block">defectPayloadDescription *</label>
                    <textarea
                      name="message"
                      id="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Describe your requirements or ticket details..."
                      className="w-full bg-qa-navy-950 border border-qa-navy-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-cyan/60 transition-colors resize-none"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-emerald text-qa-navy-950 font-bold hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 rounded-full border-2 border-qa-navy-950 border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 stroke-[3px]" />
                        Submit QA Ticket
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-12 px-4 text-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-emerald/10 border-2 border-brand-emerald/30 flex items-center justify-center text-brand-emerald mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-2xl text-slate-100">
                      Ticket Logged Successfully!
                    </h3>
                    <p className="text-sm font-mono text-slate-400">
                      DEFECT_ID: QA-{Math.floor(100000 + Math.random() * 900000)} | STATUS: OPEN
                    </p>
                  </div>

                  <p className="max-w-md text-slate-500 text-sm mx-auto leading-relaxed">
                    Thank you! Your payload has been validated successfully and placed in the backlog. 
                    Mehedi will review your ticket and reply to your SMTP endpoint shortly.
                  </p>

                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 rounded-xl bg-qa-navy-950 hover:bg-qa-navy-800 border border-qa-navy-800 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer text-xs font-mono font-semibold"
                  >
                    &lt; Log Another Ticket &gt;
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
