
import React from 'react';
import { NavLink, StatItem, AcademicSection, Step } from './types';

export const COLORS = {
  RED: '#E31E24',
  BLACK: '#000000',
  WHITE: '#FFFFFF',
  GRAY_LIGHT: '#F3F4F6'
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Contact', path: '/contact' },
];

export const STATS: StatItem[] = [
  { value: '600+', label: 'A-Grades Annually', icon: 'fa-graduation-cap' },
  { value: '30+', label: 'Years Excellence', icon: 'fa-calendar-check' },
  { value: '5000+', label: 'Alumni Network', icon: 'fa-users' },
  { value: '100%', label: 'Board Result', icon: 'fa-chart-line' },
];

export const ACADEMIC_DATA: AcademicSection[] = [
  {
    title: 'Secondary Education',
    board: 'BSEK (Board of Secondary Education Karachi)',
    description: 'Providing a rigorous academic foundation with focus on Science, Computer, and General groups.',
    features: ['Regular Mock Exams', 'Practical Labs', 'Character Building'],
    image: '/images/school_day.jpg'
  },
  {
    title: 'Higher Secondary (College)',
    board: 'Ziauddin Examination Board',
    description: 'Preparing students for professional degrees with intensive coaching in Pre-Medical, Pre-Engineering, and Commerce.',
    features: ['Career Counseling', 'University Prep', 'Specialized Faculty'],
    image: '/images/farewell_day.jpg'
  },
  {
    title: 'Technical Education',
    board: 'SBTE (Sindh Board of Technical Education)',
    description: 'Empowering students with vocational skills and technical expertise for the modern industrial workforce.',
    features: ['Skill Development', 'Industrial Visits', 'Certification'],
    image: '/images/paint_day.jpg'
  }
];

export const ADMISSION_STEPS: Step[] = [
  { id: 1, title: 'Visit', description: 'Experience our campus life and facilities firsthand.', icon: 'fa-school' },
  { id: 2, title: 'Assessment', description: 'Academic evaluation to determine current skill level.', icon: 'fa-file-signature' },
  { id: 3, title: 'Documentation', description: 'Submission of previous transcripts and identification.', icon: 'fa-paste' },
  { id: 4, title: 'Enrollment', description: 'Formal registration and welcome to the academy.', icon: 'fa-user-check' }
];
