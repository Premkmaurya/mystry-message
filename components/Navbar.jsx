import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import LogoMark from './LogoMark';

const NAV_LINKS = ['Gallery', 'Styles', 'API', 'Pricing', 'Blog'];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
      <div className="liquid-glass flex items-center gap-6 rounded-full px-5 py-3">
        <LogoMark />
        <div className="hidden md:flex items-center gap-5">
          {NAV_LINKS.map(link => (
            <a key={link} href="#" className="text-sm font-body font-light text-white/70 hover:text-white transition-colors duration-200">
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4 ml-4">
          <Link href="/sign-in" className="text-sm font-body font-light text-white/70 hover:text-white transition-colors duration-200">
            Sign in
          </Link>
          <Link href="/sign-up" className="liquid-glass-strong text-sm font-body font-medium text-white rounded-full px-4 py-2 transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_16px_2px_rgba(255,255,255,0.12)] active:scale-[0.97]">
            Try it free
          </Link>
        </div>
      </div>
    </nav>
  );
}
