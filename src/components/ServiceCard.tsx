import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Service } from '../types';

interface ServiceCardProps {
  key?: string;
  service: Service;
  onBookThisService: (serviceId: string) => void;
}

export default function ServiceCard({ service, onBookThisService }: ServiceCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  // Dynamic Lucide icon lookup
  const renderIcon = (name: string) => {
    const IconComponent = (LucideIcons as any)[name];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" />;
    }
    return <LucideIcons.Heart className="w-6 h-6" />;
  };

  // Get color badges for category
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Clinical':
        return 'bg-blue-100/60 text-blue-700 border-blue-200/80';
      case 'Wellness':
        return 'bg-emerald-100/60 text-emerald-700 border-emerald-200/80';
      case 'Support':
        return 'bg-amber-100/60 text-amber-800 border-amber-200/80';
      default:
        return 'bg-gray-100/60 text-slate-700 border-gray-200/80';
    }
  };

  return (
    <>
      {/* Service Card Card */}
      <motion.div
        whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(15, 108, 189, 0.15), 0 10px 10px -6px rgba(15, 108, 189, 0.05)' }}
        transition={{ duration: 0.3 }}
        className="bg-white/40 backdrop-blur-xl border border-white/60 p-6 flex flex-col justify-between shadow-xl shadow-slate-200/40 relative overflow-hidden group rounded-2xl"
      >
        {/* Card Accent Top Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue to-brand-green opacity-0 group-hover:opacity-100 transition-all duration-300" />

        <div>
          {/* Header Row */}
          <div className="flex justify-between items-start mb-4">
            <div className="bg-brand-blue/10 text-brand-blue p-3.5 rounded-2xl group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
              {renderIcon(service.iconName)}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm ${getCategoryBadge(service.category)}`}>
              {service.category}
            </span>
          </div>

          {/* Service Name */}
          <h4 className="text-lg font-bold text-blue-950 group-hover:text-brand-blue transition-colors duration-200 mb-2">
            {service.name}
          </h4>

          {/* Description */}
          <p className="text-sm text-slate-600 leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-6 pt-5 border-t border-white/40 flex items-center justify-between gap-4">
          <button
            onClick={() => setShowDetails(true)}
            className="text-xs font-bold text-slate-600 hover:text-brand-blue transition-colors cursor-pointer flex items-center gap-1 group/btn"
          >
            <span>Learn More</span>
            <LucideIcons.ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
          
          <button
            onClick={() => onBookThisService(service.id)}
            className="bg-white/60 hover:bg-brand-blue hover:text-white text-slate-700 text-xs font-bold px-3 py-2 rounded-xl border border-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            Schedule
          </button>
        </div>
      </motion.div>

      {/* DETAILED INFORMATION MODAL */}
      <AnimatePresence>
        {showDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDetails(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', duration: 0.3 }}
              className="relative bg-white/70 backdrop-blur-2xl w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-white/60 z-10 flex flex-col"
            >
              {/* Colored Header Banner */}
              <div className="bg-brand-blue/80 backdrop-blur-md border-b border-white/10 text-white px-6 py-5 flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-2xl shrink-0 mt-1">
                  {renderIcon(service.iconName)}
                </div>
                <div className="flex-1">
                  <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1.5 inline-block">
                    {service.category} Department
                  </span>
                  <h3 className="text-xl font-bold tracking-tight leading-tight">{service.name}</h3>
                </div>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-white/80 hover:text-white p-1.5 hover:bg-white/10 rounded-xl transition-all"
                >
                  <LucideIcons.X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Clinical Text */}
              <div className="p-6 overflow-y-auto max-h-[60vh] space-y-5">
                <div className="space-y-2">
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Service Overview</h5>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {service.longDescription}
                  </p>
                </div>

                {/* Patient Prep Advice box */}
                <div className="bg-white/30 backdrop-blur rounded-xl p-4 border border-white/40 shadow-sm">
                  <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <LucideIcons.Info className="w-4 h-4 text-brand-blue" />
                    How to prepare for your visit
                  </h5>
                  <ul className="text-xs text-slate-600 space-y-2">
                    <li className="flex items-start gap-1.5">
                      <LucideIcons.Check className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" />
                      <span>Bring active prescriptions and previous diagnostic reports (X-rays, blood reports, etc.)</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <LucideIcons.Check className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" />
                      <span>Arrive 15 minutes before the scheduled block for verification</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <LucideIcons.Check className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" />
                      <span>Note down any active symptoms or chronic complaints for the physician</span>
                    </li>
                  </ul>
                </div>

                {/* Special Help Tag */}
                <div className="flex items-center gap-2.5 text-xs text-brand-blue bg-brand-blue/10 p-3.5 rounded-xl border border-brand-blue/25 shadow-sm">
                  <LucideIcons.PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Have questions regarding pricing, consultation fees, or doctor availability? Contact our 24/7 reception desk at <strong className="font-bold">07506 180000</strong>.</span>
                </div>
              </div>

              {/* Action Footer */}
              <div className="bg-white/20 backdrop-blur border-t border-white/30 px-6 py-4 flex items-center justify-between">
                <button
                  onClick={() => setShowDetails(false)}
                  className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Close Details
                </button>
                <button
                  onClick={() => {
                    setShowDetails(false);
                    onBookThisService(service.id);
                  }}
                  className="bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold px-5 py-2.5 rounded-xl text-sm shadow-lg shadow-brand-blue/20 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <LucideIcons.Calendar className="w-4 h-4" />
                  <span>Schedule Consultation</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
