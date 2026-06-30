import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onBookClick: () => void;
  activeSection: string;
}

export default function Navbar({ onBookClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'Patient Information', href: '#patient-info' },
    { label: 'Contact', href: '#contact' },
    { label: 'Location', href: '#location' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Banner Contact Strip */}
      <div className="bg-brand-blue text-white text-xs py-2 px-4 sm:px-6 md:px-8 flex justify-between items-center transition-all">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1 font-medium">
            <Phone className="w-3.5 h-3.5" />
            <span>07506 180000</span>
          </span>
          <span className="hidden sm:inline text-white/80">
            📍 Chhatamura, Raigarh, Chhattisgarh 496001
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-white/90 hidden md:inline">Working Hours: Mon - Sat (8 AM - 8 PM)</span>
          <span className="bg-brand-green text-white font-semibold px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider flex items-center gap-1 animate-pulse">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Patient First
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/60 backdrop-blur-xl border-b border-white/40 shadow-xl shadow-slate-200/30 py-3'
            : 'bg-white/40 backdrop-blur-md border-b border-white/20 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="flex items-center space-x-2.5 group"
            >
              <div className="bg-brand-blue/10 p-2 rounded-xl group-hover:bg-brand-blue/20 transition-all duration-300">
                <Heart className="w-6 h-6 text-brand-blue fill-brand-blue/20" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-blue-950 block leading-tight">
                  Rajpriya <span className="text-brand-blue">Hospital</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-brand-green font-bold block leading-none">
                  Care • Compassion • Commitment
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1.5">
              {navItems.map((item) => {
                const isSelected = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isSelected
                        ? 'text-brand-blue bg-white/50 border border-white/60 shadow-sm'
                        : 'text-slate-600 hover:text-brand-blue hover:bg-white/30 hover:border-transparent border border-transparent'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                onClick={onBookClick}
                className="ml-4 bg-brand-blue hover:bg-brand-blue-hover text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-brand-blue/25 transition-all duration-200 flex items-center space-x-2 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={onBookClick}
                className="bg-brand-blue text-white p-2.5 rounded-xl text-xs font-semibold shadow-md flex items-center space-x-1.5"
              >
                <Calendar className="w-4 h-4" />
                <span className="hidden xs:inline">Book</span>
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none p-1.5 hover:bg-white/50 hover:border-white/50 border border-transparent rounded-xl transition-all"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-white/20 bg-white/75 backdrop-blur-xl"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
                {navItems.map((item) => {
                  const isSelected = activeSection === item.href.replace('#', '');
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`block px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                        isSelected
                          ? 'text-brand-blue bg-white/60 border-l-4 border-brand-blue shadow-sm'
                          : 'text-slate-600 hover:text-brand-blue hover:bg-white/40'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <div className="pt-4 px-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onBookClick();
                    }}
                    className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white px-5 py-3 rounded-xl text-base font-semibold shadow-lg shadow-brand-blue/20 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
