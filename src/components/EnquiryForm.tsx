/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle, Info, PhoneCall, Gift, HeartHandshake } from 'lucide-react';
import { Enquiry } from '../types';
import { GRADES_LIST } from '../data';

interface EnquiryFormProps {
  selectedGrade: string;
  onNewEnquirySubmitted: (newEnquiry: Enquiry) => void;
}

export default function EnquiryForm({ selectedGrade, onNewEnquirySubmitted }: EnquiryFormProps) {
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(selectedGrade);
  const [academicYear, setAcademicYear] = useState('2026-27');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync state if parent selected a grade in the fee estimator
  useEffect(() => {
    if (selectedGrade) {
      setGrade(selectedGrade);
    }
  }, [selectedGrade]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verify basic phone validation
    const trimmedPhone = phone.replace(/\D/g, '');
    if (trimmedPhone.length < 10) {
      alert('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setLoading(true);

    // Simulate elite admissions office network connection delay
    setTimeout(() => {
      const data: Enquiry = {
        id: 'enquiry-' + Date.now().toString(36),
        parentName,
        studentName,
        email,
        phone,
        grade,
        academicYear,
        message: message || `We would like to query about age eligibility and screening details for our child ${studentName}.`,
        status: 'new',
        timestamp: new Date().toISOString()
      };

      onNewEnquirySubmitted(data);
      setLoading(false);
      setIsSubmitted(true);
      
      // Reset state fields
      setParentName('');
      setStudentName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 900);
  };

  return (
    <div id="enquiry_section" className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden p-6 md:p-8 relative">
      {isSubmitted ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12 px-4 space-y-4"
        >
          <div className="mx-auto bg-emerald-100 text-emerald-800 w-16 h-16 rounded-full flex items-center justify-center shadow-inner">
            <CheckCircle size={32} />
          </div>
          <h4 className="font-display font-bold text-xl text-slate-800">Enquiry Filed Successfully!</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Thank you for showing interest in **The Chauhans School, Delhi**. Admissions counselor **Siddharth Roy** has logged your file.
          </p>
          <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3 max-w-sm mx-auto text-left text-[11px] text-emerald-800 space-y-1">
            <p className="font-bold">✨ What happens next?</p>
            <p>1. Our academic office will call you within **24 business hours** on your contact number.</p>
            <p>2. A prospectus brochure along with syllabus outlines will be mailed to your address.</p>
          </div>
          <button
            onClick={() => setIsSubmitted(false)}
            className="text-xs font-semibold text-[#0f2027] hover:text-[#ffb703] underline cursor-pointer hover:font-bold"
          >
            File another enquiry or ask questions
          </button>
        </motion.div>
      ) : (
        <div>
          <div className="mb-6">
            <h4 className="font-display text-lg font-bold text-[#0f2027] flex items-center gap-2">
              <span className="p-1 px-2.5 rounded bg-[#ffb703] text-[#0f2027] text-xs font-extrabold font-mono">Admission</span>
              Counseling &amp; Admission Enquiry
            </h4>
            <p className="text-xs text-slate-450 mt-1 leading-relaxed">
              Have questions regarding seat availability or documents? Fill out the portal enquiry form, and our counselor will assist you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Parent / Guardian Name *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g., Dr. Rajesh Chauhan"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full bg-slate-50/70 border border-slate-200 focus:border-[#ffb703] focus:bg-white text-xs p-3 rounded-lg outline-none transition-all text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Student Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g., Navya Chauhan"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-slate-50/70 border border-slate-200 focus:border-[#ffb703] focus:bg-white text-xs p-3 rounded-lg outline-none transition-all text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="E.g., parent@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50/70 border border-slate-200 focus:border-[#ffb703] focus:bg-white text-xs p-3 rounded-lg outline-none transition-all text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">WhatsApp / Contact Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="E.g., +91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50/70 border border-slate-200 focus:border-[#ffb703] focus:bg-white text-xs p-3 rounded-lg outline-none transition-all text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Target Grade / Admission Class *</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full bg-slate-50/70 border border-slate-200 focus:border-[#ffb703] focus:bg-white text-xs p-3 rounded-lg outline-none cursor-pointer text-slate-800 font-medium"
                >
                  {GRADES_LIST.map((cls) => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Target Academic Session *</label>
                <div className="flex gap-2">
                  {['2026-27', '2027-28'].map((session) => (
                    <button
                      key={session}
                      type="button"
                      onClick={() => setAcademicYear(session)}
                      className={`flex-1 text-center py-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
                        academicYear === session
                          ? 'border-[#0f2027] bg-[#0f2027] text-white'
                          : 'border-slate-200 bg-slate-50/50 text-slate-650 hover:bg-slate-100'
                      }`}
                    >
                      Session {session}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Your Message or Custom Inquiry (Optional)</label>
              <textarea
                rows={3}
                placeholder="E.g., Does the school provide hostel options? Or query regarding transport bus pickup from Pitampura..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-50/70 border border-slate-200 focus:border-[#ffb703] focus:bg-white text-xs p-3 rounded-lg outline-none transition-all text-slate-800"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-[#0f2027] hover:bg-[#1a3541] hover:shadow-md text-[#ffb703] font-bold py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 group cursor-pointer transition-all text-xs tracking-wider uppercase ${
                loading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {loading ? (
                <span>Registering records securely...</span>
              ) : (
                <>
                  Submit Live Admission Enquiry
                  <Send size={13} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                </>
              )}
            </button>
            
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-[10px] text-slate-400 flex items-center gap-3">
              <Gift size={20} className="text-[#ffb703] flex-shrink-0" />
              <span>
                <strong>Application Note:</strong> Submitting an online query guarantees early call-back and reserves eligibility for upcoming interactive screening briefings.
              </span>
            </div>

          </form>
        </div>
      )}
    </div>
  );
}
