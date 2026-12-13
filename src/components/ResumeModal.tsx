import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, GraduationCap, Code, Layers, Mail, MapPin, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrintOrDownload = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/70 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl shadow-[12px_12px_0px_#111111] overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col"
        >
          {/* Top Action Bar */}
          <div className="px-6 py-4 bg-[#F5F3EE] border-b-2 border-[#111111] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-[#111111]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A36]" />
              <span>CURRICULUM VITAE · PRAKASH YARI</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrintOrDownload}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#111111] text-white rounded-full text-xs font-bold font-display uppercase hover:bg-[#FF5A36] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>SAVE / PRINT</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full border border-[#111111] bg-white hover:bg-[#FF5A36] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content */}
          <div className="p-8 sm:p-12 overflow-y-auto space-y-8 font-sans text-[#111111]">
            {/* Header */}
            <div className="border-b-2 border-[#111111] pb-6 space-y-2">
              <h2 className="text-4xl font-extrabold font-display uppercase tracking-tight">
                PRAKASH YARI
              </h2>
              <div className="text-sm font-bold text-[#FF5A36] font-display uppercase">
                UI/UX DESIGNER · FRONTEND DEVELOPER · VISUAL DESIGNER
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-[#6F6F6F] pt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                  Kathmandu, Nepal
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#111111]" />
                  prakashyari918@gmail.com
                </span>
                <span>GitHub: github.com/PRAKASHYARI07</span>
                <span>Portfolio: prakashyari.dev</span>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#FF5A36]">
                PROFESSIONAL PROFILE
              </h3>
              <p className="text-sm text-[#6F6F6F] leading-relaxed">
                BIT student at Tribhuvan University Affiliated with an intensive focus on UI/UX design architecture, atomic design systems, and responsive frontend engineering with React, JavaScript, and Tailwind CSS. Eager to contribute to high-impact internship or junior engineering roles.
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#FF5A36]">
                EDUCATION
              </h3>
              <div className="p-4 bg-[#F5F3EE] rounded-xl border border-[#111111]/30 space-y-1">
                <div className="flex justify-between items-start font-display">
                  <div className="font-bold text-sm uppercase text-[#111111]">
                    BACHELOR OF INFORMATION TECHNOLOGY (BIT)
                  </div>
                  <div className="text-xs font-mono text-[#6F6F6F]">2023 — Present</div>
                </div>
                <div className="text-xs text-[#6F6F6F]">
                  Tribhuvan University Affiliated · Nepal
                </div>
                <div className="text-xs text-[#111111] font-medium pt-1">
                  Core coursework: Human Computer Interaction, Data Structures, Web Development, Cloud Computing.
                </div>
              </div>
            </div>

            {/* Featured Projects */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#FF5A36]">
                FEATURED PROJECTS
              </h3>

              {/* Project 1 */}
              <div className="space-y-1">
                <div className="flex justify-between font-display">
                  <span className="font-bold text-sm uppercase">NVC NEPAL — NGO & COMMUNITY IMPACT PLATFORM</span>
                  <span className="text-xs font-mono text-[#6F6F6F]">2025 - 2026</span>
                </div>
                <div className="text-xs font-mono text-[#FF5A36]">Tools: Figma, React, Tailwind CSS, Motion</div>
                <p className="text-xs text-[#6F6F6F] leading-snug">
                  Designed and developed the official digital portal for Nepal Volunteer Council to mobilize youth volunteers, coordinate grassroots relief campaigns, and showcase transparent social impact across Nepal.
                </p>
              </div>

              {/* Project 2 */}
              <div className="space-y-1">
                <div className="flex justify-between font-display">
                  <span className="font-bold text-sm uppercase">KAAM — LOCAL JOB MARKETPLACE</span>
                  <span className="text-xs font-mono text-[#6F6F6F]">2025 - 2026 (Live)</span>
                </div>
                <div className="text-xs font-mono text-[#FF5A36]">Live: kaam-job-marketplace.vercel.app · Tools: Figma, React, Mobile-First</div>
                <p className="text-xs text-[#6F6F6F] leading-snug">
                  Engineered an inclusive, icon-driven mobile job discovery portal for informal & skilled trade workers in Nepal featuring direct one-tap call connect and radius location matching.
                </p>
              </div>

              {/* Project 3 */}
              <div className="space-y-1">
                <div className="flex justify-between font-display">
                  <span className="font-bold text-sm uppercase">FIXIT — COMMUNITY PROBLEM REPORTING</span>
                  <span className="text-xs font-mono text-[#6F6F6F]">2026</span>
                </div>
                <div className="text-xs font-mono text-[#FF5A36]">Tools: React, Python, FastAPI, PostgreSQL, AI/ML</div>
                <p className="text-xs text-[#6F6F6F] leading-snug">
                  Full-stack civic reporting web app enabling citizens to log municipal hazards with photo uploads and AI classification dispatch for city administrators.
                </p>
              </div>
            </div>

            {/* Technical Skills Summary */}
            <div className="space-y-3 border-t border-[#E2DFD7] pt-6">
              <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#FF5A36]">
                SKILLS MATRIX
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-[#F5F3EE] rounded-lg">
                  <div className="font-bold font-display uppercase text-[#111111] mb-1">Design</div>
                  <p className="text-[#6F6F6F]">Figma, Canva (Visual/Marketing), Wireframing, Prototyping, Design Systems, UX Research</p>
                </div>
                <div className="p-3 bg-[#F5F3EE] rounded-lg">
                  <div className="font-bold font-display uppercase text-[#111111] mb-1">Frontend</div>
                  <p className="text-[#6F6F6F]">React 19, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Motion, Responsive Design</p>
                </div>
                <div className="p-3 bg-[#F5F3EE] rounded-lg">
                  <div className="font-bold font-display uppercase text-[#111111] mb-1">Tools & Learning</div>
                  <p className="text-[#6F6F6F]">Git, GitHub, VS Code, Vite, Cloud Computing (AWS Fundamentals), REST APIs</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
