/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Users, Trophy, ExternalLink, ChevronLeft, ChevronRight, HeartHandshake, Eye, Map, ShieldAlert } from 'lucide-react';
import { INITIAL_TESTIMONIALS } from '../data';

export default function About() {
  const [activePillar, setActivePillar] = useState<'infrastructure' | 'faculty' | 'holistic' | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-1"
      id="about-page"
    >
      {/* Banner Header */}
      <section className="bg-[#0f2027] text-white py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200" 
            alt="School Pillars background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-3">
          <span className="bg-[#ffb703] text-[#0f2027] text-[10px] font-mono tracking-widest font-extrabold px-3 py-1 rounded-full uppercase inline-block">
            Who We Are
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl">Pillars of Educational Excellence</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to the academic heartbeat of Delhi. Explore our core foundational beliefs, modern resources, and reviews from families who trust the Chauhans path.
          </p>
        </div>
      </section>

      {/* Pillars of Excellence (Why Choose Us) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs text-slate-400 uppercase font-mono tracking-widest font-bold block mb-1">
              Institutional Pillars
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0f2027]">Why Parents Trust Us?</h2>
            <div className="w-12 h-1 bg-[#ffb703] mx-auto mt-3 rounded-full" />
            <p className="text-xs text-slate-500 mt-4 leading-relaxed">
              We focus on building a strong, ethical, and cognitive base for every developmental phase, backed by modern tools and caring coordinators. Click below to toggle in-depth resources.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Pillar 1: Modern Infrastructure */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 md:p-8 space-y-4 hover:shadow-lg transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="bg-[#0f2027] text-[#ffb703] p-3 rounded-xl w-12 h-12 flex items-center justify-center font-bold">
                  <BookOpen size={20} />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800">Smart Academic Infrastructure</h3>
                <p className="text-xs text-slate-550 leading-relaxed text-slate-600">
                  State-of-the-art intelligent smart classrooms equipped with projection modules, interactive computer grids, composite science laboratories (Physics, Chemistry, Biology), and a vast digital library containing thousands of core manuals.
                </p>
              </div>
              
              <div className="pt-4 border-t border-slate-200">
                <button 
                  onClick={() => setActivePillar(activePillar === 'infrastructure' ? null : 'infrastructure')}
                  className="text-xs font-bold text-[#0f2027] hover:text-amber-600 flex items-center gap-1 cursor-pointer"
                >
                  {activePillar === 'infrastructure' ? 'Collapse details ▲' : 'Explore infrastructure setup ➔'}
                </button>
                
                <AnimatePresence>
                  {activePillar === 'infrastructure' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-3 text-[11px] text-slate-600 space-y-2 bg-white p-3 rounded border border-slate-200"
                    >
                      <p>✨ <strong>Virtual Reality Kits</strong>: Science rooms utilize 3D simulations for Chemistry structures and Physics experiments.</p>
                      <p>💻 <strong>Computer Grids</strong>: High speed fiber compound with over 45 workspace boxes configured with robotic Scratch platforms.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Pillar 2: Expert Faculty */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 md:p-8 space-y-4 hover:shadow-lg transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="bg-[#0f2027] text-[#ffb703] p-3 rounded-xl w-12 h-12 flex items-center justify-center font-bold">
                  <Users size={20} />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800">Passionate, Expert Faculty</h3>
                <p className="text-xs text-slate-550 leading-relaxed text-slate-600">
                  Our professional teachers hold recognized academic degrees (Ph.D., M.Sc., B.Ed.) and undergo continuous curriculum development programs. They emphasize personalized grooming, diagnostic evaluations, and continuous counseling.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <button 
                  onClick={() => setActivePillar(activePillar === 'faculty' ? null : 'faculty')}
                  className="text-xs font-bold text-[#0f2027] hover:text-amber-600 flex items-center gap-1 cursor-pointer"
                >
                  {activePillar === 'faculty' ? 'Collapse details ▲' : 'Check mentorship ratios ➔'}
                </button>

                <AnimatePresence>
                  {activePillar === 'faculty' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-3 text-[11px] text-slate-600 space-y-2 bg-white p-3 rounded border border-slate-200"
                    >
                      <p>🌟 <strong>Mentors</strong>: Specialized IIT-JEE counseling coordinators and Vedic Mathematics trainers assigned in-house.</p>
                      <p>📊 <strong>Diagnostic Logs</strong>: Constant skills profiling charts mapping computational logic, spoken fluency, and behavioral indices.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Pillar 3: Holistic Growth */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 md:p-8 space-y-4 hover:shadow-lg transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="bg-[#0f2027] text-[#ffb703] p-3 rounded-xl w-12 h-12 flex items-center justify-center font-bold">
                  <Trophy size={20} />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800">All-round Holistic Growth</h3>
                <p className="text-xs text-slate-550 leading-relaxed text-slate-600">
                  With equal emphasis on the sports arena, arts ensembles, leadership conclaves, and mental calculus exercises, we provide extensive arenas including swimming coaching, lawn tennis, theater clubs, and robotic coding assemblies.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <button 
                  onClick={() => setActivePillar(activePillar === 'holistic' ? null : 'holistic')}
                  className="text-xs font-bold text-[#0f2027] hover:text-amber-600 flex items-center gap-1 cursor-pointer"
                >
                  {activePillar === 'holistic' ? 'Collapse details ▲' : 'View extracurricular list ➔'}
                </button>

                <AnimatePresence>
                  {activePillar === 'holistic' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-3 text-[11px] text-slate-600 space-y-2 bg-white p-3 rounded border border-slate-200"
                    >
                      <p>🏊 <strong>Active Turf</strong>: Synthetic synthetic turf grounds, standard tennis facilities, and safe indoor coaching gyms.</p>
                      <p>🎭 <strong>Cultural Clubs</strong>: Classical Hindustani music lessons, English speaking societies, and regional speech training.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* Virtual Tour Banner */}
          <div className="mt-14 bg-gradient-to-r from-[#0f2027] to-[#1a343d] rounded-2xl p-6 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative shadow-lg">
            <div className="absolute right-0 top-0 opacity-10 font-black text-7xl select-none tracking-tight leading-none pointer-events-none">
              CAMPUS
            </div>
            <div className="space-y-2 text-center md:text-left relative z-10">
              <span className="bg-[#ffb703] text-[#0f2027] text-[10px] uppercase font-extrabold px-2.5 py-1 rounded">
                Virtual Experience
              </span>
              <h4 className="font-display font-bold text-xl md:text-2xl">Take a Virtual Walkthrough of our Campus</h4>
              <p className="text-xs text-slate-300 max-w-xl font-light">
                Explore our fully ventilated smart classroom blueprints, swimming complex, chemistry lab reserves, and library vaults remotely.
              </p>
            </div>
            <button
              onClick={() => alert("Virtual Video walkthrough guide is being compiled for the 2026 session! Register your email in our Admissions Form (located in Register page) to download the prospectus package.")}
              className="bg-white hover:bg-[#ffb703] text-[#0f2027] font-bold text-xs px-6 py-3.5 rounded-lg whitespace-nowrap tracking-wider uppercase cursor-pointer flex items-center gap-1.5 shadow-md active:scale-98 transition-all"
            >
              Request Campus Video Clip <ExternalLink size={12} />
            </button>
          </div>

        </div>
      </section>

      {/* Parents Testimonials section (Rotatable Slider review) */}
      <section className="py-16 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
        {/* Aesthetic design floating quotes */}
        <div className="absolute left-12 top-12 text-slate-300 font-serif text-9xl leading-none opacity-20 pointer-events-none select-none">
          “
        </div>
        <div className="absolute right-12 bottom-12 text-slate-300 font-serif text-9xl leading-none opacity-20 pointer-events-none select-none">
          ”
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
          <div className="space-y-1">
            <span className="text-xs text-slate-450 uppercase font-mono tracking-widest font-bold block">
              Testimonials
            </span>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-[#0f2027]">What Delhi Parents Report</h2>
            <div className="w-12 h-1 bg-[#ffb703] mx-auto mt-2 rounded-full" />
          </div>

          {/* Testimonial Core Box */}
          <div className="bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-md relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {/* Rating Stars */}
                <div className="flex items-center justify-center gap-1">
                  {[...Array(INITIAL_TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                    <span key={i} className="text-[#ffb703] text-lg">★</span>
                  ))}
                </div>

                <p className="text-slate-700 italic text-sm md:text-base leading-relaxed">
                  "{INITIAL_TESTIMONIALS[activeTestimonial].comment}"
                </p>

                <div className="pt-2">
                  <span className="font-display font-extrabold text-[#0f2027] text-sm md:text-base block">
                    {INITIAL_TESTIMONIALS[activeTestimonial].author}
                  </span>
                  <span className="text-[11px] text-slate-450 font-semibold block mt-0.5">
                    {INITIAL_TESTIMONIALS[activeTestimonial].relation}
                  </span>
                  <span className="bg-[#ffb703]/20 text-[#0f2027] font-bold text-[9px] px-2 py-0.5 rounded-full inline-block mt-2 uppercase tracking-wide">
                    {INITIAL_TESTIMONIALS[activeTestimonial].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8 border-t border-slate-100 pt-5">
              <button
                onClick={() => setActiveTestimonial(prev => (prev === 0 ? INITIAL_TESTIMONIALS.length - 1 : prev - 1))}
                className="bg-slate-50 hover:bg-slate-100 p-2 rounded-full border border-slate-200 cursor-pointer text-slate-600 transition-all font-bold"
                title="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              
              <div className="flex gap-1.5">
                {INITIAL_TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeTestimonial === idx ? 'w-6 bg-[#0f2027]' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveTestimonial(prev => (prev === INITIAL_TESTIMONIALS.length - 1 ? 0 : prev + 1))}
                className="bg-slate-50 hover:bg-slate-100 p-2 rounded-full border border-slate-200 cursor-pointer text-slate-600 transition-all"
                title="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>

          </div>

          <div className="bg-[#0f2027]/5 border border-[#0f2027]/10 rounded-xl p-4 max-w-xl mx-auto flex items-center gap-3 text-[#0f2027] text-xs font-semibold">
            <HeartHandshake size={20} className="text-[#ffb703] flex-shrink-0" />
            <span>Over 1,200+ families across Delhi rate our school 4.9/5 stars for character building.</span>
          </div>

        </div>
      </section>
    </motion.div>
  );
}
