/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Key, Download, RefreshCw, Trash2, Search, Filter, BookOpen, User, Phone, Mail, Clock, MessageSquare, ClipboardList, CheckCircle2, UserCheck, X, FileEdit } from 'lucide-react';
import { Enquiry } from '../types';

interface AdminPortalProps {
  onClose: () => void;
  enquiries: Enquiry[];
  onUpdateEnquiries: (updatedList: Enquiry[]) => void;
}

export default function AdminPortal({ onClose, enquiries, onUpdateEnquiries }: AdminPortalProps) {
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
      onUpdateEnquiries([]); // App will load initial seed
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
      case 'new': return 'bg-blue-100 text-blue-850 border border-blue-200';
      case 'reviewed': return 'bg-amber-100 text-amber-850 border border-amber-200';
      case 'contacted': return 'bg-purple-100 text-purple-850 border border-purple-200';
      case 'admitted': return 'bg-emerald-100 text-emerald-850 border border-emerald-250';
      case 'archived': return 'bg-slate-100 text-slate-500 border border-slate-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0f2027]/70 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-6xl h-[85vh] flex flex-col overflow-hidden"
      >
        {/* Header bar */}
        <div className="bg-gradient-to-r from-[#0f2027] via-[#152e37] to-[#203a43] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#ffb703] p-1.5 rounded-lg text-[#0f2027]">
              <Shield size={20} />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">Chauhans Administration Counseling Console</h3>
              <p className="text-slate-300 text-xs mt-0.5">Manage live parents admissions interactions and counseling reports</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full cursor-pointer transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {!isAuthenticated ? (
          /* Authentication Screen */
          <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50 max-w-md mx-auto w-full">
            <div className="bg-[#0f2027] text-[#ffb703] p-5 rounded-full mb-4 shadow-md">
              <Key size={32} />
            </div>
            <h4 className="font-display font-bold text-slate-800 text-lg mb-1">Administrative Sign In</h4>
            <p className="text-xs text-slate-500 text-center mb-6 leading-relaxed">
              Counselors and office administrators must authenticate to access parent telephone records, admission messages, and fee projections.
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Administrative Password</label>
                <input
                  type="password"
                  placeholder="Enter Password (admin123)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#ffb703] text-center"
                  required
                />
                {loginError && (
                  <p className="text-red-600 font-medium text-[11px] mt-1 text-center">{loginError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#0f2027] hover:bg-[#1a3541] text-[#ffb703] font-bold py-2.5 rounded-lg text-xs cursor-pointer tracking-wider uppercase shadow-md active:scale-98 transition-all"
              >
                Unlock Secure Console
              </button>
            </form>

            <div className="mt-8 border-t border-slate-200 pt-4 w-full text-center">
              <span className="text-[10px] text-slate-400 block mb-2">Auditor / Examiner Quick Access</span>
              <button
                onClick={bypassLogin}
                className="text-xs bg-amber-500/10 hover:bg-[#ffb703]/20 text-amber-800 border border-amber-300/40 px-3 py-1.5 rounded font-semibold cursor-pointer transition-all"
              >
                🔒 Instant Demo Auto-Login
              </button>
            </div>
          </div>
        ) : (
          /* Premium Console UI */
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
            
            {/* Top Row: Mini Metrics Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-white border-b border-slate-150">
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg">
                <span className="text-[10px] text-slate-450 font-bold block uppercase tracking-wider">Total Enquiries</span>
                <span className="text-xl font-bold text-[#0f2027] block mt-0.5">{stats.total}</span>
              </div>
              <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-lg">
                <span className="text-[10px] text-blue-600 font-bold block uppercase tracking-wider">New Incoming</span>
                <span className="text-xl font-bold text-blue-800 block mt-0.5">{stats.new}</span>
              </div>
              <div className="bg-purple-50/50 border border-purple-100 p-3 rounded-lg">
                <span className="text-[10px] text-purple-600 font-bold block uppercase tracking-wider">Counselor Contacted</span>
                <span className="text-xl font-bold text-purple-800 block mt-0.5">{stats.contacted}</span>
              </div>
              <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-lg flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-emerald-600 font-bold block uppercase tracking-wider">Converted Admitted</span>
                  <span className="text-xl font-bold text-emerald-800 block mt-0.5">{stats.admitted}</span>
                </div>
                <span className="text-[10px] bg-emerald-100/70 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                  {stats.total > 0 ? `${Math.round((stats.admitted / stats.total) * 100)}%` : '0%'} Conversion
                </span>
              </div>
            </div>

            {/* Middle Row: Search and Filters */}
            <div className="p-4 bg-white border-b border-slate-150 flex flex-col md:flex-row gap-3 items-center justify-between">
              
              {/* Search Bar */}
              <div className="relative w-full md:w-72">
                <Search size={14} className="absolute left-3 top-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search family name, email, phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-180 rounded-lg pl-9 pr-3 py-2 text-xs outline-none focus:border-[#ffb703] focus:bg-white"
                />
              </div>

              {/* Advanced Controls */}
              <div className="flex flex-wrap w-full md:w-auto items-center gap-2">
                
                {/* Status Filter */}
                <div className="flex items-center gap-1">
                  <Filter size={11} className="text-slate-450" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-180 rounded px-2 py-1.5 text-[11px] font-medium text-slate-700 outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">🆕 New / Pending</option>
                    <option value="reviewed">📝 Reviewed</option>
                    <option value="contacted">📞 Contacted</option>
                    <option value="admitted">🎓 Admitted</option>
                    <option value="archived">📁 Archived</option>
                  </select>
                </div>

                {/* Grade Filter */}
                <select
                  value={gradeFilter}
                  onChange={(e) => setGradeFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-180 rounded px-2 py-1.5 text-[11px] font-medium text-slate-700 outline-none max-w-40"
                >
                  <option value="all">All Classes</option>
                  {uniqueGrades.map((g) => (
                    <option key={g} value={g}>{g.split(' (')[0]}</option>
                  ))}
                </select>

                {/* Reset Data Helper */}
                <button
                  type="button"
                  onClick={handleResetDemoData}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-650 hover:text-slate-800 border border-slate-200 px-3 py-1.5 rounded text-[11px] font-semibold cursor-pointer flex items-center gap-1.5 ml-auto transition-all"
                  title="Clear storage and reload sample entries"
                >
                  <RefreshCw size={11} /> Reset Board
                </button>
              </div>
            </div>

            {/* Bottom Row: Core Enquiries Table */}
            <div className="flex-1 overflow-y-auto">
              {filteredEnquiries.length === 0 ? (
                <div className="p-16 text-center text-slate-400 space-y-2">
                  <ClipboardList size={48} className="mx-auto opacity-30 text-[#0f2027]" />
                  <p className="font-semibold text-slate-700 text-sm">No Parent Enquiries Located</p>
                  <p className="text-xs max-w-md mx-auto">
                    No results match your active filter profiles. Try submitting a parent request on the main form, then evaluate records directly here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-150 bg-white">
                  {filteredEnquiries.map((eq) => (
                    <div 
                      key={eq.id}
                      className={`p-5 flex flex-col xl:flex-row gap-5 transition-all hover:bg-slate-50/50 ${
                        eq.status === 'new' ? 'border-l-4 border-blue-500' : ''
                      }`}
                    >
                      {/* Family details column */}
                      <div className="xl:w-1/4 space-y-2 flex-shrink-0">
                        <div className="flex items-center gap-1 bg-slate-100 text-[#0f2027] font-bold px-2 py-1 rounded inline-block text-[11px]">
                          🎓 {eq.grade}
                        </div>
                        
                        <div className="space-y-1">
                          <h5 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                            <User size={13} className="text-slate-400" />
                            {eq.studentName}
                          </h5>
                          <p className="text-xs text-slate-500 font-medium">Parent: {eq.parentName}</p>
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

                      {/* Parent message & Counseling notes */}
                      <div className="flex-1 space-y-3">
                        <div className="bg-slate-50 rounded-lg p-3 text-xs border border-slate-100 relative">
                          <div className="absolute top-1 right-2 text-[9px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                            <MessageSquare size={9} /> Parent Inquiry
                          </div>
                          <p className="text-slate-700 italic pr-12">"{eq.message}"</p>
                          <div className="text-[10px] text-amber-700 font-semibold mt-1">
                            Academic Session Preference: {eq.academicYear || '2026-27'}
                          </div>
                        </div>

                        {/* COUNSELOR notes editor */}
                        <div className="bg-amber-500/5 hover:bg-amber-500/10 border border-amber-200/50 rounded-lg p-3 text-xs transition-all">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-[#0f2027] flex items-center gap-1">
                              <FileEdit size={12} className="text-amber-600" /> Counseling Logs &amp; Screening Status
                            </span>
                            {editingEnquiryId !== eq.id && (
                              <button
                                onClick={() => handleStartEditingNotes(eq)}
                                className="text-[10px] text-amber-800 font-bold hover:underline cursor-pointer"
                              >
                                {eq.adminNotes ? '✏️ Edit Notes' : '✏️ Append counselors report'}
                              </button>
                            )}
                          </div>

                          {editingEnquiryId === eq.id ? (
                            <div className="space-y-2 mt-1.5">
                              <textarea
                                value={tempNotes}
                                onChange={(e) => setTempNotes(e.target.value)}
                                placeholder="E.g., Spoke with mother. Kid cleared written test with 92% score. Next meeting on Sat."
                                className="w-full bg-white border border-slate-300 rounded p-2 text-xs outline-none focus:border-[#ffb703]"
                                rows={2}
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
                                  Save Logs
                                </button>
                              </div>
                            </div>
                          ) : (
                            <p className="text-slate-600 text-[11px] leading-relaxed">
                              {eq.adminNotes ? eq.adminNotes : 'No interactive counselor logs saved yet. Spoken to the family? Save dates, results, or special notes here.'}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Status & Actions Column */}
                      <div className="xl:w-48 flex flex-row xl:flex-col justify-between xl:justify-center items-center xl:items-stretch gap-2.5 flex-shrink-0 xl:border-l xl:border-slate-100 xl:pl-5">
                        
                        {/* Current Status tag */}
                        <div className="text-center xl:text-left">
                          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">Enquiry Status</span>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold block text-center ${getStatusBadgeClass(eq.status)}`}>
                            {eq.status === 'new' ? '🆕 New Parent' : 
                             eq.status === 'reviewed' ? '📝 Reviewed' : 
                             eq.status === 'contacted' ? '📞 Contacted' : 
                             eq.status === 'admitted' ? '🎓 Admitted' : '📁 Archived'}
                          </span>
                        </div>

                        {/* Interactive Status Transition buttons */}
                        <div className="space-y-1 w-full max-w-32 xl:max-w-none">
                          <span className="text-[9px] text-slate-400 font-semibold block uppercase">Action Pipeline</span>
                          <div className="grid grid-cols-2 gap-1">
                            <button
                              onClick={() => handleUpdateStatus(eq.id, 'reviewed')}
                              className="bg-slate-100 hover:bg-slate-250 border border-slate-200 text-slate-700 font-bold py-1 px-1.5 rounded text-[9px] text-center cursor-pointer"
                              title="Set to Reviewed"
                            >
                              Review
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(eq.id, 'contacted')}
                              className="bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-850 font-bold py-1 px-1.5 rounded text-[9px] text-center cursor-pointer"
                              title="Log Phone Interaction Completed"
                            >
                              Call Log
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(eq.id, 'admitted')}
                              className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-850 font-bold py-1 px-1.5 rounded text-[9px] text-center cursor-pointer col-span-2"
                              title="Admit Student"
                            >
                              🎉 Convert Admit Passed
                            </button>
                          </div>
                        </div>

                        {/* Trash Action */}
                        <button
                          onClick={() => handleDeleteEnquiry(eq.id)}
                          className="text-red-500 hover:text-red-700 bg-red-100/30 hover:bg-red-100/80 p-1.5 rounded self-center xl:self-end cursor-pointer transition-all"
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
    </div>
  );
}
