import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FileText, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Track active section for navigation indicators
      const sections = ['hero', 'about', 'work', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#hero', id: 'hero' },
    { name: 'ABOUT', href: '#about', id: 'about' },
    { name: 'PROJECTS', href: '#work', id: 'work' },
    { name: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      id="main-navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 sm:py-4 bg-[#F5F3EE]/85 backdrop-blur-md border-b border-[#E2DFD7]/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)]'
          : 'py-6 sm:py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand logo: PRAKASH. with tiny orange circle indicator */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group flex items-center gap-1.5 text-lg sm:text-xl font-bold tracking-tight text-[#111111] font-display"
        >
          <span>PRAKASH</span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#FF5A36] group-hover:scale-125 transition-transform duration-200" />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-xs font-semibold tracking-wider transition-colors duration-200 uppercase font-display relative py-1 ${
                  isActive ? 'text-[#111111]' : 'text-[#6F6F6F] hover:text-[#111111]'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="navActiveIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#FF5A36]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}

          {/* Quick Resume Button */}
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase font-display bg-[#111111] text-white rounded-full hover:bg-[#FF5A36] transition-colors duration-200 shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onOpenResume}
            className="px-3 py-1.5 text-xs font-semibold uppercase font-display bg-[#111111] text-white rounded-full hover:bg-[#FF5A36] transition-colors"
          >
            CV
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#111111] hover:text-[#FF5A36] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#F5F3EE] border-b border-[#E2DFD7] px-6 py-6 space-y-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block text-base font-medium tracking-wide uppercase font-display text-[#111111] py-1 hover:text-[#FF5A36]"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
};
