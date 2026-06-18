/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Key, RefreshCw, Trash2, Search, Filter, User, Phone, Mail, Clock, MessageSquare, ClipboardList, CheckCircle2, FileEdit, HelpCircle } from 'lucide-react';
import { Enquiry } from '../types';

interface AdminProps {
  enquiries: Enquiry[];
  onUpdateEnquiries: (updatedList: Enquiry[]) => void;
}

export default function Admin({ enquiries, onUpdateEnquiries }: AdminProps) {
  const [password, setPassword] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>('');
  
  // Filtering and searching states
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  
  // Counseling note writing state
  const [editingEnquiryId, setEditingEnquiryId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState<string>('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid access password. Try "admin123" for demo auditing.');
    }
  };

  const bypassLogin = () => {
    setIsAuthenticated(true);
  };

  // Status transition handler
  const handleUpdateStatus = (id: string, newStatus: Enquiry['status']) => {
    const updated = enquiries.map(eq => {
      if (eq.id === id) {
        return { ...eq, status: newStatus };
      }
      return eq;
    });
    onUpdateEnquiries(updated);
  };

  // Administrative counselor notes saver
  const handleSaveNotes = (id: string) => {
    const updated = enquiries.map(eq => {
      if (eq.id === id) {
        return { ...eq, adminNotes: tempNotes };
      }
      return eq;
    });
    onUpdateEnquiries(updated);
    setEditingEnquiryId(null);
    setTempNotes('');
  };

  const handleStartEditingNotes = (eq: Enquiry) => {
    setEditingEnquiryId(eq.id);
    setTempNotes(eq.adminNotes || '');
  };

  // Delete/Clear handlers
  const handleDeleteEnquiry = (id: string) => {
    if (window.confirm('Are you sure you want to remove this enquiry from records?')) {
      const updated = enquiries.filter(eq => eq.id !== id);
      onUpdateEnquiries(updated);
    }
  };

  const handleResetDemoData = () => {
    if (window.confirm('This will wipe all custom entries and restore the default database layout. Continue?')) {
      onUpdateEnquiries([]); // Parent state falls back to seeds
    }
  };

  // Dynamic Metrics computing
  const stats = {
    total: enquiries.length,
    new: enquiries.filter(e => e.status === 'new').length,
    contacted: enquiries.filter(e => e.status === 'contacted').length,
    admitted: enquiries.filter(e => e.status === 'admitted').length,
  };

  // Filtered list
  const filteredEnquiries = enquiries.filter(eq => {
    const matchesSearch = 
      eq.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.phone.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'all' ? true : eq.status === statusFilter;
    const matchesGrade = gradeFilter === 'all' ? true : eq.grade === gradeFilter;

    return matchesSearch && matchesStatus && matchesGrade;
  });

  // Extract unique grades for filtering
  const uniqueGrades = Array.from(new Set(enquiries.map(e => e.grade)));

  // CSS classes for various statuses
  const getStatusBadgeClass = (status: Enquiry['status']) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'reviewed': return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'contacted': return 'bg-purple-100 text-purple-800 border border-purple-200';
      case 'admitted': return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'archived': return 'bg-slate-100 text-slate-500 border border-slate-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-1 bg-slate-50 min-h-[70vh] flex flex-col"
      id="admin-page"
    >
      {/* Locked State Screen */}
      {!isAuthenticated ? (
        <div className="flex-1 max-w-md mx-auto w-full my-12 md:my-20 p-6 md:p-8 bg-white rounded-2xl border border-slate-200 shadow-xl text-center space-y-6">
          <div className="bg-[#0f2027] text-[#ffb703] p-5 rounded-full inline-block shadow-md">
            <Key size={32} />
          </div>
          <div className="space-y-1">
            <h2 className="font-display font-black text-xl text-slate-800">Counselling Console Lock</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-light">
              This panel manages live registration data, telephone contacts, sibling fee logs, and counselor notes.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Administrative Password</label>
              <input
                type="password"
                placeholder="Enter password (admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:border-[#ffb703] focus:bg-white text-center font-bold"
                required
              />
              {loginError && (
                <p className="text-red-600 font-semibold text-[10px] mt-1 text-center">{loginError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#0f2027] hover:bg-[#152e37] text-[#ffb703] font-bold py-3 rounded-lg text-xs cursor-pointer tracking-wider uppercase shadow-md transition-all active:scale-98"
            >
              Unlock Console
            </button>
          </form>

          <div className="border-t border-slate-100 pt-5 space-y-2">
            <span className="text-[10px] text-slate-400 block font-light">Auditor Demonstration Access</span>
            <button
              onClick={bypassLogin}
              className="text-xs bg-amber-500/10 hover:bg-[#ffb703]/20 text-amber-800 border border-amber-300 px-4 py-2 rounded-lg font-bold cursor-pointer transition-all active:scale-98"
            >
              🔒 Instant Demo Auto-Login
            </button>
          </div>
        </div>
      ) : (
        /* Authenticated Console Dashboard */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col space-y-6">
          
          {/* Header row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1">
              <span className="text-[#0f2027] bg-[#ffb703] px-2.5 py-0.5 rounded text-[10px] uppercase font-mono font-bold">
                PRO ACTIVE
              </span>
              <h1 className="font-display font-black text-2xl text-[#0f2027]">Chauhans Counselor Desk</h1>
              <p className="text-slate-500 text-xs font-light">Evaluate parent admissions inquiries and append screening feedback logs</p>
            </div>
            
            <button
              onClick={() => setIsAuthenticated(false)}
              className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-3.5 py-2 rounded-lg font-bold cursor-pointer transition-all"
            >
              🔒 Exit Console
            </button>
          </div>

          {/* Top Row: Mini Metrics Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] text-slate-450 font-bold block uppercase tracking-wider">Total Enquiries</span>
              <span className="text-2xl font-black text-[#0f2027] block mt-0.5">{stats.total}</span>
            </div>
            <div className="bg-blue-50/70 border border-blue-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] text-blue-600 font-bold block uppercase tracking-wider">New Inquiries</span>
              <span className="text-2xl font-black text-blue-800 block mt-0.5">{stats.new}</span>
            </div>
            <div className="bg-purple-50/70 border border-purple-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] text-purple-600 font-bold block uppercase tracking-wider">Counselor Contacted</span>
              <span className="text-2xl font-black text-purple-800 block mt-0.5">{stats.contacted}</span>
            </div>
            <div className="bg-emerald-50/75 border border-emerald-100 p-4 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-emerald-600 font-bold block uppercase tracking-wider">Converted Admitted</span>
                <span className="text-2xl font-black text-emerald-800 block mt-0.5">{stats.admitted}</span>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-850 font-bold px-1.5 py-0.5 rounded-full inline-block mt-2 self-start">
                {stats.total > 0 ? `${Math.round((stats.admitted / stats.total) * 100)}%` : '0%'} Conversion
              </span>
            </div>
          </div>

          {/* Search and Advanced Controls Box */}
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search size={14} className="absolute left-3 top-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search family name, email, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-xs outline-none focus:border-[#ffb703] focus:bg-white"
              />
            </div>

            {/* Filter Group layout */}
            <div className="flex flex-wrap w-full md:w-auto items-center gap-2 justify-end">
              <div className="flex items-center gap-1">
                <Filter size={11} className="text-slate-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-[11px] font-medium text-slate-700 outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">🆕 New / Pending</option>
                  <option value="reviewed">📝 Reviewed</option>
                  <option value="contacted">📞 Contacted</option>
                  <option value="admitted">🎓 Admitted</option>
                  <option value="archived">📁 Archived</option>
                </select>
              </div>

              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-[11px] font-medium text-slate-700 outline-none max-w-40"
              >
                <option value="all">All Classes</option>
                {uniqueGrades.map((g) => (
                  <option key={g} value={g}>{g.split(' (')[0]}</option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleResetDemoData}
                className="bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800 border border-slate-200 px-3 py-1.5 rounded text-[11px] font-bold cursor-pointer flex items-center gap-1.5 transition-all"
                title="Clear storage and reload sample entries"
              >
                <RefreshCw size={11} className="animate-spin-slow" /> Reset Board
              </button>
            </div>
          </div>

          {/* Enquiries Record list cards */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            {filteredEnquiries.length === 0 ? (
              <div className="p-16 text-center text-slate-400 space-y-3">
                <ClipboardList size={48} className="mx-auto opacity-20 text-[#0f2027]" />
                <p className="font-bold text-slate-700 text-sm">No Parent Enquiries Located</p>
                <p className="text-xs max-w-sm mx-auto font-light">
                  No submissions align with your current selections. Submit a test interact file inside the 'Register' page!
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-150">
                {filteredEnquiries.map((eq) => (
                  <div 
                    key={eq.id}
                    className={`p-6 flex flex-col lg:flex-row gap-6 transition-all hover:bg-slate-50/40 ${
                      eq.status === 'new' ? 'border-l-4 border-blue-500' : ''
                    }`}
                  >
                    {/* Family column */}
                    <div className="lg:w-1/4 space-y-2 flex-shrink-0">
                      <div className="flex items-center gap-1 bg-slate-100 text-[#0f2027] font-extrabold px-2 py-0.5 rounded inline-block text-[10px]">
                        🎓 {eq.grade}
                      </div>
                      
                      <div className="space-y-0.5">
                        <h5 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                          <User size={13} className="text-slate-450" />
                          {eq.studentName}
                        </h5>
                        <p className="text-xs text-slate-500 font-medium">Parents: {eq.parentName}</p>
                      </div>

                      <div className="space-y-1 text-[11px] text-slate-500 font-medium pt-1">
                        <div className="flex items-center gap-1.5">
                          <Phone size={11} /> 
                          <a href={`tel:${eq.phone}`} className="hover:underline">{eq.phone}</a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail size={11} />
                          <a href={`mailto:${eq.email}`} className="hover:underline truncate">{eq.email}</a>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Clock size={11} />
                          <span>Submitted {new Date(eq.timestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* inquiries & notes */}
                    <div className="flex-1 space-y-3">
                      <div className="bg-slate-50 rounded-lg p-3 text-xs border border-slate-100 relative">
                        <div className="absolute top-1 right-2 text-[9px] text-slate-400 font-bold uppercase flex items-center gap-1">
                          <MessageSquare size={10} /> Parents Message
                        </div>
                        <p className="text-slate-700 italic pr-12">"{eq.message}"</p>
                        <div className="text-[10px] text-amber-800 font-bold mt-1">
                          Academic Session Preference: {eq.academicYear || '2026-27'}
                        </div>
                      </div>

                      {/* counselor note details */}
                      <div className="bg-amber-500/5 hover:bg-amber-500/10 border border-amber-200 text-slate-700 rounded-lg p-3.5 text-xs transition-all space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#0f2027] flex items-center gap-1">
                            <FileEdit size={12} className="text-amber-700" /> Screening Observations Logs
                          </span>
                          {editingEnquiryId !== eq.id && (
                            <button
                              onClick={() => handleStartEditingNotes(eq)}
                              className="text-[10px] text-amber-900 font-extrabold hover:underline cursor-pointer"
                            >
                              {eq.adminNotes ? '✏️ Edit Notes' : '✏️ Append screening comments'}
                            </button>
                          )}
                        </div>

                        {editingEnquiryId === eq.id ? (
                          <div className="space-y-2">
                            <textarea
                              value={tempNotes}
                              onChange={(e) => setTempNotes(e.target.value)}
                              placeholder="E.g., Verified TC files. Rohan passed chemistry test. Interaction scheduled next Monday!"
                              className="w-full bg-white border border-slate-300 rounded p-2 text-xs outline-none focus:border-[#ffb703] font-sans"
                              rows={2.5}
                            />
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => setEditingEnquiryId(null)}
                                className="px-2 py-1 bg-slate-200 text-slate-700 rounded font-bold text-[10px] cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleSaveNotes(eq.id)}
                                className="px-2 py-1 bg-[#0f2027] text-[#ffb703] rounded font-bold text-[10px] cursor-pointer"
                              >
                                Save observation
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-slate-650 text-[11px] leading-relaxed">
                            {eq.adminNotes ? eq.adminNotes : 'No screening feedback submitted yet. Type interact dates or testing criteria to align logs nicely.'}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* status actions */}
                    <div className="lg:w-48 flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-stretch gap-3 lg:border-l lg:border-slate-150 lg:pl-5">
                      <div className="text-center lg:text-left">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block mb-1">Pipeline Status</span>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold block text-center ${getStatusBadgeClass(eq.status)}`}>
                          {eq.status === 'new' ? '🆕 New Parent' : 
                           eq.status === 'reviewed' ? '📝 Reviewed' : 
                           eq.status === 'contacted' ? '📞 Contacted' : 
                           eq.status === 'admitted' ? '🎓 Admitted' : '📁 Archived'}
                        </span>
                      </div>

                      <div className="space-y-1 w-full max-w-32 lg:max-w-none">
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Transition</span>
                        <div className="grid grid-cols-2 gap-1">
                          <button
                            onClick={() => handleUpdateStatus(eq.id, 'reviewed')}
                            className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold py-1 px-1.5 rounded text-[9px] text-center cursor-pointer"
                          >
                            Review
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(eq.id, 'contacted')}
                            className="bg-purple-100 hover:bg-purple-200 border border-purple-250 text-purple-800 font-bold py-1 px-1.5 rounded text-[9px] text-center cursor-pointer"
                          >
                            Call Log
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(eq.id, 'admitted')}
                            className="bg-emerald-100 hover:bg-emerald-200 border border-emerald-250 text-emerald-800 font-bold py-1 px-1.5 rounded text-[9px] text-center cursor-pointer col-span-2"
                          >
                            Admit candidate
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteEnquiry(eq.id)}
                        className="text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 border border-red-100 p-1.5 rounded self-center lg:self-end cursor-pointer transition-all"
                        title="Purge Record"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}
    </motion.div>
  );
}
