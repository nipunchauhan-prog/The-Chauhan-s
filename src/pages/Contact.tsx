/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { Enquiry } from '../types';

interface ContactProps {
  selectedGrade: string;
  onAddNewEnquiry: (newEnquiry: Enquiry) => void;
}

export default function Contact({ selectedGrade, onAddNewEnquiry }: ContactProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-1"
      id="contact-page"
    >
      {/* Banner Header */}
      <section className="bg-[#0f2027] text-white py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200" 
            alt="School Contact Desk" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-3">
          <span className="bg-[#ffb703] text-[#0f2027] text-[10px] font-mono tracking-widest font-extrabold px-3 py-1 rounded-full uppercase inline-block">
            Connect
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl">Get In Touch &amp; Register</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to our counseling portal! Reach out via phone or direct office locations, or submit the digital enquiry file below to trigger counselors interaction.
          </p>
        </div>
      </section>

      {/* Main Form + Info grid */}
      <section className="py-12 md:py-16 bg-white" id="enquiry_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Direct contact info */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-5">
                <h4 className="font-display font-bold text-slate-800 text-sm md:text-base border-b border-slate-200 pb-3 flex items-center gap-1.5">
                  🏫 School Contact Offices
                </h4>

                {/* Coordinate 1 */}
                <div className="flex gap-3.5 items-start">
                  <div className="bg-[#0f2027] text-[#ffb703] p-2.5 rounded-lg w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    <MapPin size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-[#0f2027] block">Main Campus Address</span>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Near Kohat Enclave Metro Station,<br />
                      Opposite Sector-3 Park, Pitampura,<br />
                      Delhi, 110034, India
                    </p>
                    <a 
                      href="https://maps.google.com/?q=Kohat+Enclave+Metro+Station+Delhi" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[10px] text-blue-700 font-bold hover:underline inline-flex items-center gap-1 mt-1 block"
                    >
                      Open Google Maps <ExternalLink size={10} />
                    </a>
                  </div>
                </div>

                {/* Coordinate 2 */}
                <div className="flex gap-3.5 items-start">
                  <div className="bg-[#0f2027] text-[#ffb703] p-2.5 rounded-lg w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    <Phone size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-[#0f2027] block">Counseling Helpline</span>
                    <p className="text-xs text-slate-550">
                      Office Desk: <a href="tel:+919000006578" className="font-bold hover:underline text-[#0f2027]">+91 90000 06578</a>
                    </p>
                    <span className="text-[10px] text-slate-400 block">WhatsApp enabled. Mon-Sat: 08:00 AM - 04:00 PM</span>
                  </div>
                </div>

                {/* Coordinate 3 */}
                <div className="flex gap-3.5 items-start">
                  <div className="bg-[#0f2027] text-[#ffb703] p-2.5 rounded-lg w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    <Mail size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-[#0f2027] block">Electronic Admissions Desk</span>
                    <p className="text-xs text-slate-550">
                      Direct Email: <a href="mailto:info@thechauhansschool.edu.in" className="font-semibold hover:underline text-blue-800">info@thechauhansschool.edu.in</a>
                    </p>
                    <span className="text-[10px] text-slate-400 block">Brochure/Prospectus auto-dispatched within minutes.</span>
                  </div>
                </div>

              </div>

              {/* Timings and Guidelines */}
              <div className="bg-[#0f2027] text-white p-6 rounded-2xl space-y-4">
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-sm text-[#ffb703]">Office Counseling Timings</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Prospective parents and students are requested to pre-book counseling session interactions to escape peak morning admissions waiting.
                  </p>
                </div>
                
                <div className="text-[11px] space-y-1.5 pt-2 border-t border-slate-700/60 font-mono text-slate-300">
                  <div className="flex justify-between border-b border-slate-800 pb-1">
                    <span>Weekdays:</span>
                    <span className="font-bold text-[#ffb703]">08:30 AM - 03:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-1">
                    <span>Saturdays:</span>
                    <span className="font-bold text-[#ffb703]">09:00 AM - 01:00 PM</span>
                  </div>
                  <div className="flex justify-between text-slate-450">
                    <span>Sundays:</span>
                    <span>Closed / Screening Prep</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Live Form */}
            <div className="lg:col-span-8 bg-slate-50 rounded-2xl p-6 border border-slate-150">
              <div className="mb-4">
                <span className="text-xs text-amber-700 font-bold uppercase block tracking-wider">Registration Form</span>
                <p className="text-slate-500 text-[11px]">Fill up direct details below. All submitted logs are stored locally and accessible on Admin Console instantly.</p>
              </div>
              <EnquiryForm 
                selectedGrade={selectedGrade} 
                onNewEnquirySubmitted={onAddNewEnquiry} 
              />
            </div>

          </div>

        </div>
      </section>

      {/* map indicator */}
      <div className="bg-slate-50 border-t border-slate-200 py-6 text-center text-xs text-slate-500 font-light">
        Location context: Pinned near Kohat Enclave Metro Station, Pitampura, Delhi, India. Ground transport networks connect within 15 mins radius.
      </div>
    </motion.div>
  );
}
