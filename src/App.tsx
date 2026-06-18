/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  Shield, 
  Phone, 
  ArrowRight, 
  Menu, 
  X, 
  MapPin, 
  Mail, 
  HeartHandshake
} from 'lucide-react';

import { Enquiry } from './types';
import { GRADES_LIST } from './data';

// Import our newly compiled page components
import Home from './pages/Home';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Academics from './pages/Academics';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

const SEED_ENQUIRIES: Enquiry[] = [
  {
    id: 'seed-1',
    parentName: 'Dr. Anit Malhotra',
    studentName: 'Rohan Malhotra',
    email: 'anit.malhotra@yahoo.com',
    phone: '9811054321',
    grade: 'Class IX - X (Secondary)',
    academicYear: '2026-27',
    message: 'Seeking transfer from ICSE stream. What are the sports trials schedules and the language combinations for CBSE boards?',
    status: 'new',
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
    adminNotes: 'Spoke briefly. Invited student Rohan for Chemistry lab and turf review files on Friday.'
  },
  {
    id: 'seed-2',
    parentName: 'Mrs. Shruti Bhasin',
    studentName: 'Aanya Bhasin',
    email: 'shruti.bhasin@outlook.com',
    phone: '9812234567',
    grade: 'Kindergarten (KG)',
    academicYear: '2026-27',
    message: 'Would like to know the exact pickup time near Pitampura Sector-3. Currently she goes to a local play-school.',
    status: 'reviewed',
    timestamp: new Date(Date.now() - 3600000 * 36).toISOString(),
    adminNotes: 'Confirmed Route A has a dedicated female conductor stationed. Provided Bus-3 coordinate log.'
  },
  {
    id: 'seed-3',
    parentName: 'Gp Capt Devendra Singh',
    studentName: 'Kabir Singh',
    email: 'devendra.singh@iaf.gov.in',
    phone: '9012356789',
    grade: 'Class XI - XII (Senior Secondary - Science)',
    academicYear: '2026-27',
    message: 'Looking for a CBSE-affiliated school for intermediate science streams due to defense transfer posting. Basketball team player candidate.',
    status: 'contacted',
    timestamp: new Date(Date.now() - 3600000 * 68).toISOString(),
    adminNotes: 'Priority quota review passed. Kabir invited for physical assessment and sports scholarship meeting.'
  }
];

// Helper hook to manage Hash Route
function useHashRoute(defaultRoute: string = 'home') {
  const [route, setRoute] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || defaultRoute;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const cleanHash = hash || defaultRoute;
      setRoute(cleanHash);
      
      // Smoothly scroll back to top of page on navigation
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [defaultRoute]);

  const navigate = (to: string) => {
    window.location.hash = to;
  };

  return { route, navigate };
}

