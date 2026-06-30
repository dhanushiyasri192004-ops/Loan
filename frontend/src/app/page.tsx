'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight, Brain, Building2, Shield, TrendingUp, FileCheck, Bell, CreditCard,
  CheckCircle, Star, ChevronDown, Menu, X, Zap, Users, DollarSign, BarChart3,
  Home, PhoneCall, Mail, MapPin, ChevronRight, Play, Lock, Award, Globe,
  ArrowUpRight, Sparkles, Calculator, Sun, Moon
} from 'lucide-react';

// ===================== DATA =====================

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const FEATURES = [
  { icon: Brain, title: 'AI Eligibility Check', desc: 'Instant AI-powered loan eligibility assessment using CIBIL score, income, and property valuation.', color: 'from-indigo-500 to-purple-600', glow: 'rgba(99,102,241,0.3)' },
  { icon: Building2, title: 'Property Valuation', desc: 'Real-time AI property valuation based on location, market trends, and comparable sales data.', color: 'from-sky-500 to-cyan-600', glow: 'rgba(14,165,233,0.3)' },
  { icon: Shield, title: 'CIBIL Verification', desc: 'Automated CIBIL score verification with instant approval or rejection based on set thresholds.', color: 'from-emerald-500 to-teal-600', glow: 'rgba(16,185,129,0.3)' },
  { icon: FileCheck, title: 'Secure Document Upload', desc: 'Bank-grade encrypted document uploads with AI-powered verification and fraud detection.', color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)' },
  { icon: CreditCard, title: 'EMI Tracking', desc: 'Complete EMI schedule management with automated reminders and flexible payment options.', color: 'from-pink-500 to-rose-600', glow: 'rgba(236,72,153,0.3)' },
  { icon: Bell, title: 'Real-Time Status', desc: 'Live loan status tracking with instant notifications at every stage of the approval process.', color: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.3)' },
  { icon: TrendingUp, title: 'Multiple Applications', desc: 'Submit multiple loan applications across different properties with independent tracking.', color: 'from-blue-500 to-indigo-600', glow: 'rgba(59,130,246,0.3)' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Comprehensive financial analytics with risk scores, trends, and performance insights.', color: 'from-teal-500 to-green-600', glow: 'rgba(20,184,166,0.3)' },
];

const STEPS = [
  { num: '01', title: 'Register Account', desc: 'Create your secure account in minutes with basic profile information.', icon: Users },
  { num: '02', title: 'Complete Profile', desc: 'Fill in your personal, financial, and KYC details for verification.', icon: FileCheck },
  { num: '03', title: 'Submit Property', desc: 'Add your property as collateral with location, type, and size details.', icon: Building2 },
  { num: '04', title: 'Upload Documents', desc: 'Securely upload title deeds, income proofs, and identity documents.', icon: Shield },
  { num: '05', title: 'AI Assessment', desc: 'Our AI analyzes property value, CIBIL score, fraud risk, and eligibility.', icon: Brain },
  { num: '06', title: 'Admin Review', desc: 'Human experts verify documents and property during quality review.', icon: CheckCircle },
  { num: '07', title: 'Lender Match', desc: 'Get matched with the best lender offering optimal interest rates.', icon: Users },
  { num: '08', title: 'Loan Approval', desc: 'Receive your approval with transparent terms, interest rates, and EMI.', icon: Award },
  { num: '09', title: 'Disbursement', desc: 'Funds transferred directly to your account within 24-48 hours.', icon: DollarSign },
  { num: '10', title: 'EMI Tracking', desc: 'Track repayments, manage EMIs, and monitor remaining balance easily.', icon: TrendingUp },
];

const BENEFITS = [
  { icon: Zap, title: 'Fast Processing', desc: 'AI-powered assessment reduces loan processing time from weeks to hours.', stat: '< 48hrs', statLabel: 'Average Approval' },
  { icon: Shield, title: 'Transparent Process', desc: 'Every step of your loan journey is visible in real-time with full audit trails.', stat: '100%', statLabel: 'Transparency' },
  { icon: Lock, title: 'Bank-Grade Security', desc: '256-bit encryption, multi-factor authentication, and fraud detection.', stat: '256-bit', statLabel: 'Encryption' },
  { icon: Globe, title: 'Real-Time Tracking', desc: 'Live updates on loan status, EMI dues, payment history, and balance.', stat: '24/7', statLabel: 'Monitoring' },
  { icon: Brain, title: 'AI Risk Assessment', desc: 'Advanced ML models analyze risk, property value, and creditworthiness.', stat: '99.2%', statLabel: 'Accuracy' },
  { icon: CreditCard, title: 'Flexible EMI', desc: 'Choose from multiple tenure options and payment modes that suit your needs.', stat: '12-360', statLabel: 'Months Tenure' },
];

const TESTIMONIALS = [
  { name: 'Arjun Sharma', role: 'Business Owner, Mumbai', text: 'Loan Bridge AI approved my ₹50L business loan in just 2 days! The AI assessment was thorough and the process was completely transparent.', rating: 5, avatar: 'AS', loan: '₹50 Lakhs', city: 'Mumbai' },
  { name: 'Priya Nair', role: 'Software Engineer, Bangalore', text: 'The CIBIL integration is seamless. I knew my eligibility instantly. Got my home renovation loan at the best interest rate I found anywhere.', rating: 5, avatar: 'PN', loan: '₹25 Lakhs', city: 'Bangalore' },
  { name: 'Rajesh Gupta', role: 'Retail Entrepreneur, Delhi', text: 'As a lender, the platform gives me complete control over my interest rates and shows detailed AI risk assessments for every borrower.', rating: 5, avatar: 'RG', loan: 'Lender Partner', city: 'Delhi' },
  { name: 'Meera Krishnan', role: 'Doctor, Chennai', text: 'Applied for a medical equipment loan against my property. The AI valuation was accurate and the admin team was incredibly professional.', rating: 5, avatar: 'MK', loan: '₹35 Lakhs', city: 'Chennai' },
];

const FAQS = [
  { q: 'What is the minimum CIBIL score required?', a: 'A minimum CIBIL score of 650 is required. Applications with scores below this threshold are automatically rejected by our AI system.' },
  { q: 'How is the loan amount calculated?', a: 'Your loan eligibility is calculated based on up to 70% of the AI-estimated property value, adjusted by your CIBIL score tier and income-based FOIR analysis.' },
  { q: 'What types of properties are accepted as collateral?', a: 'We accept residential, commercial, industrial, agricultural properties, and plots that are legally clear, freehold-owned, and verified.' },
  { q: 'How long does the approval process take?', a: 'Once all documents are submitted and verified, AI assessment is instant. Full admin approval typically takes 24-72 hours.' },
  { q: 'Can I apply for multiple loans simultaneously?', a: 'Yes, borrowers can submit multiple applications on different properties. Each is assessed independently.' },
  { q: 'What documents are required?', a: 'You need identity proof (PAN, Aadhaar), address proof, income proof (ITR/salary slips), bank statements (6 months), and property documents (title deed, encumbrance certificate).' },
  { q: 'Is my data secure?', a: 'Absolutely. We use 256-bit encryption, two-factor authentication, and comply with RBI data security guidelines. Your data is never shared with unauthorized third parties.' },
  { q: 'What happens if I miss an EMI payment?', a: 'A penalty interest is applied on overdue amounts. You will receive automated reminders 7 days, 3 days, and on the day of the due date.' },
];

const STATS = [
  { target: 500, prefix: '₹', suffix: 'Cr+', label: 'Loans Disbursed', icon: DollarSign },
  { target: 12000, prefix: '', suffix: '+', formatComma: true, label: 'Happy Borrowers', icon: Users },
  { target: 350, prefix: '', suffix: '+', label: 'Lender Partners', icon: Building2 },
  { target: 48, prefix: '', suffix: 'hrs', label: 'Avg. Approval Time', icon: Zap },
];

// ===================== COMPONENTS =====================

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3 navbar-scrolled' : 'py-5'}`}>
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center border border-indigo-500/20">
            <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-white font-bold text-lg leading-none" style={{ fontFamily: 'Outfit' }}>Loan Bridge</span>
            <span className="text-indigo-400 font-bold text-lg leading-none ml-1" style={{ fontFamily: 'Outfit' }}>AI</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <Link key={l.label} href={l.href} className="px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme} 
            className="p-2.5 rounded-xl border border-indigo-500/20 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-slate-400 hover:text-white transition-all duration-200 mr-1 flex items-center justify-center cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-600" />}
          </button>
          
          <Link href="/login" className="btn-outline text-sm px-5 py-2.5">Login</Link>
          <Link href="/register" className="btn-primary text-sm px-5 py-2.5">Get Started <ArrowRight size={15} /></Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10" onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden mt-2 mx-4 glass-card p-4 animate-fade-in">
          <nav className="flex flex-col gap-1 mb-4">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="px-4 py-3 text-sm text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-all" onClick={() => setIsMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => { toggleTheme(); setIsMobileOpen(false); }} 
              className="flex items-center justify-center gap-2 p-3 rounded-xl border border-indigo-500/20 hover:bg-indigo-500/10 text-sm font-semibold text-slate-400 hover:text-white transition-all mb-1 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={16} className="text-amber-400" /> Light Mode
                </>
              ) : (
                <>
                  <Moon size={16} className="text-indigo-600" /> Dark Mode
                </>
              )}
            </button>
            <Link href="/login" className="btn-outline text-sm text-center">Login</Link>
            <Link href="/register" className="btn-primary text-sm justify-center">Get Started <ArrowRight size={15} /></Link>
          </div>
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid" />
      <div className="orb orb-purple w-[600px] h-[600px] -top-32 -left-32" />
      <div className="orb orb-blue w-[500px] h-[500px] -bottom-20 -right-20" style={{ animationDelay: '2s' }} />
      <div className="orb orb-pink w-[300px] h-[300px] top-1/3 left-1/2" style={{ animationDelay: '4s' }} />

      <div className="relative max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="animate-slide-up">
          <div className="section-label mb-6 w-fit">
            <Sparkles size={14} /> AI-Powered Property Loans
          </div>
          <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black mb-6 leading-tight">
            Smart Loans,<br />
            <span className="gradient-text">Backed by</span><br />
            <span className="gradient-text">Property</span>
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
            Connect with trusted lenders through our AI-powered platform. Get property-backed loans with instant eligibility assessment, CIBIL verification, and real-time tracking.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Link href="/register?role=borrower" className="btn-primary text-base px-8 py-4">
              Apply for Loan <ArrowRight size={18} />
            </Link>
            <Link href="/register?role=lender" className="btn-outline text-base px-8 py-4">
              <Building2 size={18} /> Become a Lender
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6">
            {[
              { icon: Shield, text: 'RBI Compliant' },
              { icon: Lock, text: '256-bit Encrypted' },
              { icon: Award, text: 'AI-Verified' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-slate-400">
                <Icon size={15} className="text-indigo-400" />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Right - Dashboard Preview Card */}
        <div className="relative lg:flex hidden justify-center" style={{ animationDelay: '0.3s' }}>
          <div className="relative w-full max-w-md">
            {/* Main card */}
            <div className="glass-card p-6 animate-float">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Loan Application</p>
                  <p className="text-white font-bold text-lg">₹45,00,000</p>
                </div>
                <div className="px-3 py-1 rounded-full text-xs font-semibold badge-success">AI Approved</div>
              </div>

              {/* AI Score */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span>AI Eligibility Score</span><span className="text-emerald-400 font-bold">87/100</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '87%' }} /></div>
              </div>

              {/* CIBIL */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span>CIBIL Score</span><span className="text-sky-400 font-bold">762 – Very Good</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '70%', background: 'linear-gradient(90deg,#0ea5e9,#38bdf8)' }} /></div>
              </div>

              {/* Property */}
              <div className="rounded-xl p-3 mb-4" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}>
                <div className="flex items-center gap-2 mb-1">
                  <Building2 size={13} className="text-indigo-400" />
                  <span className="text-xs text-slate-400">Collateral Property</span>
                </div>
                <p className="text-sm text-white font-semibold">3BHK Villa, Koramangala, Bangalore</p>
                <p className="text-xs text-slate-500">AI Valuation: ₹64,50,000 • LTV: 69.8%</p>
              </div>

              {/* EMI info */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'EMI/Month', value: '₹41,200' },
                  { label: 'Interest', value: '10.5%' },
                  { label: 'Tenure', value: '15 Years' },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center p-2 rounded-lg" style={{ background: 'rgba(15,23,42,0.5)' }}>
                    <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                    <p className="text-sm font-bold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating notification */}
            <div className="absolute -top-4 -right-4 glass-card px-4 py-3 flex items-center gap-2 text-sm animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.2)' }}>
                <CheckCircle size={14} className="text-emerald-400" />
              </div>
              <span className="text-emerald-400 font-semibold">CIBIL Passed</span>
            </div>

            {/* Fraud cleared badge */}
            <div className="absolute -bottom-4 -left-4 glass-card px-4 py-3 flex items-center gap-2 text-sm" style={{ animationDelay: '1.5s' }}>
              <Shield size={16} className="text-indigo-400" />
              <span className="text-slate-300 font-medium">No Fraud Detected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnimatedStat({ target, prefix = '', suffix = '', formatComma = false }: { target: number, prefix?: string, suffix?: string, formatComma?: boolean }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const end = target;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Easing function: easeOutQuad
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * end);
      
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target]);

  const formattedCount = formatComma ? count.toLocaleString('en-IN') : count;

  return (
    <div ref={elementRef} className="text-3xl font-black text-white mb-1" style={{ fontFamily: 'Outfit' }}>
      {prefix}{formattedCount}{suffix}
    </div>
  );
}

