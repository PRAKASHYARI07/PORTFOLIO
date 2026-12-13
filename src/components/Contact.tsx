import React, { useState } from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../data/portfolioData';
import { BusIllustration } from './BusIllustration';
import { Mail, Linkedin, Github, Send, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-[#E2DFD7]"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold tracking-widest text-[#FF5A36] uppercase font-display">
              04 / CONTACT
            </span>
            <div className="h-[1px] w-12 bg-[#FF5A36]" />
          </div>

          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.9] text-[#111111] font-display uppercase">
            LET'S<br />
            BUILD<br />
            SOMETHING<br />
            MEANINGFUL.
          </h2>

          <p className="text-lg sm:text-xl text-[#6F6F6F] max-w-xl font-normal leading-relaxed">
            I'm open to internships, freelance opportunities and collaborations. Feel free to reach out via email or direct message.
          </p>

          {/* Direct Outbound Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF5A36] text-white text-xs font-bold tracking-wider uppercase font-display rounded-full hover:bg-[#111111] transition-colors shadow-md"
            >
              <Mail className="w-4 h-4" />
              <span>EMAIL →</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFFFFF] border-2 border-[#111111] text-xs font-bold tracking-wider uppercase font-display text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#263BFF]" />
              <span>LINKEDIN →</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFFFFF] border-2 border-[#111111] text-xs font-bold tracking-wider uppercase font-display text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB →</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3.5 bg-[#F5F3EE] border border-[#111111] text-xs font-bold font-display rounded-full text-[#6F6F6F] hover:text-[#111111] transition-colors"
              title="Copy email address"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedEmail ? 'COPIED!' : personalInfo.email}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Direct Message Form */}
        <div className="lg:col-span-4 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl p-6 sm:p-8 shadow-[8px_8px_0px_#111111] space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2DFD7] pb-3">
            <span className="text-xs font-bold uppercase font-display text-[#111111]">
              SEND A MESSAGE
            </span>
            <Sparkles className="w-4 h-4 text-[#FF5A36]" />
          </div>

          {formSent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-[#F5F3EE] border border-[#111111] rounded-xl text-center space-y-2 my-4"
            >
              <Check className="w-8 h-8 text-emerald-600 mx-auto" />
              <div className="font-bold text-sm font-display text-[#111111] uppercase">
                Message Received!
              </div>
              <p className="text-xs text-[#6F6F6F]">
                Thank you, Prakash will get back to you shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#6F6F6F] uppercase font-display">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F5F3EE] border border-[#111111] rounded-lg text-sm text-[#111111] focus:border-[#FF5A36] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#6F6F6F] uppercase font-display">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F5F3EE] border border-[#111111] rounded-lg text-sm text-[#111111] focus:border-[#FF5A36] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#6F6F6F] uppercase font-display">
                  Project / Opportunity
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell me about your idea or role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F5F3EE] border border-[#111111] rounded-lg text-sm text-[#111111] focus:border-[#FF5A36] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#111111] text-white text-xs font-bold uppercase font-display tracking-wider rounded-lg hover:bg-[#FF5A36] transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>SEND MESSAGE</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* FINAL DESTINATION TERMINUS: The Bus Arrives & Stops */}
      <div className="mt-12 p-8 sm:p-12 bg-[#FFFFFF] border-2 border-[#111111] rounded-3xl shadow-[8px_8px_0px_#111111] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        {/* Terminal Meta Signboard */}
        <div className="space-y-2 text-center md:text-left z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F5F3EE] border border-[#111111] rounded-full text-[11px] font-mono text-[#111111]">
            <span className="w-2 h-2 rounded-full bg-[#111111]" />
            FINAL DESTINATION · TERMINUS
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-[#111111]">
            THANKS FOR THE RIDE.
          </h3>
          <p className="text-sm text-[#6F6F6F] font-medium">
            Journey completed across Design, Frontend, Systems and Code.
          </p>
        </div>

        {/* The Parked Bus: Headlights Off, Wheels Stopped */}
        <div className="relative flex flex-col items-center z-10">
          {/* Parking Bay Road Stripe */}
          <div className="relative px-6 pt-4 pb-2 bg-[#F5F3EE] border border-[#111111] rounded-2xl flex flex-col items-center">
            <BusIllustration isMoving={false} headlightsOn={false} scale={0.9} />
            <div className="mt-2 text-[10px] font-mono font-bold text-[#6F6F6F] tracking-widest uppercase">
              PARKED · MOTOR IDLE · 2026
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