export default function App() {
  const { route, navigate } = useHashRoute('home');
  const [selectedGrade, setSelectedGrade] = useState<string>(GRADES_LIST[0]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Enquiries system
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    const cached = localStorage.getItem('chauhans_enquiries');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        return SEED_ENQUIRIES;
      }
    }
    return SEED_ENQUIRIES;
  });

  // Persist enquiries across tabs and refreshes
  useEffect(() => {
    localStorage.setItem('chauhans_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  // Handle addition of new parent's enquiry
  const handleAddNewEnquiry = (newEnquiry: Enquiry) => {
    setEnquiries(prev => [newEnquiry, ...prev]);
    // Optionally alert or scroll
  };

  // Manage enquiries modified in administrative console
  const handleUpdateEnquiriesFromConsole = (updatedList: Enquiry[]) => {
    if (updatedList.length === 0) {
      setEnquiries(SEED_ENQUIRIES); // fallback to seeds if cleared
    } else {
      setEnquiries(updatedList);
    }
  };

  // Switch class target inside estimator and transition hash
  const handleApplyForGrade = (grade: string) => {
    setSelectedGrade(grade);
    window.location.hash = 'contact';
  };

  // Helper helper indicator highlight
  const isLinkActive = (hash: string) => {
    if (hash === 'home' && (route === 'home' || route === '')) return true;
    return route === hash;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800 antialiased selection:bg-[#ffb703] selection:text-[#0f2027]">
      
      {/* Top Alert Banner */}
      <div className="bg-[#ffb703] text-[#0f2027] px-4 py-2 font-display text-[11px] sm:text-xs font-bold text-center flex flex-wrap justify-center items-center gap-2 relative z-20 shadow-sm leading-tight transition-all">
        <span className="bg-[#0f2027] text-[#ffb703] px-2 py-0.5 rounded text-[9px] uppercase font-bold animate-pulse tracking-wide">
          Alert 2026
        </span>
        <span>Admissions Session 2026-27 Registrations closing soon. Verify seat availability with our counselor.</span>
        <a href="#admissions" className="underline hover:text-slate-900 ml-1 inline-flex items-center gap-1">
          Estimate Fees &amp; Eligibility <ArrowRight size={11} />
        </a>
      </div>

      {/* Main Sticky Header */}
      <header className="bg-gradient-to-r from-[#0f2027] via-[#142930] to-[#203a43] text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="bg-gradient-to-br from-[#ffb703] to-[#ffb703]/80 w-11 h-11 rounded-lg flex items-center justify-center font-display font-extrabold text-[#0f2027] shadow-md group-hover:scale-105 transition-all">
              <School size={22} className="text-[#0f2027]" />
            </div>
            <div>
              <span className="font-display font-black text-xl tracking-tight leading-none block">
                THE <span className="text-[#ffb703]">CHAUHANS</span>
              </span>
              <span className="text-[10px] text-slate-300 font-mono font-medium uppercase tracking-widest block mt-1">
                School of Excellence, Delhi
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Responsive) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-bold uppercase tracking-wider">
            <a 
              href="#home" 
              className={`pb-1 transition-colors relative ${
                isLinkActive('home') ? 'text-[#ffb703]' : 'text-slate-300 hover:text-[#ffb703]'
              }`}
            >
              Home
              {isLinkActive('home') && (
                <motion.div layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ffb703] rounded-full" />
              )}
            </a>
            <a 
              href="#about" 
              className={`pb-1 transition-colors relative ${
                isLinkActive('about') ? 'text-[#ffb703]' : 'text-slate-300 hover:text-[#ffb703]'
              }`}
            >
              Pillars
              {isLinkActive('about') && (
                <motion.div layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ffb703] rounded-full" />
              )}
            </a>
            <a 
              href="#admissions" 
              className={`pb-1 transition-colors relative ${
                isLinkActive('admissions') ? 'text-[#ffb703]' : 'text-slate-300 hover:text-[#ffb703]'
              }`}
            >
              Fee Estimator
              {isLinkActive('admissions') && (
                <motion.div layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ffb703] rounded-full" />
              )}
            </a>
            <a 
              href="#academics" 
              className={`pb-1 transition-colors relative ${
                isLinkActive('academics') ? 'text-[#ffb703]' : 'text-slate-300 hover:text-[#ffb703]'
              }`}
            >
              Academics Diary
              {isLinkActive('academics') && (
                <motion.div layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ffb703] rounded-full" />
              )}
            </a>
            <a 
              href="#contact" 
              className={`pb-1 transition-colors relative ${
                isLinkActive('contact') ? 'text-[#ffb703]' : 'text-slate-300 hover:text-[#ffb703]'
              }`}
            >
              Register
              {isLinkActive('contact') && (
                <motion.div layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ffb703] rounded-full" />
              )}
            </a>
          </nav>

          {/* Secure Administrative Console toggle box */}
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="#admin"
              className={`px-3.5 py-2 rounded-lg text-xs font-bold tracking-wider flex items-center gap-1.5 transition-all shadow-sm ${
                isLinkActive('admin') 
                  ? 'bg-[#ffb703] text-[#0f2027]' 
                  : 'bg-white/10 hover:bg-[#ffb703] text-white hover:text-[#0f2027] border border-white/20'
              }`}
              title="Counselling Console Logs"
            >
              <Shield size={13} />
              <span>Admin Console</span>
              <span className={`px-1.5 py-0.5 rounded text-[9px] font-black ${
                isLinkActive('admin') ? 'bg-[#0f2027] text-[#ffb703]' : 'bg-[#ffb703] text-[#0f2027]'
              }`}>
                {enquiries.length}
              </span>
            </a>
          </div>

          {/* Mobile hamburger icon toggle button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="#admin"
              className={`p-2 rounded-lg text-xs font-bold transition-all ${
                isLinkActive('admin') ? 'bg-[#ffb703] text-[#0f2027]' : 'bg-white/10 text-slate-200'
              }`}
              title="Admin Console"
            >
              <Shield size={16} />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="bg-white/10 p-2 rounded-lg text-slate-200 hover:text-white transition-all cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Slide-out Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-[#142930] text-white border-b border-slate-700 lg:hidden overflow-hidden z-30"
          >
            <div className="px-4 py-4 space-y-3.5 text-xs font-bold uppercase tracking-wider">
              <a 
                href="#home" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-1 ${isLinkActive('home') ? 'text-[#ffb703]' : 'text-slate-300'}`}
              >
                Home
              </a>
              <a 
                href="#about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-1 ${isLinkActive('about') ? 'text-[#ffb703]' : 'text-slate-300'}`}
              >
                Pillars
              </a>
              <a 
                href="#admissions" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-1 ${isLinkActive('admissions') ? 'text-[#ffb703]' : 'text-slate-300'}`}
              >
                Fee Estimator
              </a>
              <a 
                href="#academics" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-1 ${isLinkActive('academics') ? 'text-[#ffb703]' : 'text-slate-300'}`}
              >
                Academics Dairy
              </a>
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-1 ${isLinkActive('contact') ? 'text-[#ffb703]' : 'text-slate-300'}`}
              >
                Register
              </a>
              <a 
                href="#admin" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-1.5 px-3 bg-white/10 hover:bg-[#ffb703] hover:text-[#0f2027] rounded text-center text-[10px] tracking-widest ${
                  isLinkActive('admin') ? 'text-[#ffb703] bg-[#ffb703]/20' : 'text-slate-200'
                }`}
              >
                🔐 Administrative Desk ({enquiries.length})
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Animated Page Routing switch */}
      <main className="flex-1 flex flex-col relative">
        <AnimatePresence mode="wait">
          {route === 'home' && (
            <motion.div key="route-home" className="flex-1 flex flex-col">
              <Home />
            </motion.div>
          )}
          {route === 'about' && (
            <motion.div key="route-about" className="flex-1 flex flex-col">
              <About />
            </motion.div>
          )}
          {route === 'admissions' && (
            <motion.div key="route-admissions" className="flex-1 flex flex-col">
              <Admissions onApplyForGrade={handleApplyForGrade} />
            </motion.div>
          )}
          {route === 'academics' && (
            <motion.div key="route-academics" className="flex-1 flex flex-col">
              <Academics />
            </motion.div>
          )}
          {route === 'contact' && (
            <motion.div key="route-contact" className="flex-1 flex flex-col">
              <Contact selectedGrade={selectedGrade} onAddNewEnquiry={handleAddNewEnquiry} />
            </motion.div>
          )}
          {route === 'admin' && (
            <motion.div key="route-admin" className="flex-1 flex flex-col">
              <Admin enquiries={enquiries} onUpdateEnquiries={handleUpdateEnquiriesFromConsole} />
            </motion.div>
          )}
          {/* Fallback route matching */}
          {!['home', 'about', 'admissions', 'academics', 'contact', 'admin'].includes(route) && (
            <motion.div key="route-fallback" className="flex-1 flex flex-col">
              <Home />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Brand Footer */}
      <footer className="bg-[#0f2027] text-white border-t-4 border-[#ffb703] py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
            {/* Left */}
            <div className="text-center md:text-left space-y-2">
              <span className="font-display font-black text-xl tracking-tight block">
                THE <span className="text-[#ffb703]">CHAUHANS</span> SCHOOL
              </span>
              <p className="text-[11px] text-slate-400 font-light max-w-xl">
                Co-educational Day School | Affiliated to CBSE Delhi | Nurturing Global Leaders matching regional values. Pinned at Kohat Enclave Metro Area, Pitampura, Delh.
              </p>
            </div>

            {/* Right bottom menu */}
            <div className="flex flex-wrap justify-center gap-4 text-[11px] font-bold text-slate-450 uppercase tracking-wider">
              <a href="#home" className="hover:text-[#ffb703] transition-colors">Home</a>
              <span>•</span>
              <a href="#about" className="hover:text-[#ffb703] transition-colors">Pillars</a>
              <span>•</span>
              <a href="#admissions" className="hover:text-[#ffb703] transition-colors">Calculators</a>
              <span>•</span>
              <a href="#academics" className="hover:text-[#ffb703] transition-colors">Diary Details</a>
              <span>•</span>
              <a href="#admin" className="hover:text-[#ffb703] hover:underline text-amber-500 font-bold flex items-center gap-1 transition-all">
                🔒 Admin Login
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-450 font-mono">
            <p>
              &copy; 2026 The Chauhans School, Pitampura, Delhi. All Rights Reserved. Fully digitalized NEP admissions registry.
            </p>
            <p className="text-[#ffb703] font-bold text-xs bg-white/5 px-2 py-0.5 rounded">
              Affiliation Code: Delhi-900227
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
