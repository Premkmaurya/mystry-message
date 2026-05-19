'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BoomerangBackground from '@/components/BoomerangBackground';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white font-body overflow-hidden flex flex-col justify-between">
      
      {/* 1. Visually stunning unified backdrop */}
      <BoomerangBackground videoOpacity={0.45} />

      {/* 2. Floating navigation bar dock */}
      <Navbar />

      {/* 3. Hero typography layers */}
      <div 
        className={`fixed left-0 right-0 z-20 w-full px-4 text-center pointer-events-none transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ top: '150px' }}
      >
        <h1 className="hero-title select-none font-heading italic">
          MicroVisuals
        </h1>
        <p className="text-sm font-dirtyline text-white/30 tracking-[6px] uppercase select-none mt-2">
          Dynamic Boomerang Art
        </p>
      </div>

      {/* 4. Bottom action dock and details block */}
      <Footer className="mt-[460px] pb-12">
        {/* Custom Landing Page Center CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 z-30">
          <Link
            href="/sign-up"
            className="group relative bg-white text-black text-sm font-body font-semibold rounded-full px-7 py-3.5 overflow-hidden active:scale-[0.97] transition-all duration-200 shadow-none hover:shadow-[0_0_24px_4px_rgba(255,255,255,0.25)] hover:scale-[1.03] flex items-center gap-2"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start generating
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-b from-white to-white/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </Link>
          
          <Link
            href="#"
            className="liquid-glass group text-white text-sm font-body font-medium rounded-full px-7 py-3.5 active:scale-[0.97] transition-all duration-200 hover:scale-[1.03] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_20px_2px_rgba(255,255,255,0.07)]"
          >
            See templates
          </Link>
        </div>
      </Footer>

    </div>
  );
}
