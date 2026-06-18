/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, ArrowRight, Check, HelpCircle, AlertCircle, Info, Landmark, Calendar, ShieldCheck } from 'lucide-react';
import { FEE_STRUCTURES, GRADES_LIST } from '../data';

interface InteractiveEstimatorProps {
  onApplyForGrade: (grade: string) => void;
}

export default function InteractiveEstimator({ onApplyForGrade }: InteractiveEstimatorProps) {
  const [selectedGrade, setSelectedGrade] = useState<string>(GRADES_LIST[0]);
  const [transportRoute, setTransportRoute] = useState<string>('none');
  const [selectedClubs, setSelectedClubs] = useState<string[]>([]);
  const [paymentPlan, setPaymentPlan] = useState<'annual' | 'quarterly' | 'semiannual'>('annual');
  const [siblingDiscount, setSiblingDiscount] = useState<boolean>(false);

  // Transport rates
  const transportOptions = [
    { id: 'none', label: 'Self Transport / No School Bus', cost: 0, description: 'Parent drop-off & pick-up' },
    { id: 'routeA', label: 'Route A (Kohat Enclave, Pitampura, Shalimar Bagh)', cost: 25000, description: 'Close proximity (under 5 km)' },
    { id: 'routeB', label: 'Route B (Rohini, Ashok Vihar, Model Town)', cost: 35000, description: 'Medium proximity (5-10 km)' },
    { id: 'routeC', label: 'Route C (Punjabi Bagh, Paschim Vihar, Janakpuri)', cost: 48000, description: 'Extended proximity (10+ km)' }
  ];

  // Enrichment Club rates
  const clubOptions = [
    { id: 'robotics', label: 'Robotics & AI Innovation Lab', cost: 6500, description: 'Hands-on Arduino, LEGO Mindstorms & Python' },
    { id: 'tennis_swimming', label: 'Lawn Tennis & Swimming Pro Club', cost: 8000, description: 'Professional coaching with standard Olympic metrics' },
    { id: 'performing_arts', label: 'Yamaha Performing Arts & Music', cost: 5000, description: 'Instruments instruction & theater staging' },
    { id: 'german_french', label: 'Foreign Languages (French/German)', cost: 5500, description: 'Conversational mastery & certification pathways' }
  ];

  // Sibling discount helper: 10% on tuition fee
  const siblingDiscountRate = 0.10; // 10%
  const regularPaymentDiscountRate = 0.05; // 5% discount on full annual payment

  // Find fee structure for selected grade
  const matchedFeeStructure = useMemo(() => {
    return FEE_STRUCTURES.find(fs => fs.grades.includes(selectedGrade)) || FEE_STRUCTURES[0];
  }, [selectedGrade]);

  // Handle club toggle
  const toggleClub = (clubId: string) => {
    if (selectedClubs.includes(clubId)) {
      setSelectedClubs(selectedClubs.filter(id => id !== clubId));
    } else {
      setSelectedClubs([...selectedClubs, clubId]);
    }
  };

  // Age eligibility text based on grade
  const eligibilityAdvice = useMemo(() => {
    if (selectedGrade.toLowerCase().includes('nursery') || selectedGrade.toLowerCase().includes('preschool')) {
      return {
        age: '3+ Years',
        calc: 'Born between April 1, 2022 and March 31, 2023',
        documents: 'Birth Certificate, Immunization Record, Aadhaar Card of child.'
      };
    } else if (selectedGrade.toLowerCase().includes('kindergarten') || selectedGrade.toLowerCase().includes('kg')) {
      return {
        age: '4+ Years',
        calc: 'Born between April 1, 2021 and March 31, 2022',
        documents: 'Birth Certificate, Last school assessment report (if any), Aadhaar Card.'
      };
    } else if (selectedGrade.toLowerCase().includes('class i - v')) {
      return {
        age: '5+ Years',
        calc: 'Minimum 5 Years old as of March 31, 2026',
        documents: 'Transfer Certificate (TC), Class report card, Aadhaar Card, Passport photos.'
      };
    } else {
      return {
        age: 'Appropriate age corresponding to last class passed',
        calc: 'Must have successfully cleared preceding assessment grade from accredited board (CBSE/ICSE/State).',
        documents: 'Official Transfer Certificate, Verified Marksheet, Character Certificate.'
      };
    }
  }, [selectedGrade]);

  // Calculate fees
  const calculations = useMemo(() => {
    const regFee = matchedFeeStructure.registrationFee;
    const baseTuition = matchedFeeStructure.annualTuitionFee;
    const devCharges = matchedFeeStructure.developmentCharges;
    const sportsLab = matchedFeeStructure.sportsLabFee;

    // Apply sibling discount to tuition fee if enabled
    const tuitionAfterSiblingDiscount = siblingDiscount ? baseTuition * (1 - siblingDiscountRate) : baseTuition;
    const siblingDiscountSavings = siblingDiscount ? baseTuition * siblingDiscountRate : 0;

    // Transport cost
    const transportObj = transportOptions.find(t => t.id === transportRoute) || transportOptions[0];
    const transportCost = transportObj.cost;

    // Clubs cost
    const clubsCost = selectedClubs.reduce((acc, clubId) => {
      const club = clubOptions.find(c => c.id === clubId);
      return acc + (club ? club.cost : 0);
    }, 0);

    const subtotalAnnual = regFee + tuitionAfterSiblingDiscount + devCharges + sportsLab + transportCost + clubsCost;

    // Calculate billing split
    let paymentBreakdown = '';
    let installmentAmount = 0;
    let finalAggregate = subtotalAnnual;
    let prepayDiscountSavings = 0;

    if (paymentPlan === 'annual') {
      // Annual qualifies for upfront 5% discount on the Tuition + Development + Sports components
      const discountableSum = tuitionAfterSiblingDiscount + devCharges + sportsLab;
      prepayDiscountSavings = discountableSum * regularPaymentDiscountRate;
      finalAggregate = subtotalAnnual - prepayDiscountSavings;
      installmentAmount = finalAggregate;
      paymentBreakdown = 'Single early-bird settlement before July 10, 2026';
    } else if (paymentPlan === 'semiannual') {
      // Term split
      installmentAmount = subtotalAnnual / 2;
      paymentBreakdown = '2 Installments (Due of 50% in July, remaining 50% in December)';
    } else {
      // Quarterly split
      installmentAmount = subtotalAnnual / 4;
      paymentBreakdown = '4 Installments (Due of 25% each in July, October, January, and March)';
    }

    return {
      registration: regFee,
      tuitionOriginal: baseTuition,
      tuitionAfterDiscount: tuitionAfterSiblingDiscount,
      siblingDiscountSavings,
      development: devCharges,
      sportsLab,
      transport: transportCost,
      clubs: clubsCost,
      prepayDiscountSavings,
      finalAggregate,
      installmentAmount,
      paymentBreakdown
    };
  }, [matchedFeeStructure, transportRoute, selectedClubs, paymentPlan, siblingDiscount]);

  return (
    <div id="estimator" className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden max-w-5xl mx-auto">
      {/* Ribbon Header */}
      <div className="bg-gradient-to-r from-[#0f2027] via-[#1b343d] to-[#203a43] text-white p-6 relative">
        <div className="absolute right-6 top-6 opacity-10 hidden md:block">
          <Calculator size={80} />
        </div>
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-[#ffb703] text-[#0f2027] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1">
            <Landmark size={12} /> Live Calculator
          </span>
          <span className="text-slate-300 text-sm">NEP 2020 Compliant</span>
        </div>
        <h3 className="font-display text-2xl font-bold">Admissions Calculator &amp; Fee Advisor</h3>
        <p className="text-slate-300 text-sm max-w-2xl mt-1">
          Calculate tailored academic projections, check age criteria, and view flexible installment schedules transparently.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        
        {/* Left Side: Parameters Form */}
        <div className="p-6 md:p-8 lg:col-span-7 space-y-6">
          
          {/* Step 1: Grade Selection */}
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2 flex items-center gap-1.5">
              <span className="flex items-center justify-center w-5 h-5 bg-[#0f2027] text-[#ffb703] text-xs font-bold rounded-full">1</span>
              Select Admission Class / Grade
            </label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 text-sm focus:border-[#ffb703] focus:ring-1 focus:ring-[#ffb703] outline-none transition-all cursor-pointer font-medium"
            >
              {GRADES_LIST.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* Sibling Factor */}
          <div className="bg-slate-50 border border-slate-100 rounded-lg p-3.5 flex items-center justify-between">
            <div className="flex items-start gap-2.5">
              <input
                id="sibling_discount"
                type="checkbox"
                checked={siblingDiscount}
                onChange={(e) => setSiblingDiscount(e.target.checked)}
                className="mt-1 w-4 h-4 text-[#ffb703] border-slate-300 rounded focus:ring-0 cursor-pointer"
              />
              <label htmlFor="sibling_discount" className="cursor-pointer select-none">
                <span className="block text-xs font-semibold text-slate-800">Applying for a Sibling?</span>
                <span className="block text-[11px] text-slate-500">Enable to receive an extra **10% Sibling Discount** off tuition fees.</span>
              </label>
            </div>
            <span className="text-xs bg-emerald-100/70 text-emerald-800 font-bold px-2 py-0.5 rounded">10% Off</span>
          </div>

          {/* Step 2: Transport Option */}
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2.5 flex items-center gap-1.5">
              <span className="flex items-center justify-center w-5 h-5 bg-[#0f2027] text-[#ffb703] text-xs font-bold rounded-full">2</span>
              Daily School Transport (Bus Routes)
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {transportOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTransportRoute(opt.id)}
                  className={`text-left p-3 rounded-lg border text-xs transition-all flex flex-col justify-between cursor-pointer ${
                    transportRoute === opt.id
                      ? 'border-[#ffb703] bg-amber-50/20 shadow-sm ring-1 ring-[#ffb703]'
                      : 'border-slate-100 bg-white hover:border-slate-250 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center justify-between w-full font-semibold text-slate-800">
                    <span className="truncate">{opt.label.split('(')[0]}</span>
                    {transportRoute === opt.id && <Check size={14} className="text-[#ffb703] flex-shrink-0 ml-1" />}
                  </span>
                  <span className="text-[10px] text-slate-500 italic mt-1 line-clamp-1">{opt.description}</span>
                  <span className="mt-2 text-slate-700 font-bold block">
                    {opt.cost === 0 ? 'Free / Self' : `₹${opt.cost.toLocaleString()}/year`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Co-Curricular Excellence Labs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                <span className="flex items-center justify-center w-5 h-5 bg-[#0f2027] text-[#ffb703] text-xs font-bold rounded-full">3</span>
                Extracurricular Talent Programs
              </label>
              <span className="text-[10px] bg-slate-100 text-slate-500 font-medium px-2 py-0.5 rounded">Optional</span>
            </div>
            
            <div className="space-y-2">
              {clubOptions.map((club) => {
                const isSelected = selectedClubs.includes(club.id);
                return (
                  <button
                    key={club.id}
                    type="button"
                    onClick={() => toggleClub(club.id)}
                    className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/10'
                        : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`mt-0.5 w-4.5 h-4.5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200'
                      }`}>
                        {isSelected && <Check size={10} strokeWidth={3} />}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-800 block leading-tight">{club.label}</span>
                        <span className="text-[10px] text-slate-500 font-light block mt-0.5">{club.description}</span>
                      </div>
                    </div>
                    <span className="text-slate-800 font-bold text-right pl-3 whitespace-nowrap flex-shrink-0">
                      +₹{club.cost.toLocaleString()}/yr
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Installment Options */}
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2 flex items-center gap-1.5">
              <span className="flex items-center justify-center w-5 h-5 bg-[#0f2027] text-[#ffb703] text-xs font-bold rounded-full">4</span>
              Select Billing Frequency
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'annual', label: 'Annual Plan', desc: 'Secure 5% Discount' },
                { id: 'semiannual', label: 'Semi-Annual', desc: '2 Term Divisions' },
                { id: 'quarterly', label: 'Quarterly', desc: '4 Easy Splits' }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaymentPlan(p.id as any)}
                  className={`p-2.5 rounded-lg border text-center cursor-pointer transition-all ${
                    paymentPlan === p.id
                      ? 'border-[#0f2027] bg-[#0f2027] text-[#ffb703] font-semibold'
                      : 'border-slate-100 bg-white text-slate-700 hover:border-slate-200'
                  }`}
                >
                  <span className="block text-xs font-semibold leading-tight">{p.label}</span>
                  <span className={`block text-[9px] font-normal mt-0.5 ${paymentPlan === p.id ? 'text-slate-300' : 'text-slate-450'}`}>
                    {p.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Projections & Advice */}
        <div className="p-6 md:p-8 lg:col-span-5 bg-slate-50/60 flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Header: Class Summary */}
            <div>
              <span className="text-[10px] text-slate-450 uppercase tracking-widest font-semibold block">FEES SUMMARY FOR</span>
              <h4 className="font-display text-base font-bold text-slate-800 leading-snug">{selectedGrade}</h4>
            </div>

            {/* Calculations Panel */}
            <div className="space-y-2.5 text-xs text-slate-750">
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">One-time Registration Fee</span>
                <span className="font-medium text-slate-800">₹{calculations.registration.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-start py-1">
                <div>
                  <span className="text-slate-500 font-normal">Annual Base Tuition Fee</span>
                  {siblingDiscount && (
                    <span className="block text-[10px] text-emerald-600 font-medium">✨ Sibling factor applied!</span>
                  )}
                </div>
                <div className="text-right">
                  {siblingDiscount ? (
                    <>
                      <span className="line-through text-[10px] text-slate-400 block">₹{calculations.tuitionOriginal.toLocaleString()}</span>
                      <span className="font-semibold text-slate-800">₹{calculations.tuitionAfterDiscount.toLocaleString()}</span>
                    </>
                  ) : (
                    <span className="font-medium text-slate-800">₹{calculations.tuitionOriginal.toLocaleString()}</span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Annual Development Charges</span>
                <span className="font-medium text-slate-800">₹{calculations.development.toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">School Activity, Sports &amp; Lab fee</span>
                <span className="font-medium text-slate-800">₹{calculations.sportsLab.toLocaleString()}</span>
              </div>

              {calculations.transport > 0 && (
                <div className="flex justify-between items-center py-1 bg-amber-500/5 px-1.5 rounded">
                  <span className="text-slate-650 font-medium">School Bus Transportation</span>
                  <span className="font-semibold text-[#0a151a]">₹{calculations.transport.toLocaleString()}</span>
                </div>
              )}

              {calculations.clubs > 0 && (
                <div className="flex justify-between items-center py-1 bg-emerald-500/5 px-1.5 rounded">
                  <span className="text-slate-650 font-medium">Extracurricular Clubs ({selectedClubs.length})</span>
                  <span className="font-semibold text-[#0a151a]">+₹{calculations.clubs.toLocaleString()}</span>
                </div>
              )}

              {/* Discounts callout */}
              {calculations.prepayDiscountSavings > 0 && (
                <div className="flex justify-between items-center py-1 text-emerald-700 bg-emerald-50 px-2 rounded border border-emerald-150 text-[11px] font-semibold">
                  <span>🎉 5% Early Bird Discount</span>
                  <span>-₹{calculations.prepayDiscountSavings.toLocaleString()}</span>
                </div>
              )}

              {calculations.siblingDiscountSavings > 0 && (
                <div className="flex justify-between items-center py-1 text-emerald-700 bg-emerald-50 px-2 rounded border border-emerald-150 text-[11px] font-semibold">
                  <span>🎉 10% Sibling Tuition Relief</span>
                  <span>-₹{calculations.siblingDiscountSavings.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Total projection */}
            <div className="bg-gradient-to-br from-[#0f2027] to-[#122c36] text-[#ffb703] rounded-xl p-4.5 text-center shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-amber-500/10 text-white text-[9px] uppercase px-2 py-0.5 rounded-bl font-semibold">
                NEP Projections
              </div>
              <span className="text-[10px] text-slate-300 uppercase letter tracking-wider font-semibold">Estimated Payment Breakdown</span>
              
              <div className="my-2.5">
                <span className="text-[11px] text-slate-200 block">Based on {paymentPlan === 'annual' ? 'Full Annual' : paymentPlan === 'semiannual' ? 'Semi-Annual (Term)' : 'Quarterly'} rate:</span>
                <span className="text-2xl font-bold text-white font-display block select-all">
                  ₹{Math.round(calculations.installmentAmount).toLocaleString()} <span className="text-[#ffb703] text-sm font-normal">/ installment</span>
                </span>
              </div>
              
              <p className="text-[10px] text-slate-300 max-w-sm mx-auto leading-normal">
                {calculations.paymentBreakdown}
              </p>

              <div className="border-t border-slate-700/60 mt-3 pt-2 text-[10px] text-slate-300 flex justify-between">
                <span>Total Annual Investment:</span>
                <span className="font-bold text-[#ffb703]">₹{Math.round(calculations.finalAggregate).toLocaleString()}</span>
              </div>
            </div>

            {/* AGE & DOCUMENT ACCORDION */}
            <div className="bg-white rounded-lg border border-slate-150 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-[#0f2027] font-semibold text-xs mb-2">
                <ShieldCheck size={14} className="text-[#ffb703]" />
                Admissions Eligibility Checklist
              </div>
              <div className="space-y-1.5 text-[11px] text-slate-650">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-800">Minimum Age Threshold</span>
                  <span className="font-semibold text-[#0f2027] bg-[#ffb703]/25 px-1.5 rounded">{eligibilityAdvice.age}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800 block">Age Projections:</span>
                  <p className="text-slate-500 mt-0.5 leading-snug">{eligibilityAdvice.calc}</p>
                </div>
                <div className="pt-1.5 border-t border-slate-100">
                  <span className="font-semibold text-[#0f2027] block">Required Credentials:</span>
                  <p className="text-slate-500 mt-0.5 leading-snug">{eligibilityAdvice.documents}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Action CTA */}
          <div className="mt-6 pt-4 border-t border-slate-200/60">
            <button
              onClick={() => onApplyForGrade(selectedGrade)}
              className="w-full bg-[#ffb703] hover:bg-[#ffb703]/90 text-[#0f2027] font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all group cursor-pointer text-sm"
            >
              Start Admission With Class Preference
              <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 mt-2">
              <Info size={11} /> Registration charges of ₹{calculations.registration} apply upon form submission.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
