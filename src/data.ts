/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SchoolEvent, FeeStructure, Testimonial, Achievement } from './types';

export const GRADES_LIST = [
  'Nursery / Preschool',
  'Kindergarten (KG)',
  'Class I - V (Primary)',
  'Class VI - VIII (Middle School)',
  'Class IX - X (Secondary)',
  'Class XI - XII (Senior Secondary - Science)',
  'Class XI - XII (Senior Secondary - Commerce)',
  'Class XI - XII (Senior Secondary - Humanities)'
];

export const INITIAL_EVENTS: SchoolEvent[] = [
  {
    id: 'ev-1',
    title: 'Annual Science & Robotic Exhibition',
    date: 'July 15, 2026',
    time: '09:00 AM - 02:30 PM',
    category: 'Exhibition',
    description: 'Students showcase interactive smart robots, sustainable energy models, and creative chemistry wonders. Open to parents and visitors.',
    badge: 'Popular'
  },
  {
    id: 'ev-2',
    title: 'Admission Interactive Seminar',
    date: 'June 28, 2026',
    time: '11:00 AM - 01:00 PM',
    category: 'Admissions',
    description: 'In-person meeting with our Principal and coordinators discussing the 2026-27 NEP aligned syllabus and teaching methodologies.',
    badge: 'Highly Recommended'
  },
  {
    id: 'ev-3',
    title: 'Inter-School Sports Olympiad',
    date: 'August 08, 2026',
    time: '08:00 AM - 04:00 PM',
    category: 'Sports',
    description: 'Chauhans Sports Complex hosts over 25 schools for Athletics, Swimming, Lawn Tennis, and Basketball tourneys.',
    badge: 'Upcoming'
  },
  {
    id: 'ev-4',
    title: 'Vedic Math & Mental Calculus Workshop',
    date: 'June 22, 2026',
    time: '10:00 AM - 12:00 PM',
    category: 'Academics',
    description: 'Boost speed, accuracy, and confidence with ancient shortcuts taught by elite computational math geniuses.',
    badge: 'Academic'
  },
  {
    id: 'ev-5',
    title: 'Rhapsody: Annual Cultural & Art Fest',
    date: 'September 12, 2026',
    time: '04:00 PM - 08:30 PM',
    category: 'Arts',
    description: 'A stellar evening of theatrical dramatics, Hindustani classical symphonies, contemporary dance ensembles, and painting auctions.',
    badge: 'Cultural Highlight'
  }
];

export const FEE_STRUCTURES: FeeStructure[] = [
  {
    gradeGroup: 'Preschool & KG',
    grades: ['Nursery / Preschool', 'Kindergarten (KG)'],
    annualTuitionFee: 68000,
    registrationFee: 2500,
    developmentCharges: 12000,
    sportsLabFee: 6000
  },
  {
    gradeGroup: 'Primary (Classes I - V)',
    grades: ['Class I - V (Primary)'],
    annualTuitionFee: 84000,
    registrationFee: 2500,
    developmentCharges: 15000,
    sportsLabFee: 10000
  },
  {
    gradeGroup: 'Middle School (Classes VI - VIII)',
    grades: ['Class VI - VIII (Middle School)'],
    annualTuitionFee: 96000,
    registrationFee: 3000,
    developmentCharges: 18000,
    sportsLabFee: 14000
  },
  {
    gradeGroup: 'Secondary (Classes IX - X)',
    grades: ['Class IX - X (Secondary)'],
    annualTuitionFee: 110000,
    registrationFee: 3000,
    developmentCharges: 20000,
    sportsLabFee: 18000
  },
  {
    gradeGroup: 'Senior Secondary (Science)',
    grades: ['Class XI - XII (Senior Secondary - Science)'],
    annualTuitionFee: 135000,
    registrationFee: 4000,
    developmentCharges: 22000,
    sportsLabFee: 25000
  },
  {
    gradeGroup: 'Senior Secondary (Commerce & Humanities)',
    grades: ['Class XI - XII (Senior Secondary - Commerce)', 'Class XI - XII (Senior Secondary - Humanities)'],
    annualTuitionFee: 120000,
    registrationFee: 4000,
    developmentCharges: 22000,
    sportsLabFee: 15000
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Dr. Ramesh Sharma',
    role: 'Parent',
    relation: 'Father of Divya (Class IX)',
    comment: 'The focus on ethical values paired with cutting-edge technology and sports is remarkable here. Our daughter Divya has excelled incredibly in tennis while maintaining key ranks in chemistry Olympiads.',
    rating: 5,
    avatarSeed: 'ramesh_sharma'
  },
  {
    id: 'test-2',
    author: 'Meenakshi Iyer',
    role: 'Parent',
    relation: 'Mother of Aarav (Class III)',
    comment: 'We moved here from Chennai and found the transition extremely supportive. The faculty members are patient and provide meticulous, individual feedback to help every child learn at their optimal pace.',
    rating: 5,
    avatarSeed: 'meena'
  },
  {
    id: 'test-3',
    author: 'Kabir Chauhan',
    role: 'Alumnus',
    relation: 'Batch of 2021, currently at IIT Delhi',
    comment: 'The mentoring for JEE prep at The Chauhans School was exceptional. The teachers did not just lecture; they built my core analytical foundations, which help me to this day in my Computer Science major.',
    rating: 5,
    avatarSeed: 'kabir'
  },
  {
    id: 'test-4',
    author: 'Rajesh and Simran Kapoor',
    role: 'Parent',
    relation: 'Parents of Kabir (Class VI) & Navya (KG)',
    comment: 'Finding a school that can challenge our middle-schooler with coding and simultaneously nurture our kindergartener with warmth was tough. This school achieves that balance flawlessly.',
    rating: 5,
    avatarSeed: 'kapoors'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Top Board Results',
    metric: '98.4%',
    description: 'School batting average in CBSE Class XII boards, with 40+ students scoring above 95%.',
    iconName: 'Award'
  },
  {
    id: 'ach-2',
    title: 'Elite Educators',
    metric: '18:1',
    description: 'Low student-to-teacher ratio ensuring custom developmental plans for every young mind.',
    iconName: 'Users'
  },
  {
    id: 'ach-3',
    title: 'Modern Sports Complex',
    metric: '3.5 Acres',
    description: 'Standard Olympic-size swimming pool, synthetic lawn tennis courts, and smart gym rooms.',
    iconName: 'Trophy'
  },
  {
    id: 'ach-4',
    title: 'University Placements',
    metric: '100%',
    description: 'Graduates successfully accepted into elite institutions including IITs, DU, Oxford, and Stanford.',
    iconName: 'GraduationCap'
  }
];
