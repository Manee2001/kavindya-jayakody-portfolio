/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Check, Copy, ExternalLink, Calendar, Users, Briefcase, RefreshCw } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const networkCards = [
    {
      title: 'Academic Inquiries',
      icon: Users,
      desc: 'Open to Research Assistant positions, postgraduate advisory discussions, and joint lab studies.',
    },
    {
      title: 'Consultations',
      icon: Briefcase,
      desc: 'Available for technical reviews of electrochemical wastewater projects and laboratory analysis.',
    },
    {
      title: 'Meeting Calendar',
      icon: Calendar,
      desc: 'Based in Sri Lanka (UTC+5:30). Let’s coordinate a digital conference to discuss research alignment.',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
            Get In Touch
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
            Connect & Collaborate
          </h3>
          <p className="text-[#94A3B8] mt-3 text-sm sm:text-base">
            Actively seeking academic mentors, doctoral supervisors, and collaborative networks in electrochemical advanced oxidation and physical/environmental chemistry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Card Left: Contact details */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h4 className="font-display text-xl font-normal text-white">
                Let’s start a conversation
              </h4>
              <p className="text-[#94A3B8] text-xs sm:text-sm leading-relaxed">
                Whether you are a university recruiter matching potential M.Sc/Ph.D candidates, an industry chemist evaluating Lead Dioxide configurations, or a software engineer curious about computational chemistry, I’d love to connect.
              </p>

              {/* Direct Email Clipboard Container */}
              <div className="bg-[#16161A] border border-[#2D2D35] rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="p-2.5 bg-[#0A0A0C] text-[#C5A059] rounded-xl border border-[#2D2D35]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono text-[#C5A059]/70 font-bold block">DIRECT EMAIL</span>
                    <span className="font-mono text-xs sm:text-sm text-white font-medium truncate block">{PERSONAL_INFO.email}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    copied 
                      ? 'bg-[#C5A059]/10 text-[#C5A059] border-[#C5A059]/20' 
                      : 'bg-[#0A0A0C] text-slate-400 hover:text-[#C5A059] border-[#2D2D35] hover:border-[#C5A059]/40'
                  }`}
                  title={copied ? 'Copied' : 'Copy Email Address'}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Quick Networking Guidance Grid */}
            <div className="grid grid-cols-1 gap-4">
              {networkCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div key={idx} className="flex space-x-3.5 p-4 rounded-xl border border-dashed border-[#2D2D35] hover:border-[#C5A059]/40 hover:bg-[#16161A]/30 transition-colors">
                    <div className="p-2 bg-[#0A0A0C] text-[#94A3B8] rounded-lg shrink-0 mt-0.5 border border-[#2D2D35]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="font-display font-medium text-white text-xs sm:text-sm">{card.title}</h5>
                      <p className="text-[#94A3B8] text-xs mt-1 leading-normal">{card.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card Right: Contact Form */}
          <div className="lg:col-span-12 xl:col-span-7 bg-[#16161A] rounded-2xl p-6 sm:p-8 border border-[#2D2D35]">
            <h4 className="font-display font-normal text-white text-lg mb-6 flex items-center">
              Send a Direct Message
            </h4>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#E2E8F0] block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-[#0A0A0C] border border-[#2D2D35] rounded-xl px-4 py-3 text-sm text-white focus:outline-[#C5A059]/45 placeholder-[#4A5568]"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#E2E8F0] block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-[#0A0A0C] border border-[#2D2D35] rounded-xl px-4 py-3 text-sm text-white focus:outline-[#C5A059]/45 placeholder-[#4A5568]"
                    placeholder="name@university.edu"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#E2E8F0] block mb-1">Message Content</label>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-[#0A0A0C] border border-[#2D2D35] rounded-xl px-4 py-3 text-sm text-white focus:outline-[#C5A059]/45 resize-none placeholder-[#4A5568]"
                  placeholder="Introduce yourself, list project concepts, or discuss supervisor prospects..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-white hover:bg-[#C5A059] text-black font-semibold text-xs rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-55"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Transmit Message</span>
                  </>
                )}
              </button>
            </form>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 p-4 rounded-xl bg-[#0A0A0C]/80 border border-emerald-500/30 text-emerald-400 text-xs flex items-center space-x-2"
                >
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    Thank you! Message successfully formulated. Since this is an offline static portfolio, your input was simulated securely. Please use the direct email copy utility above for active communication!
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
