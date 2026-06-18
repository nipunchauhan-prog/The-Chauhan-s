/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Award, CheckCircle, ChevronRight, GraduationCap, Calendar, Clock, Phone, BadgeAlert } from 'lucide-react';
import { INITIAL_EVENTS } from '../data';

export default function Academics() {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const categories = ['All', 'Academics', 'Sports', 'Arts', 'Admissions', 'Exhibition'];

  const filteredEvents = INITIAL_EVENTS.filter(event => 
    activeCategoryFilter === 'All' ? true : event.category === activeCategoryFilter
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-1"
      id="academics-page"
    >
      {/* Banner Header */}
      <section className="bg-[#0f2027] text-white py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200" 
            alt="School Library" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-3">
          <span className="bg-[#ffb703] text-[#0f2027] text-[10px] font-mono tracking-widest font-extrabold px-3 py-1 rounded-full uppercase inline-block">
            Academics Hub
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl">Syllabus &amp; Academic Diary</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto font-light leading-relaxed">
            NEP aligned child-centered growth pathways. Explore curriculum parameters and review live school interactive event logs.
          </p>
        </div>
      </section>

      {/* Curriculum breakdown Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs text-slate-400 uppercase font-mono tracking-widest font-bold block mb-1">
              Curriculum Details
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0f2027]">Syllabus Streams &amp; Methods</h2>
            <div className="w-12 h-1 bg-[#ffb703] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Nursery block */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-amber-700 font-bold font-mono text-[11px] block">LEVEL 01</span>
                <span className="font-bold text-slate-800 text-sm block">Early Years Foundation</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">Playful, activity-oriented sensory coaching designed for Nursery and KG steps. Accentuates motor skills, phonetic vocabulary, and social behaviors.</p>
              </div>
              <ul className="text-[10px] text-slate-650 space-y-1 pt-2 border-t border-slate-250 border-dashed text-slate-650">
                <li>• Play-school interaction modules</li>
                <li>• Montessori math shapes</li>
                <li>• Interactive rhapsody lessons</li>
              </ul>
            </div>

            {/* Primary block */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-amber-700 font-bold font-mono text-[11px] block">LEVEL 02</span>
                <span className="font-bold text-slate-800 text-sm block">Primary Years (Classes I-V)</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">Systematic reading skills, core grammar logic, environmental science, and arithmetic. Smart boards help students analyze three-dimensional geometries.</p>
              </div>
              <ul className="text-[10px] text-slate-600 space-y-1 pt-2 border-t border-slate-250 border-dashed">
                <li>• English &amp; regional vocabulary</li>
                <li>• Smart computerized projects</li>
                <li>• Vedic math basics training</li>
              </ul>
            </div>

            {/* Middle block */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-amber-700 font-bold font-mono text-[11px] block">LEVEL 03</span>
                <span className="font-bold text-slate-800 text-sm block">Middle School (Classes VI-VIII)</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">Intense study across Physics, Biology, Social history, and Computer architectures. Introduction to basic computer coding and sustainable design tasks.</p>
              </div>
              <ul className="text-[10px] text-slate-600 space-y-1 pt-2 border-t border-slate-250 border-dashed">
                <li>• STEM composite laboratory logs</li>
                <li>• Python, Scratch coding scripts</li>
                <li>• English dramatic clubs</li>
              </ul>
            </div>

            {/* High block */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-amber-700 font-bold font-mono text-[11px] block">LEVEL 04</span>
                <span className="font-bold text-slate-800 text-sm block">Senior Streams (Classes IX-XII)</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">CBSE expert paths across Science, Commerce, and Humanities. Dedicated Olympiads preparation guidance under expert lecturers.</p>
              </div>
              <ul className="text-[10px] text-slate-600 space-y-1 pt-2 border-t border-slate-250 border-dashed">
                <li>• Board-centric chemistry labs</li>
                <li>• Sibling IIT-JEE test series</li>
                <li>• Specialized defense quota prep</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive School Diary & Calendar */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <span className="text-xs text-slate-450 uppercase font-mono tracking-widest font-bold block mb-1">
                School Diary &amp; Calendars
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0f2027]">Upcoming Admissions &amp; Events</h2>
              <div className="w-12 h-1 bg-[#ffb703] mt-3 rounded-full" />
            </div>

            {/* Event Filter tabs */}
            <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl text-xs font-semibold text-slate-650 shadow-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg cursor-pointer transition-all ${
                    activeCategoryFilter === cat
                      ? 'bg-[#0f2027] text-[#ffb703] font-bold shadow-sm'
                      : 'hover:bg-slate-100 text-slate-650'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Events Listings layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left side: Render Filtered Events */}
            <div className="lg:col-span-8 space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredEvents.map((ev) => (
                  <motion.div
                    key={ev.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white hover:bg-slate-50/50 border border-slate-150 p-5 rounded-2xl flex flex-col sm:flex-row items-start justify-between gap-4 transition-all shadow-sm"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-[#0f2027] text-[#ffb703] text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
                          {ev.category}
                        </span>
                        {ev.badge && (
                          <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                            ✨ {ev.badge}
                          </span>
                        )}
                        <span className="text-[10px] text-slate-450 font-semibold">{ev.time}</span>
                      </div>
                      <h4 className="font-display font-bold text-slate-800 text-sm md:text-base leading-tight">{ev.title}</h4>
                      <p className="text-xs text-slate-500 font-light leading-relaxed">{ev.description}</p>
                    </div>

                    <div className="sm:border-l sm:border-slate-200 sm:pl-5 flex-shrink-0 text-left sm:text-center min-w-32 self-stretch flex sm:flex-col justify-between sm:justify-center items-center">
                      <div>
                        <span className="text-[10px] text-slate-450 uppercase block font-semibold">DATE</span>
                        <span className="font-display font-bold text-[#0f2027] text-xs md:text-sm block mt-0.5">{ev.date.split(',')[0]}</span>
                      </div>
                      <button
                        onClick={() => alert(`Registration for "${ev.title}" is automatically pinned to successful parents admission interactions inside our counseling workspace. Submit an Enquiry form on Register page to block a slot!`)}
                        className="text-[10px] text-blue-700 hover:text-blue-900 font-bold underline mt-2 cursor-pointer"
                      >
                        Register seat &rarr;
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredEvents.length === 0 && (
                <div className="p-12 text-center text-slate-450 bg-white rounded-xl border border-slate-150 shadow-sm">
                  No upcoming {activeCategoryFilter.toLowerCase()} entries registered. Try checking 'All' scheduler blocks.
                </div>
              )}
            </div>

            {/* Right side snippet calendar guides */}
            <div className="lg:col-span-4 bg-[#0f2027] text-white rounded-2xl p-6 font-display flex flex-col justify-between">
              <div className="space-y-4 font-sans text-slate-300">
                <span className="text-[10px] text-[#ffb703] uppercase tracking-widest font-extrabold block">
                  Quick Counsel
                </span>
                <h4 className="font-bold text-lg leading-snug font-display text-white">Have Special Placement Needs?</h4>
                <p className="text-xs font-light leading-relaxed">
                  The Chauhans School offers dedicated bridge courses and custom adaptive curriculums to aid student relocation transitions during the active academic sessions.
                </p>
                
                <div className="border-t border-slate-700 pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#ffb703]">✓</span>
                    <span>Relocation assistance desk</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#ffb703]">✓</span>
                    <span>Special study schedules for transfer students</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#ffb703]">✓</span>
                    <span>Localized bus routes with tracking apps</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-3.5 mt-6 text-xs">
                <div className="text-[10px] text-slate-400 font-semibold mb-1"> counseling helpline</div>
                <div className="flex items-center gap-2 text-[#ffb703] font-bold">
                  <Phone size={14} />
                  <span>+91 90000 06578</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </motion.div>
  );
}