function StatsSection() {
  return (
    <section className="py-16 relative">
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="glass-card p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map(({ target, prefix, suffix, formatComma, label, icon: Icon }) => (
              <div key={label} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-3 mx-auto transition-all duration-300 group-hover:scale-110" style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(14,165,233,0.1))', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <Icon size={22} className="text-indigo-400" />
                </div>
                <AnimatedStat target={target} prefix={prefix} suffix={suffix} formatComma={formatComma} />
                <div className="text-sm text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="orb orb-blue w-[400px] h-[400px] top-20 right-0 opacity-10" />
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="section-label mb-4 mx-auto w-fit"><Zap size={14} /> Platform Features</div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Everything You Need<br /><span className="gradient-text">In One Platform</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">A comprehensive suite of AI-powered tools designed to make property-backed lending fast, secure, and transparent.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, color, glow }) => (
            <div key={title} className="glass-card p-5 group cursor-default" style={{ '--glow': glow } as React.CSSProperties}>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110`} style={{ boxShadow: `0 0 20px ${glow}` }}>
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="orb orb-purple w-[300px] h-[300px] bottom-0 left-0 opacity-10" />
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="section-label mb-4 mx-auto w-fit"><Play size={14} /> Process</div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">How It <span className="gradient-text">Works</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">From registration to loan disbursement in 10 transparent steps, powered by AI at every stage.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STEPS.map(({ num, title, desc, icon: Icon }, i) => (
            <div key={num} className="relative group">
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px z-0" style={{ background: 'linear-gradient(90deg,rgba(99,102,241,0.4),transparent)' }} />
              )}
              <div className="glass-card p-4 relative z-10 h-full group-hover:border-indigo-500/40 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#6366f1,#0ea5e9)' }}>
                    <Icon size={15} className="text-white" />
                  </div>
                  <span className="text-2xl font-black text-indigo-500/30" style={{ fontFamily: 'Outfit' }}>{num}</span>
                </div>
                <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LoanCalculatorSection() {
  const [principal, setPrincipal] = useState(2500000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(120);

  const monthlyRate = rate / (12 * 100);
  const emi = Math.round((principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1));
  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - principal;

  const formatINR = (n: number) => '₹' + n.toLocaleString('en-IN');

  return (
    <section id="calculator" className="py-24 relative">
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="section-label mb-4 mx-auto w-fit"><Calculator size={14} /> EMI Calculator</div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Calculate Your <span className="gradient-text">EMI</span></h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">Plan your loan repayment with our interactive EMI calculator.</p>
        </div>
        <div className="glass-card p-8 grid lg:grid-cols-2 gap-10">
          {/* Sliders */}
          <div className="space-y-8">
            {[
              { label: 'Loan Amount', value: formatINR(principal), min: 100000, max: 50000000, step: 100000, state: principal, setter: setPrincipal },
              { label: 'Interest Rate', value: `${rate}% p.a.`, min: 8, max: 20, step: 0.5, state: rate, setter: setRate },
              { label: 'Loan Tenure', value: `${tenure} months (${(tenure / 12).toFixed(1)} yrs)`, min: 12, max: 360, step: 12, state: tenure, setter: setTenure },
            ].map(({ label, value, min, max, step, state, setter }) => (
              <div key={label}>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-slate-400">{label}</span>
                  <span className="text-sm font-bold text-white px-3 py-1 rounded-lg" style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)' }}>{value}</span>
                </div>
                <input type="range" min={min} max={max} step={step} value={state} onChange={(e) => setter(parseFloat(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer" style={{ background: `linear-gradient(90deg, #6366f1 ${((state - min) / (max - min)) * 100}%, rgba(99,102,241,0.2) 0%)`, accentColor: '#6366f1' }} />
                <div className="flex justify-between text-xs text-slate-600 mt-1">
                  <span>{typeof min === 'number' && min >= 1000 ? formatINR(min) : min}</span>
                  <span>{typeof max === 'number' && max >= 1000 ? formatINR(max) : max}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Results */}
          <div className="flex flex-col justify-center">
            <div className="rounded-2xl p-6 mb-6 text-center" style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.15),rgba(14,165,233,0.08))', border: '1px solid rgba(99,102,241,0.25)' }}>
              <p className="text-slate-400 text-sm mb-2">Monthly EMI</p>
              <p className="text-5xl font-black text-white mb-1" style={{ fontFamily: 'Outfit' }}>{formatINR(emi)}</p>
              <p className="text-slate-500 text-sm">per month</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { label: 'Principal', value: formatINR(principal), color: '#6366f1' },
                { label: 'Total Interest', value: formatINR(totalInterest), color: '#f59e0b' },
                { label: 'Total Payable', value: formatINR(totalPayable), color: '#0ea5e9' },
                { label: 'Interest %', value: `${Math.round((totalInterest / totalPayable) * 100)}%`, color: '#10b981' },
              ].map(({ label, value, color }) => (
                <div key={label} className="p-3 rounded-xl" style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(99,102,241,0.1)' }}>
                  <div className="text-xs text-slate-500 mb-1">{label}</div>
                  <div className="font-bold text-sm" style={{ color }}>{value}</div>
                </div>
              ))}
            </div>
            <Link href="/register?role=borrower" className="btn-primary justify-center">
              Apply Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section id="benefits" className="py-24 relative">
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="section-label mb-4 mx-auto w-fit"><Award size={14} /> Why Choose Us</div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Benefits That <span className="gradient-text">Matter</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Built for the modern borrower and lender, our platform combines technology, security, and simplicity.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map(({ icon: Icon, title, desc, stat, statLabel }) => (
            <div key={title} className="glass-card p-6 group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(14,165,233,0.1))', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <Icon size={22} className="text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit' }}>{stat}</div>
                  <div className="text-xs text-slate-500">{statLabel}</div>
                </div>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="orb orb-purple w-[400px] h-[400px] top-0 left-1/2 -translate-x-1/2 opacity-10" />
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="section-label mb-4 mx-auto w-fit"><Star size={14} /> Testimonials</div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Loved by <span className="gradient-text">Thousands</span></h2>
          <p className="text-slate-400 text-lg">Real stories from borrowers and lenders using Loan Bridge AI.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map(({ name, role, text, rating, avatar, loan, city }) => (
            <div key={name} className="glass-card p-5 flex flex-col">
              <div className="flex mb-3">
                {Array.from({ length: rating }).map((_, i) => <Star key={i} size={13} className="text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">"{text}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: 'linear-gradient(135deg,#6366f1,#0ea5e9)' }}>{avatar}</div>
                <div>
                  <div className="text-white font-semibold text-sm">{name}</div>
                  <div className="text-xs text-slate-500">{role}</div>
                </div>
              </div>
              <div className="mt-3 pt-3 flex justify-between items-center" style={{ borderTop: '1px solid rgba(99,102,241,0.1)' }}>
                <span className="text-xs text-slate-600">{city}</span>
                <span className="text-xs font-semibold text-indigo-400">{loan}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="section-label mb-4 mx-auto w-fit"><ChevronDown size={14} /> FAQ</div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Frequently Asked <span className="gradient-text">Questions</span></h2>
        </div>
        <div className="space-y-3">
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className="glass-card overflow-hidden">
              <button className="w-full flex items-center justify-between p-5 text-left" onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-white font-semibold text-sm pr-4">{q}</span>
                <ChevronDown size={18} className={`text-indigo-400 flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 animate-fade-in">
                  <p className="text-slate-400 text-sm leading-relaxed">{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="glass-card p-8 lg:p-12 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="section-label mb-4 w-fit"><PhoneCall size={14} /> Get In Touch</div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Have Questions?<br /><span className="gradient-text">We're Here to Help</span></h2>
            <p className="text-slate-400 mb-8 leading-relaxed">Our expert team is available to guide you through the loan application process and answer any questions.</p>
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'support@loanbridgeai.com' },
                { icon: PhoneCall, label: 'Phone', value: '+91 98765 43210' },
                { icon: MapPin, label: 'Office', value: '4th Floor, FinTech Hub, Koramangala, Bangalore 560095' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)' }}>
                    <Icon size={18} className="text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">{label}</div>
                    <div className="text-white text-sm">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="form-input" />
              <input type="text" placeholder="Last Name" className="form-input" />
            </div>
            <input type="email" placeholder="Email Address" className="form-input" />
            <input type="tel" placeholder="Phone Number" className="form-input" />
            <select className="form-input">
              <option value="">I am a...</option>
              <option value="borrower">Borrower – Looking for a loan</option>
              <option value="lender">Lender – Want to invest</option>
              <option value="other">Other Inquiry</option>
            </select>
            <textarea placeholder="Your message..." rows={4} className="form-input resize-none" />
            <button type="submit" className="btn-primary w-full justify-center">Send Message <ArrowRight size={16} /></button>
          </form>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 lg:px-12 text-center">
        <div className="relative glass-card p-12 overflow-hidden">
          <div className="orb orb-purple w-80 h-80 -top-20 -left-20 opacity-20" />
          <div className="orb orb-blue w-80 h-80 -bottom-20 -right-20 opacity-20" />
          <div className="relative z-10">
            <div className="section-label mb-6 mx-auto w-fit"><Sparkles size={14} /> Get Started Today</div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Ready to Bridge <span className="gradient-text">Your Loan?</span></h2>
            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">Join thousands of borrowers who secured property-backed loans through AI-powered verification.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/register?role=borrower" className="btn-primary text-lg px-10 py-4">Apply for Loan <ArrowRight size={18} /></Link>
              <Link href="/register?role=lender" className="btn-outline text-lg px-10 py-4">Become a Lender</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-16" style={{ borderTop: '1px solid rgba(99,102,241,0.15)' }}>
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center border border-indigo-500/20">
                <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'Outfit' }}>Loan Bridge <span className="text-indigo-400">AI</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4 max-w-xs">AI-powered property loan management platform connecting borrowers and lenders securely.</p>
            <div className="flex gap-3">
              {['RBI', 'ISO', 'SSL'].map((b) => (
                <span key={b} className="px-3 py-1 text-xs rounded-lg font-semibold text-indigo-400" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>{b} Compliant</span>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Platform', links: ['Apply for Loan', 'Become a Lender', 'Property Valuation', 'EMI Calculator', 'Loan Status'] },
            { title: 'Company', links: ['About Us', 'Contact', 'Privacy Policy', 'Terms & Conditions', 'Careers'] },
            { title: 'Support', links: ['Help Center', 'Documentation', 'API Docs', 'Status Page', 'Community'] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4 text-sm">{title}</h4>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l}><Link href="#" className="text-slate-500 text-sm hover:text-slate-300 transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(99,102,241,0.1)' }}>
          <p className="text-slate-600 text-sm">© 2025 Loan Bridge AI. All rights reserved.</p>
          <p className="text-slate-600 text-sm">Made with ❤️ in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
}

// ===================== PAGE =====================

export default function LandingPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    document.documentElement.classList.toggle('light', nextTheme === 'light');
  };

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ background: 'var(--gradient-hero)' }}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <LoanCalculatorSection />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <CTASection />
      <Footer />
    </div>
  );
}
