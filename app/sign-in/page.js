'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import { User, Lock, CheckCircle2, Eye, EyeOff, Loader2, ArrowRight } from 'lucide-react';
import BoomerangBackground from '@/components/BoomerangBackground';
import Footer from '@/components/Footer';

export default function SignIn() {
  const router = useRouter();

  // Lifecycle States
  const [mounted, setMounted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form States
  const [identifier, setIdentifier] = useState(''); // handles username or email
  const [password, setPassword] = useState('');

  // Ref for card animations
  const cardRef = useRef(null);

  // 1. Mount Effect
  useEffect(() => {
    setMounted(true);

    // Initial fade in for the sign in container
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 30, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power4.out', delay: 0.2 }
    );
  }, []);

  // 2. Signin Submission
  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      // Determine if identifier is email or username
      const payload = { password };
      if (identifier.includes('@')) {
        payload.email = identifier;
      } else {
        payload.username = identifier;
      }

      const res = await fetch('/api/sign-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      setSuccessMsg(data.message);
      
      // Animate transition to root/dashboard page
      gsap.to(cardRef.current, {
        opacity: 0,
        y: -20,
        scale: 0.96,
        duration: 0.6,
        ease: 'power3.in',
        onComplete: () => {
          router.push('/');
        }
      });

    } catch (err) {
      setErrorMsg(err.message || 'An error occurred. Please try again.');
      // Shake animation on error
      gsap.fromTo(cardRef.current, 
        { x: -10 },
        { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-body overflow-hidden flex flex-col justify-between">
      
      {/* 1. Visually stunning unified background */}
      <BoomerangBackground videoOpacity={0.35} />

      {/* 2. Center Screen Main Content */}
      <div className="relative z-10 flex-grow flex items-center justify-center px-4 py-8">
        
        {/* Main Sign-In Card */}
        <div 
          ref={cardRef} 
          className="liquid-glass-strong w-full max-w-[400px] rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
          style={{ opacity: 0 }}
        >
          <div className="flex flex-col gap-2 text-center">
            <span className="text-[11px] font-bold text-[#0a85ea] tracking-[2px] uppercase">
              Welcome back
            </span>
            <h2 className="text-2xl font-semibold tracking-tight text-white font-body">
              Sign in to your account
            </h2>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Enter your credentials to access your secure generating suite.
            </p>
          </div>

          {errorMsg && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl px-4 py-3 flex gap-2 items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
              <p className="leading-normal">{errorMsg}</p>
            </div>
          )}

          {successMsg && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs rounded-xl px-4 py-3 flex gap-2 items-center">
              <CheckCircle2 size={16} className="flex-shrink-0" />
              <p className="leading-normal">{successMsg}</p>
            </div>
          )}

          <form onSubmit={handleSignIn} className="flex flex-col gap-4">
            
            {/* Email/Username Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-white/60 pl-1">Email or Username</label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/40 group-focus-within:text-[#0a85ea] transition-colors duration-200">
                  <User size={16} />
                </span>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value.trim())}
                  placeholder="alex_smith or alex@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#0a85ea] focus:ring-1 focus:ring-[#0a85ea]/30 transition-all duration-200"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-medium text-white/60">Password</label>
                <a href="#" className="text-[11px] text-[#0a85ea] hover:underline transition-all">Forgot password?</a>
              </div>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/40 group-focus-within:text-[#0a85ea] transition-colors duration-200">
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-12 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#0a85ea] focus:ring-1 focus:ring-[#0a85ea]/30 transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-white/40 hover:text-white/70 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group w-full relative bg-white text-black text-sm font-medium rounded-2xl py-4 overflow-hidden mt-2 active:scale-[0.98] transition-all duration-200 shadow-none hover:shadow-[0_0_24px_4px_rgba(255,255,255,0.2)] hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span className="relative z-10 flex items-center gap-2 font-semibold">
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Access Dashboard
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </span>
              <span className="absolute inset-0 bg-gradient-to-b from-white to-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </button>
          </form>

          <div className="text-center mt-2">
            <p className="text-xs text-white/40">
              New here?{' '}
              <Link href="/sign-up" className="text-white hover:underline font-medium transition-all">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* 4. Bottom Footer Layout */}
      <Footer className="pb-8" />

    </div>
  );
}
