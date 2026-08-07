import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, Phone, Globe, Cloud, CreditCard, Users, Download, Layers, ShieldCheck } from 'lucide-react';
import profileImg from '../assets/me.png';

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

const roles = [
  'Professional SQA Engineer with almost 2 years experience.',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const activeRole = roles[roleIndex];
    if (!activeRole) return;
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(activeRole.substring(0, displayText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayText(activeRole.substring(0, displayText.length + 1));
      }, 100);
    }

    if (!isDeleting && displayText === activeRole) {
      if (roles.length > 1) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-qa-navy-950"
    >
      {/* Visual Tech Background Grids */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70" />
      
      {/* Decorative Neon Blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-emerald/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left order-2 lg:order-1"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
              Available for New Opportunities
            </span>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-slate-100 dark:text-slate-100 tracking-tight leading-none mb-4">
              Hi, I'm{' '}
              <span className="block mt-2 bg-gradient-to-r from-brand-cyan via-brand-emerald to-brand-cyan-light bg-[size:200%] animate-pulse bg-clip-text text-transparent">
                MD MEHEDI HASAN SHOHAN
              </span>
            </h1>

            {/* Typing Container */}
            <div className="h-10 mb-6 flex items-center justify-center lg:justify-start">
              <p className="font-mono text-lg sm:text-xl text-brand-cyan font-medium">
                &gt; {displayText}
                <span className="inline-block w-1.5 h-5 bg-brand-emerald ml-1 animate-ping" />
              </p>
            </div>

            <p className="max-w-xl text-slate-400 dark:text-slate-400 text-base sm:text-lg mb-8 leading-relaxed">
              Quality-focused SQA Engineer with experience driving test coverage for global UK & USA teams.
              Expertise in E-Commerce platforms, API testing, Salesforce testing, and Zuora billing configurations.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="/resume.pdf"
                download="Mehedi_Hasan_Shohan_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-emerald text-qa-navy-950 font-bold hover:scale-[1.03] transition-all duration-200 shadow-lg shadow-brand-cyan/20 cursor-pointer text-sm"
              >
                <Download className="w-4 h-4 stroke-[3px]" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-qa-navy-900 hover:bg-qa-navy-855 border border-qa-navy-800 text-slate-200 font-semibold hover:border-brand-cyan/30 transition-all duration-200 cursor-pointer text-sm"
              >
                Let's Talk
              </a>
            </div>

            {/* Direct Quick Contact */}
            <div className="flex items-center justify-center lg:justify-start gap-6 text-slate-400">
              <a
                href="mailto:medihasanshohan07@gmail.com"
                className="hover:text-brand-cyan transition-colors"
                title="Email Me"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mehedi-hasan-shohan-720102395"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-cyan transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="tel:+8801786666393"
                className="hover:text-brand-cyan transition-colors"
                title="Call Me"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Avatar Portrait container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0 order-1 lg:order-2"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Outer Decorative Hex/Circle Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-brand-cyan via-transparent to-brand-emerald opacity-20 blur-xl animate-pulse" />
              <div className="absolute inset-[-8px] rounded-3xl bg-gradient-to-tr from-brand-cyan to-brand-emerald opacity-20 animate-spin [animation-duration:15s]" />

              <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-brand-cyan/30 bg-qa-navy-900 p-2 flex items-center justify-center shadow-2xl relative">
                {profileImg ? (
                  <img
                    src={profileImg}
                    alt="MD MEHEDI HASAN SHOHAN"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-qa-navy-800 to-qa-navy-900 flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-brand-cyan font-display">MS</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlight Badges Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {/* Badge 1: Collaboration */}
          <div className="p-4 rounded-xl bg-qa-navy-900/60 backdrop-blur-sm border border-qa-navy-800/80 hover:border-brand-cyan/40 transition-all duration-300 flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:scale-105 transition-transform">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Global Collab</p>
              <h3 className="text-xs sm:text-sm font-semibold text-slate-200">International Collaboration</h3>
            </div>
          </div>

          {/* Badge 2: End-to-End Tester */}
          <div className="p-4 rounded-xl bg-qa-navy-900/60 backdrop-blur-sm border border-qa-navy-800/80 hover:border-brand-cyan/40 transition-all duration-300 flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Capability</p>
              <h3 className="text-xs sm:text-sm font-semibold text-slate-200">End to End Tester</h3>
            </div>
          </div>

          {/* Badge 3: Quality Philosophy */}
          <div className="p-4 rounded-xl bg-qa-navy-900/60 backdrop-blur-sm border border-qa-navy-800/80 hover:border-brand-emerald/40 transition-all duration-300 flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-lg bg-brand-emerald/10 flex items-center justify-center text-brand-emerald group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[var(--color-slate-500)] font-bold">Philosophy</p>
              <h3 className="text-xs sm:text-sm font-semibold text-slate-200">Focused on Quality (Not Just Bugs)</h3>
            </div>
          </div>

          {/* Badge 4: Platforms */}
          <div className="p-4 rounded-xl bg-qa-navy-900/60 backdrop-blur-sm border border-qa-navy-800/80 hover:border-brand-emerald/40 transition-all duration-300 flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-lg bg-brand-emerald/10 flex items-center justify-center text-brand-emerald group-hover:scale-105 transition-transform">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Ecosystems</p>
              <h3 className="text-xs sm:text-sm font-semibold text-slate-200">Salesforce & Zuora QA</h3>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-xs font-mono tracking-wider text-slate-400">Scroll Down</span>
        <ArrowDown className="w-4 h-4 text-brand-cyan animate-bounce" />
      </div>
    </section>
  );
}
