/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BadgeHelp, FileText, ClipboardList, HelpCircle, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import InteractiveEstimator from '../components/InteractiveEstimator';

interface AdmissionsProps {
  onApplyForGrade: (grade: string) => void;
}

export default function Admissions({ onApplyForGrade }: AdmissionsProps) {
  // We can enrich it with local sub sections like age eligibility and documentation
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-1"
      id="admissions-page"
    >
      {/* Banner Header */}
      <section className="bg-[#0f2027] text-white py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200" 
            alt="Admissions Desk" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-3">
          <span className="bg-[#ffb703] text-[#0f2027] text-[10px] font-mono tracking-widest font-extrabold px-3 py-1 rounded-full uppercase inline-block">
            Admissions Desk
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl">Admissions Guide &amp; Age Eligibility</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Register your child for Delhi's premier modern educational voyage. Evaluate age criteria, project sibling fee discounts, and custom board setups instantly below.
          </p>
        </div>
      </section>

      {/* Guidelines & Criteria Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Eligibility Criteria Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-l-4 border-[#ffb703] pl-3">
              <h3 className="font-display font-bold text-lg text-slate-800">1. Age Benchmark Criteria (As of March 31, 2026)</h3>
              <p className="text-xs text-slate-550 mt-1 font-light">Please verify that the student aligns strictly with CBSE age restrictions to secure valid registration logs.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                <span className="font-bold text-xs text-[#0f2027] block">Nursery / Preschool</span>
                <p className="text-[11px] text-slate-500 mt-1">Age target: <strong>3+ Years</strong></p>
                <span className="text-[9px] text-slate-400 block mt-1 font-mono">Born between April 1, 2022 to March 31, 2023</span>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                <span className="font-bold text-xs text-[#0f2027] block">Kindergarten (KG)</span>
                <p className="text-[11px] text-slate-500 mt-1">Age target: <strong>4+ Years</strong></p>
                <span className="text-[9px] text-slate-400 block mt-1 font-mono">Born between April 1, 2021 to March 31, 2022</span>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                <span className="font-bold text-xs text-[#0f2027] block">Class I (Primary)</span>
                <p className="text-[11px] text-slate-500 mt-1">Age target: <strong>5+ Years</strong></p>
                <span className="text-[9px] text-slate-400 block mt-1 font-mono">Born between April 1, 2020 to March 31, 2021</span>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                <span className="font-bold text-xs text-[#0f2027] block">Middle / Higher Classes</span>
                <p className="text-[11px] text-slate-500 mt-1">Age target: <strong>Consecutive Promotion</strong></p>
                <span className="text-[9px] text-slate-400 block mt-1 font-mono">Valid transfer certificates &amp; original mark sheets required</span>
              </div>
            </div>

            {/* Steps Timeline */}
            <div className="pt-4 space-y-4">
              <div className="border-l-4 border-[#ffb703] pl-3">
                <h3 className="font-display font-bold text-md text-slate-800">2. Admissions Pipeline Overview</h3>
              </div>
              <div className="relative border-l border-slate-200 pl-4 ml-2 space-y-4 text-xs">
                <div className="relative">
                  <span className="absolute -left-6.5 top-0 bg-[#0f2027] text-[#ffb703] w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]">1</span>
                  <span className="font-bold text-[#0f2027] block">Submit Online File</span>
                  <p className="text-slate-500 mt-0.5">Click the Enquiry registry form on our <a href="#contact" className="underline font-bold text-blue-700">Register page</a> and compile candidate details.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-6.5 top-0 bg-[#0f2027] text-[#ffb703] w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]">2</span>
                  <span className="font-bold text-[#0f2027] block">Counselor Interaction</span>
                  <p className="text-slate-500 mt-0.5">Admissions staff review records, log family preferences, and provide localized bus timings.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-6.5 top-0 bg-[#0f2027] text-[#ffb703] w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]">3</span>
                  <span className="font-bold text-[#0f2027] block">Diagnostic Assessment</span>
                  <p className="text-slate-500 mt-0.5">Middle/Senior applicants write a basic analytical screening, highlighting olympiad talents.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Documentation Checklist Side Column */}
          <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-6">
            <h4 className="font-display font-bold text-slate-800 text-sm md:text-base border-b border-slate-200 pb-3 flex items-center gap-2">
              <FileText size={16} className="text-[#ffb703]" /> Required Portfolios Checklist
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-light">
              Kindly assemble scanned copies of the following certificate files for prompt screening by the admissions coordinator during interaction hour:
            </p>

            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 bg-emerald-100/60 p-0.5 rounded mt-0.5">✓</span>
                <div>
                  <span className="font-bold">Date of Birth Certification</span>
                  <p className="text-[10px] text-slate-550">Issued officially by the Municipal Corporation authorities.</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 bg-emerald-100/60 p-0.5 rounded mt-0.5">✓</span>
                <div>
                  <span className="font-bold">Residential Location Certificate</span>
                  <p className="text-[10px] text-slate-550">Passport / Aadhaar record / electricity bill log of current address.</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 bg-emerald-100/60 p-0.5 rounded mt-0.5">✓</span>
                <div>
                  <span className="font-bold">Original Transfer Record Certificate</span>
                  <p className="text-[10px] text-slate-550">Required strictly for transfers entering Class II and onwards.</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 bg-emerald-100/60 p-0.5 rounded mt-0.5">✓</span>
                <div>
                  <span className="font-bold">Passport Photographs (4 Copies)</span>
                  <p className="text-[10px] text-slate-550">Recent high resolution color photos of the student candidate.</p>
                </div>
              </li>
            </ul>

            <div className="bg-amber-500/10 border border-amber-300 text-amber-900 rounded-xl p-4 text-[10px] space-y-1">
              <div className="font-bold uppercase flex items-center gap-1">
                <ShieldCheck size={12} className="text-amber-800" /> Sibling Reservation Credits
              </div>
              <p className="leading-relaxed">
                Parents who have siblings pre-enrolled inside core classes can claim dedicated fee sibling exemptions. Verify these parameters inside our fee estimator box below!
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Estimator Box Component Section */}
      <section id="estimator-panel" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs text-slate-450 uppercase font-mono tracking-widest font-bold block mb-1">
              Interactive Tools
            </span>
            <h2 className="font-display font-bold text-3xl text-[#0f2027]">Interactive Admissions Advisor</h2>
            <div className="w-12 h-1 bg-[#ffb703] mx-auto mt-3 rounded-full" />
            <p className="text-xs text-slate-550 mt-4 leading-relaxed">
              Formulate real-time estimates matching registration, development parameters, child's siblings discount eligibility, and boarding requirements dynamically.
            </p>
          </div>

          <InteractiveEstimator onApplyForGrade={onApplyForGrade} />

        </div>
      </section>
    </motion.div>
  );
}
