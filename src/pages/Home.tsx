/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Sparkles, ArrowRight, BookOpen, Users, Trophy, GraduationCap, School } from 'lucide-react';
import { ACHIEVEMENTS } from '../data';

interface HomeProps {
  onApplyForGrade?: (grade: string) => void;
}

export default function Home({ onApplyForGrade }: HomeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-1"
      id="home-page"
    >
      {/* Hero Banner Section */}
      <section className="relative bg-gradient-to-r from-[#0f2027] via-[#10242b] to-[#1c323a] text-white overflow-hidden py-16 lg:py-24">
        {/* Dynamic Background Image overlay */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920" 
            alt="The Chauhans School Campus"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Backdrop gradients */}
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-emerald-500/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full py-1.5 px-4 text-xs font-medium text-slate-300">
              <Sparkles size={13} className="text-[#ffb703]" />
              Delhi CBSE Affiliated | Established for Educational Glory
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-none">
              Nurturing Minds,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffb703] to-amber-300">Shaping Futures</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Welcome to <strong>The Chauhans School</strong>, Delhi. We deliver modern student-centric CBSE methodologies, top-tier sports academies, and personalized mentorship programs configured to unleash every child's ultimate intellectual potential.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a 
                href="#admissions" 
                className="bg-[#ffb703] hover:bg-[#ffb703]/90 text-[#0f2027] px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-[#ffb703]/20 hover:-translate-y-0.5 transition-all text-center"
              >
                Estimate Fees &amp; Eligibility
              </a>
              <a 
                href="#contact" 
                className="bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all text-center"
              >
                Inquire Admissions Form
              </a>
            </div>

            {/* Quick Metrics display inside Hero */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="text-[#ffb703] font-display text-2xl font-extrabold block">100%</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1 block">CBSE Passing Rate</span>
              </div>
              <div>
                <span className="text-[#ffb703] font-display text-2xl font-extrabold block">18:1</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1 block">Mentor-Student Ratio</span>
              </div>
              <div>
                <span className="text-[#ffb703] font-display text-2xl font-extrabold block">50+</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1 block">Trained Educators</span>
              </div>
            </div>
          </div>

          {/* Hero Right Graphic widget - CBSE Excellence Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white rounded-2xl p-6 text-slate-800 shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#0f2027] text-[#ffb703] text-[9px] uppercase px-3 py-1 rounded-bl-xl font-bold">
                Batch 2026
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-[#0f2027] mb-4">
                <Award size={16} className="text-[#ffb703]" />
                Recent High Achievement Spotlights
              </div>

              <div className="space-y-4">
                {/* Spotlight 1 */}
                <div className="flex items-start gap-3 border-b border-slate-100 pb-3">
                  <span className="bg-amber-500/10 text-amber-800 p-2 rounded-lg text-xs font-mono font-bold">#1</span>
                  <div>
                    <span className="font-bold text-xs text-slate-800 block">Delhi CBSE Board Success</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Top CBSE Class XII ranker Divya Sen scored <strong>99.6%</strong> with perfect scores in Math &amp; Coding.</p>
                  </div>
                </div>

                {/* Spotlight 2 */}
                <div className="flex items-start gap-3 border-b border-slate-100 pb-3">
                  <span className="bg-emerald-500/10 text-emerald-800 p-2 rounded-lg text-xs font-mono font-bold">IIT</span>
                  <div>
                    <span className="font-bold text-xs text-slate-800 block">Engineering Placements</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Over <strong>15 graduating students</strong> advanced into coveted placements in Indian Institutes of Technology (IIT).</p>
                  </div>
                </div>

                {/* Spotlight 3 */}
                <div className="flex items-start gap-3">
                  <span className="bg-blue-500/10 text-blue-800 p-2 rounded-lg text-xs font-mono font-bold">🏆</span>
                  <div>
                    <span className="font-bold text-xs text-slate-800 block">National Swimming Champion</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Rohan Negi baggaged Gold in the <strong>Under-17 Inter-State Swimming Championship</strong>.</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-3 mt-4 text-[11px] text-slate-500 border border-slate-150 flex items-center justify-between">
                <span>Have high ambitions for your child?</span>
                <a href="#admissions" className="text-[#0f2027] font-bold hover:underline">Calculate pathways &rarr;</a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Achievements Numbers (Stats grid) */}
      <section className="bg-[#0f2027] border-y border-white/5 py-10 text-white relative z-15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {ACHIEVEMENTS.map((ach) => (
            <div key={ach.id} className="space-y-1">
              <span className="text-[#ffb703] font-display text-3xl md:text-4xl font-extrabold block">
                {ach.metric}
              </span>
              <span className="text-xs font-bold text-slate-200 block">{ach.title}</span>
              <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-normal">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Video / Welcome Message Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="w-12 h-1 bg-[#ffb703] rounded-full" />
              <h2 className="font-display font-bold text-3xl text-[#0f2027] leading-tight">
                An Educational Philosophy Synced to the Changing World
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                At The Chauhans School, we don't believe in monotonous textbook memorization. In line with the National Education Policy (NEP) guidelines, our digital classes, diagnostic screening metrics, and regular expert forums focus heavily on mental growth and computational logic from Kindergarten days onwards.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0f2027]">
                  <span className="bg-[#ffb703]/20 text-[#0f2027] p-1 rounded">🛡️</span>
                  <span>Safe Day Campus with Medical Center &amp; CCTV coverage</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0f2027]">
                  <span className="bg-[#ffb703]/20 text-[#0f2027] p-1 rounded">🧠</span>
                  <span>Vedic Calculators &amp; Smart STEM boards pre-installed</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0f2027]">
                  <span className="bg-[#ffb703]/20 text-[#0f2027] p-1 rounded">🚗</span>
                  <span>Fully secured Air-conditioned Bus Fleets across North Delhi</span>
                </div>
              </div>
              <div className="pt-4">
                <a 
                  href="#about"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-[#0f2027] border-b-2 border-[#ffb703] pb-1 hover:text-amber-600 transition-colors"
                >
                  Explore our core institutional pillars <ArrowRight size={14} className="text-[#ffb703]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-900 shadow-xl group border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1200" 
                  alt="Students Studying" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent flex flex-col justify-end p-6 md:p-8">
                  <span className="text-[#ffb703] text-[10px] uppercase font-bold tracking-widest mb-1.5 block">Campus Preview</span>
                  <h3 className="text-white font-display font-bold text-lg md:text-xl">Empowering students to be visionaries and lifelong learners</h3>
                  <p className="text-slate-300 text-xs mt-1 font-light block line-clamp-2">Our modern compound near Pitampura Sector-3 offers well-ventilated labs, computer spaces, and designated outdoor arenas.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </motion.div>
  );
}
