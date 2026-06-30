import React, { useState, useEffect } from 'react';
import { Mail, Trash2, Inbox, ChevronDown, Calendar, User, MessageSquare, Phone, CheckSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContactInquiry } from '../types';

interface InquiryInboxProps {
  isOpen: boolean;
  onClose: () => void;
  savedInquiriesCount: number;
}

export default function InquiryInbox({ isOpen, onClose, savedInquiriesCount }: InquiryInboxProps) {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);

  useEffect(() => {
    const data = localStorage.getItem('rajpriya_hospital_inquiries');
    if (data) {
      try {
        setInquiries(JSON.parse(data));
      } catch (e) {
        console.error('Failed to parse inquiries', e);
      }
    }
  }, [isOpen, savedInquiriesCount]);

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    setInquiries(updated);
    localStorage.setItem('rajpriya_hospital_inquiries', JSON.stringify(updated));
  };

  const clearAllInquiries = () => {
    if (window.confirm('Clear all recorded inquiries from this device?')) {
      setInquiries([]);
      localStorage.setItem('rajpriya_hospital_inquiries', JSON.stringify([]));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative bg-white/70 backdrop-blur-2xl w-full max-w-md h-full shadow-2xl flex flex-col border-l border-white/40 z-10"
      >
        {/* Header */}
        <div className="bg-slate-900/85 backdrop-blur-md text-white px-6 py-5 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="bg-brand-blue/20 p-2 rounded-xl text-brand-blue">
              <Inbox className="w-5 h-5 text-brand-blue" />
            </div>
            <div>
              <h3 className="text-base font-bold">Staff Inquiry Inbox</h3>
              <p className="text-[10px] text-gray-400">Manage online consultations & feedback</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-lg transition-all cursor-pointer"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Action bar */}
        {inquiries.length > 0 && (
          <div className="bg-white/40 backdrop-blur-sm px-6 py-2 border-b border-white/20 flex justify-between items-center text-xs shrink-0">
            <span className="text-slate-500 font-medium">{inquiries.length} inquiries received</span>
            <button
              onClick={clearAllInquiries}
              className="text-red-600 hover:text-red-700 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence initial={false}>
            {inquiries.length === 0 ? (
              <div className="text-center py-20 flex flex-col items-center justify-center">
                <div className="bg-white/30 backdrop-blur-sm p-4 rounded-full border border-white/50 mb-4 text-slate-400">
                  <Mail className="w-8 h-8 text-slate-300" />
                </div>
                <h4 className="text-sm font-bold text-slate-800 mb-1 font-sans">No message submissions yet</h4>
                <p className="text-xs text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                  Submit the Contact form on the website to see mock inquiries populate here in real-time.
                </p>
              </div>
            ) : (
              inquiries.map((inq) => (
                <motion.div
                  key={inq.id}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white/50 backdrop-blur-sm rounded-xl border border-white/60 shadow-sm overflow-hidden hover:border-brand-blue/30 transition-all"
                >
                  {/* Sender Banner */}
                  <div className="bg-white/30 backdrop-blur-xs px-4 py-2.5 border-b border-white/40 flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-1 text-slate-500 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(inq.createdAt).toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <button
                      onClick={() => deleteInquiry(inq.id)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded hover:bg-red-50 transition-all cursor-pointer"
                      title="Delete Inquiry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Body details */}
                  <div className="p-4 space-y-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sender Info</h4>
                      <div className="flex items-center gap-1.5 mt-1">
                        <User className="w-4 h-4 text-brand-blue shrink-0" />
                        <span className="font-bold text-slate-800 text-sm">{inq.name}</span>
                      </div>
                      <div className="text-xs text-slate-600 space-y-1 mt-1.5 pl-5">
                        <p className="flex items-center gap-1">
                          <span className="font-semibold text-slate-500">Email:</span>
                          <span className="text-slate-700">{inq.email}</span>
                        </p>
                        <p className="flex items-center gap-1">
                          <span className="font-semibold text-slate-500">Phone:</span>
                          <span className="text-slate-700">+91 {inq.phone}</span>
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-white/30 pt-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Subject & Message</h4>
                      <p className="font-bold text-slate-900 text-xs mt-1">{inq.subject}</p>
                      <div className="bg-white/40 border border-white/50 p-2.5 rounded-lg text-xs text-slate-700 italic mt-2 whitespace-pre-wrap leading-relaxed shadow-inner">
                        "{inq.message}"
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="bg-white/20 backdrop-blur-xs border-t border-white/30 p-4 text-center shrink-0">
          <p className="text-[10px] text-slate-400 font-medium">Rajpriya Hospital Website Simulated Dashboard</p>
        </div>
      </motion.div>
    </div>
  );
}
