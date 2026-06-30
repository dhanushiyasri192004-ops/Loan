'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Brain, Lock, Mail, Eye, EyeOff, ArrowRight, Sparkles, Shield, User, Users, Activity } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      // Basic mock routing based on email patterns
      if (email.includes('super')) {
        router.push('/super-admin/dashboard');
      } else if (email.includes('admin')) {
        router.push('/admin/dashboard');
      } else if (email.includes('staff')) {
        router.push('/staff/dashboard');
      } else {
        router.push('/borrower/dashboard');
      }
    }, 1200);
  };

  const handleQuickLogin = (role: 'super-admin' | 'admin' | 'staff' | 'borrower') => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (role === 'super-admin') {
        router.push('/super-admin/dashboard');
      } else if (role === 'admin') {
        router.push('/admin/dashboard');
      } else if (role === 'staff') {
        router.push('/staff/dashboard');
      } else {
        router.push('/borrower/dashboard');
      }
    }, 800);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden" style={{ background: '#080d1a' }}>
      {/* Background orbs */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="orb orb-purple w-[600px] h-[600px] -top-64 -left-64 opacity-50" />
      <div className="orb orb-blue w-[500px] h-[500px] -bottom-48 -right-48 opacity-50" />

      <div className="relative w-full max-w-5xl grid lg:grid-cols-12 gap-8 items-center z-10">
        {/* Left column: Branding / Info */}
        <div className="lg:col-span-6 space-y-6 text-left hidden lg:block pr-6">
          <Link href="/" className="flex items-center gap-2.5 group w-fit">
            <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center border border-indigo-500/20">
              <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-white font-bold text-xl leading-none" style={{ fontFamily: 'Outfit' }}>Loan Bridge</span>
              <span className="text-indigo-400 font-bold text-xl leading-none ml-1" style={{ fontFamily: 'Outfit' }}>AI</span>
            </div>
          </Link>

          <h2 className="text-4xl font-extrabold text-white leading-tight" style={{ fontFamily: 'Outfit' }}>
            Access the Future of <span className="gradient-text">Property Loans</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-md">
            A secured collateral loan network leveraging artificial intelligence for valuation and risk verification. Track applications, repayments, and CIBIL status live.
          </p>

          <div className="space-y-4 pt-4 max-w-md">
            {[
              { icon: Shield, title: 'Authorized Security', desc: 'Secure encryption standards protecting user data.' },
              { icon: Activity, title: 'Real-time Tracking', desc: 'Instant progress monitoring from submission to disbursement.' }
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 p-4 rounded-2xl" style={{ background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.08)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-500/10 text-indigo-400 flex-shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">{title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Login card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-card p-6 sm:p-8">
            <div className="mb-6">
              <div className="flex items-center gap-2 lg:hidden mb-4">
                <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center border border-indigo-500/20">
                  <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
                </div>
                <span className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Loan Bridge AI</span>
              </div>
              <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit' }}>Welcome Back</h3>
              <p className="text-xs text-slate-500 mt-1">Sign in to manage your loan accounts</p>
            </div>

            {error && (
              <div className="p-3 mb-4 rounded-xl text-xs font-semibold text-rose-400" style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.15)' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm pl-11 pr-4 py-3 rounded-xl text-white outline-none transition-all"
                    style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-slate-400">Password</label>
                  <Link href="/forgot-password" className="text-xs text-indigo-400 hover:text-indigo-300">Forgot?</Link>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-sm pl-11 pr-11 py-3 rounded-xl text-white outline-none transition-all"
                    style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3 justify-center text-sm font-semibold mt-2"
              >
                {loading ? 'Authenticating...' : 'Sign In'} <ArrowRight size={16} />
              </button>
            </form>

            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
              <span className="relative bg-[#0b101f] px-3 text-[10px] uppercase font-bold text-slate-600 tracking-wider">Demo Quick Access</span>
            </div>

            {/* Quick Login Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { role: 'super-admin', label: 'Super Admin', icon: Shield, color: 'hover:border-violet-500/30 hover:bg-violet-500/5' },
                { role: 'admin', label: 'Admin (Owner)', icon: Users, color: 'hover:border-sky-500/30 hover:bg-sky-500/5' },
                { role: 'staff', label: 'Staff Member', icon: User, color: 'hover:border-emerald-500/30 hover:bg-emerald-500/5' },
                { role: 'borrower', label: 'Borrower', icon: Sparkles, color: 'hover:border-amber-500/30 hover:bg-amber-500/5' },
              ].map(({ role, label, icon: Icon, color }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleQuickLogin(role as any)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border border-slate-800 bg-white/2 transition-all text-left group ${color}`}
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 text-slate-400 group-hover:text-white transition-colors flex-shrink-0">
                    <Icon size={14} />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 group-hover:text-white leading-none">{label}</div>
                    <span className="text-[8px] text-slate-600">Click to enter</span>
                  </div>
                </button>
              ))}
            </div>

            <p className="text-center text-xs text-slate-500 mt-6">
              New to the platform?{' '}
              <Link href="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
