import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Phone, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  Clock, 
  Shield, 
  Award, 
  ShieldAlert, 
  Users, 
  CheckCircle, 
  MessageSquare, 
  HelpCircle, 
  Send, 
  Inbox, 
  ChevronRight, 
  Info, 
  ExternalLink,
  Plus,
  BookOpen,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Custom components
import Navbar from './components/Navbar';
import ServiceCard from './components/ServiceCard';
import BookingModal from './components/BookingModal';
import PatientPortal from './components/PatientPortal';
import LocationMap from './components/LocationMap';
import InquiryInbox from './components/InquiryInbox';

// Custom datasets
import { SERVICES_DATA, VALUES_DATA, TESTIMONIALS_DATA } from './data';
import { ContactInquiry, Appointment } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  
  // Tracking local storage counts to refresh state between components
  const [bookingsCount, setBookingsCount] = useState(0);
  const [inquiriesCount, setInquiriesCount] = useState(0);

  // Contact Form Fields
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('General Query');
  const [contactMessage, setContactMessage] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Active section tracker using intersection observer
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'services',
      'why-choose-us',
      'patient-info',
      'contact',
      'location'
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // Triggers when section is roughly in the center
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Set counts from localStorage
  useEffect(() => {
    const updateCounts = () => {
      const savedB = localStorage.getItem('rajpriya_hospital_bookings');
      if (savedB) {
        try {
          const parsed: Appointment[] = JSON.parse(savedB);
          setBookingsCount(parsed.length);
        } catch (e) {}
      }
      const savedI = localStorage.getItem('rajpriya_hospital_inquiries');
      if (savedI) {
        try {
          const parsed: ContactInquiry[] = JSON.parse(savedI);
          setInquiriesCount(parsed.length);
        } catch (e) {}
      }
    };

    updateCounts();
    // Listening to localStorage changes on window (cross-tab if applicable, but useful internally)
    window.addEventListener('storage', updateCounts);
    return () => window.removeEventListener('storage', updateCounts);
  }, [isBookingOpen, isInboxOpen]);

  // Open booking modal with preselected service department
  const handleBookService = (serviceId: string) => {
    setPreselectedService(serviceId);
    setIsBookingOpen(true);
  };

  const handleGeneralBook = () => {
    setPreselectedService(undefined);
    setIsBookingOpen(true);
  };

  // Submit contact message inquiry
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess(false);

    if (!contactName.trim() || !contactPhone.trim() || !contactMessage.trim()) {
      setFormError('Please fill out all required fields marked with *.');
      return;
    }

    const digitsOnly = contactPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const newInquiry: ContactInquiry = {
      id: `INQ-${Date.now()}`,
      name: contactName.trim(),
      email: contactEmail.trim() || 'info@rajpriyahospital.com', // placeholder fallback if empty
      phone: digitsOnly,
      subject: contactSubject,
      message: contactMessage.trim(),
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    const savedInquiries = localStorage.getItem('rajpriya_hospital_inquiries');
    let updatedInquiries: ContactInquiry[] = [];
    if (savedInquiries) {
      try {
        updatedInquiries = JSON.parse(savedInquiries);
      } catch (e) {}
    }
    updatedInquiries = [newInquiry, ...updatedInquiries];
    localStorage.setItem('rajpriya_hospital_inquiries', JSON.stringify(updatedInquiries));
    
    // Update local count
    setInquiriesCount(updatedInquiries.length);

    // Reset Form
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactSubject('General Query');
    setContactMessage('');
    setFormSuccess(true);

    // Timeout form success check
    setTimeout(() => {
      setFormSuccess(false);
    }, 6000);
  };

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f8] text-slate-800 font-sans antialiased selection:bg-brand-blue/10 selection:text-brand-blue relative overflow-x-hidden">
      {/* Frosted Glass Floating background blobs */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-35 pointer-events-none z-0" />
      <div className="fixed bottom-[-150px] right-[-50px] w-[600px] h-[600px] bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-45 pointer-events-none z-0" />
      <div className="fixed top-[40%] right-[10%] w-[400px] h-[400px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none z-0" />
      <div className="fixed bottom-[20%] left-[5%] w-[350px] h-[350px] bg-emerald-50 rounded-full mix-blend-multiply filter blur-3xl opacity-25 pointer-events-none z-0" />

      {/* Dynamic Header & Navigation */}
      <Navbar onBookClick={handleGeneralBook} activeSection={activeSection} />

      {/* 1. HERO SECTION */}
      <section id="home" className="relative bg-transparent pt-10 pb-20 md:py-28 overflow-hidden border-b border-white/20 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center space-x-2 bg-emerald-100 border border-emerald-200/80 px-3 py-1 bg-white/60 backdrop-blur-md text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                <Heart className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
                <span className="text-xs font-bold text-emerald-700 tracking-wide">● Committed to Your Well-being</span>
              </div>

              {/* Title & Slogan */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-blue-950 leading-tight">
                Caring for Your Health,<br />
                <span className="text-brand-blue">
                  Expertly Done.
                </span>
              </h1>

              {/* Description Paragraph */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                Providing compassionate healthcare services in Raigarh with a patient-first approach, modern facilities, and dedicated medical support.
              </p>

              {/* Hospital Location & Direct Contact Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-xl shadow-slate-200/50 max-w-xl">
                <div className="flex items-start space-x-3">
                  <div className="bg-brand-blue/10 p-2 rounded-xl text-brand-blue shrink-0 mt-0.5">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Address</h4>
                    <p className="text-xs font-bold text-blue-900 leading-tight mt-0.5">
                      Chhatamura, Raigarh
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-brand-green/10 p-2 rounded-xl text-brand-green shrink-0 mt-0.5">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone</h4>
                    <p className="text-sm font-bold text-blue-900 leading-tight mt-0.5">
                      07506 180000
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero Call to Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={handleGeneralBook}
                  className="px-8 py-4 bg-brand-blue hover:bg-brand-blue-hover text-white rounded-xl font-bold shadow-xl shadow-brand-blue/20 ring-4 ring-brand-blue/5 transition-all cursor-pointer flex items-center space-x-2"
                >
                  <Calendar className="w-4.5 h-4.5" />
                  <span>Book an Appointment</span>
                </button>
                
                <button
                  onClick={() => handleScrollTo('location')}
                  className="px-8 py-4 bg-white/80 backdrop-blur border border-white text-slate-700 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer shadow-md hover:bg-white"
                >
                  <MapPin className="w-4.5 h-4.5 text-brand-blue" />
                  <span>Get Directions</span>
                </button>
              </div>
            </div>

            {/* Right Illustration / Dynamic Display Column */}
            <div className="lg:col-span-5 relative z-10">
              <div className="relative mx-auto max-w-sm sm:max-w-md">
                {/* Visual Glassmorphic Clinical Info Slate */}
                <div className="absolute -top-6 -left-6 bg-white/60 backdrop-blur-xl rounded-2xl p-4 shadow-xl shadow-slate-200/50 border border-white/60 z-10 flex items-center space-x-3 max-w-xs animate-bounce" style={{ animationDuration: '6s' }}>
                  <div className="bg-brand-green/10 p-2 rounded-lg text-brand-green">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-blue-950 leading-none">100% Reliable Clinic</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Ethical medical guidance & care</p>
                  </div>
                </div>

                {/* Primary Decorative Vector Circle */}
                <div className="aspect-square rounded-full bg-white/30 backdrop-blur-xl border border-white/40 shadow-xl flex items-center justify-center p-8 relative">
                  <div className="aspect-square w-full rounded-full bg-white/60 backdrop-blur-md border border-white/50 flex flex-col justify-center items-center text-center p-6 shadow-md relative">
                    <Heart className="w-16 h-16 text-brand-blue fill-brand-blue/5 mb-4 animate-pulse" />
                    <h3 className="text-xl font-extrabold text-blue-950 leading-tight">Patient Care First</h3>
                    <p className="text-xs text-slate-600 max-w-[200px] mt-2 leading-relaxed">
                      Modern equipment, compassionate staff, and standard OPD consultation for Raigarh.
                    </p>
                    
                    {/* Tiny Stat Counter */}
                    <div className="mt-4 bg-brand-blue text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                      Chhatamura • Raigarh
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-6 bg-white/60 backdrop-blur-xl rounded-2xl p-4 shadow-xl shadow-slate-200/50 border border-white/60 z-10 flex items-center space-x-3 max-w-xs">
                  <div className="bg-brand-blue/10 p-2 rounded-lg text-brand-blue">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-blue-950 leading-none">Professional Doctors</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Dedicated healthcare team</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WELCOME SECTION */}
      <section className="py-16 bg-transparent relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 sm:p-12 rounded-3xl shadow-xl shadow-slate-200/40 space-y-6">
            <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight">
              Welcome to Rajpriya Hospital
            </h2>
            <div className="text-base text-slate-600 space-y-4 leading-relaxed font-normal max-w-3xl mx-auto">
              <p>
                At Rajpriya Hospital, we believe quality healthcare begins with compassion, trust, and professional excellence. Our goal is to provide accessible medical care in a safe, comfortable, and patient-friendly environment.
              </p>
              <p>
                Whether you are visiting for routine consultation, emergency assistance, or ongoing treatment, our team is committed to delivering healthcare with integrity, respect, and personalized attention.
              </p>
              <p className="font-semibold text-brand-blue">
                Your health is our priority, and every patient is treated with care, dignity, and compassion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-20 bg-transparent border-y border-white/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">KNOW MORE</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              About Rajpriya Hospital
            </h2>
            <div className="w-12 h-1 bg-brand-green mx-auto rounded-full mt-2" />
            <p className="text-sm text-slate-500 max-w-2xl mx-auto">
              Rajpriya Hospital is dedicated to serving the healthcare needs of Raigarh and surrounding communities by providing dependable medical care and patient-centered services.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Vision & Mission Slates */}
            <div className="space-y-6 flex flex-col justify-between">
              {/* Mission slate */}
              <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/60 shadow-xl shadow-slate-200/40 relative overflow-hidden flex-1 flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full -translate-y-8 translate-x-8" />
                <div>
                  <span className="bg-brand-blue/10 text-brand-blue text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-3.5 inline-block">
                    Our Mission
                  </span>
                  <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
                    To provide accessible, compassionate, and quality healthcare that improves the health and well-being of every patient we serve.
                  </p>
                </div>
                <div className="border-t border-white/40 pt-4 mt-6 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  Rajpriya Clinical Ethos
                </div>
              </div>

              {/* Vision slate */}
              <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/60 shadow-xl shadow-slate-200/40 relative overflow-hidden flex-1 flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-full -translate-y-8 translate-x-8" />
                <div>
                  <span className="bg-brand-green/10 text-brand-green text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-3.5 inline-block">
                    Our Vision
                  </span>
                  <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
                    To become one of the most trusted healthcare providers in the region through excellence in patient care, ethical medical practices, and continuous improvement.
                  </p>
                </div>
                <div className="border-t border-white/40 pt-4 mt-6 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  Our Goal for Raigarh
                </div>
              </div>
            </div>

            {/* Our Values Grid */}
            <div className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/60 shadow-xl shadow-slate-200/40 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-blue-950 tracking-tight mb-2">Our Core Values</h3>
                <p className="text-xs text-slate-500 mb-6">The pillars on which Rajpriya Hospital conducts its medical evaluations and treatments:</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {VALUES_DATA.map((val) => {
                    return (
                      <div key={val.title} className="p-4 rounded-xl border border-white/30 bg-white/20 hover:border-white/60 hover:bg-white/40 transition-all">
                        <h4 className="text-sm font-bold text-brand-blue flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span>
                          {val.title}
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed mt-1">{val.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-brand-blue/5 p-3.5 rounded-xl border border-brand-blue/10 text-center text-xs text-brand-blue font-bold mt-6">
                ✨ Committed to Excellence and Sincere Patient Care
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-20 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">DEPARTMENTS & CARE</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Our Healthcare Services
            </h2>
            <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full mt-2" />
            <p className="text-sm text-slate-500 max-w-2xl mx-auto">
              Rajpriya Hospital provides comprehensive healthcare support designed to meet the everyday medical needs of patients and families in Chhattisgarh.
            </p>
          </div>

          {/* Interactive filter and grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((srv) => (
              <ServiceCard 
                key={srv.id} 
                service={srv} 
                onBookThisService={handleBookService} 
              />
            ))}
          </div>

          <div className="mt-12 text-center bg-white/40 backdrop-blur-lg rounded-2xl p-6 border border-white/50 max-w-2xl mx-auto shadow-lg">
            <p className="text-xs text-slate-500 leading-relaxed">
              💡 Do you need a service that is not listed here? Contact our receptionist directly. We constantly update our departments and specialists lineup.
            </p>
            <p className="text-sm font-bold text-brand-blue mt-2">
              Helpline: 07506 180000
            </p>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="py-20 bg-transparent border-t border-white/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">OUR ADVANTAGES</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Why Patients Choose Rajpriya Hospital
            </h2>
            <div className="w-12 h-1 bg-brand-green mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Compassionate Healthcare */}
            <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-6 border border-white/60 shadow-xl shadow-slate-200/40 flex items-start gap-4">
              <div className="bg-brand-blue/5 text-brand-blue p-3 rounded-xl shrink-0">
                <Heart className="w-6 h-6 text-brand-blue fill-brand-blue/10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-blue-950">Compassionate Healthcare</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Every patient receives respectful, personalized care from our dedicated healthcare professionals.
                </p>
              </div>
            </div>

            {/* Patient-First Approach */}
            <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-6 border border-white/60 shadow-xl shadow-slate-200/40 flex items-start gap-4">
              <div className="bg-brand-green/5 text-brand-green p-3 rounded-xl shrink-0">
                <Shield className="w-6 h-6 text-brand-green fill-brand-green/10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-blue-950">Patient-First Approach</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Your comfort, safety, and well-being remain our highest priorities throughout your treatment.
                </p>
              </div>
            </div>

            {/* Trusted Medical Care */}
            <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-6 border border-white/60 shadow-xl shadow-slate-200/40 flex items-start gap-4">
              <div className="bg-amber-50 text-amber-800 p-3 rounded-xl shrink-0">
                <Award className="w-6 h-6 text-amber-800" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-blue-950">Trusted Medical Care</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  We are committed to ethical practices, quality treatment, and building lasting relationships with our patients.
                </p>
              </div>
            </div>

            {/* Convenient Location */}
            <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-6 border border-white/60 shadow-xl shadow-slate-200/40 flex items-start gap-4">
              <div className="bg-purple-50 text-purple-800 p-3 rounded-xl shrink-0">
                <MapPin className="w-6 h-6 text-purple-800" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-blue-950">Convenient Location</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Located in the Industrial Area of Chhatamura, making healthcare easily accessible for residents of Raigarh and nearby communities.
                </p>
              </div>
            </div>

            {/* Safe Environment */}
            <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-6 border border-white/60 shadow-xl shadow-slate-200/40 flex items-start gap-4">
              <div className="bg-red-50 text-red-600 p-3 rounded-xl shrink-0">
                <ShieldAlert className="w-6 h-6 text-red-600" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-blue-950">Safe Environment</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  We strive to maintain a clean, organized, sterile, and patient-friendly healthcare environment.
                </p>
              </div>
            </div>

            {/* Dynamic Community Connection */}
            <div className="bg-gradient-to-br from-brand-blue to-brand-blue-hover rounded-2xl p-6 text-white flex flex-col justify-between shadow-md">
              <div>
                <h4 className="text-lg font-bold tracking-tight">Need Urgent Care?</h4>
                <p className="text-xs text-white/80 leading-relaxed mt-2">
                  Our consulting team is readily available to provide supportive services. Book a ticket slot online to confirm your schedule.
                </p>
              </div>
              <button
                onClick={handleGeneralBook}
                className="bg-white text-brand-blue font-bold text-xs py-2 px-4 rounded-lg mt-4 w-fit hover:bg-slate-50 transition-all cursor-pointer"
              >
                Schedule Now
              </button>
            </div>
          </div>

          {/* Testimonial Subpanel */}
          <div className="mt-16 pt-12 border-t border-white/30">
            <h4 className="text-xs font-bold text-slate-400 text-center uppercase tracking-widest mb-8">What Raigarh Citizens Say</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VALUES_DATA && TESTIMONIALS_DATA.map((t) => (
                <div 
                  key={t.id} 
                  className="bg-white/40 backdrop-blur-xl p-6 rounded-2xl border border-white/60 shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:shadow-2xl hover:shadow-brand-blue/5 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Testimonial Image in the Background (Faded Watermark) */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-[0.06] group-hover:opacity-[0.10] transition-opacity duration-500 pointer-events-none rounded-2xl scale-105 group-hover:scale-100 transform"
                    style={{ backgroundImage: `url(${t.avatarUrl})` }}
                  />

                  {/* Quote Icon */}
                  <span className="text-5xl text-brand-blue/10 font-serif absolute top-3 left-4 select-none pointer-events-none">“</span>
                  
                  <div className="relative z-10 mb-6">
                    {/* Rating Stars */}
                    <div className="flex items-center space-x-1 mb-3 pl-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    <p className="text-xs text-slate-600 italic leading-relaxed pl-1">
                      {t.text}
                    </p>
                  </div>

                  {/* Patient Info Footer */}
                  <div className="border-t border-white/40 pt-4 flex items-center space-x-3 relative z-10">
                    <div className="relative shrink-0">
                      <img 
                        src={t.avatarUrl} 
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-brand-blue text-white rounded-full p-0.5 shadow-sm">
                        <Heart className="w-2.5 h-2.5 fill-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block font-bold text-slate-800 text-sm truncate">{t.name}</span>
                      <span className="inline-block text-brand-green bg-brand-green/10 border border-brand-green/20 px-2 py-0.5 rounded-full text-[9px] font-bold mt-0.5">{t.relation}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PATIENT INFORMATION SECTION */}
      <section id="patient-info" className="py-20 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">RESOURCES & GUIDE</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Patient Information
            </h2>
            <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full mt-2" />
          </div>

          <PatientPortal 
            onBookClick={handleGeneralBook} 
            openBookingHistory={() => handleBookService(SERVICES_DATA[0].id)} 
            savedBookingsCount={bookingsCount}
          />
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="py-20 bg-transparent border-y border-white/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">GET IN TOUCH</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Contact Rajpriya Hospital
            </h2>
            <div className="w-12 h-1 bg-brand-green mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left: Contact Info details */}
            <div className="lg:col-span-5 space-y-6 text-left flex flex-col justify-between">
              <div className="space-y-6">
                <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-6 rounded-2xl shadow-xl shadow-slate-200/40 space-y-6">
                  {/* Address info block */}
                  <div className="flex items-start space-x-3.5">
                    <div className="bg-brand-blue/10 p-2.5 rounded-xl text-brand-blue shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hospital Address</h4>
                      <p className="text-sm font-bold text-blue-950 mt-1 leading-relaxed">
                        Industrial Area, Chhatamura, Raigarh, Chhattisgarh 496001, India
                      </p>
                    </div>
                  </div>

                  {/* Phone block */}
                  <div className="flex items-start space-x-3.5 border-t border-white/30 pt-5">
                    <div className="bg-brand-green/10 p-2.5 rounded-xl text-brand-green shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Lines</h4>
                      <p className="text-sm font-bold text-blue-950 mt-1">
                        07506 180000
                      </p>
                    </div>
                  </div>

                  {/* Email block */}
                  <div className="flex items-start space-x-3.5 border-t border-white/30 pt-5">
                    <div className="bg-amber-50 text-amber-800 p-2.5 rounded-xl shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Official Email</h4>
                      <p className="text-sm font-bold text-blue-950 mt-1">
                        info@rajpriyahospital.com
                      </p>
                      <span className="text-[10px] text-slate-500 italic block mt-0.5">Placeholder—official email forthcoming</span>
                    </div>
                  </div>
                </div>

                {/* Working Hours Card */}
                <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-6 rounded-2xl shadow-xl shadow-slate-200/40 space-y-4">
                  <div className="flex items-center space-x-2.5">
                    <Clock className="w-4.5 h-4.5 text-brand-blue" />
                    <h4 className="text-sm font-bold text-blue-950 uppercase tracking-wider">Working Hours</h4>
                  </div>
                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between items-center py-1 border-b border-white/30">
                      <span className="font-semibold text-slate-700">Monday – Saturday</span>
                      <span className="text-brand-blue font-bold bg-brand-blue/10 px-2.5 py-0.5 rounded">8:00 AM – 8:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span className="font-semibold text-slate-700">Emergency Support</span>
                      <span className="text-brand-green font-bold bg-brand-green/10 px-2.5 py-0.5 rounded">24/7 Support triage</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Special demo indicator: Admin Inbox alert */}
              <div className="bg-slate-900/80 backdrop-blur-xl text-white rounded-2xl p-5 border border-white/10 shadow-xl flex items-center justify-between">
                <div className="space-y-1">
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Staff Terminal</h5>
                  <p className="text-xs text-slate-300">Review received inquiries here:</p>
                </div>
                <button
                  onClick={() => setIsInboxOpen(true)}
                  className="bg-brand-blue hover:bg-brand-blue-hover text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer relative"
                >
                  <Inbox className="w-4 h-4" />
                  <span>Inbox</span>
                  {inquiriesCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-brand-green text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border-2 border-slate-900 animate-pulse">
                      {inquiriesCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Message Submission Form */}
            <div className="lg:col-span-7 bg-white/40 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl shadow-slate-200/40 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-blue-950 tracking-tight mb-1">Send a Message</h3>
                <p className="text-xs text-slate-500 mb-6">Fill in details and our consultation officer will revert to you:</p>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {formError && (
                    <div className="bg-red-50 border border-red-100 text-red-600 text-xs rounded-xl p-3 flex items-start gap-2">
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {formSuccess && (
                    <div className="bg-green-50 border border-brand-green/20 text-brand-green text-xs rounded-xl p-3 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Message Saved Successfully!</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Staff has registered your inquiry. Check the 'Staff Terminal Inbox' below or left to inspect.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Rajesh Patel"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/50 border border-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue focus:bg-white transition-all text-slate-900 placeholder-slate-400"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="9876543210"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/50 border border-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue focus:bg-white transition-all text-slate-900 placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/50 border border-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue focus:bg-white transition-all text-slate-900 placeholder-slate-400"
                      />
                    </div>

                    {/* Subject */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Inquiry Subject
                      </label>
                      <select
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/50 border border-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue focus:bg-white transition-all cursor-pointer text-slate-800"
                      >
                        <option value="General Query">General Query / Consultation Fee</option>
                        <option value="Feedback">Hospital Feedback / Suggestion</option>
                        <option value="Doctor Availability">Doctor Availability Check</option>
                        <option value="Diagnostics">Diagnostic Packages / Lab reports</option>
                      </select>
                    </div>
                  </div>

                  {/* Message body */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Write your message / feedback <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      placeholder="Please type your medical query, requested follow-up timeline, or health recommendations here..."
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full p-3.5 bg-white/50 border border-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue focus:bg-white transition-all resize-none text-slate-900 placeholder-slate-400"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-xl shadow-brand-blue/20 transition-all cursor-pointer flex items-center justify-center space-x-2 group"
                  >
                    <Send className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                    <span>Send Message Inquiry</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LOCATION SECTION */}
      <section id="location" className="py-20 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest font-mono">VISIT US</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">Find Us</h2>
            <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full mt-2" />
            <p className="text-sm text-slate-500 max-w-2xl mx-auto">
              Rajpriya Hospital is conveniently located in the Industrial Area, Chhatamura, Raigarh, making it easily accessible for patients from across the city and nearby regions.
            </p>
          </div>

          <LocationMap />
        </div>
      </section>

      {/* 9. CALL TO ACTION SECTION */}
      <section className="py-16 bg-brand-blue/80 backdrop-blur-xl text-white relative overflow-hidden border-y border-white/20 shadow-2xl z-10">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-green/10 rounded-full blur-xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="bg-white/15 p-3 rounded-full w-fit mx-auto border border-white/20">
            <Heart className="w-8 h-8 text-white fill-white/10" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Your Health Matters</h2>
          
          <p className="text-sm sm:text-base text-white/95 max-w-2xl mx-auto leading-relaxed">
            Looking for reliable healthcare in Raigarh? Our team is here to provide compassionate medical care and professional doctor consultations whenever you need it.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href="tel:07506180000"
              className="bg-brand-green hover:bg-brand-green-hover text-white font-bold py-3 px-6 rounded-xl text-sm shadow-xl shadow-brand-green/25 transition-all flex items-center space-x-2 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call Now: 07506 180000</span>
            </a>
            
            <button
              onClick={handleGeneralBook}
              className="bg-white/80 backdrop-blur hover:bg-white text-brand-blue font-bold py-3 px-6 rounded-xl text-sm shadow-lg transition-all cursor-pointer"
            >
              Book an Appointment
            </button>
          </div>
        </div>
      </section>

      {/* 10. FOOTER SECTION */}
      <footer className="bg-slate-950/90 backdrop-blur-xl text-slate-400 py-12 border-t border-white/10 z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
          {/* Col 1: Branding & Philosophy */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-brand-blue/20 p-2 rounded-lg">
                <Heart className="w-5 h-5 text-brand-blue fill-brand-blue/30" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Rajpriya <span className="text-brand-blue">Hospital</span>
              </span>
            </div>
            
            <p className="text-xs uppercase tracking-widest text-brand-green font-bold">
              Compassion • Care • Commitment
            </p>
            
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Providing standard clinic evaluations, preventive consultations, diagnostic supports, and continuous follow-up recovery logs for Raigarh families with patient-centered respect.
            </p>
          </div>

          {/* Col 2: Address info */}
          <div className="md:col-span-4 space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-1 w-fit">Location & Contact</h4>
            <div className="text-xs space-y-2 leading-relaxed">
              <p className="flex items-start gap-1.5">
                <span className="text-brand-blue select-none font-bold">📍</span>
                <span>Chhatamura, Raigarh, Chhattisgarh 496001</span>
              </p>
              <p className="flex items-center gap-1.5">
                <span className="text-brand-green select-none font-bold">📞</span>
                <span>Phone: <strong className="text-slate-200">07506 180000</strong></span>
              </p>
              <p className="flex items-center gap-1.5 text-slate-500">
                <span className="select-none text-slate-500">✉️</span>
                <span>Email: info@rajpriyahospital.com</span>
              </p>
            </div>
          </div>

          {/* Col 3: Quick navigation Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-1 w-fit">Quick Links</h4>
            <ul className="text-xs space-y-2.5">
              <li>
                <a href="#home" onClick={(e) => { e.preventDefault(); handleScrollTo('home'); }} className="hover:text-white transition-colors block">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo('about'); }} className="hover:text-white transition-colors block">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleScrollTo('services'); }} className="hover:text-white transition-colors block">
                  Our Healthcare Services
                </a>
              </li>
              <li>
                <a href="#patient-info" onClick={(e) => { e.preventDefault(); handleScrollTo('patient-info'); }} className="hover:text-white transition-colors block">
                  Patient Information
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo('contact'); }} className="hover:text-white transition-colors block">
                  Contact & Hours
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal and Disclaimer bottom area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-600">
          <p>© 2026 Rajpriya Hospital. All Rights Reserved. Raigarh, Chhattisgarh.</p>
          <div className="flex items-center gap-4">
            <span>Designed with Compassionate Clinical Standards</span>
            <span>•</span>
            <button
              onClick={() => setIsInboxOpen(true)}
              className="text-slate-500 hover:text-white transition-colors flex items-center gap-1 font-semibold cursor-pointer"
            >
              <Inbox className="w-3 h-3" />
              <span>Hospital Staff Login</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Action Button (Booking Shortcut) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 z-30 hidden xs:flex flex-col items-end space-y-2"
      >
        <button
          onClick={handleGeneralBook}
          className="bg-brand-blue/90 backdrop-blur text-white rounded-full p-4 shadow-2xl hover:bg-brand-blue transition-all duration-300 flex items-center space-x-2 group cursor-pointer border border-white/20"
        >
          <Calendar className="w-5 h-5" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold text-xs whitespace-nowrap block">
            Book Appointment
          </span>
        </button>
      </motion.div>

      {/* Booking Portal Drawer */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal 
            isOpen={isBookingOpen} 
            onClose={() => setIsBookingOpen(false)} 
            preselectedServiceId={preselectedService}
          />
        )}
      </AnimatePresence>

      {/* Administration Messages Log Drawer */}
      <AnimatePresence>
        {isInboxOpen && (
          <InquiryInbox 
            isOpen={isInboxOpen} 
            onClose={() => setIsInboxOpen(false)} 
            savedInquiriesCount={inquiriesCount}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
