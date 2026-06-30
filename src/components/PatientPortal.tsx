import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, FileText, CalendarCheck, CheckCircle2, ChevronRight, Eye, RefreshCw, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { PATIENT_CHECKLIST, SERVICES_DATA } from '../data';
import { Appointment } from '../types';

interface PatientPortalProps {
  onBookClick: () => void;
  openBookingHistory: () => void;
  savedBookingsCount: number;
}

export default function PatientPortal({ onBookClick, openBookingHistory, savedBookingsCount }: PatientPortalProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [latestBooking, setLatestBooking] = useState<Appointment | null>(null);

  // Load checklist and latest booking on render
  useEffect(() => {
    // 1. Checklist progress
    const savedChecklist = localStorage.getItem('rajpriya_hospital_checklist');
    if (savedChecklist) {
      try { setCheckedItems(JSON.parse(savedChecklist)); } catch (e) {}
    }

    // 2. Fetch latest appointment
    const savedBookings = localStorage.getItem('rajpriya_hospital_bookings');
    if (savedBookings) {
      try {
        const parsed: Appointment[] = JSON.parse(savedBookings);
        if (parsed && parsed.length > 0) {
          setLatestBooking(parsed[0]);
        } else {
          setLatestBooking(null);
        }
      } catch (e) {}
    }
  }, [savedBookingsCount]);

  const toggleChecklist = (id: string) => {
    const updated = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(updated);
    localStorage.setItem('rajpriya_hospital_checklist', JSON.stringify(updated));
  };

  const totalItems = PATIENT_CHECKLIST.length;
  const completedItemsCount = Object.keys(checkedItems).filter(k => checkedItems[k]).length;
  const percentCompleted = Math.round((completedItemsCount / totalItems) * 100) || 0;

  const latestService = latestBooking 
    ? SERVICES_DATA.find(s => s.id === latestBooking.serviceId) 
    : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* LEFT: Visit preparation guidelines (Interactive Checklist) */}
      <div className="lg:col-span-7 bg-white/40 backdrop-blur-xl border border-white/60 shadow-xl shadow-slate-200/40 p-6 sm:p-8 flex flex-col justify-between rounded-2xl">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-brand-blue/10 p-2.5 rounded-xl text-brand-blue">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-blue-950 tracking-tight">Your Visit Preparation Guide</h4>
              <p className="text-xs text-slate-500">We recommend completing this checklist before reporting to the front desk</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-6 bg-white/30 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-sm">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-2">
              <span>PREPARATION STAGE</span>
              <span className="text-brand-blue bg-white/60 px-2.5 py-0.5 rounded-full font-bold shadow-sm">
                {completedItemsCount}/{totalItems} Checked ({percentCompleted}%)
              </span>
            </div>
            <div className="w-full bg-slate-200/60 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentCompleted}%` }}
                className="bg-gradient-to-r from-brand-blue to-brand-green h-2 rounded-full"
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          {/* Interactive list */}
          <div className="space-y-2.5">
            {PATIENT_CHECKLIST.map((item) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-center space-x-3 transition-all cursor-pointer ${
                    isChecked
                      ? 'bg-green-100/40 backdrop-blur-sm border-brand-green/30 text-slate-700 shadow-sm'
                      : 'bg-white/40 backdrop-blur-sm border-white/60 hover:bg-white/60 hover:border-white/80 text-slate-800 shadow-sm'
                  }`}
                >
                  <div className="shrink-0">
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-brand-green fill-brand-green/10" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                  <span className={`text-sm ${isChecked ? 'line-through text-slate-400' : 'font-semibold text-slate-700'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {percentCompleted === 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 bg-brand-green/10 border border-brand-green/20 rounded-xl p-3 flex items-center gap-2 text-xs text-brand-green"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="font-semibold">All documents set! You are fully prepared for a hassle-free registration.</span>
          </motion.div>
        )}
      </div>

      {/* RIGHT: Real-time Scheduled Token / Quick CTA card */}
      <div className="lg:col-span-5 bg-slate-900/85 backdrop-blur-xl border border-white/10 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
        {/* Background Decorative patterns */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-brand-green/10 rounded-full blur-2xl pointer-events-none" />

        {latestBooking ? (
          /* SHOW REGISTERED TICKET PANEL */
          <div className="space-y-6 h-full flex flex-col justify-between relative z-10">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="bg-brand-green/20 text-brand-green text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-brand-green/30">
                  Active Booking
                </span>
                <button
                  onClick={openBookingHistory}
                  className="text-xs text-brand-blue hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View All ({savedBookingsCount})</span>
                </button>
              </div>

              <h4 className="text-lg font-bold tracking-tight mb-1">Your Scheduled Consultation</h4>
              <p className="text-xs text-slate-400">Please present this ticket code upon arrival:</p>

              {/* Digital ticket receipt representation */}
              <div className="bg-white/5 backdrop-blur rounded-xl border border-white/10 p-4 mt-4 space-y-3 font-sans">
                <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                  <span className="text-slate-400 text-xs">Patient</span>
                  <span className="font-semibold text-sm">{latestBooking.patientName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-xs">Department</span>
                  <span className="font-semibold text-xs text-brand-blue truncate max-w-[150px]">
                    {latestService?.name || 'General Consultation'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2.5 border-t border-white/5 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Date</span>
                    <span className="font-semibold text-slate-100">
                      {new Date(latestBooking.preferredDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Time Window</span>
                    <span className="font-semibold text-slate-100">{latestBooking.preferredTime}</span>
                  </div>
                </div>
                <div className="bg-slate-950/60 border border-white/5 p-2.5 rounded-xl flex justify-between items-center mt-2">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400">TICKET TOKEN</span>
                  <span className="font-mono text-sm font-bold text-brand-green">{latestBooking.id}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <div className="bg-white/5 backdrop-blur p-3 rounded-xl border border-white/5 flex items-start gap-2 text-[11px] text-slate-300 leading-normal">
                <AlertCircle className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" />
                <span>Need to reschedule? Call Rajpriya support directly at <strong className="text-white">07506 180000</strong>.</span>
              </div>
              <button
                onClick={onBookClick}
                className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-brand-blue/20"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Book Another Visit</span>
              </button>
            </div>
          </div>
        ) : (
          /* EMPTY BOOKING - HERO CALL TO ACTION IN PANEL */
          <div className="space-y-6 h-full flex flex-col justify-between relative z-10">
            <div>
              <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                <CalendarCheck className="w-6 h-6 text-brand-blue" />
              </div>
              <h4 className="text-2xl font-bold tracking-tight mb-2">Book Your Appointment Instantly</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Save hours of waiting at our reception. Set your clinical visit schedule beforehand and consult your doctor directly on time.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center space-x-3 text-xs text-slate-300">
                  <div className="w-1.5 h-1.5 bg-brand-green rounded-full"></div>
                  <span>Avoid crowd waiting at general clinics</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-slate-300">
                  <div className="w-1.5 h-1.5 bg-brand-green rounded-full"></div>
                  <span>Instant receipt with a custom tracking code</span>
                </div>
              </div>

              <button
                onClick={onBookClick}
                className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white font-bold py-3 px-4 rounded-xl text-sm transition-all cursor-pointer flex items-center justify-center space-x-2 group/cta shadow-xl shadow-brand-blue/30"
              >
                <span>Book an Appointment</span>
                <ChevronRight className="w-4 h-4 transform group-hover/cta:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
