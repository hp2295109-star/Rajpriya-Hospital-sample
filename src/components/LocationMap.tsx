import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Clock, AlertTriangle, ArrowUpRight, Phone, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function LocationMap() {
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [statusText, setStatusText] = useState('');
  const [currentTimeText, setCurrentTimeText] = useState('');

  useEffect(() => {
    const checkHospitalStatus = () => {
      // Calculate clinical hours (Mon-Sat, 8:00 AM to 8:00 PM)
      const now = new Date();
      const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const decimalTime = currentHour + currentMinute / 60;

      // Update current local time text
      setCurrentTimeText(now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }));

      if (currentDay === 0) {
        // Sunday
        setIsOpenNow(false);
        setStatusText('Closed Today (Open Tomorrow 8:00 AM)');
      } else if (decimalTime >= 8 && decimalTime < 20) {
        // Open
        setIsOpenNow(true);
        setStatusText('Open Now (Closing at 8:00 PM)');
      } else {
        // Closed
        setIsOpenNow(false);
        if (decimalTime < 8) {
          setStatusText('Closed Now (Opening at 8:00 AM)');
        } else {
          setStatusText('Closed Now (Opening tomorrow at 8:00 AM)');
        }
      }
    };

    checkHospitalStatus();
    const interval = setInterval(checkHospitalStatus, 1000);
    return () => clearInterval(interval);
  }, []);

  const drivingLandmarks = [
    { key: 'chowk', value: '📍 Just 1.2 km from Chhatamura Chowk on the industrial corridor.' },
    { key: 'estate', value: '🏭 Right opposite the major manufacturing estates, clear visual branding.' },
    { key: 'railway', value: '🚉 Approx. 5.5 km from Raigarh Railway Station (approx. 12 mins via road).' },
    { key: 'commute', value: '🚗 Spacious parking space inside the hospital premises for ambulances & personal cars.' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* LEFT: Live Status Card, Direction details and Contact info */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
        <div className="bg-white/40 backdrop-blur-xl border border-white/60 shadow-xl shadow-slate-200/40 p-6 sm:p-8 space-y-6 rounded-2xl">
          <div className="flex items-center space-x-3">
            <div className="bg-brand-blue/10 p-2.5 rounded-xl text-brand-blue">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-blue-950 tracking-tight">Clinic Operating Status</h4>
              <p className="text-xs text-slate-500 font-medium">Local time in Raigarh: <strong className="font-mono text-slate-700">{currentTimeText}</strong></p>
            </div>
          </div>

          {/* Status Indicator Bar */}
          <div className="flex items-center space-x-3 p-4 rounded-xl border border-white/50 bg-white/30 backdrop-blur-sm transition-all">
            <div className={`w-3.5 h-3.5 rounded-full shrink-0 ${isOpenNow ? 'bg-brand-green animate-pulse' : 'bg-red-500'}`} />
            <div>
              <p className={`font-bold text-sm ${isOpenNow ? 'text-brand-green' : 'text-red-600'}`}>
                {isOpenNow ? 'HOSPITAL IS OPEN' : 'GENERAL CONSULTATION CLOSED'}
              </p>
              <p className="text-xs text-slate-500 font-medium">{statusText}</p>
            </div>
          </div>

          {/* Emergency Notice */}
          <div className="bg-red-50/75 backdrop-blur-sm rounded-xl p-4 border border-red-200 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-red-800 uppercase tracking-wider">Emergency Protocol</h5>
              <p className="text-xs text-red-700 leading-relaxed mt-1">
                While routine general OPD consultations run Monday to Saturday (8:00 AM - 8:00 PM), basic trauma support or triage services remain prompt. Call our emergency response desk immediately if required.
              </p>
            </div>
          </div>

          {/* Quick numbers */}
          <div className="pt-4 border-t border-white/30 flex justify-between items-center text-sm">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-brand-blue" />
              <span className="font-semibold text-slate-800">07506 180000</span>
            </div>
            <a
              href="tel:07506180000"
              className="bg-brand-blue/10 hover:bg-brand-blue text-brand-blue hover:text-white px-3.5 py-1.5 rounded-lg text-xs font-bold border border-brand-blue/20 transition-all cursor-pointer"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* RIGHT: Stylized Map route graphic + Action link */}
      <div className="lg:col-span-7 bg-white/40 backdrop-blur-xl border border-white/60 shadow-xl shadow-slate-200/40 p-6 sm:p-8 flex flex-col justify-between rounded-2xl">
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-brand-blue/10 p-2.5 rounded-xl text-brand-blue">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-blue-950 tracking-tight">Our Physical Location</h4>
              <p className="text-xs text-slate-500">Industrial Area, Chhatamura, Raigarh, Chhattisgarh 496001</p>
            </div>
          </div>

          {/* Visual SVG Map Concept Mockup */}
          <div className="relative bg-white/30 backdrop-blur-sm h-52 rounded-xl border border-white/50 overflow-hidden mb-6 flex flex-col justify-center items-center p-4">
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30" />

            {/* Stylized routes & markers */}
            <div className="relative w-full h-full">
              {/* Route line 1 (Main Road) */}
              <div className="absolute top-1/2 left-0 right-0 h-4 bg-white/60 backdrop-blur-sm rounded flex items-center justify-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Main Corridor (NH-49)</span>
              </div>
              {/* Route line 2 (Industrial Road) */}
              <div className="absolute left-2/3 top-0 bottom-0 w-4 bg-white/60 backdrop-blur-sm rounded flex items-center justify-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">Chhatamura Road</span>
              </div>

              {/* Landmark points */}
              <div className="absolute top-1/4 left-1/4 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-sm border border-white/50 text-[10px] font-bold text-slate-600 flex items-center gap-1">
                <span>Chhatamura Chowk</span>
              </div>

              {/* RAJPRIYA HOSPITAL TARGET SPOT */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: [0.95, 1.05, 0.95] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <div className="bg-brand-blue text-white px-3 py-1.5 rounded-xl shadow-lg border-2 border-white flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 fill-white text-brand-blue" />
                  <span className="text-xs font-bold whitespace-nowrap">Rajpriya Hospital</span>
                </div>
                <div className="w-12 h-12 bg-brand-blue/20 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10 animate-ping" />
              </motion.div>
            </div>
          </div>

          {/* Landmarks guidance */}
          <div className="space-y-2 mb-6">
            <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Driving Landmarks</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600">
              {drivingLandmarks.map((landmark) => (
                <div key={landmark.key} className="bg-white/30 backdrop-blur-sm p-2.5 rounded-lg border border-white/40 flex items-start gap-1.5 shadow-sm">
                  <CheckCircle className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                  <span>{landmark.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Google Maps link button */}
        <a
          href="https://maps.app.goo.gl/oGsUoqhMCFpFaMsm7"
          target="_blank"
          referrerPolicy="no-referrer"
          rel="noreferrer"
          className="bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-xl shadow-brand-blue/20 transition-all flex items-center justify-center space-x-2 group cursor-pointer"
        >
          <Navigation className="w-4 h-4 fill-white" />
          <span>Open Direct Directions in Google Maps</span>
          <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
