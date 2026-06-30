'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import {
  TrendingUp, Building2, CreditCard, DollarSign, User, Shield, HelpCircle,
  FileCheck, Calendar, Activity, AlertCircle, Plus, Eye, CheckCircle2,
  Clock, ArrowUpRight, Wallet, ArrowRight, Bell, ClipboardList, Info,
  Filter, Search, Mail, Phone, ExternalLink, ShieldAlert, Settings,
  Download, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Home, X, MessageCircle
} from 'lucide-react';

export default function StaffDashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080d1a] flex items-center justify-center text-white">Loading...</div>}>
      <StaffDashboardContent />
    </Suspense>
  );
}

function StaffDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTab = searchParams.get('tab') || 'dashboard';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Sync tab state with URL query parameter
  useEffect(() => {
    const tab = searchParams.get('tab');
    setActiveTab(tab || 'dashboard');
  }, [searchParams]);

  // Mock State for Staff
  const [stats, setStats] = useState({
    pendingRequests: 5,
    activeInspections: 3,
    outstandingEMIAlerts: 2,
    collectedThisMonth: 1240000,
  });

  const [loanRequests, setLoanRequests] = useState([
    {
      id: 'req-1',
      borrowerName: 'Amit Kumar',
      initials: 'AK',
      avatarColor: 'from-indigo-500 to-violet-600',
      email: 'amit@example.com',
      phone: '+91 99887 76655',
      propertyTitle: '3BHK Flat, Whitefield',
      propertyType: 'Residential',
      propertyValue: 7500000,
      requestedAmount: 4500000,
      tenureMonths: 120,
      cibilScore: 780,
      aiRiskScore: 18,
      aiEligibility: 92,
      aiValuation: 7200000,
      status: 'pending-inspection',
      priority: 'High',
      assignedStaff: 'Rahul Sen',
      verificationProgress: 35,
      submittedAt: '2026-06-20',
      activityLog: [
        { action: 'Application Submitted', time: '2026-06-20 09:00', by: 'Borrower' },
        { action: 'Document Review Started', time: '2026-06-21 11:30', by: 'Rahul Sen' },
        { action: 'Pending Field Inspection', time: '2026-06-22 10:00', by: 'System' },
      ],
    },
    {
      id: 'req-2',
      borrowerName: 'Rohan Mehta',
      initials: 'RM',
      avatarColor: 'from-emerald-500 to-teal-600',
      email: 'rohan@example.com',
      phone: '+91 91234 56789',
      propertyTitle: 'Commercial Plot, Hebbal',
      propertyType: 'Commercial',
      propertyValue: 12000000,
      requestedAmount: 8000000,
      tenureMonths: 180,
      cibilScore: 690,
      aiRiskScore: 38,
      aiEligibility: 78,
      aiValuation: 11500000,
      status: 'pending-inspection',
      priority: 'Medium',
      assignedStaff: 'Priya Sharma',
      verificationProgress: 20,
      submittedAt: '2026-06-22',
      activityLog: [
        { action: 'Application Submitted', time: '2026-06-22 14:00', by: 'Borrower' },
        { action: 'Automated Pre-screening Done', time: '2026-06-22 14:05', by: 'System Engine' },
        { action: 'Awaiting Field Inspection', time: '2026-06-23 09:00', by: 'System' },
      ],
    },
    {
      id: 'req-3',
      borrowerName: 'Suresh Patel',
      initials: 'SP',
      avatarColor: 'from-amber-500 to-orange-600',
      email: 'suresh@example.com',
      phone: '+91 98989 89898',
      propertyTitle: 'Residential Plot, Electronic City',
      propertyType: 'Plot',
      propertyValue: 5000000,
      requestedAmount: 3500000,
      tenureMonths: 120,
      cibilScore: 720,
      aiRiskScore: 24,
      aiEligibility: 86,
      aiValuation: 4800000,
      status: 'field-checked',
      priority: 'Low',
      assignedStaff: 'Rahul Sen',
      verificationProgress: 75,
      submittedAt: '2026-06-23',
      activityLog: [
        { action: 'Application Submitted', time: '2026-06-23 10:00', by: 'Borrower' },
        { action: 'Field Inspection Done', time: '2026-06-24 15:00', by: 'Rahul Sen' },
        { action: 'Documents Verified', time: '2026-06-25 11:00', by: 'Rahul Sen' },
        { action: 'Awaiting Final Approval', time: '2026-06-25 16:00', by: 'System' },
      ],
    },
    {
      id: 'req-4',
      borrowerName: 'Priya Sharma',
      initials: 'PS',
      avatarColor: 'from-pink-500 to-rose-600',
      email: 'priya@example.com',
      phone: '+91 87654 32100',
      propertyTitle: '2BHK Apartment, Indiranagar',
      propertyType: 'Residential',
      propertyValue: 6500000,
      requestedAmount: 4000000,
      tenureMonths: 120,
      cibilScore: 810,
      aiRiskScore: 12,
      aiEligibility: 95,
      aiValuation: 6300000,
      status: 'approved',
      priority: 'Low',
      assignedStaff: 'Priya Sharma',
      verificationProgress: 100,
      submittedAt: '2026-06-15',
      activityLog: [
        { action: 'Application Submitted', time: '2026-06-15 09:00', by: 'Borrower' },
        { action: 'Inspection Completed', time: '2026-06-17 11:00', by: 'Priya Sharma' },
        { action: 'Final Approval Granted', time: '2026-06-18 14:00', by: 'Admin' },
      ],
    },
    {
      id: 'req-5',
      borrowerName: 'Vikram Singh',
      initials: 'VS',
      avatarColor: 'from-sky-500 to-blue-600',
      email: 'vikram@example.com',
      phone: '+91 97766 55443',
      propertyTitle: 'Industrial Warehouse, Peenya',
      propertyType: 'Industrial',
      propertyValue: 18000000,
      requestedAmount: 12000000,
      tenureMonths: 240,
      cibilScore: 540,
      aiRiskScore: 72,
      aiEligibility: 45,
      aiValuation: 16000000,
      status: 'rejected',
      priority: 'High',
      assignedStaff: 'Rahul Sen',
      verificationProgress: 60,
      submittedAt: '2026-06-10',
      activityLog: [
        { action: 'Application Submitted', time: '2026-06-10 10:00', by: 'Borrower' },
        { action: 'High Risk Flagged by System', time: '2026-06-10 10:05', by: 'System Engine' },
        { action: 'Inspection Attempted', time: '2026-06-12 14:00', by: 'Rahul Sen' },
        { action: 'Rejected — Low CIBIL', time: '2026-06-14 09:00', by: 'Admin' },
      ],
    },
  ]);

  // ── Loan Requests Tab UI State ──
  const [lrSearch, setLrSearch] = useState('');
  const [lrStatusFilter, setLrStatusFilter] = useState('all');
  const [lrPriorityFilter, setLrPriorityFilter] = useState('all');
  const [lrSortBy, setLrSortBy] = useState('date-desc');
  const [lrPage, setLrPage] = useState(1);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const LR_PER_PAGE = 3;

  const [activeLoans] = useState([
    { id: 'loan-1', loanNumber: 'LBL000042', borrower: 'Arjun Sharma', initials: 'AS', avatarColor: 'from-indigo-500 to-violet-600', email: 'arjun@example.com', propertyType: 'Residential', property: '3BHK Villa, Koramangala', amount: 5000000, rate: 9.8, paidEMIs: 3, totalEMIs: 180, pendingEMIs: 177, emiMonthly: 52500, nextDueDate: '2026-07-05', status: 'active', outstanding: 4893800, onTime: true },
    { id: 'loan-2', loanNumber: 'LBL000045', borrower: 'Priya Nair', initials: 'PN', avatarColor: 'from-pink-500 to-rose-600', email: 'priya.nair@example.com', propertyType: 'Residential', property: '1BHK Apartment, Indiranagar', amount: 2500000, rate: 10.2, paidEMIs: 12, totalEMIs: 60, pendingEMIs: 48, emiMonthly: 32800, nextDueDate: '2026-07-08', status: 'active', outstanding: 2100000, onTime: true },
    { id: 'loan-3', loanNumber: 'LBL000048', borrower: 'Rajesh Gupta', initials: 'RG', avatarColor: 'from-amber-500 to-orange-600', email: 'rajesh@example.com', propertyType: 'Industrial', property: 'Industrial Warehouse, Peenya', amount: 15000000, rate: 11.0, paidEMIs: 0, totalEMIs: 120, pendingEMIs: 120, emiMonthly: 185000, nextDueDate: '2026-07-01', status: 'active', outstanding: 15000000, onTime: false },
    { id: 'loan-4', loanNumber: 'LBL000051', borrower: 'Kavita Joshi', initials: 'KJ', avatarColor: 'from-emerald-500 to-teal-600', email: 'kavita@example.com', propertyType: 'Commercial', property: 'Office Space, MG Road', amount: 8000000, rate: 10.5, paidEMIs: 24, totalEMIs: 120, pendingEMIs: 96, emiMonthly: 98000, nextDueDate: '2026-07-10', status: 'active', outstanding: 6720000, onTime: true },
    { id: 'loan-5', loanNumber: 'LBL000055', borrower: 'Suresh Kumar', initials: 'SK', avatarColor: 'from-sky-500 to-blue-600', email: 'suresh.k@example.com', propertyType: 'Residential', property: '4BHK House, Banashankari', amount: 12000000, rate: 9.5, paidEMIs: 6, totalEMIs: 240, pendingEMIs: 234, emiMonthly: 121000, nextDueDate: '2026-07-03', status: 'overdue', outstanding: 11640000, onTime: false },
    { id: 'loan-6', loanNumber: 'LBL000058', borrower: 'Meena Reddy', initials: 'MR', avatarColor: 'from-violet-500 to-purple-600', email: 'meena@example.com', propertyType: 'Plot', property: 'Residential Plot, Yelahanka', amount: 3500000, rate: 10.8, paidEMIs: 18, totalEMIs: 60, pendingEMIs: 42, emiMonthly: 46000, nextDueDate: '2026-07-15', status: 'active', outstanding: 2730000, onTime: true },
  ]);

  // ── Active Loans Tab UI State ──
  const [alSearch, setAlSearch] = useState('');
  const [alStatusFilter, setAlStatusFilter] = useState('all');
  const [alSortBy, setAlSortBy] = useState('loan-asc');
  const [alPage, setAlPage] = useState(1);
  const AL_PER_PAGE = 5;

  // ── Borrowers Tab Mock State ──
  const [borrowersList, setBorrowersList] = useState([
    { id: 'req-1', borrowerName: 'Rahul Kumar', phone: '9876543210', loanId: 'LB1023', status: 'active', loanAmount: 500000, emiAmount: 12500, nextDue: '28 Jun 2026', nextDueStatus: 'in 5 days', initials: 'RK', avatarColor: 'from-blue-500 to-indigo-600', staff: 'Arjun Sharma' },
    { id: 'req-2', borrowerName: 'Anitha Reddy', phone: '9123456780', loanId: 'LB1045', status: 'pending', loanAmount: 3500000, emiAmount: 0, nextDue: '-', nextDueStatus: '', initials: 'AR', avatarColor: 'from-amber-500 to-orange-600', staff: 'Neha Verma' },
    { id: 'req-3', borrowerName: 'Karan Singh', phone: '9988776655', loanId: 'LB1056', status: 'overdue', loanAmount: 420000, emiAmount: 8200, nextDue: '20 Jun 2026', nextDueStatus: '3 days overdue', initials: 'KS', avatarColor: 'from-rose-500 to-pink-600', staff: 'Arjun Sharma' },
    { id: 'req-4', borrowerName: 'Priya Desai', phone: '9012345678', loanId: 'LB1077', status: 'active', loanAmount: 600000, emiAmount: 15000, nextDue: '02 Jul 2026', nextDueStatus: 'in 9 days', initials: 'PD', avatarColor: 'from-teal-500 to-emerald-600', staff: 'Neha Verma' },
    { id: 'req-5', borrowerName: 'Ramesh Patel', phone: '9898989898', loanId: 'LB1088', status: 'active', loanAmount: 280000, emiAmount: 7000, nextDue: '30 Jun 2026', nextDueStatus: 'in 7 days', initials: 'RP', avatarColor: 'from-indigo-500 to-purple-600', staff: 'Vikram Singh' },
    { id: 'req-6', borrowerName: 'Vikram Malhotra', phone: '9876501234', loanId: 'LB1090', status: 'closed', loanAmount: 150000, emiAmount: 0, nextDue: '-', nextDueStatus: 'Fully Paid', initials: 'VM', avatarColor: 'from-slate-500 to-slate-700', staff: 'Suresh Sharma' },
    { id: 'req-7', borrowerName: 'Neha Gupta', phone: '9443322110', loanId: 'LB1095', status: 'defaulter', loanAmount: 800000, emiAmount: 16500, nextDue: '05 Jun 2026', nextDueStatus: '24 days overdue', initials: 'NG', avatarColor: 'from-red-600 to-rose-700', staff: 'Arjun Sharma' },
  ]);

  const [borSearch, setBorSearch] = useState('');
  const [borStatusFilter, setBorStatusFilter] = useState('all');
  const [borSortBy, setBorSortBy] = useState('name-asc');
  const [borPage, setBorPage] = useState(1);
  const BOR_PER_PAGE = 5;

  const [properties, setProperties] = useState([
    {
      id: 'prop-1',
      title: '3BHK Flat, Whitefield',
      location: 'Whitefield, Bangalore, Karnataka',
      owner: 'Amit Kumar',
      type: 'Residential Apartment',
      area: 1600,
      declaredVal: 7500000,
      aiVal: 7200000,
      status: 'pending-inspection',
      loanId: 'LB1023',
      inspector: 'Vikram Singh',
      inspectionDate: '26 May 2024',
      marketTrend: 'Stable',
      aiConfidence: 96,
      avatarColor: 'from-blue-600 to-indigo-700',
      documents: [
        { name: 'Sale Deed', status: 'Verified', check: true },
        { name: 'Title Certificate', status: 'Verified', check: true },
        { name: 'Encumbrance Cert.', status: 'Verified', check: true },
        { name: 'Property Tax Receipt', status: 'Pending', check: false },
        { name: 'Building Plan', status: 'Verified', check: true },
        { name: 'Latest Photos', status: 'Uploaded', check: true },
      ],
      timeline: [
        { label: 'Inspection Scheduled', date: '22 May 2024', active: true },
        { label: 'Field Check In Progress', date: 'In Progress', active: true },
        { label: 'Report Pending', date: 'Upcoming', active: false },
        { label: 'Final Review', date: 'Upcoming', active: false },
        { label: 'Decision', date: 'Upcoming', active: false },
      ]
    },
    {
      id: 'prop-2',
      title: 'Commercial Plot, Hebbal',
      location: 'Hebbal, Bangalore, Karnataka',
      owner: 'Rohan Mehta',
      type: 'Commercial Plot',
      area: 3600,
      declaredVal: 12000000,
      aiVal: 11500000,
      status: 'pending-inspection',
      loanId: 'LB1045',
      inspector: 'Rahul Sen',
      inspectionDate: '28 May 2024',
      marketTrend: 'Upward',
      aiConfidence: 92,
      avatarColor: 'from-emerald-600 to-teal-700',
      documents: [
        { name: 'Sale Deed', status: 'Verified', check: true },
        { name: 'Title Certificate', status: 'Verified', check: true },
        { name: 'Encumbrance Cert.', status: 'Pending', check: false },
        { name: 'Property Tax Receipt', status: 'Pending', check: false },
        { name: 'Building Plan', status: 'Verified', check: true },
        { name: 'Latest Photos', status: 'Uploaded', check: true },
      ],
      timeline: [
        { label: 'Inspection Scheduled', date: '24 May 2024', active: true },
        { label: 'Field Check In Progress', date: 'In Progress', active: true },
        { label: 'Report Pending', date: 'Upcoming', active: false },
        { label: 'Final Review', date: 'Upcoming', active: false },
        { label: 'Decision', date: 'Upcoming', active: false },
      ]
    },
    {
      id: 'prop-3',
      title: 'Residential Plot, Electronic City',
      location: 'Electronic City, Bangalore, Karnataka',
      owner: 'Suresh Patel',
      type: 'Residential Plot',
      area: 2400,
      declaredVal: 5000000,
      aiVal: 4800000,
      status: 'verified',
      loanId: 'LB1088',
      inspector: 'Priya Sharma',
      inspectionDate: '24 May 2024',
      marketTrend: 'Stable',
      aiConfidence: 98,
      avatarColor: 'from-amber-500 to-orange-600',
      documents: [
        { name: 'Sale Deed', status: 'Verified', check: true },
        { name: 'Title Certificate', status: 'Verified', check: true },
        { name: 'Encumbrance Cert.', status: 'Verified', check: true },
        { name: 'Property Tax Receipt', status: 'Verified', check: true },
        { name: 'Building Plan', status: 'Verified', check: true },
        { name: 'Latest Photos', status: 'Uploaded', check: true },
      ],
      timeline: [
        { label: 'Inspection Scheduled', date: '20 May 2024', active: true },
        { label: 'Field Check Completed', date: '22 May 2024', active: true },
        { label: 'Report Submitted', date: '23 May 2024', active: true },
        { label: 'Final Review Completed', date: '24 May 2024', active: true },
        { label: 'Decision Granted', date: '24 May 2024', active: true },
      ]
    },
    {
      id: 'prop-4',
      title: 'Villa, Sarjapur Road',
      location: 'Sarjapur Road, Bangalore, Karnataka',
      owner: 'Nisha Hegde',
      type: 'Residential Villa',
      area: 3200,
      declaredVal: 16000000,
      aiVal: 15500000,
      status: 'on-hold',
      loanId: 'LB1092',
      inspector: 'Rahul Sen',
      inspectionDate: '27 May 2024',
      marketTrend: 'Upward',
      aiConfidence: 94,
      avatarColor: 'from-purple-650 to-pink-650',
      documents: [
        { name: 'Sale Deed', status: 'Verified', check: true },
        { name: 'Title Certificate', status: 'Pending', check: false },
        { name: 'Encumbrance Cert.', status: 'Verified', check: true },
        { name: 'Property Tax Receipt', status: 'Verified', check: true },
        { name: 'Building Plan', status: 'Verified', check: true },
        { name: 'Latest Photos', status: 'Uploaded', check: true },
      ],
      timeline: [
        { label: 'Inspection Scheduled', date: '25 May 2024', active: true },
        { label: 'Field Check On-hold', date: '26 May 2024', active: true },
        { label: 'Awaiting Document Clarification', date: 'Clarification Needed', active: true },
        { label: 'Final Review', date: 'Upcoming', active: false },
        { label: 'Decision', date: 'Upcoming', active: false },
      ]
    },
    {
      id: 'prop-5',
      title: 'Plot, Bannerghatta Road',
      location: 'Bannerghatta Road, Bangalore, Karnataka',
      owner: 'Sanjay Dutt',
      type: 'Commercial Plot',
      area: 4000,
      declaredVal: 9000000,
      aiVal: 8500000,
      status: 'rejected',
      loanId: 'LB1099',
      inspector: 'Vikram Singh',
      inspectionDate: '25 May 2024',
      marketTrend: 'Downward',
      aiConfidence: 89,
      avatarColor: 'from-rose-600 to-red-700',
      documents: [
        { name: 'Sale Deed', status: 'Verified', check: true },
        { name: 'Title Certificate', status: 'Rejected', check: false },
        { name: 'Encumbrance Cert.', status: 'Verified', check: true },
        { name: 'Property Tax Receipt', status: 'Verified', check: true },
        { name: 'Building Plan', status: 'Rejected', check: false },
        { name: 'Latest Photos', status: 'Uploaded', check: true },
      ],
      timeline: [
        { label: 'Inspection Scheduled', date: '21 May 2024', active: true },
        { label: 'Field Check Done', date: '23 May 2024', active: true },
        { label: 'Legal Discrepancy Found', date: 'Rejected', active: true },
        { label: 'Final Review', date: 'Completed', active: true },
        { label: 'Rejected', date: '25 May 2024', active: true },
      ]
    }
  ]);

  const [propSearch, setPropSearch] = useState('');
  const [propStatusFilter, setPropStatusFilter] = useState('all');
  const [selectedPropId, setSelectedPropId] = useState('prop-1');
  const [propActiveDetailTab, setPropActiveDetailTab] = useState('overview');

  const [emiAlerts, setEmiAlerts] = useState([
    {
      id: 'alert-1',
      borrower: 'Vikram Singh',
      phone: '+91 97766 55443',
      email: 'vikram@example.com',
      loanNumber: 'LBL000038',
      emiAmount: 38400,
      dueDate: '2026-06-15',
      daysOverdue: 14,
      status: 'overdue', // paid, due-today, upcoming, overdue, legal-notice
      priority: 'High', // Critical, High, Medium, Low
      reminderStatus: 'Sent', // Sent, Pending
      promiseDate: '2026-07-02',
      promisedAmount: 38400,
      promiseStatus: 'Active', // Active, Broken, Completed, N/A, Pending Payment
      lastContact: 'Yesterday',
      nextFollowUp: 'Tomorrow',
      collector: 'Staff A',
      notes: [
        { text: 'Requested extension due to salary delay', date: '2026-06-25', by: 'Staff A' },
        { text: 'Customer promised to clear full dues on July 2nd', date: '2026-06-26', by: 'Staff A' }
      ],
      reminderHistory: [
        { type: 'SMS', status: 'Delivered', date: '2026-06-16 09:30' },
        { type: 'Email', status: 'Opened', date: '2026-06-18 11:00' },
        { type: 'WhatsApp', status: 'Read', date: '2026-06-20 15:45' }
      ],
      attachments: ['Customer Documents'],
      initials: 'VS',
      avatarColor: 'from-blue-600 to-indigo-700'
    },
    {
      id: 'alert-2',
      borrower: 'Neha Sen',
      phone: '+91 94433 22110',
      email: 'neha@example.com',
      loanNumber: 'LBL000041',
      emiAmount: 22800,
      dueDate: '2026-06-24',
      daysOverdue: 5,
      status: 'overdue',
      priority: 'Medium',
      reminderStatus: 'Pending',
      promiseDate: '2026-06-30',
      promisedAmount: 22800,
      promiseStatus: 'Active',
      lastContact: 'Today',
      nextFollowUp: 'Tomorrow',
      collector: 'Staff B',
      notes: [
        { text: 'Customer promised to pay tomorrow', date: '2026-06-29', by: 'Staff B' }
      ],
      reminderHistory: [],
      attachments: [],
      initials: 'NS',
      avatarColor: 'from-emerald-600 to-teal-700'
    },
    {
      id: 'alert-3',
      borrower: 'Amit Kumar',
      phone: '+91 99887 76655',
      email: 'amit@example.com',
      loanNumber: 'LBL000035',
      emiAmount: 45000,
      dueDate: '2026-06-29',
      daysOverdue: 0,
      status: 'due-today',
      priority: 'Low',
      reminderStatus: 'Sent',
      promiseDate: '2026-06-29',
      promisedAmount: 45000,
      promiseStatus: 'Pending Payment',
      lastContact: 'Today',
      nextFollowUp: 'Today',
      collector: 'Staff A',
      notes: [
        { text: 'Initiated netbanking transfer. Awaiting clearance.', date: '2026-06-29', by: 'Staff A' }
      ],
      reminderHistory: [
        { type: 'WhatsApp', status: 'Read', date: '2026-06-29 10:15' }
      ],
      attachments: [],
      initials: 'AK',
      avatarColor: 'from-amber-500 to-orange-600'
    },
    {
      id: 'alert-4',
      borrower: 'Suresh Patel',
      phone: '+91 98989 89898',
      email: 'suresh@example.com',
      loanNumber: 'LBL000032',
      emiAmount: 32000,
      dueDate: '2026-07-05',
      daysOverdue: 0,
      status: 'upcoming',
      priority: 'Low',
      reminderStatus: 'Pending',
      promiseDate: '',
      promisedAmount: 0,
      promiseStatus: 'N/A',
      lastContact: '3 days ago',
      nextFollowUp: '2026-07-03',
      collector: 'Staff C',
      notes: [],
      reminderHistory: [],
      attachments: [],
      initials: 'SP',
      avatarColor: 'from-sky-550 to-blue-600'
    },
    {
      id: 'alert-5',
      borrower: 'Karan Singh',
      phone: '+91 99887 76600',
      email: 'karan@example.com',
      loanNumber: 'LBL000028',
      emiAmount: 50000,
      dueDate: '2026-06-10',
      daysOverdue: 19,
      status: 'legal-notice',
      priority: 'Critical',
      reminderStatus: 'Sent',
      promiseDate: '',
      promisedAmount: 0,
      promiseStatus: 'Broken',
      lastContact: 'Yesterday',
      nextFollowUp: 'Today',
      collector: 'Staff B',
      notes: [
        { text: 'Phone switched off. Dispatched physical legal notice.', date: '2026-06-24', by: 'Staff B' }
      ],
      reminderHistory: [
        { type: 'SMS', status: 'Delivered', date: '2026-06-12 09:00' },
        { type: 'Email', status: 'Opened', date: '2026-06-15 14:00' },
        { type: 'WhatsApp', status: 'Read', date: '2026-06-18 10:30' }
      ],
      attachments: ['Legal Notice', 'Customer Documents'],
      initials: 'KS',
      avatarColor: 'from-rose-600 to-red-700'
    },
    {
      id: 'alert-6',
      borrower: 'Priya Desai',
      phone: '+91 90123 45678',
      email: 'priya.desai@example.com',
      loanNumber: 'LBL000045',
      emiAmount: 15000,
      dueDate: '2026-06-28',
      daysOverdue: 0,
      status: 'paid',
      priority: 'Low',
      reminderStatus: 'Sent',
      promiseDate: '2026-06-28',
      promisedAmount: 15000,
      promiseStatus: 'Completed',
      lastContact: 'Today',
      nextFollowUp: 'N/A',
      collector: 'Staff C',
      notes: [
        { text: 'Payment receipt uploaded & verified.', date: '2026-06-28', by: 'Staff C' }
      ],
      reminderHistory: [
        { type: 'SMS', status: 'Delivered', date: '2026-06-27 12:00' }
      ],
      attachments: ['Payment Receipt'],
      initials: 'PD',
      avatarColor: 'from-purple-550 to-pink-600'
    }
  ]);

  // ── EMI Monitoring Tab UI State ──
  const [emiSearch, setEmiSearch] = useState('');
  const [emiStatusFilter, setEmiStatusFilter] = useState('all');
  const [emiPriorityFilter, setEmiPriorityFilter] = useState('all');
  const [emiCollectorFilter, setEmiCollectorFilter] = useState('all');
  const [emiSortBy, setEmiSortBy] = useState('due-desc');
  const [emiPage, setEmiPage] = useState(1);
  const [selectedEmiAlert, setSelectedEmiAlert] = useState<any>(null);
  const [selectedEmiIds, setSelectedEmiIds] = useState<string[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const EMI_PER_PAGE = 5;

  // ── Earnings Tab UI State ──
  const [earningsData, setEarningsData] = useState([
    {
      id: 'earn-1',
      loanId: 'LBL000038',
      borrowerName: 'Vikram Singh',
      loanAmount: 1500000,
      paymentReceived: 38400,
      paymentDate: '2026-06-25',
      status: 'Paid', // Paid, Pending, Processing, Failed
      paymentMethod: 'NetBanking (HDFC)',
      transactionId: 'TXN9908123',
      remarks: 'June installment cleared with standard late fee adjustment.',
      timeline: [
        { label: 'Loan Approved', done: true, date: '2026-04-10' },
        { label: 'Loan Disbursed', done: true, date: '2026-04-12' },
        { label: 'Payment Processed', done: true, date: '2026-06-24' },
        { label: 'Payment Received', done: true, date: '2026-06-25' }
      ],
      history: [
        { transactionId: 'TXN9908123', date: '2026-06-25', amount: 38400, method: 'NetBanking', status: 'Paid' },
        { transactionId: 'TXN9902341', date: '2026-05-25', amount: 38400, method: 'NetBanking', status: 'Paid' }
      ]
    },
    {
      id: 'earn-2',
      loanId: 'LBL000041',
      borrowerName: 'Neha Sen',
      loanAmount: 800000,
      paymentReceived: 22800,
      paymentDate: '2026-06-28',
      status: 'Processing',
      paymentMethod: 'UPI (GPay)',
      transactionId: 'TXN9908771',
      remarks: 'Payment initialized by borrower. Pending bank clearance.',
      timeline: [
        { label: 'Loan Approved', done: true, date: '2026-05-02' },
        { label: 'Loan Disbursed', done: true, date: '2026-05-05' },
        { label: 'Payment Processed', done: true, date: '2026-06-28' },
        { label: 'Payment Received', done: false, date: 'Pending Clearance' }
      ],
      history: [
        { transactionId: 'TXN9908771', date: '2026-06-28', amount: 22800, method: 'UPI', status: 'Processing' }
      ]
    },
    {
      id: 'earn-3',
      loanId: 'LBL000035',
      borrowerName: 'Amit Kumar',
      loanAmount: 2000000,
      paymentReceived: 45000,
      paymentDate: '2026-06-29',
      status: 'Pending',
      paymentMethod: 'N/A',
      transactionId: 'N/A',
      remarks: 'Awaiting payment initialization from borrower.',
      timeline: [
        { label: 'Loan Approved', done: true, date: '2026-04-20' },
        { label: 'Loan Disbursed', done: true, date: '2026-04-22' },
        { label: 'Payment Processed', done: false, date: 'N/A' },
        { label: 'Payment Received', done: false, date: 'N/A' }
      ],
      history: []
    },
    {
      id: 'earn-4',
      loanId: 'LBL000028',
      borrowerName: 'Karan Singh',
      loanAmount: 2500000,
      paymentReceived: 50000,
      paymentDate: '2026-06-24',
      status: 'Failed',
      paymentMethod: 'Direct Debit (NACH)',
      transactionId: 'TXN9905541',
      remarks: 'Insufficient balance reported by borrower bank.',
      timeline: [
        { label: 'Loan Approved', done: true, date: '2026-03-01' },
        { label: 'Loan Disbursed', done: true, date: '2026-03-03' },
        { label: 'Payment Processed', done: true, date: '2026-06-24' },
        { label: 'Payment Received', done: false, date: 'Failed' }
      ],
      history: [
        { transactionId: 'TXN9905541', date: '2026-06-24', amount: 50000, method: 'NACH', status: 'Failed' }
      ]
    }
  ]);

  const [earnSearch, setEarnSearch] = useState('');
  const [earnStatusFilter, setEarnStatusFilter] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [earnPage, setEarnPage] = useState(1);
  const EARN_PER_PAGE = 5;

  const [successToast, setSuccessToast] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  // Handle auto-clear toast
  useEffect(() => {
    if (successToast) {
      const t = setTimeout(() => setSuccessToast(''), 4000);
      return () => clearTimeout(t);
    }
  }, [successToast]);

  // Actions
  const sendEMIReminder = (id: string, name: string) => {
    setEmiAlerts(emiAlerts.map(a => a.id === id ? { ...a, reminderStatus: 'Sent' } : a));
    setSuccessToast(`🔔 Payment reminder SMS/email queued & sent to ${name}.`);
  };

  const handleLogInspection = (reqId: string) => {
    setLoanRequests(loanRequests.map(r => r.id === reqId ? { ...r, status: 'field-checked' } : r));
    setProperties(properties.map(p => p.id === `prop-${reqId.split('-')[1]}` ? { ...p, status: 'verified' } : p));
    setSuccessToast(`✅ Field inspection report logged. Status advanced to documentation review.`);
    setSelectedRequest(null);
  };

  return (
    <DashboardLayout role="staff">
      <div className="space-y-6">
        {/* Success Toast */}
        {successToast && (
          <div className="fixed bottom-6 right-6 z-50 glass-card bg-emerald-500/15 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3 animate-slide-up shadow-2xl">
            <CheckCircle2 size={20} className="text-emerald-400" />
            <p className="text-xs font-semibold text-white">{successToast}</p>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white capitalize" style={{ fontFamily: 'Outfit' }}>
              {activeTab === 'dashboard' ? 'Staff Operations Control' : `${activeTab.replace('-', ' ')} Control`}
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              {activeTab === 'dashboard' && 'Welcome back, Agent Rahul • Verification queues active.'}
              {activeTab === 'loan-requests' && 'Inspect and route incoming AI credit requests'}
              {activeTab === 'active-loans' && 'Monitor active loan accounts and payment performance'}
              {activeTab === 'borrowers' && 'Manage and monitor all borrowers in one place'}
              {activeTab === 'properties' && 'Verify collateral property evaluation records'}
              {activeTab === 'emi-monitoring' && 'Track overdue repayment profiles and alert collectors'}
              {activeTab === 'earnings' && 'Review operational payouts and commissions earned'}
              {activeTab === 'profile' && 'View your operations officer credentials'}
              {activeTab === 'settings' && 'Configure personal notification frequencies'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push('/staff/dashboard?tab=loan-requests')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                activeTab === 'loan-requests' 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                  : 'bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-white'
              }`}
            >
              <ClipboardList size={14} /> Requests ({loanRequests.filter(r => r.status === 'pending-inspection').length})
            </button>
            <button
              onClick={() => router.push('/staff/dashboard?tab=emi-monitoring')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                activeTab === 'emi-monitoring' 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                  : 'bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-white'
              }`}
            >
              <ShieldAlert size={14} /> Overdue EMIs ({emiAlerts.filter(a => a.reminderStatus === 'Pending').length})
            </button>
          </div>
        </div>

        {/* ==================== OVERVIEW TAB ==================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-5 animate-fade-in">

            {/* ── KPI Row ── */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Total Tasks Today', value: '12', trend: '+8%', up: true, icon: ClipboardList, color: 'from-amber-500 to-orange-500', glow: 'rgba(245,158,11,0.25)' },
                { label: 'Completed Tasks', value: '7', trend: '+12%', up: true, icon: CheckCircle2, color: 'from-emerald-500 to-teal-500', glow: 'rgba(16,185,129,0.25)' },
                { label: 'Pending Tasks', value: '5', trend: '-5%', up: false, icon: Clock, color: 'from-sky-500 to-blue-500', glow: 'rgba(14,165,233,0.25)' },
                { label: 'High Priority', value: '3', trend: 'View now →', up: false, icon: AlertCircle, color: 'from-rose-500 to-pink-500', glow: 'rgba(244,63,94,0.25)', link: true },
                { label: 'Avg. Processing Time', value: '18 mins', trend: '↓ 2 mins vs yesterday', up: true, icon: Activity, color: 'from-violet-500 to-indigo-500', glow: 'rgba(139,92,246,0.25)' },
              ].map(({ label, value, trend, up, icon: Icon, color, glow, link }) => (
                <div key={label} className="glass-card p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`} style={{ boxShadow: `0 0 12px ${glow}` }}>
                      <Icon size={16} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Outfit' }}>{value}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{label}</div>
                    <div className={`text-[10px] font-semibold mt-1 ${up ? 'text-emerald-600 dark:text-emerald-400' : link ? 'text-indigo-500 dark:text-indigo-400 cursor-pointer hover:underline' : 'text-rose-500 dark:text-rose-400'}`}>{trend}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Analytics Row ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {/* Verification Progress */}
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Verification Progress</h4>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">(Today)</span>
                </div>
                <div className="flex items-center gap-4">
                  {/* SVG Donut */}
                  <div className="relative flex-shrink-0">
                    <svg width="90" height="90" viewBox="0 0 90 90">
                      <circle cx="45" cy="45" r="36" fill="none" stroke="#e2e8f0" strokeWidth="8" className="dark:stroke-slate-800" />
                      <circle cx="45" cy="45" r="36" fill="none" stroke="#6366f1" strokeWidth="8"
                        strokeDasharray={`${0.82 * 226.2} ${226.2}`} strokeDashoffset="56.55" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-black text-slate-900 dark:text-white">82%</span>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-6">
                      <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />Completed</span>
                      <span className="font-bold text-slate-900 dark:text-white">41</span>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400"><span className="w-2 h-2 rounded-full bg-slate-400 inline-block" />Pending</span>
                      <span className="font-bold text-slate-900 dark:text-white">9</span>
                    </div>
                    <div className="flex items-center justify-between gap-6 pt-1 border-t border-slate-200 dark:border-slate-800">
                      <span className="text-slate-500 dark:text-slate-400">Target</span>
                      <span className="font-bold text-slate-900 dark:text-white">50</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  <CheckCircle2 size={12} /> Great! You are ahead of today's target.
                </div>
              </div>

              {/* Loan Status Overview */}
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Loan Status Overview</h4>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <svg width="90" height="90" viewBox="0 0 90 90">
                      <circle cx="45" cy="45" r="36" fill="none" stroke="#e2e8f0" strokeWidth="8" className="dark:stroke-slate-800" />
                      {/* Approved 37.5% */}
                      <circle cx="45" cy="45" r="36" fill="none" stroke="#10b981" strokeWidth="8"
                        strokeDasharray={`${0.375 * 226.2} ${226.2}`} strokeDashoffset="56.55" strokeLinecap="round" />
                      {/* Under Verification 33.3% */}
                      <circle cx="45" cy="45" r="36" fill="none" stroke="#6366f1" strokeWidth="8"
                        strokeDasharray={`${0.333 * 226.2} ${226.2}`} strokeDashoffset={`${-0.375 * 226.2 + 56.55}`} strokeLinecap="round" />
                      {/* Pending 20.8% */}
                      <circle cx="45" cy="45" r="36" fill="none" stroke="#f59e0b" strokeWidth="8"
                        strokeDasharray={`${0.208 * 226.2} ${226.2}`} strokeDashoffset={`${-(0.375 + 0.333) * 226.2 + 56.55}`} strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
                      <span className="text-sm font-black text-slate-900 dark:text-white">120</span>
                      <span className="text-[9px] text-slate-500">Total</span>
                    </div>
                  </div>
                  <div className="space-y-1 text-[10px]">
                    {[
                      { label: 'Approved', count: 45, pct: '37.5%', color: 'bg-emerald-500' },
                      { label: 'Under Verification', count: 40, pct: '33.3%', color: 'bg-indigo-500' },
                      { label: 'Pending', count: 25, pct: '20.8%', color: 'bg-amber-500' },
                      { label: 'Rejected', count: 10, pct: '8.4%', color: 'bg-rose-500' },
                    ].map(s => (
                      <div key={s.label} className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.color}`} />
                        <span className="text-slate-600 dark:text-slate-400 flex-1">{s.label}</span>
                        <span className="font-bold text-slate-900 dark:text-white">{s.count}</span>
                        <span className="text-slate-400 dark:text-slate-500">({s.pct})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Performance This Month */}
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Performance</h4>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">(This Month)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <TrendingUp size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Outfit' }}>92%</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Performance Score</div>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" style={{ width: '92%' }} />
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-sm">78</div>
                    <div className="text-slate-500 dark:text-slate-400">Loans Verified</div>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-sm">12 mins</div>
                    <div className="text-slate-500 dark:text-slate-400">Avg. Time</div>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-sm">#3</div>
                    <div className="text-slate-500 dark:text-slate-400">Rank</div>
                  </div>
                </div>
                <button onClick={() => setSuccessToast('📊 Performance report loaded.')} className="text-[11px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline cursor-pointer">
                  View Performance Report →
                </button>
              </div>

              {/* Monthly Target */}
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Monthly Target</h4>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <svg width="70" height="70" viewBox="0 0 70 70">
                      <circle cx="35" cy="35" r="28" fill="none" stroke="#e2e8f0" strokeWidth="7" className="dark:stroke-slate-800" />
                      <circle cx="35" cy="35" r="28" fill="none" stroke="#6366f1" strokeWidth="7"
                        strokeDasharray={`${0.78 * 175.9} ${175.9}`} strokeDashoffset="43.97" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-black text-slate-900 dark:text-white">78%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Outfit' }}>39 / 50</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Loans</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Target Progress</div>
                    <div className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold">12 days remaining</div>
                  </div>
                </div>

                {/* Notifications mini */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    <Bell size={11} /> Notifications
                  </div>
                  {[
                    { text: '3 New Loan Requests', time: '10 mins ago', color: 'bg-rose-500' },
                    { text: '2 Documents Uploaded', time: '25 mins ago', color: 'bg-amber-500' },
                    { text: '1 Inspection Assigned', time: '1 hour ago', color: 'bg-emerald-500' },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-2 text-[10px]">
                      <span className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${n.color}`} />
                      <span className="flex-1 text-slate-700 dark:text-slate-300 font-semibold">{n.text}</span>
                      <span className="text-slate-500 dark:text-slate-400 whitespace-nowrap">{n.time}</span>
                    </div>
                  ))}
                  <button onClick={() => setSuccessToast('🔔 All notifications loaded.')} className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline cursor-pointer">
                    View All Notifications →
                  </button>
                </div>
              </div>
            </div>

            {/* ── Bottom Three Columns ── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

              {/* Column 1: Today's Tasks + Upcoming Field Visits */}
              <div className="space-y-5">
                {/* Today's Tasks */}
                <div className="glass-card p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Today's Tasks</h4>
                    <button onClick={() => setSuccessToast('📋 All tasks loaded.')} className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline">View All</button>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { name: 'Amit Kumar', cibil: '780', time: '10:00 AM', task: 'Field Inspection', action: 'Inspect', color: 'bg-amber-500' },
                      { name: 'Rohan Mehta', cibil: '690', time: '11:30 AM', task: 'Document Verification', action: 'Verify', color: 'bg-sky-500' },
                      { name: 'Neha Sen', cibil: '715', time: '01:00 PM', task: 'Field Inspection', action: 'Inspect', color: 'bg-amber-500' },
                      { name: 'Vikram Singh', cibil: '450', time: '03:30 PM', task: 'Customer Visit', action: 'Call', color: 'bg-rose-500' },
                    ].map((t, i) => (
                      <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-white/2 hover:border-indigo-300 dark:hover:border-slate-700 transition-colors">
                        <div className={`w-1 h-8 rounded-full flex-shrink-0 ${t.color}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-slate-900 dark:text-white truncate">{t.name}</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold font-mono flex-shrink-0">CIBIL {t.cibil}</span>
                          </div>
                          <div className="text-[9px] text-slate-500 dark:text-slate-400">{t.time} • {t.task}</div>
                        </div>
                        <button
                          onClick={() => setSuccessToast(`✅ ${t.action} action initiated for ${t.name}.`)}
                          className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors flex-shrink-0"
                        >
                          {t.action} <ArrowRight size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Field Visits */}
                <div className="glass-card p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Upcoming Field Visits</h4>
                    <button onClick={() => setSuccessToast('📅 Full schedule loaded.')} className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline">View All</button>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { time: '10:00 AM', name: 'Amit Kumar', address: '3BHK Flat, Whitefield', tag: 'Today', tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
                      { time: '12:30 PM', name: 'Priya Sharma', address: '2BHK House, Marathahalli', tag: 'Today', tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
                      { time: '03:00 PM', name: 'Rahul Singh', address: 'Commercial Plot, Hebbal', tag: 'Today', tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
                      { time: '04:30 PM', name: 'Kavita Joshi', address: 'Site Visit, Yelahanka', tag: 'Today', tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
                    ].map((v, i) => (
                      <div key={i} className="flex items-center gap-3 text-[11px]">
                        <span className="text-slate-500 dark:text-slate-400 font-mono w-16 flex-shrink-0">{v.time}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-800 dark:text-slate-100 truncate">{v.name}</div>
                          <div className="text-[9px] text-slate-500 dark:text-slate-400 truncate">{v.address}</div>
                        </div>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded flex-shrink-0 ${v.tagColor}`}>{v.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 2: Priority Cases + Recent Activity + Quick Actions */}
              <div className="space-y-5">
                {/* Priority Cases */}
                <div className="glass-card p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Priority Cases</h4>
                    <button onClick={() => setSuccessToast('🚨 Priority cases panel expanded.')} className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline">View All</button>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { tag: 'High Risk', tagColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20', loan: 'Loan #10025', customer: 'Vikram Singh', info: '10 Days Late', infoColor: 'text-rose-500 dark:text-rose-400' },
                      { tag: 'Missing Documents', tagColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20', loan: 'Loan #10031', customer: 'Neha Sen', info: '5 Days Left', infoColor: 'text-amber-600 dark:text-amber-400' },
                      { tag: 'Awaiting Response', tagColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20', loan: 'Loan #10048', customer: 'Amit Kumar', info: '2 Days Left', infoColor: 'text-sky-600 dark:text-sky-400' },
                    ].map((c, i) => (
                      <div key={i} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-white/2 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${c.tagColor}`}>{c.tag}</span>
                          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">{c.loan}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-600 dark:text-slate-400">Customer: {c.customer}</span>
                          <span className={`text-[10px] font-bold ${c.infoColor}`}>{c.info}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="glass-card p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Recent Activity</h4>
                    <button onClick={() => setSuccessToast('📜 Full activity log opened.')} className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline">View All</button>
                  </div>
                  <div className="space-y-3">
                    {[
                      { time: '09:15 AM', title: 'Loan #10021 Verified', sub: 'Amit Kumar', color: 'bg-emerald-500' },
                      { time: '09:45 AM', title: 'Inspection Completed', sub: 'Rohan Mehta', color: 'bg-sky-500' },
                      { time: '10:20 AM', title: 'EMI Reminder Sent', sub: 'Vikram Singh', color: 'bg-amber-500' },
                      { time: '11:05 AM', title: 'Documents Approved', sub: 'Neha Sen', color: 'bg-indigo-500' },
                      { time: '11:40 AM', title: 'Customer Called', sub: 'Priya Sharma', color: 'bg-violet-500' },
                    ].map((a, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-[11px]">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${a.color}`} />
                        <div className="flex-1">
                          <div className="font-bold text-slate-800 dark:text-slate-100">{a.title}</div>
                          <div className="text-slate-500 dark:text-slate-400 text-[9px]">{a.sub}</div>
                        </div>
                        <span className="text-slate-400 dark:text-slate-500 font-mono text-[9px] flex-shrink-0">{a.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="glass-card p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Quick Actions</h4>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: 'New Inspection', icon: ClipboardList, color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20' },
                      { label: 'Upload Documents', icon: ArrowUpRight, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20' },
                      { label: 'Verify KYC', icon: Shield, color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20' },
                      { label: 'Call Borrower', icon: Phone, color: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500/20' },
                      { label: 'Generate Report', icon: FileCheck, color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20' },
                      { label: 'Add Note', icon: Plus, color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 hover:bg-violet-500/20' },
                    ].map((q, i) => (
                      <button
                        key={i}
                        onClick={() => setSuccessToast(`⚡ ${q.label} action initiated.`)}
                        className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 transition-all cursor-pointer ${q.color}`}
                      >
                        <q.icon size={16} />
                        <span className="text-[9px] font-semibold text-center leading-tight">{q.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 3: Underwriting Insights + Weather + Calendar */}
              <div className="space-y-5">
                {/* Underwriting Insights */}
                <div className="glass-card p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                      <Activity size={12} className="text-white" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Underwriting Insights</h4>
                  </div>
                  <div className="space-y-2.5 text-[11px]">
                    {[
                      { text: 'Prioritize 2 high-risk borrowers.', color: 'text-rose-500 dark:text-rose-400', dot: 'bg-rose-500' },
                      { text: '4 EMIs are likely to become overdue.', color: 'text-amber-600 dark:text-amber-400', dot: 'bg-amber-500' },
                      { text: 'You can complete 3 pending inspections today.', color: 'text-emerald-600 dark:text-emerald-400', dot: 'bg-emerald-500' },
                      { text: 'Your verification speed is 15% faster than average.', color: 'text-indigo-600 dark:text-indigo-400', dot: 'bg-indigo-500' },
                    ].map((ins, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${ins.dot}`} />
                        <span className={`font-semibold ${ins.color}`}>{ins.text}</span>
                      </div>
                    ))}
                    <button onClick={() => setSuccessToast('🧠 Full Underwriting Insights report expanded.')} className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline cursor-pointer">
                      View All Insights →
                    </button>
                  </div>
                </div>

                {/* Today's Weather */}
                <div className="glass-card p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Today's Weather</h4>
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">☀️</div>
                    <div>
                      <div className="text-xl font-black text-slate-900 dark:text-white">31°C</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Sunny</div>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Suitable for Field Visits</div>
                    </div>
                  </div>
                </div>

                {/* Mini Calendar */}
                <div className="glass-card p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">June 2026</h4>
                    <button onClick={() => setSuccessToast('📅 Full calendar opened.')} className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold hover:underline">View All</button>
                  </div>
                  {/* Weekday headers */}
                  <div className="grid grid-cols-7 text-center text-[9px] font-bold text-slate-400 dark:text-slate-500">
                    {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <div key={d}>{d}</div>)}
                  </div>
                  {/* Days grid */}
                  <div className="grid grid-cols-7 text-center text-[10px] gap-y-1">
                    {/* June 2026 starts on Monday */}
                    {Array.from({ length: 30 }, (_, i) => {
                      const day = i + 1;
                      const isToday = day === 29;
                      const hasInspection = [3, 8, 15, 22].includes(day);
                      const hasMeeting = [10, 17, 24].includes(day);
                      const hasEmi = [5, 12, 19, 26].includes(day);
                      return (
                        <div key={day} className={`relative flex flex-col items-center py-0.5 rounded-lg cursor-pointer transition-colors ${isToday ? 'bg-indigo-600 text-white font-bold' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                          <span>{day}</span>
                          {(hasInspection || hasMeeting || hasEmi) && !isToday && (
                            <div className="flex gap-0.5 mt-0.5">
                              {hasInspection && <span className="w-1 h-1 rounded-full bg-indigo-500" />}
                              {hasMeeting && <span className="w-1 h-1 rounded-full bg-emerald-500" />}
                              {hasEmi && <span className="w-1 h-1 rounded-full bg-amber-500" />}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {/* Legend */}
                  <div className="flex gap-3 text-[9px] text-slate-500 dark:text-slate-400 font-semibold pt-1 border-t border-slate-200 dark:border-slate-800">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500" />Inspection</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" />Customer Meeting</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" />EMI Follow-up</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}


        {/* ==================== LOAN REQUESTS / INSPECTION TAB ==================== */}
        {activeTab === 'loan-requests' && (() => {
          // Compute filtered + sorted list
          const statusMap: Record<string,string> = {
            'pending-inspection': 'Pending',
            'field-checked': 'Verified',
            'approved': 'Approved',
            'rejected': 'Rejected',
          };
          const filtered = loanRequests
            .filter(r => {
              const q = lrSearch.toLowerCase();
              const matchQ = !q || r.borrowerName.toLowerCase().includes(q) || r.propertyTitle.toLowerCase().includes(q) || r.id.includes(q);
              const matchStatus = lrStatusFilter === 'all' || r.status === lrStatusFilter;
              const matchPriority = lrPriorityFilter === 'all' || r.priority === lrPriorityFilter;
              return matchQ && matchStatus && matchPriority;
            })
            .sort((a, b) => {
              if (lrSortBy === 'date-desc') return b.submittedAt.localeCompare(a.submittedAt);
              if (lrSortBy === 'date-asc') return a.submittedAt.localeCompare(b.submittedAt);
              if (lrSortBy === 'amount-desc') return b.requestedAmount - a.requestedAmount;
              if (lrSortBy === 'amount-asc') return a.requestedAmount - b.requestedAmount;
              if (lrSortBy === 'cibil-desc') return b.cibilScore - a.cibilScore;
              return 0;
            });
          const totalPages = Math.ceil(filtered.length / LR_PER_PAGE);
          const paginated = filtered.slice((lrPage - 1) * LR_PER_PAGE, lrPage * LR_PER_PAGE);

          const statusBadge = (status: string) => {
            const map: Record<string,string> = {
              'pending-inspection': 'bg-amber-500/15 text-amber-500 border-amber-500/25',
              'field-checked': 'bg-sky-500/15 text-sky-400 border-sky-500/25',
              'approved': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
              'rejected': 'bg-rose-500/15 text-rose-400 border-rose-500/25',
            };
            const label: Record<string,string> = {
              'pending-inspection': 'Pending',
              'field-checked': 'Verified',
              'approved': 'Approved',
              'rejected': 'Rejected',
            };
            return <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${map[status] || 'bg-slate-500/15 text-slate-400 border-slate-500/25'}`}>{label[status] || status}</span>;
          };

          const priorityBadge = (p: string) => {
            const map: Record<string,string> = {
              High: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
              Medium: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
              Low: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
            };
            return <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${map[p] || ''}`}>{p} Priority</span>;
          };

          return (
            <div className="space-y-5 animate-fade-in">

              {/* ── KPI Summary ── */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Requests', value: loanRequests.length, color: 'from-indigo-500 to-violet-600', glow: 'rgba(99,102,241,0.25)', icon: ClipboardList },
                  { label: 'Pending', value: loanRequests.filter(r => r.status === 'pending-inspection').length, color: 'from-amber-500 to-orange-500', glow: 'rgba(245,158,11,0.25)', icon: Clock },
                  { label: 'Approved', value: loanRequests.filter(r => r.status === 'approved').length, color: 'from-emerald-500 to-teal-500', glow: 'rgba(16,185,129,0.25)', icon: CheckCircle2 },
                  { label: 'Rejected', value: loanRequests.filter(r => r.status === 'rejected').length, color: 'from-rose-500 to-pink-500', glow: 'rgba(244,63,94,0.25)', icon: AlertCircle },
                ].map(({ label, value, color, glow, icon: Icon }) => (
                  <div key={label} className="glass-card p-4 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`} style={{ boxShadow: `0 0 16px ${glow}` }}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Outfit' }}>{value}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">{label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Search + Filter + Sort + Export Bar ── */}
              <div className="glass-card p-4">
                <div className="flex flex-wrap gap-3 items-center">
                  {/* Search */}
                  <div className="relative flex-1 min-w-[200px]">
                    <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search by name, property, ID..."
                      value={lrSearch}
                      onChange={e => { setLrSearch(e.target.value); setLrPage(1); }}
                      className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-white/3 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-colors"
                    />
                  </div>
                  {/* Status Filter */}
                  <select
                    value={lrStatusFilter}
                    onChange={e => { setLrStatusFilter(e.target.value); setLrPage(1); }}
                    className="text-xs px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-400"
                  >
                    <option value="all">All Status</option>
                    <option value="pending-inspection">Pending</option>
                    <option value="field-checked">Verified</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  {/* Priority Filter */}
                  <select
                    value={lrPriorityFilter}
                    onChange={e => { setLrPriorityFilter(e.target.value); setLrPage(1); }}
                    className="text-xs px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-400"
                  >
                    <option value="all">All Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                  {/* Sort */}
                  <select
                    value={lrSortBy}
                    onChange={e => setLrSortBy(e.target.value)}
                    className="text-xs px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-400"
                  >
                    <option value="date-desc">Newest First</option>
                    <option value="date-asc">Oldest First</option>
                    <option value="amount-desc">Highest Amount</option>
                    <option value="amount-asc">Lowest Amount</option>
                    <option value="cibil-desc">Best CIBIL</option>
                  </select>
                  {/* Results count */}
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
                  {/* Export */}
                  <button
                    onClick={() => setSuccessToast('📥 Loan requests CSV exported successfully.')}
                    className="ml-auto flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm"
                  >
                    <Download size={13} /> Export
                  </button>
                </div>
              </div>

              {/* ── Cards ── */}
              <div className="space-y-4">
                {paginated.length === 0 ? (
                  <div className="glass-card p-10 text-center">
                    <Search size={32} className="mx-auto text-slate-400 mb-3" />
                    <p className="text-slate-500 text-sm">No loan requests match your filters.</p>
                  </div>
                ) : paginated.map(r => (
                  <div key={r.id} className="glass-card overflow-hidden">
                    {/* Card Header */}
                    <div className="p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        {/* Avatar + Info */}
                        <div className="flex items-start gap-3 flex-1">
                          {/* Avatar */}
                          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${r.avatarColor} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                            <span className="text-white font-black text-sm">{r.initials}</span>
                          </div>
                          {/* Name & Badges */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="text-sm font-bold text-slate-900 dark:text-white">{r.borrowerName}</span>
                              {statusBadge(r.status)}
                              {priorityBadge(r.priority)}
                              <span className="text-[9px] font-bold px-2 py-0.5 rounded border bg-indigo-500/10 text-indigo-500 border-indigo-500/20 font-mono">CIBIL {r.cibilScore}</span>
                            </div>
                            <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                              <span className="flex items-center gap-1"><Mail size={10} />{r.email}</span>
                              <span className="flex items-center gap-1"><Phone size={10} />{r.phone}</span>
                            </div>
                          </div>
                        </div>

                        {/* Loan Amount */}
                        <div className="text-right flex-shrink-0">
                          <div className="text-lg font-black text-indigo-600 dark:text-indigo-400" style={{ fontFamily: 'Outfit' }}>₹{(r.requestedAmount / 100000).toFixed(1)}L</div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">Loan Amount</div>
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Applied {r.submittedAt}</div>
                        </div>
                      </div>

                      {/* Property + Stats Row */}
                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/3 border border-slate-100 dark:border-slate-800">
                          <div className="text-[9px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Property</div>
                          <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 leading-tight">{r.propertyTitle}</div>
                          <div className="text-[9px] text-slate-500 mt-0.5">{r.propertyType} • ₹{(r.propertyValue/100000).toFixed(0)}L</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/3 border border-slate-100 dark:border-slate-800">
                          <div className="text-[9px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Asset Valuation</div>
                          <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">₹{(r.aiValuation/100000).toFixed(1)}L</div>
                          <div className="text-[9px] text-slate-500 mt-0.5">{r.aiEligibility}% Confidence</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/3 border border-slate-100 dark:border-slate-800">
                          <div className="text-[9px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">System Risk Score</div>
                          <div className={`text-[11px] font-bold ${r.aiRiskScore < 30 ? 'text-emerald-600 dark:text-emerald-400' : r.aiRiskScore < 60 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`}>{r.aiRiskScore}/100</div>
                          <div className="text-[9px] text-slate-500 mt-0.5">{r.aiRiskScore < 30 ? 'Low Risk' : r.aiRiskScore < 60 ? 'Medium Risk' : 'High Risk'}</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/3 border border-slate-100 dark:border-slate-800">
                          <div className="text-[9px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Assigned Staff</div>
                          <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200">{r.assignedStaff}</div>
                          <div className="text-[9px] text-slate-500 mt-0.5">{r.tenureMonths} months tenure</div>
                        </div>
                      </div>

                      {/* Verification Progress */}
                      <div className="mt-4">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">Verification Progress</span>
                          <span className="text-[10px] font-bold text-slate-900 dark:text-white">{r.verificationProgress}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className={`h-full rounded-full transition-all ${r.verificationProgress >= 100 ? 'bg-emerald-500' : r.verificationProgress >= 60 ? 'bg-indigo-500' : r.verificationProgress >= 30 ? 'bg-amber-500' : 'bg-rose-500'}`}
                            style={{ width: `${r.verificationProgress}%` }}
                          />
                        </div>
                      </div>

                      {/* Action Buttons + Expand */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => setSelectedRequest(r)}
                          className="flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-2 rounded-lg border border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                        >
                          <Eye size={12} /> View Report
                        </button>
                        {r.status === 'pending-inspection' && (
                          <button
                            onClick={() => handleLogInspection(r.id)}
                            className="flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                          >
                            <CheckCircle2 size={12} /> Approve
                          </button>
                        )}
                        {r.status === 'pending-inspection' && (
                          <button
                            onClick={() => { setLoanRequests(prev => prev.map(x => x.id === r.id ? { ...x, status: 'rejected' } : x)); setSuccessToast(`❌ Loan request ${r.id} rejected.`); }}
                            className="flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-2 rounded-lg border border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                          >
                            <AlertCircle size={12} /> Reject
                          </button>
                        )}
                        <button
                          onClick={() => setSuccessToast(`👤 Reassign dialog opened for ${r.borrowerName}.`)}
                          className="flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          <User size={12} /> Assign
                        </button>
                        {/* Toggle Activity */}
                        <button
                          onClick={() => setExpandedRow(expandedRow === r.id ? null : r.id)}
                          className="ml-auto flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-500 transition-colors"
                        >
                          {expandedRow === r.id ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                          {expandedRow === r.id ? 'Hide' : 'Activity'} Timeline
                        </button>
                      </div>
                    </div>

                    {/* Expandable Activity Log */}
                    {expandedRow === r.id && (
                      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-white/1 px-5 py-4">
                        <h5 className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-3">Recent Activity</h5>
                        <div className="space-y-3">
                          {r.activityLog.map((log, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <div className="flex flex-col items-center">
                                <div className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${i === 0 ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-700'}`} />
                                {i < r.activityLog.length - 1 && <div className="w-px h-full bg-slate-200 dark:bg-slate-800 mt-1 flex-1 min-h-[16px]" />}
                              </div>
                              <div className="flex-1 pb-2">
                                <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">{log.action}</div>
                                <div className="text-[9px] text-slate-500 dark:text-slate-400">{log.time} · by {log.by}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* ── Pagination ── */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Showing {(lrPage - 1) * LR_PER_PAGE + 1}–{Math.min(lrPage * LR_PER_PAGE, filtered.length)} of {filtered.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      disabled={lrPage === 1}
                      onClick={() => setLrPage(p => p - 1)}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                      <button
                        key={p}
                        onClick={() => setLrPage(p)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                          p === lrPage
                            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30'
                            : 'border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-50 dark:hover:bg-white/5'
                        }`}
                      >{p}</button>
                    ))}
                    <button
                      disabled={lrPage === totalPages}
                      onClick={() => setLrPage(p => p + 1)}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

            </div>
          );
        })()}

        {/* ==================== ACTIVE LOANS LIST TAB ==================== */}
        {activeTab === 'active-loans' && (() => {
          const alFiltered = activeLoans
            .filter(l => {
              const q = alSearch.toLowerCase();
              const matchQ = !q || l.borrower.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q) || l.property.toLowerCase().includes(q);
              const matchStatus = alStatusFilter === 'all' || l.status === alStatusFilter;
              return matchQ && matchStatus;
            })
            .sort((a, b) => {
              if (alSortBy === 'loan-asc') return a.loanNumber.localeCompare(b.loanNumber);
              if (alSortBy === 'amount-desc') return b.amount - a.amount;
              if (alSortBy === 'amount-asc') return a.amount - b.amount;
              if (alSortBy === 'outstanding-desc') return b.outstanding - a.outstanding;
              if (alSortBy === 'rate-asc') return a.rate - b.rate;
              return 0;
            });
          const alTotalPages = Math.ceil(alFiltered.length / AL_PER_PAGE);
          const alPaginated = alFiltered.slice((alPage - 1) * AL_PER_PAGE, alPage * AL_PER_PAGE);
          const totalPrincipal = activeLoans.reduce((s, l) => s + l.amount, 0);
          const totalOutstanding = activeLoans.reduce((s, l) => s + l.outstanding, 0);
          const onTimeCount = activeLoans.filter(l => l.onTime).length;

          return (
            <div className="space-y-5 animate-fade-in">

              {/* ── KPI Cards ── */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Active Loans', value: activeLoans.length.toString(), sub: `${activeLoans.filter(l => l.status === 'active').length} On-track`, icon: Wallet, color: 'from-indigo-500 to-violet-600', glow: 'rgba(99,102,241,0.25)' },
                  { label: 'Total Principal', value: `₹${(totalPrincipal / 10000000).toFixed(2)}Cr`, sub: 'Disbursed amount', icon: DollarSign, color: 'from-emerald-500 to-teal-500', glow: 'rgba(16,185,129,0.25)' },
                  { label: 'Outstanding Balance', value: `₹${(totalOutstanding / 10000000).toFixed(2)}Cr`, sub: 'Pending recovery', icon: TrendingUp, color: 'from-amber-500 to-orange-500', glow: 'rgba(245,158,11,0.25)' },
                  { label: 'On-Time Rate', value: `${Math.round((onTimeCount / activeLoans.length) * 100)}%`, sub: `${onTimeCount} of ${activeLoans.length} borrowers`, icon: CheckCircle2, color: 'from-sky-500 to-blue-500', glow: 'rgba(14,165,233,0.25)' },
                ].map(({ label, value, sub, icon: Icon, color, glow }) => (
                  <div key={label} className="glass-card p-4 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`} style={{ boxShadow: `0 0 16px ${glow}` }}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Outfit' }}>{value}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">{label}</div>
                      <div className="text-[9px] text-slate-400 dark:text-slate-500">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Search + Filter + Sort + Export ── */}
              <div className="glass-card p-4">
                <div className="flex flex-wrap gap-3 items-center">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search by borrower, loan no., property..."
                      value={alSearch}
                      onChange={e => { setAlSearch(e.target.value); setAlPage(1); }}
                      className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-white/3 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-colors"
                    />
                  </div>
                  <select
                    value={alStatusFilter}
                    onChange={e => { setAlStatusFilter(e.target.value); setAlPage(1); }}
                    className="text-xs px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-400"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="overdue">Overdue</option>
                  </select>
                  <select
                    value={alSortBy}
                    onChange={e => setAlSortBy(e.target.value)}
                    className="text-xs px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-400"
                  >
                    <option value="loan-asc">Loan No. A→Z</option>
                    <option value="amount-desc">Highest Principal</option>
                    <option value="amount-asc">Lowest Principal</option>
                    <option value="outstanding-desc">Highest Outstanding</option>
                    <option value="rate-asc">Lowest Interest Rate</option>
                  </select>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{alFiltered.length} loan{alFiltered.length !== 1 ? 's' : ''}</span>
                  <button
                    onClick={() => setSuccessToast('📥 Active loans portfolio exported.')}
                    className="ml-auto flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
                  >
                    <Download size={13} /> Export
                  </button>
                </div>
              </div>

              {/* ── Table ── */}
              <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        {['Loan Number', 'Borrower', 'Property', 'Principal', 'Rate', 'EMI Progress', 'Outstanding', 'Next Due', 'Status', 'Actions'].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                      {alPaginated.length === 0 ? (
                        <tr><td colSpan={10} className="text-center py-10 text-slate-500">No loans match your filters.</td></tr>
                      ) : alPaginated.map(l => {
                        const emiPct = Math.round((l.paidEMIs / l.totalEMIs) * 100);
                        return (
                          <tr key={l.id} className="hover:bg-slate-50/50 dark:hover:bg-white/2 transition-colors">
                            {/* Loan Number */}
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono text-[11px]">{l.loanNumber}</span>
                            </td>
                            {/* Borrower */}
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-2.5">
                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${l.avatarColor} flex items-center justify-center flex-shrink-0 shadow`}>
                                  <span className="text-white font-black text-[10px]">{l.initials}</span>
                                </div>
                                <div>
                                  <div className="font-bold text-slate-900 dark:text-white text-[11px] whitespace-nowrap">{l.borrower}</div>
                                  <div className="text-[9px] text-slate-500 dark:text-slate-400">{l.email}</div>
                                </div>
                              </div>
                            </td>
                            {/* Property */}
                            <td className="px-4 py-3.5 max-w-[160px]">
                              <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 leading-tight truncate">{l.property}</div>
                              <div className="text-[9px] text-slate-400 dark:text-slate-500">{l.propertyType}</div>
                            </td>
                            {/* Principal */}
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span className="font-bold text-slate-900 dark:text-white">₹{(l.amount / 100000).toFixed(1)}L</span>
                            </td>
                            {/* Rate */}
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">{l.rate}%</span>
                            </td>
                            {/* EMI Progress */}
                            <td className="px-4 py-3.5 min-w-[140px]">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-[9px] text-slate-500 dark:text-slate-400">{l.paidEMIs}/{l.totalEMIs} EMIs</span>
                                <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">{emiPct}%</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800">
                                <div
                                  className={`h-full rounded-full ${emiPct >= 75 ? 'bg-emerald-500' : emiPct >= 40 ? 'bg-indigo-500' : emiPct >= 10 ? 'bg-amber-500' : 'bg-rose-500'}`}
                                  style={{ width: `${Math.max(emiPct, 2)}%` }}
                                />
                              </div>
                              <div className="text-[9px] text-slate-400 dark:text-slate-500 mt-0.5">₹{l.emiMonthly.toLocaleString()}/mo</div>
                            </td>
                            {/* Outstanding */}
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span className="font-bold text-amber-600 dark:text-amber-400">₹{(l.outstanding / 100000).toFixed(1)}L</span>
                            </td>
                            {/* Next Due */}
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span className={`text-[11px] font-semibold ${l.onTime ? 'text-slate-600 dark:text-slate-300' : 'text-rose-600 dark:text-rose-400'}`}>{l.nextDueDate}</span>
                            </td>
                            {/* Status */}
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                                l.status === 'active'
                                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                                  : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25'
                              }`}>
                                {l.status === 'active' ? 'Active' : 'Overdue'}
                              </span>
                            </td>
                            {/* Actions */}
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => setSuccessToast(`📋 Loan details opened for ${l.loanNumber}.`)}
                                  className="p-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                                  title="View Details"
                                >
                                  <Eye size={12} />
                                </button>
                                <button
                                  onClick={() => setSuccessToast(`🔔 EMI reminder sent to ${l.borrower}.`)}
                                  className="p-1.5 rounded-lg border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors"
                                  title="Send EMI Reminder"
                                >
                                  <Bell size={12} />
                                </button>
                                <button
                                  onClick={() => setSuccessToast(`📞 Call initiated for ${l.borrower}.`)}
                                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                  title="Call Borrower"
                                >
                                  <Phone size={12} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ── Pagination ── */}
              {alTotalPages > 1 && (
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Showing {(alPage - 1) * AL_PER_PAGE + 1}–{Math.min(alPage * AL_PER_PAGE, alFiltered.length)} of {alFiltered.length} loans
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      disabled={alPage === 1}
                      onClick={() => setAlPage(p => p - 1)}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    {Array.from({ length: alTotalPages }, (_, i) => i + 1).map(p => (
                      <button
                        key={p}
                        onClick={() => setAlPage(p)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                          p === alPage
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-50 dark:hover:bg-white/5'
                        }`}
                      >{p}</button>
                    ))}
                    <button
                      disabled={alPage === alTotalPages}
                      onClick={() => setAlPage(p => p + 1)}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

            </div>
          );
        })()}

        {/* ==================== BORROWERS CONTROL TAB ==================== */}
        {activeTab === 'borrowers' && (() => {
          // Filter and paginate borrowers
          const filtered = borrowersList.filter(b => {
            const q = borSearch.toLowerCase();
            const matchSearch = !q || 
              b.borrowerName.toLowerCase().includes(q) || 
              b.loanId.toLowerCase().includes(q) || 
              b.phone.includes(q);
            const matchStatus = borStatusFilter === 'all' || b.status === borStatusFilter;
            return matchSearch && matchStatus;
          });

          // Sort
          const sorted = [...filtered].sort((a, b) => {
            if (borSortBy === 'name-asc') return a.borrowerName.localeCompare(b.borrowerName);
            if (borSortBy === 'amount-desc') return b.loanAmount - a.loanAmount;
            if (borSortBy === 'due-asc') return a.nextDue.localeCompare(b.nextDue);
            return 0;
          });

          const totalPages = Math.ceil(sorted.length / BOR_PER_PAGE);
          const paginated = sorted.slice((borPage - 1) * BOR_PER_PAGE, borPage * BOR_PER_PAGE);

          const statusColors: Record<string, string> = {
            active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
            pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
            overdue: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
            closed: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
            defaulter: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
          };

          return (
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 animate-fade-in text-left">
              {/* Left Column: Main Dashboard Workspace (3/4 width) */}
              <div className="xl:col-span-3 space-y-6">
                
                {/* ── Status Pills ── */}
                <div className="flex flex-wrap gap-2 items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'All', count: 128, key: 'all' },
                      { label: 'Active', count: 82, key: 'active' },
                      { label: 'Pending', count: 18, key: 'pending' },
                      { label: 'Overdue', count: 16, key: 'overdue' },
                      { label: 'Closed', count: 10, key: 'closed' },
                      { label: 'Defaulters', count: 2, key: 'defaulter' },
                    ].map(tab => (
                      <button
                        key={tab.key}
                        onClick={() => { setBorStatusFilter(tab.key); setBorPage(1); }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                          borStatusFilter === tab.key
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {tab.label} ({tab.count})
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setSuccessToast('🔧 Advanced Filter presets updated.')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-700 dark:text-slate-355 hover:bg-white/5 cursor-pointer"
                  >
                    <Filter size={13} />
                    <span>Advanced Filters</span>
                  </button>
                </div>

                {/* ── Borrowers List Table Card ── */}
                <div className="glass-card overflow-hidden">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Borrowers List ({filtered.length})</h4>
                    <div className="flex items-center gap-2 max-w-xs w-full">
                      <div className="relative w-full">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search borrower, phone or loan ID..."
                          value={borSearch}
                          onChange={e => { setBorSearch(e.target.value); setBorPage(1); }}
                          className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-white/3 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-white/1 text-slate-500 dark:text-slate-400">
                          {['Borrower Name', 'Loan ID', 'Status', 'Loan Amount', 'EMI Amount', 'Next Due Date', 'Staff Assigned', 'Action'].map(h => (
                            <th key={h} className="text-left px-4 py-3 font-bold uppercase tracking-wider whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-150 dark:divide-slate-800/60">
                        {paginated.length === 0 ? (
                          <tr><td colSpan={8} className="text-center py-10 text-slate-500">No borrowers match search criteria.</td></tr>
                        ) : paginated.map(b => (
                          <tr key={b.id} className="hover:bg-slate-50/40 dark:hover:bg-white/2 transition-all">
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <div className="flex items-center gap-2.5">
                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${b.avatarColor} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                  <span className="text-white font-black text-[10px]">{b.initials}</span>
                                </div>
                                <div>
                                  <div className="font-bold text-slate-900 dark:text-white text-[11px]">{b.borrowerName}</div>
                                  <div className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">{b.phone}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3.5 font-bold font-mono text-[10px] text-indigo-600 dark:text-indigo-400">{b.loanId}</td>
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded border capitalize ${statusColors[b.status]}`}>
                                {b.status}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                              ₹{b.loanAmount.toLocaleString()}
                            </td>
                            <td className="px-4 py-3.5 text-slate-700 dark:text-slate-350 whitespace-nowrap">
                              {b.emiAmount > 0 ? `₹${b.emiAmount.toLocaleString()}` : '—'}
                            </td>
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <div className="font-medium text-slate-900 dark:text-white">{b.nextDue}</div>
                              {b.nextDueStatus && (
                                <div className={`text-[9px] font-bold mt-0.5 ${
                                  b.status === 'overdue' || b.status === 'defaulter' ? 'text-rose-500' : 'text-emerald-500'
                                }`}>{b.nextDueStatus}</div>
                              )}
                            </td>
                            <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap">{b.staff}</td>
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => setSuccessToast(`🔍 Reviewing report for ${b.borrowerName}`)}
                                  className="text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-850 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 cursor-pointer"
                                >
                                  View
                                </button>
                                {b.status === 'pending' && (
                                  <button
                                    onClick={() => {
                                      setBorrowersList(prev => prev.map(x => x.id === b.id ? { ...x, status: 'active', emiAmount: Math.round(x.loanAmount * 0.025), nextDue: '05 Jul 2026', nextDueStatus: 'in 6 days' } : x));
                                      setSuccessToast(`✅ Approved loan account for ${b.borrowerName}`);
                                    }}
                                    className="text-[10px] font-bold px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                                  >
                                    Approve
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* ── Table Pagination ── */}
                  {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-200 dark:border-slate-850 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Showing {(borPage - 1) * BOR_PER_PAGE + 1}–{Math.min(borPage * BOR_PER_PAGE, sorted.length)} of {sorted.length}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={borPage === 1}
                          onClick={() => setBorPage(p => p - 1)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronLeft size={13} />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                          <button
                            key={p}
                            onClick={() => setBorPage(p)}
                            className={`w-6 h-6 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              p === borPage
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'border border-slate-200 dark:border-slate-800 text-slate-50 hover:bg-slate-50 dark:hover:bg-white/5'
                            }`}
                          >{p}</button>
                        ))}
                        <button
                          disabled={borPage === totalPages}
                          onClick={() => setBorPage(p => p + 1)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── Sub Widget Grid ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                  {/* Recent Activities */}
                  <div className="glass-card p-4 space-y-3.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Recent Activities</h4>
                    <div className="space-y-3">
                      {[
                        { text: 'Rahul Kumar paid EMI of ₹12,500', time: '2 hours ago', icon: '💰' },
                        { text: 'New borrower Anitha Reddy registered', time: '5 hours ago', icon: '👤' },
                        { text: 'Loan approved for Priya Desai', time: '1 day ago', icon: '🎉' },
                        { text: 'EMI reminder sent to 5 borrowers', time: '1 day ago', icon: '🔔' },
                        { text: 'Documents uploaded by Karan Singh', time: '2 days ago', icon: '📁' },
                      ].map((item, i) => (
                        <div key={i} className="flex gap-2.5 items-start text-[11px] leading-tight">
                          <span className="text-xs flex-shrink-0 mt-0.5">{item.icon}</span>
                          <div>
                            <p className="font-semibold text-slate-800 dark:text-slate-205">{item.text}</p>
                            <span className="text-[9px] text-slate-500">{item.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Borrower Distribution */}
                  <div className="glass-card p-4 space-y-4 flex flex-col justify-between">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Borrower Distribution</h4>
                    <div className="flex items-center justify-around gap-2 my-1">
                      <div className="relative w-20 h-20 flex-shrink-0">
                        <svg width="80" height="80" viewBox="0 0 80 80">
                          <circle cx="40" cy="40" r="32" fill="none" stroke="#334155" strokeWidth="6" className="opacity-20" />
                          {/* Active 65% */}
                          <circle cx="40" cy="40" r="32" fill="none" stroke="#10b981" strokeWidth="6"
                            strokeDasharray={`${0.65 * 201} 201`} strokeDashoffset="0" strokeLinecap="round" />
                          {/* Pending 15% */}
                          <circle cx="40" cy="40" r="32" fill="none" stroke="#f59e0b" strokeWidth="6"
                            strokeDasharray={`${0.15 * 201} 201`} strokeDashoffset={`${-0.65 * 201}`} strokeLinecap="round" />
                          {/* Overdue 10% */}
                          <circle cx="40" cy="40" r="32" fill="none" stroke="#f43f5e" strokeWidth="6"
                            strokeDasharray={`${0.10 * 201} 201`} strokeDashoffset={`${-0.80 * 201}`} strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                          <span className="text-[13px] font-black text-slate-900 dark:text-white">128</span>
                          <span className="text-[8px] text-slate-500 font-bold mt-0.5">Total</span>
                        </div>
                      </div>
                      <div className="space-y-1 text-[9px] text-slate-500 font-semibold">
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Active: 65%</div>
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Pending: 15%</div>
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500" />Overdue: 10%</div>
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-slate-500" />Closed: 10%</div>
                      </div>
                    </div>
                  </div>

                  {/* Borrower Timeline */}
                  <div className="glass-card p-4 space-y-3.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Borrower Timeline</h4>
                    <div className="relative pl-3.5 border-l border-slate-200 dark:border-slate-800 space-y-2.5 text-[10px]">
                      {[
                        { label: 'Registered', sub: 'Borrower application submitted', active: true },
                        { label: 'Documents Verified', sub: 'All documents verified', active: true },
                        { label: 'Loan Approved', sub: 'Loan approved by manager', active: true },
                        { label: 'Loan Disbursed', sub: 'Amount disbursed to borrower', active: false },
                        { label: 'EMI Started', sub: 'EMI schedule initiated', active: false },
                      ].map((t, idx) => (
                        <div key={idx} className="relative">
                          <div className={`absolute -left-[19.5px] top-1 w-2.5 h-2.5 rounded-full border-2 ${
                            t.active ? 'bg-indigo-600 border-indigo-600 shadow-[0_0_8px_rgba(99,102,241,0.5)]' : 'bg-[#080d1a] border-slate-700'
                          }`} />
                          <div className="font-bold text-slate-800 dark:text-slate-200 leading-none">{t.label}</div>
                          <div className="text-[8px] text-slate-500 mt-0.5">{t.sub}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Notes */}
                  <div className="glass-card p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Recent Notes</h4>
                      <button onClick={() => setSuccessToast('📝 Full notes library opened')} className="text-[9px] text-indigo-500 hover:underline cursor-pointer">View All</button>
                    </div>
                    <div className="space-y-3 text-[10px]">
                      {[
                        { title: 'Rahul Kumar', note: 'Customer requested EMI date change.' },
                        { title: 'Karan Singh', note: 'Property verification completed.' },
                        { title: 'Priya Desai', note: 'Follow-up scheduled for Friday.' },
                      ].map((item, i) => (
                        <div key={i} className="p-2 rounded bg-slate-50 dark:bg-white/2 border border-slate-100 dark:border-slate-850">
                          <div className="font-bold text-slate-900 dark:text-white mb-0.5">{item.title}</div>
                          <p className="text-slate-500 dark:text-slate-400 text-[9px] leading-tight font-medium">{item.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── Latest Requests + Quick Actions Grid ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Latest Requests */}
                  <div className="glass-card p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Latest Requests</h4>
                      <button onClick={() => setSuccessToast('📥 All requests log ledger opened')} className="text-[9px] text-indigo-500 hover:underline cursor-pointer font-semibold">View All</button>
                    </div>
                    <div className="space-y-3">
                      {[
                        { borrower: 'Rahul Kumar', type: 'Loan Increase Request', label: 'New', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', time: '2 hours ago' },
                        { borrower: 'Priya Desai', type: 'Address Change Request', label: 'New', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', time: '5 hours ago' },
                        { borrower: 'Arjun Patel', type: 'EMI Date Change Request', label: 'In Progress', badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20', time: '1 day ago' },
                      ].map((req, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs p-2.5 rounded-lg border border-slate-100 dark:border-slate-855 bg-slate-50/50 dark:bg-white/1">
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white text-[11px]">{req.borrower}</div>
                            <span className="text-[9px] text-slate-550 dark:text-slate-400 font-medium">{req.type}</span>
                          </div>
                          <div className="text-right">
                            <span className={`text-[8px] font-bold px-2 py-0.5 rounded border uppercase ${req.badge}`}>{req.label}</span>
                            <div className="text-[8px] text-slate-400 dark:text-slate-500 mt-1 font-mono">{req.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="glass-card p-4 space-y-4">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Quick Actions</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: 'Add Borrower', icon: Plus },
                        { label: 'Upload Document', icon: FileCheck },
                        { label: 'Call Borrower', icon: Phone },
                        { label: 'Send Reminder', icon: Bell },
                        { label: 'Export PDF', icon: Download },
                        { label: 'Export Excel', icon: Download },
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSuccessToast(`⚡ Action initiated: ${item.label}`)}
                          className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-slate-150 dark:border-slate-850 bg-slate-50/50 dark:bg-white/2 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:border-indigo-300 dark:hover:border-indigo-800 transition-all text-slate-600 dark:text-slate-400 hover:text-indigo-650 dark:hover:text-white cursor-pointer"
                        >
                          <item.icon size={15} />
                          <span className="text-[9px] font-bold text-center leading-tight whitespace-nowrap">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Information Widgets (1/4 width) */}
              <div className="space-y-6">
                
                {/* ── Upcoming EMI ── */}
                <div className="glass-card p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Upcoming EMI</h4>
                    <button onClick={() => setSuccessToast('📅 Full EMI ledger loaded')} className="text-[9px] text-indigo-500 hover:underline cursor-pointer font-semibold">View all</button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Tomorrow</div>
                      <div className="space-y-2">
                        {[
                          { name: 'Rahul Kumar', amount: '₹12,500' },
                          { name: 'Arjun Patel', amount: '₹9,200' },
                        ].map((emi, i) => (
                          <div key={i} className="flex justify-between items-center p-2 rounded bg-slate-50 dark:bg-white/2 border border-slate-105 dark:border-slate-850">
                            <span className="font-bold text-slate-900 dark:text-white">{emi.name}</span>
                            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{emi.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1">
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Next 7 Days</div>
                      <div className="space-y-2">
                        {[
                          { name: 'Priya Desai', amount: '₹15,000' },
                          { name: 'Ramesh Patel', amount: '₹7,000' },
                          { name: 'Divya Sharma', amount: '₹11,500' },
                        ].map((emi, i) => (
                          <div key={i} className="flex justify-between items-center p-2 rounded bg-slate-50 dark:bg-white/2 border border-slate-100 dark:border-slate-850">
                            <span className="font-bold text-slate-900 dark:text-white">{emi.name}</span>
                            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{emi.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Pending Verification ── */}
                <div className="glass-card p-4 space-y-3.5">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Pending Verification</h4>
                  <div className="space-y-2.5">
                    {[
                      { label: 'Aadhaar Pending', count: 7, color: 'text-amber-505' },
                      { label: 'Income Proof Pending', count: 5, color: 'text-amber-500' },
                      { label: 'Address Verification', count: 6, color: 'text-amber-500' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-xs pb-2 border-b border-slate-150 dark:border-slate-850 last:border-0 last:pb-0">
                        <span className="font-semibold text-slate-600 dark:text-slate-400">{item.label}</span>
                        <span className={`font-black ${item.color}`}>{item.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Documents Overview ── */}
                <div className="glass-card p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Documents Overview</h4>
                    <button onClick={() => setSuccessToast('📁 Full borrower document archives opened')} className="text-[9px] text-indigo-500 hover:underline cursor-pointer font-semibold font-mono">View all documents</button>
                  </div>

                  <div className="space-y-3 text-xs">
                    {[
                      { label: 'Aadhaar', status: 'Uploaded', check: true },
                      { label: 'PAN Card', status: 'Uploaded', check: true },
                      { label: 'Salary Slip', status: 'Pending', check: false },
                      { label: 'Bank Statement', status: 'Uploaded', check: true },
                    ].map((doc, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="font-semibold text-slate-600 dark:text-slate-400">{doc.label}</span>
                        <span className={`text-[10px] font-bold flex items-center gap-1 ${
                          doc.check ? 'text-emerald-500' : 'text-rose-500'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${doc.check ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          {doc.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          );
        })()}

        {/* ==================== PROPERTIES MONITORING TAB ==================== */}
        {activeTab === 'properties' && (() => {
          // Find selected property details
          const currentProp = properties.find(p => p.id === selectedPropId) || properties[0];

          // Filter properties
          const filteredProps = properties.filter(p => {
            const q = propSearch.toLowerCase();
            const matchesSearch = !q || p.title.toLowerCase().includes(q) || p.owner.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
            const matchesStatus = propStatusFilter === 'all' || p.status === propStatusFilter;
            return matchesSearch && matchesStatus;
          });

          const statusCounts = {
            all: properties.length,
            pending: properties.filter(p => p.status === 'pending-inspection').length,
            verified: properties.filter(p => p.status === 'verified').length,
            rejected: properties.filter(p => p.status === 'rejected').length,
            hold: properties.filter(p => p.status === 'on-hold').length,
          };

          return (
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 animate-fade-in text-left">
              {/* Left Column: Properties Grid & Detailed View Panel */}
              <div className="xl:col-span-3 space-y-6">
                
                {/* ── Status pills ── */}
                <div className="flex flex-wrap gap-2 items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'All', count: statusCounts.all, key: 'all' },
                      { label: 'Pending Inspection', count: statusCounts.pending, key: 'pending-inspection' },
                      { label: 'Verified', count: statusCounts.verified, key: 'verified' },
                      { label: 'Rejected', count: statusCounts.rejected, key: 'rejected' },
                      { label: 'On Hold', count: statusCounts.hold, key: 'on-hold' },
                    ].map(tab => (
                      <button
                        key={tab.key}
                        onClick={() => { setPropStatusFilter(tab.key); }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                          propStatusFilter === tab.key
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {tab.label} ({tab.count})
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setSuccessToast('🔧 Advanced property filters updated')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-700 dark:text-slate-350 hover:bg-white/5 cursor-pointer"
                  >
                    <Filter size={13} />
                    <span>Advanced Filters</span>
                  </button>
                </div>

                {/* ── Property Card Grid ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {filteredProps.map(p => {
                    const isSelected = p.id === selectedPropId;
                    return (
                      <div
                        key={p.id}
                        onClick={() => { setSelectedPropId(p.id); setPropActiveDetailTab('overview'); }}
                        className={`glass-card overflow-hidden cursor-pointer transition-all border-2 ${
                          isSelected ? 'border-indigo-500 shadow-lg shadow-indigo-500/10' : 'border-transparent hover:border-slate-300 dark:hover:border-slate-800'
                        }`}
                      >
                        {/* CSS simulated premium mockup building image header */}
                        <div className={`h-28 bg-gradient-to-br ${p.avatarColor} p-4 flex flex-col justify-between text-white relative`}>
                          <div className="absolute inset-0 bg-black/10" />
                          <div className="z-10 flex justify-between items-start">
                            <span className="text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded bg-black/40 backdrop-blur-md border border-white/10">{p.type}</span>
                            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                              p.status === 'verified' ? 'bg-emerald-500/90 text-white' : 
                              p.status === 'rejected' ? 'bg-rose-500/90 text-white' :
                              p.status === 'on-hold' ? 'bg-purple-500/90 text-white' : 'bg-amber-500/95 text-white'
                            }`}>{p.status.replace('-', ' ')}</span>
                          </div>
                          <div className="z-10">
                            <h4 className="font-extrabold text-sm leading-tight drop-shadow-sm">{p.title}</h4>
                            <p className="text-[9px] opacity-90 mt-0.5 flex items-center gap-1"><Home size={9} /> {p.location}</p>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 space-y-2.5 text-xs">
                          <div className="flex justify-between items-center text-slate-550 dark:text-slate-400">
                            <span>Owner</span>
                            <span className="font-semibold text-slate-900 dark:text-white">{p.owner}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-550 dark:text-slate-400">Declared Value</span>
                            <span className="font-extrabold text-slate-900 dark:text-white">₹{(p.declaredVal / 100000).toFixed(0)}L</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-550 dark:text-slate-400">Asset Valuation</span>
                            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">₹{(p.aiVal / 100000).toFixed(0)}L</span>
                          </div>

                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                            <button
                              onClick={(e) => { e.stopPropagation(); setSelectedPropId(p.id); setPropActiveDetailTab('overview'); }}
                              className="flex-1 text-[10px] font-bold py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors text-center cursor-pointer"
                            >
                              View Details
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setSuccessToast(`⚙️ Quick actions menu opened for ${p.title}`); }}
                              className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 text-center cursor-pointer"
                            >
                              •••
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ── Property Detail Panel ── */}
                {currentProp && (
                  <div className="glass-card overflow-hidden animate-slide-up">
                    {/* Panel Header */}
                    <div className="p-4 border-b border-slate-205 dark:border-slate-850 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <h4 className="text-base font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Outfit' }}>{currentProp.title}</h4>
                        <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                          currentProp.status === 'verified' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' : 
                          currentProp.status === 'rejected' ? 'bg-rose-500/10 text-rose-400 border-rose-500/25' :
                          currentProp.status === 'on-hold' ? 'bg-purple-500/10 text-purple-400 border-purple-500/25' : 'bg-amber-500/10 text-amber-500 border-amber-500/25'
                        }`}>{currentProp.status.replace('-', ' ')}</span>
                      </div>
                      <button onClick={() => setSuccessToast('❌ Collapsed details panel')} className="text-slate-400 hover:text-white">
                        <X size={16} />
                      </button>
                    </div>

                    {/* Detail Tabs */}
                    <div className="flex border-b border-slate-150 dark:border-slate-850 bg-slate-50/50 dark:bg-white/1 px-4">
                      {['overview', 'inspection', 'documents', 'valuation', 'location', 'notes'].map(t => (
                        <button
                          key={t}
                          onClick={() => setPropActiveDetailTab(t)}
                          className={`px-4 py-2.5 text-xs font-bold capitalize transition-all border-b-2 ${
                            propActiveDetailTab === t
                              ? 'border-b-2 border-indigo-500 text-indigo-500 dark:text-indigo-400 font-bold'
                              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    {/* Tab Workspace */}
                    <div className="p-5 space-y-6">
                      {propActiveDetailTab === 'overview' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          
                          {/* Image Gallery */}
                          <div className="space-y-3">
                            <div className={`h-40 rounded-xl bg-gradient-to-br ${currentProp.avatarColor} p-4 flex flex-col justify-end text-white relative shadow-sm`}>
                              <div className="absolute inset-0 bg-black/15 rounded-xl" />
                              <div className="z-10">
                                <span className="text-[8px] font-bold uppercase px-2 py-0.5 rounded bg-black/40 border border-white/10">Primary View</span>
                                <h5 className="font-bold text-xs mt-1 drop-shadow-sm">{currentProp.title}</h5>
                              </div>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                              {[1, 2, 3].map(i => (
                                <div key={i} className={`h-10 rounded-lg bg-gradient-to-tr ${currentProp.avatarColor} opacity-70 cursor-pointer hover:opacity-100 transition-all border border-slate-700`} />
                              ))}
                              <div className="h-10 rounded-lg bg-slate-800 flex items-center justify-center text-[10px] text-slate-400 font-bold border border-slate-700 cursor-pointer hover:bg-slate-750">
                                +4
                              </div>
                            </div>
                          </div>

                          {/* Property Details list */}
                          <div className="space-y-3 text-xs">
                            <h5 className="font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wide text-[10px] mb-2 border-b border-slate-100 dark:border-slate-850 pb-1">Asset Metadata</h5>
                            <div className="grid grid-cols-2 gap-y-2.5">
                              <span className="text-slate-550 font-semibold text-slate-500">Property Type</span>
                              <span className="text-slate-905 dark:text-slate-300 font-bold">{currentProp.type}</span>
                              
                              <span className="text-slate-550 font-semibold text-slate-500">Area Size</span>
                              <span className="text-slate-905 dark:text-slate-300 font-bold">{currentProp.area} Sq.ft</span>
                              
                              <span className="text-slate-550 font-semibold text-slate-500">Location Address</span>
                              <span className="text-slate-905 dark:text-slate-300 font-bold leading-tight">{currentProp.location}</span>
                              
                              <span className="text-slate-550 font-semibold text-slate-500">Owner Record</span>
                              <span className="text-slate-905 dark:text-slate-300 font-bold">{currentProp.owner}</span>
                              
                              <span className="text-slate-550 font-semibold text-slate-500">Associated Loan</span>
                              <span className="text-indigo-505 dark:text-indigo-400 font-mono font-bold">{currentProp.loanId}</span>
                              
                              <span className="text-slate-550 font-semibold text-slate-500">Inspector Assigned</span>
                              <span className="text-slate-905 dark:text-slate-300 font-bold">{currentProp.inspector}</span>
                              
                              <span className="text-slate-550 font-semibold text-slate-500">Inspection Date</span>
                              <span className="text-slate-905 dark:text-slate-300 font-bold font-mono">{currentProp.inspectionDate}</span>
                            </div>
                          </div>

                          {/* Valuation Comparison & Gauge */}
                          <div className="space-y-4">
                            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/2 border border-slate-150 dark:border-slate-850 space-y-3">
                              <div className="flex justify-between items-center text-xs border-b border-slate-100 dark:border-slate-800 pb-2">
                                <span className="font-bold text-slate-800 dark:text-slate-200">Valuation Analysis</span>
                                <span className="text-[9px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Trend: {currentProp.marketTrend}</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>
                                  <div className="text-[9px] text-slate-500">Declared Value</div>
                                  <div className="font-black text-slate-900 dark:text-white mt-0.5 font-mono">₹{currentProp.declaredVal.toLocaleString()}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-slate-500">Asset Valuation</div>
                                  <div className="font-black text-indigo-500 dark:text-indigo-400 mt-0.5 font-mono">₹{currentProp.aiVal.toLocaleString()}</div>
                                </div>
                              </div>

                              {/* Gauge representation */}
                              <div className="pt-2 flex items-center gap-3">
                                <div className="relative w-14 h-10 overflow-hidden flex items-end justify-center">
                                  <svg width="56" height="28" className="absolute bottom-0">
                                    <path d="M 4 28 A 24 24 0 0 1 52 28" fill="none" stroke="#334155" strokeWidth="4" className="opacity-20" />
                                    <path d="M 4 28 A 24 24 0 0 1 52 28" fill="none" stroke="#6366f1" strokeWidth="4"
                                      strokeDasharray={`${(currentProp.aiConfidence / 100) * 75.4} 75.4`} strokeLinecap="round" />
                                  </svg>
                                  <span className="text-[11px] font-black text-slate-900 dark:text-white z-10 leading-none pb-0.5">{currentProp.aiConfidence}%</span>
                                </div>
                                <div className="text-[9px] leading-tight">
                                  <div className="font-bold text-slate-800 dark:text-slate-200">AI Confidence Score</div>
                                  <p className="text-slate-500">Matched comparison index</p>
                                </div>
                              </div>
                              <button onClick={() => setSuccessToast('📑 Detailed valuation report opened.')} className="text-[9px] text-indigo-500 font-bold hover:underline cursor-pointer">
                                View full valuation report →
                              </button>
                            </div>
                          </div>

                        </div>
                      )}

                      {propActiveDetailTab === 'documents' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                          {/* Left Column: Documents list */}
                          <div className="space-y-3.5">
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]">Document Verification Checklist</h5>
                            <div className="space-y-2">
                              {currentProp.documents.map((doc, idx) => (
                                <div key={idx} className="flex justify-between items-center p-2.5 rounded-lg border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-white/1">
                                  <span className="font-semibold text-slate-700 dark:text-slate-350">{doc.name}</span>
                                  <span className={`text-[10px] font-bold flex items-center gap-1 ${
                                    doc.check ? 'text-emerald-500' : 'text-rose-500'
                                  }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${doc.check ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                    {doc.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Right Column Document action */}
                          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-855 bg-slate-50/50 dark:bg-white/2 flex flex-col justify-center items-center text-center space-y-3">
                            <FileCheck size={32} className="text-indigo-400" />
                            <div>
                              <h6 className="font-bold text-slate-905 dark:text-white">Verify Legal Documents Package</h6>
                              <p className="text-[10px] text-slate-500 mt-1 max-w-xs">Download all title deed, sale agreement, and land revenue receipt files uploaded by borrower.</p>
                            </div>
                            <button onClick={() => setSuccessToast('📥 Downloading full document bundle...')} className="btn-primary text-xs py-2 px-4 shadow">
                              Download All Documents
                            </button>
                          </div>
                        </div>
                      )}

                      {propActiveDetailTab === 'inspection' && (
                        <div className="space-y-4">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]">Inspection Details & Logs</h5>
                          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-white/1 grid grid-cols-2 gap-4 text-xs">
                            <div>
                              <p className="text-slate-500">Inspector Officer</p>
                              <p className="text-slate-900 dark:text-white font-bold mt-0.5">{currentProp.inspector}</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Valuation Date</p>
                              <p className="text-slate-900 dark:text-white font-bold mt-0.5">{currentProp.inspectionDate}</p>
                            </div>
                            <div className="col-span-2">
                              <p className="text-slate-500">Officer Observations Notes</p>
                              <p className="text-slate-900 dark:text-slate-300 mt-1 leading-relaxed">
                                Physical inspection confirmed structure is a modern construction built inside Whitefield municipal limits. Foundation and layout matches the approved municipal civil blue prints.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {propActiveDetailTab === 'valuation' && (
                        <div className="space-y-3">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]">Asset Valuation Method & Indices</h5>
                          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50/55 dark:bg-white/1 space-y-2 text-xs">
                            <p className="text-slate-400 leading-relaxed font-semibold">
                              This appraisal uses the **Comparison Market Analysis (CMA)** index. Properties with similar square footage (1,500 - 1,800 sq ft) in Whitefield have traded at an average price of ₹4,600 per sq ft. AI valuation has applied a 12% premium due to immediate road access.
                            </p>
                          </div>
                        </div>
                      )}

                      {propActiveDetailTab === 'location' && (
                        <div className="space-y-3">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]">Geological Location Coordinates</h5>
                          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50/55 dark:bg-white/1 space-y-2 text-xs text-slate-400 font-semibold">
                            <p>🗺️ Latitude / Longitude: **12.9698° N, 77.7500° E**</p>
                            <p>📍 Location check confirms property is located outside high risk water body catchment areas.</p>
                          </div>
                        </div>
                      )}

                      {propActiveDetailTab === 'notes' && (
                        <div className="space-y-3 text-xs">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]">Operations Log Archives</h5>
                          <div className="space-y-2">
                            <div className="p-2 rounded bg-slate-50 dark:bg-white/1 border border-slate-100 dark:border-slate-850">
                              <span className="font-bold text-slate-900 dark:text-white">Vikram Singh (Inspector)</span>
                              <span className="text-[9px] text-slate-500 ml-2 font-mono">26 May 2024</span>
                              <p className="text-slate-500 mt-1 leading-normal">Inspection completed. Awaiting client uploading of current tax receipt to close pending checklist items.</p>
                            </div>
                            <div className="p-2 rounded bg-slate-50 dark:bg-white/1 border border-slate-100 dark:border-slate-850">
                              <span className="font-bold text-slate-900 dark:text-white">System Logs</span>
                              <span className="text-[9px] text-slate-500 ml-2 font-mono">22 May 2024</span>
                              <p className="text-slate-500 mt-1 leading-normal">Application triggered. Allocated to inspector Vikram Singh.</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ── Inspection Progress Timeline ── */}
                      <div className="border-t border-slate-150 dark:border-slate-850 pt-5 text-xs">
                        <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px] mb-4">Inspection Progress</h5>
                        <div className="relative flex justify-between items-center max-w-xl mx-auto px-4">
                          {/* Horizontal line backdrop */}
                          <div className="absolute top-[13px] left-8 right-8 h-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />

                          {currentProp.timeline.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center space-y-1.5 relative">
                              {/* Step circle indicator */}
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 font-bold font-mono text-xs z-10 transition-all ${
                                step.active 
                                  ? 'bg-indigo-600 border-indigo-600 text-white shadow shadow-indigo-500/30' 
                                  : 'bg-[#080d1a] border-slate-700 text-slate-500'
                              }`}>
                                {idx + 1}
                              </div>
                              <span className="text-[10px] font-bold text-slate-900 dark:text-slate-200 max-w-[80px] leading-tight">{step.label}</span>
                              <span className="text-[8px] text-slate-500">{step.date}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ── Action buttons footer ── */}
                      <div className="border-t border-slate-150 dark:border-slate-850 pt-5 flex flex-wrap gap-3 items-center justify-between">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSuccessToast(`👤 Assigned inspector dialog opened for ${currentProp.title}`)}
                            className="text-xs font-bold px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-750 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            Assign Inspector
                          </button>
                          <button
                            onClick={() => setSuccessToast(`📅 Rescheduled inspection for ${currentProp.title}`)}
                            className="text-xs font-bold px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-750 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            Reschedule
                          </button>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setProperties(prev => prev.map(p => p.id === currentProp.id ? { ...p, status: 'rejected' } : p));
                              setSuccessToast(`❌ Collateral Property rejected: ${currentProp.title}`);
                            }}
                            className="text-xs font-bold px-3.5 py-2 rounded-lg border border-rose-350 text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                          >
                            Reject Property
                          </button>
                          <button
                            onClick={() => {
                              setProperties(prev => prev.map(p => p.id === currentProp.id ? { ...p, status: 'on-hold' } : p));
                              setSuccessToast(`⚠️ Property set on hold: ${currentProp.title}`);
                            }}
                            className="text-xs font-bold px-3.5 py-2 rounded-lg border border-amber-350 text-amber-500 hover:bg-amber-550/10 cursor-pointer"
                          >
                            Request More Info
                          </button>
                          <button
                            onClick={() => {
                              setProperties(prev => prev.map(p => p.id === currentProp.id ? { ...p, status: 'verified' } : p));
                              setSuccessToast(`✅ Collateral Property approved & verified.`);
                            }}
                            className="text-xs font-bold px-4 py-2 rounded-lg bg-indigo-650 hover:bg-indigo-755 text-white shadow shadow-indigo-600/30 cursor-pointer"
                          >
                            Approve Property
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

              </div>

              {/* Right Column: Properties Statistics Sidebar Workspace (1/4 width) */}
              <div className="space-y-6">
                
                {/* ── Property Overview Donut Chart ── */}
                <div className="glass-card p-4 space-y-4">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-205 uppercase tracking-wider">Property Overview</h4>
                  <div className="flex items-center justify-around gap-2 my-1">
                    <div className="relative w-20 h-20 flex-shrink-0">
                      <svg width="80" height="80" viewBox="0 0 80 80">
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#334155" strokeWidth="6" className="opacity-20" />
                        {/* Verified 47% */}
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#10b981" strokeWidth="6"
                          strokeDasharray={`${0.47 * 201} 201`} strokeDashoffset="0" strokeLinecap="round" />
                        {/* Pending 37% */}
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#f59e0b" strokeWidth="6"
                          strokeDasharray={`${0.37 * 201} 201`} strokeDashoffset={`${-0.47 * 201}`} strokeLinecap="round" />
                        {/* Rejected 8% */}
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#f43f5e" strokeWidth="6"
                          strokeDasharray={`${0.08 * 201} 201`} strokeDashoffset={`${-0.84 * 201}`} strokeLinecap="round" />
                        {/* On Hold 8% */}
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#a855f7" strokeWidth="6"
                          strokeDasharray={`${0.08 * 201} 201`} strokeDashoffset={`${-0.92 * 201}`} strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                        <span className="text-[13px] font-black text-slate-900 dark:text-white">38</span>
                        <span className="text-[8px] text-slate-500 font-bold mt-0.5">Total</span>
                      </div>
                    </div>
                    <div className="space-y-1 text-[9px] text-slate-500 font-semibold">
                      <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Verified: 47%</div>
                      <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Pending: 37%</div>
                      <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500" />Rejected: 8%</div>
                      <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" />On Hold: 8%</div>
                    </div>
                  </div>
                </div>

                {/* ── Inspection Schedule ── */}
                <div className="glass-card p-4 space-y-3.5">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-205 uppercase tracking-wider">Inspection Schedule</h4>
                    <button onClick={() => setSuccessToast('📅 Full operations schedule opened.')} className="text-[9px] text-indigo-500 hover:underline font-semibold cursor-pointer">View full schedule</button>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    {[
                      { title: '3BHK Flat, Whitefield', date: '24 May 2024' },
                      { title: 'Plot, Bannerghatta Road', date: '25 May 2024' },
                      { title: 'Villa, Sarjapur Road', date: '27 May 2024' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center p-2 rounded bg-slate-50 dark:bg-white/2 border border-slate-100 dark:border-slate-850">
                        <span className="font-bold text-slate-900 dark:text-white text-[11px] truncate max-w-[120px]">{item.title}</span>
                        <span className="text-[9px] text-slate-500 font-mono font-bold whitespace-nowrap">{item.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Pending Actions ── */}
                <div className="glass-card p-4 space-y-3.5">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-205 uppercase tracking-wider">Pending Actions</h4>
                    <button onClick={() => setSuccessToast('⚙️ Full active checklist loaded.')} className="text-[9px] text-indigo-500 hover:underline font-semibold cursor-pointer font-mono">View all actions</button>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { label: 'Field Checks Pending', count: 9 },
                      { label: 'Document Verification', count: 5 },
                      { label: 'Legal Verification', count: 4 },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-xs pb-2 border-b border-slate-150 dark:border-slate-850 last:border-0 last:pb-0">
                        <span className="font-semibold text-slate-600 dark:text-slate-450">{item.label}</span>
                        <span className="font-black text-amber-500">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Top Locations ── */}
                <div className="glass-card p-4 space-y-3.5">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-205 uppercase tracking-wider">Top Locations</h4>
                  <div className="space-y-2.5 text-xs text-slate-550 font-semibold">
                    {[
                      { name: 'Whitefield', count: 12, max: 12 },
                      { name: 'Electronic City', count: 9, max: 12 },
                      { name: 'Hebbal', count: 6, max: 12 },
                      { name: 'Sarjapur Road', count: 5, max: 12 },
                      { name: 'Other', count: 6, max: 12 },
                    ].map((item, i) => {
                      const pct = Math.round((item.count / item.max) * 100);
                      return (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-slate-700 dark:text-slate-350">{item.name}</span>
                            <span className="font-bold text-slate-900 dark:text-white">{item.count}</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800">
                            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          );
        })()}

        {/* ==================== EMI MONITORING TAB ==================== */}
        {activeTab === 'emi-monitoring' && (() => {
          // Filter records
          const filtered = emiAlerts.filter(a => {
            const q = emiSearch.toLowerCase();
            const matchesSearch = !q || a.borrower.toLowerCase().includes(q) || a.loanNumber.toLowerCase().includes(q);
            const matchesStatus = emiStatusFilter === 'all' || a.status === emiStatusFilter;
            const matchesPriority = emiPriorityFilter === 'all' || a.priority === emiPriorityFilter;
            const matchesCollector = emiCollectorFilter === 'all' || a.collector === emiCollectorFilter;
            return matchesSearch && matchesStatus && matchesPriority && matchesCollector;
          });

          // Sort records
          const sorted = [...filtered].sort((a, b) => {
            if (emiSortBy === 'due-desc') return new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
            if (emiSortBy === 'overdue-desc') return b.daysOverdue - a.daysOverdue;
            if (emiSortBy === 'amount-desc') return b.emiAmount - a.emiAmount;
            return 0;
          });

          const totalPages = Math.ceil(sorted.length / EMI_PER_PAGE);
          const paginated = sorted.slice((emiPage - 1) * EMI_PER_PAGE, emiPage * EMI_PER_PAGE);

          // Priority badge helper
          const getPriorityBadge = (p: string) => {
            if (p === 'Critical') return <span className="flex items-center gap-1 text-[10px] font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20"><span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />🔴 Critical (15+ Days)</span>;
            if (p === 'High') return <span className="flex items-center gap-1 text-[10px] font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">🟠 High (7–14 Days)</span>;
            if (p === 'Medium') return <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">🟡 Medium (3–6 Days)</span>;
            return <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">🟢 Low (1–2 Days)</span>;
          };

          // Status badge helper
          const getStatusBadge = (s: string) => {
            if (s === 'paid') return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20">🟢 Paid</span>;
            if (s === 'due-today') return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-450 border border-amber-500/20">🟡 Due Today</span>;
            if (s === 'upcoming') return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-450 border border-blue-500/20">🟠 Upcoming</span>;
            if (s === 'overdue') return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-450 border border-rose-500/20">🔴 Overdue</span>;
            return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-400 border border-purple-500/20">⚫ Legal Notice</span>;
          };

          // Drawer toggle helper
          const handleSelectRow = (id: string) => {
            setSelectedEmiIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
          };

          const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.checked) {
              setSelectedEmiIds(paginated.map(p => p.id));
            } else {
              setSelectedEmiIds([]);
            }
          };

          const handleAddNote = (alertId: string) => {
            if (!newNoteText.trim()) return;
            setEmiAlerts(prev => prev.map(a => {
              if (a.id === alertId) {
                return {
                  ...a,
                  notes: [...a.notes, { text: newNoteText, date: '2026-06-29', by: 'Rahul Sen' }]
                };
              }
              return a;
            }));
            setNewNoteText('');
            setSuccessToast('📝 Note recorded on borrower account.');
          };

          return (
            <div className="space-y-6 text-left animate-fade-in">
              
              {/* ── Bulk Actions & Export Options Bar ── */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-350">Bulk Actions ({selectedEmiIds.length} Selected):</span>
                  <button
                    disabled={selectedEmiIds.length === 0}
                    onClick={() => {
                      setSuccessToast(`🔔 Dispatched bulk payment alerts to ${selectedEmiIds.length} borrowers.`);
                      setSelectedEmiIds([]);
                    }}
                    className="text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    Send Bulk Reminders
                  </button>
                  <select
                    disabled={selectedEmiIds.length === 0}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      setEmiAlerts(prev => prev.map(a => selectedEmiIds.includes(a.id) ? { ...a, collector: e.target.value } : a));
                      setSuccessToast(`👤 Reassigned collector for selected borrowers.`);
                      setSelectedEmiIds([]);
                      e.target.value = '';
                    }}
                    className="text-xs font-bold px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900 text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed outline-none"
                  >
                    <option value="">Reassign Collector...</option>
                    <option value="Staff A">Staff A</option>
                    <option value="Staff B">Staff B</option>
                    <option value="Staff C">Staff C</option>
                  </select>
                  <button
                    disabled={selectedEmiIds.length === 0}
                    onClick={() => {
                      setSuccessToast(`✅ Marked ${selectedEmiIds.length} accounts as contacted.`);
                      setEmiAlerts(prev => prev.map(a => selectedEmiIds.includes(a.id) ? { ...a, lastContact: 'Today', nextFollowUp: 'Tomorrow' } : a));
                      setSelectedEmiIds([]);
                    }}
                    className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-205 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Mark Contacted
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSuccessToast('📥 Exported EMI alerts ledger to Excel.')}
                    className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-white/5 text-slate-655 dark:text-slate-350 cursor-pointer"
                  >
                    Export Excel
                  </button>
                  <button
                    onClick={() => setSuccessToast('📥 Exported EMI alerts ledger to PDF.')}
                    className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-white/5 text-slate-655 dark:text-slate-350 cursor-pointer"
                  >
                    Export PDF
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-white/5 text-slate-655 dark:text-slate-350 cursor-pointer"
                  >
                    Print List
                  </button>
                </div>
              </div>

              {/* ── Advanced Filters ── */}
              <div className="glass-card p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Search Borrower</label>
                    <div className="relative">
                      <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search borrower or loan ID..."
                        value={emiSearch}
                        onChange={e => { setEmiSearch(e.target.value); setEmiPage(1); }}
                        className="w-full pl-7.5 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-white/3 text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Status</label>
                    <select
                      value={emiStatusFilter}
                      onChange={e => { setEmiStatusFilter(e.target.value); setEmiPage(1); }}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900 text-slate-700 dark:text-slate-300 outline-none"
                    >
                      <option value="all">All Statuses</option>
                      <option value="paid">Paid</option>
                      <option value="due-today">Due Today</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="overdue">Overdue</option>
                      <option value="legal-notice">Legal Notice</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Priority Segment</label>
                    <select
                      value={emiPriorityFilter}
                      onChange={e => { setEmiPriorityFilter(e.target.value); setEmiPage(1); }}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900 text-slate-700 dark:text-slate-300 outline-none"
                    >
                      <option value="all">All Priorities</option>
                      <option value="Critical">🔴 Critical (15+ Days)</option>
                      <option value="High">🟠 High (7-14 Days)</option>
                      <option value="Medium">🟡 Medium (3-6 Days)</option>
                      <option value="Low">🟢 Low (1-2 Days)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Collector Officer</label>
                    <select
                      value={emiCollectorFilter}
                      onChange={e => { setEmiCollectorFilter(e.target.value); setEmiPage(1); }}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900 text-slate-700 dark:text-slate-300 outline-none"
                    >
                      <option value="all">All Staff</option>
                      <option value="Staff A">Staff A</option>
                      <option value="Staff B">Staff B</option>
                      <option value="Staff C">Staff C</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Sort Collection By</label>
                    <select
                      value={emiSortBy}
                      onChange={e => setEmiSortBy(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900 text-slate-700 dark:text-slate-300 outline-none"
                    >
                      <option value="due-desc">Due Date (Newest)</option>
                      <option value="overdue-desc">Days Overdue (Highest)</option>
                      <option value="amount-desc">EMI Amount (Highest)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ── Table & Right Drawer Grid ── */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                
                {/* Main Table (Col span 3 if drawer open, else col span 4) */}
                <div className={`glass-card overflow-hidden ${selectedEmiAlert ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-white/1 text-slate-500 dark:text-slate-400">
                          <th className="px-4 py-3 text-left w-10">
                            <input
                              type="checkbox"
                              onChange={handleSelectAll}
                              checked={selectedEmiIds.length === paginated.length && paginated.length > 0}
                              className="accent-indigo-500 cursor-pointer"
                            />
                          </th>
                          {['Borrower', 'Loan Details', 'Due Date', 'Overdue Dues', 'Payment Promise', 'Priority', 'Collector', 'Last Contact', 'Status'].map(h => (
                            <th key={h} className="text-left px-4 py-3 font-bold uppercase tracking-wider whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-150 dark:divide-slate-800/60">
                        {paginated.length === 0 ? (
                          <tr><td colSpan={10} className="text-center py-10 text-slate-500">No overdue profiles match filter parameters.</td></tr>
                        ) : paginated.map(a => {
                          const isSelected = selectedEmiAlert?.id === a.id;
                          return (
                            <tr
                              key={a.id}
                              onClick={() => setSelectedEmiAlert(a)}
                              className={`hover:bg-slate-50/40 dark:hover:bg-white/2 cursor-pointer transition-all ${
                                isSelected ? 'bg-indigo-50/10 dark:bg-indigo-950/20' : ''
                              }`}
                            >
                              <td className="px-4 py-3.5" onClick={e => e.stopPropagation()}>
                                <input
                                  type="checkbox"
                                  checked={selectedEmiIds.includes(a.id)}
                                  onChange={() => handleSelectRow(a.id)}
                                  className="accent-indigo-500 cursor-pointer"
                                />
                              </td>
                              {/* Borrower Profile */}
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <div className="flex items-center gap-2.5">
                                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${a.avatarColor} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                    <span className="text-white font-black text-[10px]">{a.initials}</span>
                                  </div>
                                  <div>
                                    <div className="font-bold text-slate-900 dark:text-white text-[11px] hover:underline">{a.borrower}</div>
                                    <div className="text-[9px] text-slate-450 dark:text-slate-500 font-mono font-medium">{a.phone}</div>
                                  </div>
                                </div>
                              </td>
                              {/* Loan Number */}
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <div className="font-bold text-indigo-600 dark:text-indigo-400 font-mono text-[10.5px]">{a.loanNumber}</div>
                                <div className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">{a.dueDate}</div>
                              </td>
                              {/* Due Date & Days Overdue */}
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <div className="font-bold text-slate-900 dark:text-white font-mono">₹{a.emiAmount.toLocaleString()}</div>
                                <div className={`text-[9.5px] font-black font-mono ${
                                  a.daysOverdue >= 15 ? 'text-rose-500' : 'text-amber-500'
                                }`}>{a.daysOverdue} days overdue</div>
                              </td>
                              {/* Payment Promise columns */}
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                {a.promiseDate ? (
                                  <div>
                                    <div className="font-bold text-slate-800 dark:text-slate-300 font-mono">₹{a.promisedAmount.toLocaleString()}</div>
                                    <div className="text-[9px] text-slate-400 dark:text-slate-500 font-mono flex items-center gap-1">
                                      <span className={`w-1.5 h-1.5 rounded-full ${
                                        a.promiseStatus === 'Completed' ? 'bg-emerald-500' :
                                        a.promiseStatus === 'Broken' ? 'bg-rose-500' : 'bg-amber-500'
                                      }`} />
                                      {a.promiseDate} ({a.promiseStatus})
                                    </div>
                                  </div>
                                ) : (
                                  <span className="text-slate-400 dark:text-slate-500 font-mono">No Promise</span>
                                )}
                              </td>
                              {/* Priority labels */}
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                {getPriorityBadge(a.priority)}
                              </td>
                              {/* CollectorDropdown */}
                              <td className="px-4 py-3.5 whitespace-nowrap text-slate-700 dark:text-slate-350 font-semibold">
                                {a.collector}
                              </td>
                              {/* Last contact */}
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <div className="text-slate-900 dark:text-white font-medium">{a.lastContact}</div>
                                <div className="text-[9px] text-slate-450 dark:text-slate-500 font-medium">Next: {a.nextFollowUp}</div>
                              </td>
                              {/* Status Badges */}
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                {getStatusBadge(a.status)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* ── Table Pagination ── */}
                  {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-205 dark:border-slate-850 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Showing {(emiPage - 1) * EMI_PER_PAGE + 1}–{Math.min(emiPage * EMI_PER_PAGE, filtered.length)} of {filtered.length} records</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={emiPage === 1}
                          onClick={() => setEmiPage(p => p - 1)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronLeft size={13} />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                          <button
                            key={p}
                            onClick={() => setEmiPage(p)}
                            className={`w-6 h-6 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              p === emiPage
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'border border-slate-200 dark:border-slate-800 text-slate-50 hover:bg-slate-50 dark:hover:bg-white/5'
                            }`}
                          >{p}</button>
                        ))}
                        <button
                          disabled={emiPage === totalPages}
                          onClick={() => setEmiPage(p => p + 1)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Drawer (Visible only when a row is selected) */}
                {selectedEmiAlert && (
                  <div className="lg:col-span-1 glass-card p-4 space-y-5 animate-slide-up">
                    <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-850 pb-3">
                      <div>
                        <h4 className="text-sm font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Outfit' }}>Borrower Details</h4>
                        <span className="font-mono text-[9px] text-slate-400 font-bold">{selectedEmiAlert.loanNumber}</span>
                      </div>
                      <button onClick={() => setSelectedEmiAlert(null)} className="text-slate-450 hover:text-slate-200 cursor-pointer">
                        <X size={15} />
                      </button>
                    </div>

                    {/* Borrower Profile Overview */}
                    <div className="space-y-3 text-xs border-b border-slate-200 dark:border-slate-850 pb-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${selectedEmiAlert.avatarColor} flex items-center justify-center`}>
                          <span className="text-white font-extrabold text-[12px]">{selectedEmiAlert.initials}</span>
                        </div>
                        <div>
                          <div className="font-extrabold text-slate-900 dark:text-white">{selectedEmiAlert.borrower}</div>
                          <div className="text-[10px] text-slate-500 font-mono mt-0.5">{selectedEmiAlert.email}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{selectedEmiAlert.phone}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 pt-2">
                        <span className="text-slate-500 font-semibold">Overdue Dues:</span>
                        <span className="font-bold text-rose-500 text-right">₹{selectedEmiAlert.emiAmount.toLocaleString()}</span>
                        
                        <span className="text-slate-500 font-semibold">Days Overdue:</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{selectedEmiAlert.daysOverdue} Days</span>
                        
                        <span className="text-slate-500 font-semibold">Assigned Staff:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">{selectedEmiAlert.collector}</span>

                        <span className="text-slate-500 font-semibold">Last Contacted:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">{selectedEmiAlert.lastContact}</span>
                        
                        <span className="text-slate-500 font-semibold">Next Follow-up:</span>
                        <span className="font-bold text-indigo-500 dark:text-indigo-400 text-right">{selectedEmiAlert.nextFollowUp}</span>
                      </div>
                    </div>

                    {/* Timeline stepper */}
                    <div className="border-b border-slate-200 dark:border-slate-850 pb-3.5 text-xs">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px] mb-3">Collection Timeline</h5>
                      <div className="relative pl-3 border-l border-slate-200 dark:border-slate-800 space-y-3.5">
                        {[
                          { label: 'Loan Due', done: true, sub: `Overdue since ${selectedEmiAlert.dueDate}` },
                          { label: 'Reminder Sent', done: selectedEmiAlert.reminderHistory.length > 0, sub: 'Alert dispatch automated' },
                          { label: 'Customer Contacted', done: selectedEmiAlert.lastContact !== 'Never', sub: `Last call log: ${selectedEmiAlert.lastContact}` },
                          { label: 'Payment Promise', done: !!selectedEmiAlert.promiseDate, sub: selectedEmiAlert.promiseDate ? `Pay by ${selectedEmiAlert.promiseDate}` : 'No active promise log' },
                          { label: 'Payment Received', done: selectedEmiAlert.status === 'paid', sub: 'Collection settlement' },
                        ].map((step, idx) => (
                          <div key={idx} className="relative">
                            <div className={`absolute -left-[18.5px] top-1.5 w-2 h-2 rounded-full border ${
                              step.done ? 'bg-indigo-500 border-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]' : 'bg-[#080d1a] border-slate-700'
                            }`} />
                            <div className="font-bold text-slate-800 dark:text-slate-200 leading-none">{step.label}</div>
                            <div className="text-[9px] text-slate-500 mt-1">{step.sub}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Reminder History list */}
                    <div className="border-b border-slate-200 dark:border-slate-855 pb-3.5 text-xs">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px] mb-2.5">Reminder History</h5>
                      {selectedEmiAlert.reminderHistory.length === 0 ? (
                        <p className="text-[10px] text-slate-500">No dispatch reminders generated for this account.</p>
                      ) : (
                        <div className="space-y-2">
                          {selectedEmiAlert.reminderHistory.map((rem: any, index: number) => (
                            <div key={index} className="flex justify-between items-center text-[10px] p-2 rounded border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-white/1">
                              <span className="font-bold text-slate-800 dark:text-slate-250 font-mono">{rem.type}</span>
                              <span className="text-[9px] text-slate-400 font-mono">{rem.date}</span>
                              <span className="text-[9px] font-bold text-emerald-500">{rem.status}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Attachments */}
                    <div className="border-b border-slate-200 dark:border-slate-855 pb-3.5 text-xs">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px] mb-2">Attached Files</h5>
                      {selectedEmiAlert.attachments.length === 0 ? (
                        <p className="text-[10px] text-slate-500">No documents attached.</p>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {selectedEmiAlert.attachments.map((file: string, i: number) => (
                            <button
                              key={i}
                              onClick={() => setSuccessToast(`📥 File download initiated: ${file}`)}
                              className="flex items-center gap-1 text-[9px] font-bold px-2 py-1 rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-slate-800 hover:border-slate-700 text-slate-600 dark:text-slate-400"
                            >
                              <Download size={10} /> {file}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Collection Notes Log & Entry */}
                    <div className="space-y-3.5 text-xs">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px] mb-1">Collection Notes</h5>
                      
                      {selectedEmiAlert.notes.length > 0 && (
                        <div className="max-h-[120px] overflow-y-auto space-y-2 border-b border-slate-200 dark:border-slate-850 pb-3">
                          {selectedEmiAlert.notes.map((n: any, i: number) => (
                            <div key={i} className="p-2 rounded border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-white/1">
                              <div className="flex justify-between font-bold text-[9.5px]">
                                <span className="text-slate-900 dark:text-white">{n.by}</span>
                                <span className="text-slate-400 font-mono">{n.date}</span>
                              </div>
                              <p className="text-slate-500 dark:text-slate-400 mt-1 leading-normal font-medium">{n.text}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="space-y-2">
                        <textarea
                          placeholder="Add collection note (e.g. extension requested, promised to pay...)"
                          rows={2}
                          value={newNoteText}
                          onChange={e => setNewNoteText(e.target.value)}
                          className="w-full text-xs p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-white/3 text-slate-900 dark:text-slate-200 placeholder-slate-400 outline-none"
                        />
                        <button
                          onClick={() => handleAddNote(selectedEmiAlert.id)}
                          className="w-full py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-755 text-white rounded-lg transition-colors"
                        >
                          Add Collection Note
                        </button>
                      </div>
                    </div>

                    {/* Quick Trigger Call/Reminder Actions */}
                    <div className="grid grid-cols-3 gap-2 text-center pt-2">
                      <button
                        onClick={() => {
                          setEmiAlerts(prev => prev.map(a => a.id === selectedEmiAlert.id ? { ...a, reminderStatus: 'Sent', reminderHistory: [...a.reminderHistory, { type: 'SMS', status: 'Delivered', date: '2026-06-29 14:55' }] } : a));
                          setSuccessToast(`💬 Automated reminder SMS queued for ${selectedEmiAlert.borrower}`);
                        }}
                        className="flex flex-col items-center gap-1 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/20 dark:bg-white/2 hover:border-slate-700 hover:text-indigo-400 text-slate-500 cursor-pointer"
                      >
                        <Mail size={13} />
                        <span className="text-[8px] font-bold">SMS</span>
                      </button>
                      <button
                        onClick={() => {
                          setEmiAlerts(prev => prev.map(a => a.id === selectedEmiAlert.id ? { ...a, reminderStatus: 'Sent', reminderHistory: [...a.reminderHistory, { type: 'WhatsApp', status: 'Read', date: '2026-06-29 14:55' }] } : a));
                          setSuccessToast(`💬 WhatsApp notice dispatched to ${selectedEmiAlert.borrower}`);
                        }}
                        className="flex flex-col items-center gap-1 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/20 dark:bg-white/2 hover:border-slate-700 hover:text-emerald-400 text-slate-500 cursor-pointer"
                      >
                        <MessageCircle size={13} />
                        <span className="text-[8px] font-bold">WhatsApp</span>
                      </button>
                      <button
                        onClick={() => {
                          setEmiAlerts(prev => prev.map(a => a.id === selectedEmiAlert.id ? { ...a, reminderStatus: 'Sent', reminderHistory: [...a.reminderHistory, { type: 'Email', status: 'Opened', date: '2026-06-29 14:55' }] } : a));
                          setSuccessToast(`📧 Legal collections notice sent via email to ${selectedEmiAlert.email}`);
                        }}
                        className="flex flex-col items-center gap-1 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/20 dark:bg-white/2 hover:border-slate-700 hover:text-sky-400 text-slate-500 cursor-pointer"
                      >
                        <ExternalLink size={13} />
                        <span className="text-[8px] font-bold">Email</span>
                      </button>
                    </div>

                  </div>
                )}

              </div>

            </div>
          );
        })()}

        {/* ==================== MOCK DETAIL INSPECTION OVERLAY ==================== */}
        {selectedRequest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/60" onClick={() => setSelectedRequest(null)} />
            <div className="relative glass-card p-6 sm:p-8 max-w-lg w-full space-y-6 z-10 animate-fade-in max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-white font-extrabold text-lg leading-snug" style={{ fontFamily: 'Outfit' }}>Automated Appraisal Report</h3>
                  <p className="text-xs text-slate-500 mt-1">Application Reference: {selectedRequest.id}</p>
                </div>
                <span className="badge-purple font-mono">CIBIL Score: {selectedRequest.cibilScore}</span>
              </div>

              {/* AI valuation breakdown */}
              <div className="space-y-4 pt-3 border-t border-slate-900">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-white/2 border border-slate-850">
                    <span className="text-[10px] text-slate-500">Asset Valuation Est</span>
                    <p className="text-lg font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>₹{(selectedRequest.aiValuation / 100000).toFixed(1)}L</p>
                    <p className="text-[9px] text-emerald-400 mt-1">{selectedRequest.aiEligibility}% Confidence</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/2 border border-slate-850">
                    <span className="text-[10px] text-slate-500">System Risk Score</span>
                    <p className="text-lg font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>{selectedRequest.aiRiskScore}/100</p>
                    <p className="text-[9px] text-indigo-400 mt-1">Low Default Probability</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl space-y-2.5" style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.12)' }}>
                  <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-bold">
                    <Info size={14} /> Underwriting Decision Recommendation
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    underwriting recommendation is **AUTO-PASS** because the CIBIL score checks exceed the required limits of 650. Market appraisal has been successfully matched with comparable properties in Whitefield/Hebbal.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                  <div className="space-y-1">
                    <p className="text-slate-500">Borrower Phone</p>
                    <p className="text-white font-semibold flex items-center gap-1"><Phone size={11} className="text-slate-500" />{selectedRequest.phone}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-500">Borrower Email</p>
                    <p className="text-white font-semibold flex items-center gap-1"><Mail size={11} className="text-slate-500" />{selectedRequest.email}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-900">
                <button onClick={() => setSelectedRequest(null)} className="flex-1 btn-outline py-2.5 text-xs justify-center">Close Report</button>
                {selectedRequest.status === 'pending-inspection' && (
                  <button
                    onClick={() => handleLogInspection(selectedRequest.id)}
                    className="flex-1 btn-primary py-2.5 text-xs justify-center"
                  >
                    Approve Inspection
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== STAFF EARNINGS TAB ==================== */}
        {activeTab === 'earnings' && (() => {
          // Filter records
          const filtered = earningsData.filter(e => {
            const q = earnSearch.toLowerCase();
            const matchesSearch = !q || e.borrowerName.toLowerCase().includes(q) || e.loanId.toLowerCase().includes(q);
            const matchesStatus = earnStatusFilter === 'all' || e.status.toLowerCase() === earnStatusFilter.toLowerCase();
            return matchesSearch && matchesStatus;
          });

          const totalPages = Math.ceil(filtered.length / EARN_PER_PAGE);
          const paginated = filtered.slice((earnPage - 1) * EARN_PER_PAGE, earnPage * EARN_PER_PAGE);

          const getStatusBadge = (s: string) => {
            if (s === 'Paid') return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20">🟢 Paid</span>;
            if (s === 'Pending') return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-450 border border-amber-500/20">🟡 Pending</span>;
            if (s === 'Processing') return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-450 border border-blue-500/20">🔵 Processing</span>;
            return <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-450 border border-rose-500/20">🔴 Failed</span>;
          };

          return (
            <div className="space-y-6 text-left animate-fade-in">
              
              {/* ── Notifications Panel ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 rounded-xl border border-emerald-500/10 bg-emerald-500/5 text-emerald-400 flex items-start gap-2.5">
                  <div className="p-1 rounded bg-emerald-500/10 mt-0.5">🟢</div>
                  <div>
                    <h5 className="font-bold text-xs">Payment Received</h5>
                    <p className="text-[10px] text-emerald-500/80 mt-0.5">₹38,400 cleared for Vikram Singh (LBL000038)</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-blue-500/10 bg-blue-500/5 text-blue-450 flex items-start gap-2.5">
                  <div className="p-1 rounded bg-blue-500/10 mt-0.5">🔵</div>
                  <div>
                    <h5 className="font-bold text-xs">Payment Processing</h5>
                    <p className="text-[10px] text-blue-400/80 mt-0.5">₹22,800 under clearance for Neha Sen (LBL000041)</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-rose-500/10 bg-rose-500/5 text-rose-450 flex items-start gap-2.5">
                  <div className="p-1 rounded bg-rose-500/10 mt-0.5">🔴</div>
                  <div>
                    <h5 className="font-bold text-xs">Payment Failed</h5>
                    <p className="text-[10px] text-rose-500/85 mt-0.5">Auto-debit failed for Karan Singh (LBL000028)</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-purple-500/10 bg-purple-500/5 text-purple-400 flex items-start gap-2.5">
                  <div className="p-1 rounded bg-purple-500/10 mt-0.5">💸</div>
                  <div>
                    <h5 className="font-bold text-xs">New Payout Available</h5>
                    <p className="text-[10px] text-purple-450/80 mt-0.5">Withdrawal commission of ₹12,500 is ready</p>
                  </div>
                </div>
              </div>

              {/* ── Filters & Export Options Bar ── */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search loan ID or Borrower..."
                      value={earnSearch}
                      onChange={e => { setEarnSearch(e.target.value); setEarnPage(1); }}
                      className="w-48 pl-7.5 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-white/3 text-slate-800 dark:text-slate-200 outline-none"
                    />
                  </div>
                  <select
                    value={earnStatusFilter}
                    onChange={e => { setEarnStatusFilter(e.target.value); setEarnPage(1); }}
                    className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900 text-slate-700 dark:text-slate-300 outline-none"
                  >
                    <option value="all">All Payment Statuses</option>
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSuccessToast('📥 Exported earnings records to Excel.')}
                    className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-white/5 text-slate-655 dark:text-slate-350 cursor-pointer animate-pulse-once"
                  >
                    Export Excel
                  </button>
                  <button
                    onClick={() => setSuccessToast('📥 Exported earnings records to PDF.')}
                    className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-white/5 text-slate-655 dark:text-slate-350 cursor-pointer"
                  >
                    Export PDF
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-white/5 text-slate-655 dark:text-slate-350 cursor-pointer"
                  >
                    Print
                  </button>
                </div>
              </div>

              {/* ── Table & Details Sidebar Split Grid ── */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                
                {/* Main Table */}
                <div className="lg:col-span-3 glass-card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-white/1 text-slate-500 dark:text-slate-400">
                          {['Loan ID', 'Borrower', 'Loan Amount', 'Payment Received', 'Payment Date', 'Status', 'Action'].map(h => (
                            <th key={h} className="text-left px-4 py-3 font-bold uppercase tracking-wider whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-150 dark:divide-slate-800/60">
                        {paginated.length === 0 ? (
                          <tr><td colSpan={7} className="text-center py-10 text-slate-500">No payout records found.</td></tr>
                        ) : paginated.map(e => (
                          <tr key={e.id} className="hover:bg-slate-50/40 dark:hover:bg-white/2 transition-colors">
                            <td className="px-4 py-3.5 font-bold font-mono text-indigo-650 dark:text-indigo-400">{e.loanId}</td>
                            <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-white">{e.borrowerName}</td>
                            <td className="px-4 py-3.5 font-mono">₹{e.loanAmount.toLocaleString()}</td>
                            <td className="px-4 py-3.5 font-bold font-mono text-slate-900 dark:text-white">₹{e.paymentReceived.toLocaleString()}</td>
                            <td className="px-4 py-3.5 font-mono text-slate-500">{e.paymentDate}</td>
                            <td className="px-4 py-3.5">{getStatusBadge(e.status)}</td>
                            <td className="px-4 py-3.5">
                              <button
                                onClick={() => setSelectedPayment(e)}
                                className="px-3 py-1 rounded-lg text-xs font-bold bg-indigo-600/10 hover:bg-indigo-600 text-indigo-600 dark:text-indigo-400 hover:text-white transition-all cursor-pointer"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* ── Table Pagination ── */}
                  {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-205 dark:border-slate-850 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Showing {(earnPage - 1) * EARN_PER_PAGE + 1}–{Math.min(earnPage * EARN_PER_PAGE, filtered.length)} of {filtered.length} records</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={earnPage === 1}
                          onClick={() => setEarnPage(p => p - 1)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronLeft size={13} />
                        </button>
                        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(p => (
                          <button
                            key={p}
                            onClick={() => setEarnPage(p)}
                            className={`w-6 h-6 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              p === earnPage
                                ? 'bg-indigo-600 text-white'
                                : 'border border-slate-200 dark:border-slate-800 text-slate-50 hover:bg-slate-50 dark:hover:bg-white/5'
                            }`}
                          >{p}</button>
                        ))}
                        <button
                          disabled={earnPage === totalPages}
                          onClick={() => setEarnPage(p => p + 1)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-indigo-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Recent Payments Received sidebar */}
                <div className="lg:col-span-1 space-y-5">
                  <div className="glass-card p-4 space-y-4">
                    <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Recent Payments</h4>
                    <div className="space-y-3">
                      {[
                        { name: 'Vikram Singh', id: 'LBL000038', amount: 38400, date: '2026-06-25' },
                        { name: 'Neha Sen', id: 'LBL000041', amount: 22800, date: '2026-06-28' },
                        { name: 'Priya Desai', id: 'LBL000045', amount: 15000, date: '2026-06-28' }
                      ].map((pay, i) => (
                        <div key={i} className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-white/1 space-y-1.5 text-xs">
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-slate-900 dark:text-white">{pay.name}</span>
                            <span className="font-black text-indigo-600 dark:text-indigo-400 font-mono text-[10px]">{pay.id}</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                            <span>₹{pay.amount.toLocaleString()}</span>
                            <span>{pay.date}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* ── Payment Details View Drawer Overlay ── */}
              {selectedPayment && (
                <div className="fixed inset-0 z-50 flex items-center justify-end">
                  <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setSelectedPayment(null)} />
                  <div className="relative w-full max-w-md h-full bg-[#030712] border-l border-slate-800 p-6 space-y-6 overflow-y-auto animate-slide-left text-left">
                    <div className="flex justify-between items-start border-b border-slate-850 pb-3">
                      <div>
                        <h4 className="text-base font-black text-white" style={{ fontFamily: 'Outfit' }}>Payment Ledger Detail</h4>
                        <span className="text-[10px] text-slate-500 font-mono">Transaction reference dashboard details</span>
                      </div>
                      <button onClick={() => setSelectedPayment(null)} className="text-slate-400 hover:text-white cursor-pointer">
                        <X size={16} />
                      </button>
                    </div>

                    {/* Metadata Overview */}
                    <div className="space-y-4 text-xs border-b border-slate-850 pb-4">
                      <div className="grid grid-cols-2 gap-y-2.5">
                        <span className="text-slate-400 font-semibold">Loan ID:</span>
                        <span className="font-bold text-indigo-400 font-mono text-right">{selectedPayment.loanId}</span>

                        <span className="text-slate-400 font-semibold">Borrower Name:</span>
                        <span className="font-bold text-white text-right">{selectedPayment.borrowerName}</span>

                        <span className="text-slate-400 font-semibold">Loan Amount:</span>
                        <span className="font-bold text-white font-mono text-right">₹{selectedPayment.loanAmount.toLocaleString()}</span>

                        <span className="text-slate-400 font-semibold">Payment Received:</span>
                        <span className="font-black text-emerald-450 font-mono text-right">₹{selectedPayment.paymentReceived.toLocaleString()}</span>

                        <span className="text-slate-400 font-semibold">Payment Date:</span>
                        <span className="font-semibold text-white font-mono text-right">{selectedPayment.paymentDate}</span>

                        <span className="text-slate-400 font-semibold">Payment Method:</span>
                        <span className="font-semibold text-white text-right">{selectedPayment.paymentMethod}</span>

                        <span className="text-slate-400 font-semibold">Transaction ID:</span>
                        <span className="font-bold text-slate-300 font-mono text-right">{selectedPayment.transactionId}</span>

                        <span className="text-slate-400 font-semibold">Status:</span>
                        <span className="text-right">{getStatusBadge(selectedPayment.status)}</span>
                      </div>

                      <div className="p-2.5 rounded bg-slate-900 border border-slate-850 text-[10px] text-slate-400 italic">
                        <strong>Remarks: </strong>{selectedPayment.remarks}
                      </div>
                    </div>

                    {/* Timeline stepper */}
                    <div className="border-b border-slate-850 pb-4 text-xs">
                      <h5 className="font-bold text-slate-450 uppercase tracking-wider text-[10px] mb-3">Payment Timeline</h5>
                      <div className="relative pl-3 border-l border-slate-800 space-y-4">
                        {selectedPayment.timeline.map((step: any, idx: number) => (
                          <div key={idx} className="relative">
                            <div className={`absolute -left-[18.5px] top-1.5 w-2 h-2 rounded-full border ${
                              step.done ? 'bg-indigo-500 border-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]' : 'bg-[#080d1a] border-slate-700'
                            }`} />
                            <div className="font-bold text-slate-200 leading-none">{step.label}</div>
                            <div className="text-[9px] text-slate-500 mt-1">{step.date}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Transaction History list */}
                    <div className="text-xs space-y-3">
                      <h5 className="font-bold text-slate-450 uppercase tracking-wider text-[10px]">Transaction History</h5>
                      {selectedPayment.history.length === 0 ? (
                        <p className="text-[10px] text-slate-500">No transaction logs available.</p>
                      ) : (
                        <div className="overflow-x-auto rounded border border-slate-850">
                          <table className="w-full text-[10px]">
                            <thead>
                              <tr className="border-b border-slate-850 bg-white/2 text-slate-400">
                                <th className="px-2.5 py-1.5 text-left">TXN ID</th>
                                <th className="px-2.5 py-1.5 text-left">Date</th>
                                <th className="px-2.5 py-1.5 text-left">Amount</th>
                                <th className="px-2.5 py-1.5 text-left">Method</th>
                                <th className="px-2.5 py-1.5 text-left">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-850">
                              {selectedPayment.history.map((h: any, idx: number) => (
                                <tr key={idx} className="text-slate-350">
                                  <td className="px-2.5 py-1.5 font-mono">{h.transactionId}</td>
                                  <td className="px-2.5 py-1.5 font-mono">{h.date}</td>
                                  <td className="px-2.5 py-1.5 font-mono">₹{h.amount.toLocaleString()}</td>
                                  <td className="px-2.5 py-1.5">{h.method}</td>
                                  <td className="px-2.5 py-1.5 font-bold text-emerald-450">{h.status}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>
          );
        })()}

        {/* ==================== STAFF ANALYTICS TAB ==================== */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 text-left animate-fade-in">
            
            {/* ── KPI Header Dashboard Row ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-indigo-500/10 to-transparent">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Avg Processing Time</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>5.4 Days</h4>
                <p className="text-[9px] text-emerald-500 flex items-center gap-1">⬇️ -1.2 days from last month</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-emerald-500/10 to-transparent">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">EMI Clearance Rate</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>94.8%</h4>
                <p className="text-[9px] text-emerald-500 flex items-center gap-1">⬆️ +2.1% week-over-week</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-amber-500/10 to-transparent">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Overdue Alerts Sent</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>148 Alerts</h4>
                <p className="text-[9px] text-slate-400 flex items-center gap-1">📊 12 pending dispatch today</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-purple-500/10 to-transparent">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Staff Performance Index</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>98.2</h4>
                <p className="text-[9px] text-emerald-500 flex items-center gap-1">⭐ Top Quartile Collector Team</p>
              </div>
            </div>

            {/* ── Main Charts Grid (Section 1) ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* 1. Loan Status Distribution (Pie Chart) */}
              <div className="glass-card p-4 space-y-4">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Loan Status Distribution</h4>
                <div className="flex flex-col items-center justify-center space-y-4">
                  {/* SVG Pie Chart */}
                  <svg width="150" height="150" viewBox="0 0 32 32" className="transform -rotate-90">
                    {/* Active: 45% (indigo) */}
                    <circle r="16" cx="16" cy="16" fill="transparent" stroke="#4f46e5" strokeWidth="32" strokeDasharray="45 100" />
                    {/* Approved: 25% (emerald) */}
                    <circle r="16" cx="16" cy="16" fill="transparent" stroke="#10b981" strokeWidth="32" strokeDasharray="25 100" strokeDashoffset="-45" />
                    {/* Pending: 15% (amber) */}
                    <circle r="16" cx="16" cy="16" fill="transparent" stroke="#f59e0b" strokeWidth="32" strokeDasharray="15 100" strokeDashoffset="-70" />
                    {/* Closed: 10% (blue) */}
                    <circle r="16" cx="16" cy="16" fill="transparent" stroke="#3b82f6" strokeWidth="32" strokeDasharray="10 100" strokeDashoffset="-85" />
                    {/* Rejected: 5% (rose) */}
                    <circle r="16" cx="16" cy="16" fill="transparent" stroke="#f43f5e" strokeWidth="32" strokeDasharray="5 100" strokeDashoffset="-95" />
                  </svg>
                  
                  {/* Legends Grid */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full text-[10px]">
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-600" /> <span className="text-slate-400">Active (45%)</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> <span className="text-slate-400">Approved (25%)</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500" /> <span className="text-slate-400">Pending (15%)</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-blue-500" /> <span className="text-slate-400">Closed (10%)</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-rose-500" /> <span className="text-slate-400">Rejected (5%)</span></div>
                  </div>
                </div>
              </div>

              {/* 2. Monthly Loan Requests (Bar Chart) */}
              <div className="glass-card p-4 space-y-4">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Monthly Loan Requests</h4>
                <div className="h-[150px] flex items-end justify-between gap-2.5 pt-2.5">
                  {[
                    { month: 'Jan', val: 24, max: 60 },
                    { month: 'Feb', val: 38, max: 60 },
                    { month: 'Mar', val: 42, max: 60 },
                    { month: 'Apr', val: 56, max: 60 },
                    { month: 'May', val: 48, max: 60 },
                    { month: 'Jun', val: 52, max: 60 }
                  ].map((bar, i) => {
                    const pct = Math.round((bar.val / bar.max) * 100);
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                        <div className="relative w-full group flex justify-center">
                          <span className="absolute -top-6 text-[8px] bg-slate-900 px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity text-white font-mono font-bold">{bar.val}</span>
                          <div className="w-full rounded-t bg-gradient-to-t from-indigo-600 to-purple-500 hover:from-indigo-500 hover:to-purple-400 cursor-pointer" style={{ height: `${pct}%`, minHeight: '4px' }} />
                        </div>
                        <span className="text-[9px] text-slate-500 font-bold font-mono">{bar.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. EMI Status (Donut Chart) */}
              <div className="glass-card p-4 space-y-4">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">EMI Repayment Status</h4>
                <div className="flex flex-col items-center justify-center space-y-4">
                  {/* SVG Donut Chart */}
                  <div className="relative flex items-center justify-center">
                    <svg width="150" height="150" viewBox="0 0 36 36" className="transform -rotate-90">
                      {/* Grey backdrop track */}
                      <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#1f2937" strokeWidth="2.8" />
                      {/* Paid: 65% (emerald) */}
                      <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="2.8" strokeDasharray="65 100" strokeDashoffset="0" />
                      {/* Upcoming: 20% (blue) */}
                      <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#3b82f6" strokeWidth="2.8" strokeDasharray="20 100" strokeDashoffset="-65" />
                      {/* Overdue: 10% (rose) */}
                      <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#f43f5e" strokeWidth="2.8" strokeDasharray="10 100" strokeDashoffset="-85" />
                      {/* Due Today: 5% (amber) */}
                      <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="5 100" strokeDashoffset="-95" />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center text-center">
                      <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total EMIs</span>
                      <span className="text-base font-black text-white font-mono">1.2k</span>
                    </div>
                  </div>

                  {/* Legends */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full text-[10px]">
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> <span className="text-slate-400">Paid (65%)</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> <span className="text-slate-400">Upcoming (20%)</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> <span className="text-slate-400">Overdue (10%)</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> <span className="text-slate-400">Due Today (5%)</span></div>
                  </div>
                </div>
              </div>

            </div>

            {/* ── Line Charts Grid (Section 2) ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* 6. Loan Processing Time (Line Chart) */}
              <div className="glass-card p-4 space-y-4">
                <div>
                  <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Loan Processing Time (Days)</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Average turn-around-time from request to final payout</p>
                </div>
                <div className="h-[150px] relative border-b border-l border-slate-200 dark:border-slate-800 pt-2.5 pr-2">
                  {/* Grid lines */}
                  <div className="absolute top-[37.5px] left-0 right-0 border-t border-slate-200/50 dark:border-slate-800/40" />
                  <div className="absolute top-[75px] left-0 right-0 border-t border-slate-200/50 dark:border-slate-800/40" />
                  <div className="absolute top-[112.5px] left-0 right-0 border-t border-slate-200/50 dark:border-slate-800/40" />

                  {/* SVG Chart Polyline */}
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <polyline
                      fill="none"
                      stroke="#4f46e5"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      points="0,85 20,70 40,40 60,35 80,48 100,20"
                    />
                  </svg>
                  
                  {/* Markers & Values overlay */}
                  <div className="absolute inset-0 flex justify-between px-2 pt-2.5">
                    {[
                      { label: 'Jan', val: '8.5d', top: '85%' },
                      { label: 'Feb', val: '7.0d', top: '70%' },
                      { label: 'Mar', val: '5.2d', top: '40%' },
                      { label: 'Apr', val: '4.8d', top: '35%' },
                      { label: 'May', val: '5.4d', top: '48%' },
                      { label: 'Jun', val: '3.6d', top: '20%' }
                    ].map((pt, i) => (
                      <div key={i} className="flex flex-col justify-end items-center h-full relative" style={{ width: '16.6%' }}>
                        <span className="absolute text-[8px] font-black text-slate-800 dark:text-white font-mono bg-slate-900 px-1 py-0.5 rounded" style={{ top: pt.top }}>{pt.val}</span>
                        <span className="text-[9px] text-slate-500 font-bold font-mono whitespace-nowrap pt-1.5">{pt.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 7. EMI Trend (Multi-Line Chart) */}
              <div className="glass-card p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">EMI Repayment Trends</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">Cleared, Overdue and Upcoming volume logs</p>
                  </div>
                  <div className="flex gap-2 text-[9px] font-bold">
                    <span className="flex items-center gap-1 text-emerald-450">🟢 Paid</span>
                    <span className="flex items-center gap-1 text-rose-500">🔴 Overdue</span>
                    <span className="flex items-center gap-1 text-blue-500">🔵 Upcoming</span>
                  </div>
                </div>
                <div className="h-[150px] relative border-b border-l border-slate-200 dark:border-slate-800 pt-2.5 pr-2">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Paid line (emerald) */}
                    <polyline fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" points="0,50 20,42 40,30 60,25 80,18 100,12" />
                    {/* Upcoming line (blue) */}
                    <polyline fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" points="0,70 20,60 40,65 60,50 80,48 100,40" />
                    {/* Overdue line (rose) */}
                    <polyline fill="none" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" strokeDasharray="2" points="0,15 20,18 40,12 60,22 80,10 100,8" />
                  </svg>
                  <div className="absolute inset-x-0 bottom-0 flex justify-between px-2 pt-2 text-[9px] text-slate-500 font-bold font-mono">
                    <span>Week 1</span>
                    <span>Week 2</span>
                    <span>Week 3</span>
                    <span>Week 4</span>
                    <span>Week 5</span>
                    <span>Week 6</span>
                  </div>
                </div>
              </div>

            </div>

            {/* ── Substructures Grid (Section 3) ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* 8. Top Loan Categories (Horizontal Bar Chart) */}
              <div className="glass-card p-4 space-y-4">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Top Loan Categories</h4>
                <div className="space-y-3.5 text-xs">
                  {[
                    { label: 'Property Collateral Loan', value: '42%', count: 18, color: 'bg-indigo-600', val: 72 },
                    { label: 'Business Working Capital', value: '28%', count: 12, color: 'bg-emerald-500', val: 48 },
                    { label: 'Home Mortgage Loan', value: '18%', count: 8, color: 'bg-blue-500', val: 32 },
                    { label: 'Personal Loan', value: '12%', count: 5, color: 'bg-amber-500', val: 20 }
                  ].map((cat, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-slate-750 dark:text-slate-300 truncate max-w-[170px]">{cat.label}</span>
                        <div className="text-[10px] font-bold font-mono text-slate-900 dark:text-white">
                          {cat.count} Loans ({cat.value})
                        </div>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                        <div className={`h-full rounded-full ${cat.color} transition-all`} style={{ width: `${cat.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 9. Recent Notifications Feed */}
              <div className="glass-card p-4 space-y-4">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Recent Notifications</h4>
                <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
                  {[
                    { title: 'New loan assigned', desc: 'Verify collateral documentation for Loan LBL000048 (Karan Singh).', time: '10 mins ago', color: 'border-l-indigo-600' },
                    { title: 'EMI reminder pending', desc: 'Overdue EMI alert queue generated for 12 accounts.', time: '1 hour ago', color: 'border-l-amber-500' },
                    { title: 'Borrower updated documents', desc: 'Amit Kumar uploaded latest Building Plan photos.', time: '2 hours ago', color: 'border-l-emerald-500' },
                    { title: 'Loan approved', desc: 'AI valuation matched, Loan reference LBL000035 authorized.', time: 'Yesterday', color: 'border-l-blue-500' }
                  ].map((notif, i) => (
                    <div key={i} className={`p-2 rounded border-l-2 ${notif.color} bg-slate-50/50 dark:bg-white/1 border border-slate-100 dark:border-slate-850 text-xs space-y-1`}>
                      <div className="flex justify-between font-bold text-[10.5px]">
                        <span className="text-slate-900 dark:text-white">{notif.title}</span>
                        <span className="text-[9px] text-slate-400 font-mono font-medium">{notif.time}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-snug">{notif.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 10. Upcoming Tasks Checklist */}
              <div className="glass-card p-4 space-y-4">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Upcoming Tasks</h4>
                <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
                  {[
                    { task: 'Verify documents', date: 'Today', status: 'Pending', badge: 'text-amber-500 bg-amber-500/10 border-amber-500/20' },
                    { task: 'Follow up with borrower', date: 'Tomorrow', status: 'Scheduled', badge: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
                    { task: 'Send EMI reminder', date: 'Today', status: 'Pending', badge: 'text-amber-500 bg-amber-500/10 border-amber-500/20' },
                    { task: 'Approve inspection report', date: '2026-07-01', status: 'Upcoming', badge: 'text-blue-400 bg-blue-500/10 border-blue-500/20' }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs pb-2 border-b border-slate-150 dark:border-slate-850 last:border-0 last:pb-0">
                      <div>
                        <div className="font-bold text-slate-800 dark:text-slate-250">{item.task}</div>
                        <div className="text-[9px] text-slate-500 font-mono mt-0.5">Due: {item.date}</div>
                      </div>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${item.badge}`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── Daily Staff Activity & Recent Loan Activities Grid ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* 4. Daily Staff Activity Table (Col span 2) */}
              <div className="glass-card p-4 space-y-4 md:col-span-2">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Daily Staff Activity Log</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-white/1 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                        <th className="px-3 py-2 text-left">Date</th>
                        <th className="px-3 py-2 text-center">Loan Requests Handled</th>
                        <th className="px-3 py-2 text-center">Borrowers Contacted</th>
                        <th className="px-3 py-2 text-center">EMI Reminders Sent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 dark:divide-slate-800/60 font-semibold text-slate-700 dark:text-slate-350">
                      {[
                        { date: '2026-06-29', requests: 14, contacted: 28, reminders: 45 },
                        { date: '2026-06-28', requests: 18, contacted: 32, reminders: 52 },
                        { date: '2026-06-27', requests: 12, contacted: 22, reminders: 38 },
                        { date: '2026-06-26', requests: 15, contacted: 25, reminders: 40 }
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-white/1">
                          <td className="px-3 py-2.5 font-mono text-left">{row.date}</td>
                          <td className="px-3 py-2.5 text-center font-mono text-slate-900 dark:text-white">{row.requests}</td>
                          <td className="px-3 py-2.5 text-center font-mono text-slate-900 dark:text-white">{row.contacted}</td>
                          <td className="px-3 py-2.5 text-center font-mono text-slate-900 dark:text-white">{row.reminders}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5. Recent Loan Activities Timeline (Col span 1) */}
              <div className="glass-card p-4 space-y-4">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Recent Loan Activities</h4>
                <div className="relative pl-3 border-l border-slate-200 dark:border-slate-800 space-y-3.5 text-xs">
                  {[
                    { time: '09:15 AM', label: 'New loan request received', sub: 'Borrower: Vikram Malhotra • Amount: ₹15L' },
                    { time: '10:40 AM', label: 'Loan approved', sub: 'Collateral verified successfully by Arjun Sharma.' },
                    { time: '12:30 PM', label: 'EMI reminder sent', sub: 'WhatsApp notification delivered to Karan Singh.' },
                    { time: '03:10 PM', label: 'Borrower profile updated', sub: 'Suresh Patel uploaded new building certificate.' }
                  ].map((act, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[18.5px] top-1.5 w-2 h-2 rounded-full border bg-indigo-500 border-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{act.label}</span>
                        <span className="text-[9px] text-slate-400 font-mono font-medium">{act.time}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 leading-snug">{act.sub}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto dropdown-card p-6 sm:p-8 space-y-6 animate-fade-in text-left">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-900">
              <User className="text-indigo-400" size={20} />
              <h3 className="text-white font-bold text-lg">Staff Profile</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-white/1">
                <img src="/avatar.png" alt="Avatar" className="w-16 h-16 rounded-full object-cover border border-indigo-500/20" />
                <div>
                  <h4 className="text-white font-semibold text-base">Rahul Sen</h4>
                  <p className="text-xs text-slate-500">rahul@loanbridge.in</p>
                  <span className="badge-purple mt-2.5 inline-block">Staff</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">First Name</label>
                  <input type="text" value="Rahul" readOnly className="w-full text-sm px-4 py-2.5 rounded-xl text-white bg-white/2 border border-slate-800 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Last Name</label>
                  <input type="text" value="Sen" readOnly className="w-full text-sm px-4 py-2.5 rounded-xl text-white bg-white/2 border border-slate-800 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                <input type="email" value="rahul@loanbridge.in" readOnly className="w-full text-sm px-4 py-2.5 rounded-xl text-white bg-white/2 border border-slate-800 outline-none" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto dropdown-card p-6 sm:p-8 space-y-6 animate-fade-in text-left">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-900">
              <Settings className="text-indigo-400" size={20} />
              <h3 className="text-white font-bold text-lg">Account Settings</h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-800 bg-white/1 space-y-3">
                <h4 className="text-white font-semibold text-sm">Security & Password</h4>
                <p className="text-xs text-slate-500">Update your account password and security credentials.</p>
                <button className="btn-secondary text-xs px-4 py-2 mt-2">Change Password</button>
              </div>
              <div className="p-4 rounded-xl border border-slate-800 bg-white/1 space-y-3">
                <h4 className="text-white font-semibold text-sm">Notification Preferences</h4>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-indigo-500" />
                  <span className="text-xs text-slate-300">Receive system audit logs and critical updates via email</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-indigo-500" />
                  <span className="text-xs text-slate-300">Receive platform statistics summary weekly</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
