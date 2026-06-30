'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Brain, User, Lock, Mail, Phone, ArrowRight, Sparkles, Building2, ShieldCheck } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<'borrower' | 'lender'>('borrower');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !phone || !password) {
      setError('Please fill in all details.');
      return;
    }
    if (!agree) {
      setError('You must agree to the Terms of Service and Privacy Policy.');
      return;
    }
    setError('');
    setLoading(true);

    // Simulate signup
    setTimeout(() => {
      setLoading(false);
      // Route borrower to dashboard immediately
      if (role === 'borrower') {
        router.push('/borrower/dashboard');
      } else {
        // Mock lender redirect or login
        router.push('/login');
      }
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden" style={{ background: '#080d1a' }}>
      {/* Background orbs */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="orb orb-purple w-[600px] h-[600px] -top-64 -left-64 opacity-50" />
      <div className="orb orb-blue w-[500px] h-[500px] -bottom-48 -right-48 opacity-50" />

      <div className="relative w-full max-w-lg z-10">
        <div className="glass-card p-6 sm:p-8">
          {/* Logo */}
          <div className="flex items-center justify-between mb-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center border border-indigo-500/20">
                <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Loan Bridge AI</span>
            </Link>
            <span className="text-xs text-slate-500">Sign up</span>
          </div>

          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit' }}>Create Account</h3>
            <p className="text-xs text-slate-500 mt-1">Get started with property-backed loans</p>
          </div>

          {/* Role selector tab */}
          <div className="grid grid-cols-2 p-1 rounded-xl mb-6" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.12)' }}>
            <button
              type="button"
              onClick={() => setRole('borrower')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'borrower' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <User size={14} /> Borrower
            </button>
            <button
              type="button"
              onClick={() => setRole('lender')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'lender' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 size={14} /> Lender
            </button>
          </div>

          {error && (
            <div className="p-3 mb-4 rounded-xl text-xs font-semibold text-rose-400" style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.15)' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">First Name</label>
                <input
                  type="text"
                  placeholder="Amit"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Last Name</label>
                <input
                  type="text"
                  placeholder="Kumar"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  placeholder="amit@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-sm pl-11 pr-4 py-2.5 rounded-xl text-white outline-none"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">Phone Number</label>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-sm pl-11 pr-4 py-2.5 rounded-xl text-white outline-none"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-sm pl-11 pr-4 py-2.5 rounded-xl text-white outline-none"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                />
              </div>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                id="terms"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-1 cursor-pointer accent-indigo-500"
              />
              <label htmlFor="terms" className="text-xs text-slate-500 cursor-pointer select-none leading-relaxed">
                I agree to the{' '}
                <span className="text-indigo-400 hover:text-indigo-300">Terms of Service</span> and{' '}
                <span className="text-indigo-400 hover:text-indigo-300">Privacy Policy</span>.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 justify-center text-sm font-semibold mt-2"
            >
              {loading ? 'Creating Account...' : 'Sign Up'} <ArrowRight size={16} />
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
