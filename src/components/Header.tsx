/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Atom, Menu, X, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navLinks = [
    { title: 'About Me', id: 'about' },
    { title: 'Research & Science', id: 'research' },
    { title: 'Interactive Lab', id: 'sandbox' },
    { title: 'Career Roadmap', id: 'roadmap' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0A0A0C]/85 backdrop-blur-md border-b border-[#2D2D35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="p-2 bg-[#16161A] text-[#C5A059] rounded-xl border border-[#2D2D35] flex items-center justify-center">
              <Atom className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="font-display font-semibold text-white tracking-tight block">Kavindya Jayakody</span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-semibold block -mt-1">Chemist of the Future</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="px-4 py-2 rounded-lg text-sm text-[#94A3B8] hover:text-white hover:bg-[#16161A] font-medium transition-all cursor-pointer"
              >
                {link.title}
              </button>
            ))}
            <div className="h-4 w-[1px] bg-[#2D2D35] mx-2"></div>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2 bg-white text-black font-semibold text-xs rounded-full hover:bg-[#C5A059] hover:text-black hover:scale-101 active:scale-98 transition-all flex items-center space-x-1.5 shadow-sm cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>
          </nav>

          {/* Mobile nav toggler */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#16161A] focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-[#2D2D35] bg-[#0C0C0E] px-2 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="w-full text-left block px-3 py-2.5 rounded-lg text-base font-medium text-[#94A3B8] hover:text-white hover:bg-[#16161A] transition-colors"
            >
              {link.title}
            </button>
          ))}
          <div className="h-[1px] bg-[#2D2D35] my-2 mx-3"></div>
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full text-center py-2.5 px-4 bg-white text-black font-semibold rounded-full flex items-center justify-center space-x-2 hover:bg-[#C5A059] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Get in Touch</span>
          </button>
        </div>
      )}
    </header>
  );
}
