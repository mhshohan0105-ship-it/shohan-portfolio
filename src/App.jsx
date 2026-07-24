import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import References from './components/References';
import Contact from './components/Contact';
import { ArrowUp, Heart, Terminal } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // Default to dark mode
  });

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 text-slate-800 dark:bg-qa-navy-950 dark:text-slate-300 transition-colors duration-300 min-h-screen relative flex flex-col justify-between">
      <div>
        {/* Navigation bar */}
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

        {/* Portfolio Content Blocks */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <References />
          <Contact />
        </main>
      </div>

      {/* Modern Technical Footer */}
      <footer className="bg-slate-100 dark:bg-qa-navy-950 border-t border-slate-200 dark:border-qa-navy-800/80 py-8 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Left section */}
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-brand-cyan" />
              <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
                // MD MEHEDI HASAN SHOHAN &bull; QA Quality System
              </span>
            </div>

            {/* Middle Section */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-500">
              <span>Made with</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              <span>using React & Tailwind CSS</span>
            </div>

            {/* Right section */}
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              &copy; {new Date().getFullYear()} Mehedi Hasan Shohan. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top Action Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-emerald text-qa-navy-950 hover:scale-110 active:scale-95 shadow-lg shadow-brand-cyan/20 z-50 cursor-pointer transition-all duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 stroke-[3px]" />
        </button>
      )}
    </div>
  );
}
