/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Enquiry {
  id: string;
  parentName: string;
  studentName: string;
  email: string;
  phone: string;
  grade: string;
  academicYear: string;
  message: string;
  status: 'new' | 'reviewed' | 'contacted' | 'admitted' | 'archived';
  timestamp: string;
  adminNotes?: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  category: 'Academics' | 'Sports' | 'Arts' | 'Admissions' | 'Exhibition';
  description: string;
  badge?: string;
}

export interface FeeStructure {
  gradeGroup: string;
  grades: string[];
  annualTuitionFee: number;
  registrationFee: number;
  developmentCharges: number;
  sportsLabFee: number;
}

export interface Testimonial {
  id: string;
  author: string;
  role: 'Parent' | 'Alumnus' | 'Student';
  relation?: string;
  comment: string;
  rating: number;
  avatarSeed: string;
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  description: string;
  iconName: string;
}
