/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Atom, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08080A] text-white border-t border-[#2D2D35] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo Brand Brand */}
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-[#16161A] text-[#C5A059] rounded-xl border border-[#2D2D35]">
              <Atom className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-medium text-white tracking-tight block text-sm">Kavindya Jayakody</span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block -mt-1">Chemist of the Future</span>
            </div>
          </div>

          {/* Slogan */}
          <p className="text-[#94A3B8] text-xs text-center md:text-right font-sans leading-relaxed max-w-sm">
            Bridging advanced electrochemistry and software algorithms to design scalable environmental remediation systems.
          </p>

        </div>

        <div className="h-[1px] bg-[#2D2D35] my-8"></div>

        <div className="flex flex-col sm:flex-row justify-between items-center text-slate-500 text-[10px] font-mono gap-4">
          <p>© {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p className="flex items-center gap-1 text-slate-500">
            <span>Formulated with</span>
            <Heart className="w-3 h-3 text-red-500 fill-current" />
            <span>& TypeScript in Anuradhapura, Sri Lanka.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
