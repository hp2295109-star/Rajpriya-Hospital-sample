import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, Clock, ClipboardList, CheckCircle2, AlertCircle, Trash2, Heart, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { Appointment } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedServiceId }: BookingModalProps) {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:30 AM');
  const [serviceId, setServiceId] = useState(preselectedServiceId || SERVICES_DATA[0].id);
  const [notes, setNotes] = useState('');
  
  const [successBooking, setSuccessBooking] = useState<Appointment | null>(null);
  const [savedBookings, setSavedBookings] = useState<Appointment[]>([]);
  const [viewMode, setViewMode] = useState<'form' | 'my-bookings'>('form');
  const [errorMsg, setErrorMsg] = useState('');

  // Sync preselectedServiceId if changed
  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  // Load existing bookings from localStorage
  useEffect(() => {
    const data = localStorage.getItem('rajpriya_hospital_bookings');
    if (data) {
      try {
        setSavedBookings(JSON.parse(data));
      } catch (e) {
        console.error('Failed to parse bookings from localStorage', e);
      }
    }
  }, [isOpen]);

  const timeSlots = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Form validation
    if (!patientName.trim()) {
      setErrorMsg('Please enter patient full name.');
      return;
    }
    if (!patientPhone.trim()) {
      setErrorMsg('Please enter a phone number.');
      return;
    }
    // Simple Indian phone number verification (minimum 10 digits check)
    const digitsOnly = patientPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please select an appointment date.');
      return;
    }

    // Verify booking date is not in the past
    const selectedDate = new Date(preferredDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setErrorMsg('Cannot schedule appointments in the past.');
      return;
    }

    // Generate ticket
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const dateCode = preferredDate.replace(/-/g, '').substring(2, 8);
    const appointmentId = `RPH-${dateCode}-${randomNum}`;

    const newAppointment: Appointment = {
      id: appointmentId,
      patientName: patientName.trim(),
      patientPhone: digitsOnly,
      preferredDate,
      preferredTime,
      serviceId,
      notes: notes.trim() || undefined,
      status: 'Confirmed', // Directly confirm to simulate great response
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    const updatedBookings = [newAppointment, ...savedBookings];
    setSavedBookings(updatedBookings);
    localStorage.setItem('rajpriya_hospital_bookings', JSON.stringify(updatedBookings));

    // Set success and clear form
    setSuccessBooking(newAppointment);
    setPatientName('');
    setPatientPhone('');
    setNotes('');
    setErrorMsg('');
  };

  const deleteBooking = (id: string) => {
    const updated = savedBookings.filter((b) => b.id !== id);
    setSavedBookings(updated);
    localStorage.setItem('rajpriya_hospital_bookings', JSON.stringify(updated));
  };

  const handleClose = () => {
    setSuccessBooking(null);
    setViewMode('form');
    setErrorMsg('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
      />

      {/* Modal Content Box */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ type: 'spring', duration: 0.4 }}
        className="relative bg-white/70 backdrop-blur-2xl w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-white/60 z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-brand-blue/80 backdrop-blur-md border-b border-white/10 text-white px-6 py-4 flex justify-between items-center relative">
          <div className="flex items-center space-x-2">
            <div className="bg-white/10 p-1.5 rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">Appointment Portal</h3>
              <p className="text-xs text-white/80">Rajpriya Hospital, Raigarh</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-white/80 hover:text-white p-1.5 hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs (only if not viewing successful ticket) */}
        {!successBooking && (
          <div className="flex border-b border-white/20 bg-white/20 backdrop-blur-sm">
            <button
              onClick={() => { setViewMode('form'); setErrorMsg(''); }}
              className={`flex-1 py-3 text-center text-sm font-semibold border-b-2 transition-all ${
                viewMode === 'form'
                  ? 'border-brand-blue text-brand-blue bg-white/40'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-white/20'
              }`}
            >
              Book New Appointment
            </button>
            <button
              onClick={() => setViewMode('my-bookings')}
              className={`flex-1 py-3 text-center text-sm font-semibold border-b-2 transition-all relative ${
                viewMode === 'my-bookings'
                  ? 'border-brand-blue text-brand-blue bg-white/40'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-white/20'
              }`}
            >
              My Bookings ({savedBookings.length})
              {savedBookings.length > 0 && (
                <span className="absolute top-2 right-4 bg-brand-green text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {savedBookings.length}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 flex-1">
          {successBooking ? (
            /* SUCCESS BOOKING SCREEN */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-4"
            >
              <div className="mx-auto bg-green-100/40 w-16 h-16 rounded-full flex items-center justify-center mb-4 border border-green-200 shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-brand-green" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-1">Appointment Confirmed!</h4>
              <p className="text-sm text-slate-600 mb-6">Your token has been successfully registered at our front desk.</p>

              {/* Patient Receipt Card */}
              <div className="bg-white/40 backdrop-blur-sm rounded-xl border border-white/50 text-left overflow-hidden shadow-sm mb-6">
                <div className="bg-brand-blue/10 border-b border-white/40 px-4 py-2 flex justify-between items-center">
                  <span className="text-[11px] uppercase tracking-wider text-brand-blue font-bold">Booking Receipt</span>
                  <span className="font-mono text-xs font-bold text-slate-700 bg-white/80 px-2 py-0.5 rounded border border-white">
                    {successBooking.id}
                  </span>
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Patient Name:</span>
                    <span className="font-semibold text-slate-900">{successBooking.patientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Contact Number:</span>
                    <span className="font-semibold text-slate-900">+91 {successBooking.patientPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date:</span>
                    <span className="font-semibold text-slate-900">
                      {new Date(successBooking.preferredDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Time Window:</span>
                    <span className="font-semibold text-slate-900">{successBooking.preferredTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Department:</span>
                    <span className="font-semibold text-brand-blue">
                      {SERVICES_DATA.find((s) => s.id === successBooking.serviceId)?.name || 'General Consultation'}
                    </span>
                  </div>
                  {successBooking.notes && (
                    <div className="border-t border-white/40 pt-2.5 mt-2.5 text-xs">
                      <span className="text-slate-400 block mb-1">Chief Complaints / Notes:</span>
                      <p className="text-slate-600 italic bg-white/80 p-2 rounded border border-white">
                        {successBooking.notes}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSuccessBooking(null);
                    setViewMode('my-bookings');
                  }}
                  className="flex-1 bg-white/60 hover:bg-white/80 border border-white text-slate-700 font-semibold py-2.5 rounded-xl text-sm transition-all cursor-pointer"
                >
                  Manage Bookings
                </button>
                <button
                  onClick={handleClose}
                  className="flex-1 bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold py-2.5 rounded-xl text-sm transition-all cursor-pointer shadow-lg shadow-brand-blue/20"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          ) : viewMode === 'form' ? (
            /* BOOKING FORM */
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-xs text-red-600 flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Patient Name */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Patient Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Enter patient's full name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/40 border border-white/60 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 font-medium text-xs border-r border-white/40 pr-2">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      +91
                    </span>
                  </div>
                  <input
                    type="tel"
                    required
                    maxLength={15}
                    placeholder="9876543210"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full pl-20 pr-4 py-2.5 bg-white/40 border border-white/60 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                  />
                </div>
              </div>

              {/* Department/Service */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Medical Department / Service <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <ClipboardList className="w-4 h-4" />
                  </div>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/40 border border-white/60 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all appearance-none cursor-pointer"
                  >
                    {SERVICES_DATA.map((srv) => (
                      <option key={srv.id} value={srv.id}>
                        {srv.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white/40 border border-white/60 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all cursor-pointer"
                    />
                  </div>
                </div>

                {/* Time Slot */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Preferred Time Slot <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/40 border border-white/60 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all appearance-none cursor-pointer"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Symptoms / Special Instructions (Optional)
                </label>
                <textarea
                  placeholder="Describe your general symptoms, chief health complaints, or previous consultation history..."
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 bg-white/40 border border-white/60 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all resize-none"
                />
              </div>

              {/* Information Strip */}
              <div className="bg-blue-100/30 backdrop-blur-sm p-3 rounded-xl border border-blue-200/50 flex items-start gap-2 text-xs text-blue-700 leading-relaxed shadow-sm">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-blue-500" />
                <p>
                  Appointments help minimize wait times. Please report to the Rajpriya reception counter{' '}
                  <span className="font-semibold">15 minutes before</span> your slot with previous prescriptions.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white font-bold py-3 px-4 rounded-xl text-sm shadow-xl shadow-brand-blue/20 transition-all cursor-pointer flex items-center justify-center space-x-2 mt-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </button>
            </form>
          ) : (
            /* MY BOOKINGS LIST */
            <div className="space-y-4">
              {savedBookings.length === 0 ? (
                <div className="text-center py-12 bg-white/30 backdrop-blur-sm rounded-2xl border border-dashed border-white/60">
                  <Heart className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm">No scheduled appointments found.</p>
                  <button
                    onClick={() => setViewMode('form')}
                    className="text-brand-blue hover:underline text-xs font-bold mt-2 inline-flex items-center gap-1 cursor-pointer"
                  >
                    Book your first appointment now
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedBookings.map((booking) => {
                    const correspondingService = SERVICES_DATA.find((s) => s.id === booking.serviceId);
                    return (
                      <div
                        key={booking.id}
                        className="bg-white/50 backdrop-blur-sm rounded-xl border border-white/60 shadow-sm p-4 hover:border-brand-blue/30 transition-all group"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-slate-500 bg-white/60 px-2 py-0.5 rounded mr-2 border border-white/80 shadow-sm">
                              {booking.id}
                            </span>
                            <span className="bg-green-100 text-green-800 text-[10px] px-2 py-0.5 rounded-full font-semibold border border-green-200">
                              {booking.status}
                            </span>
                          </div>
                          <button
                            onClick={() => deleteBooking(booking.id)}
                            className="text-slate-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50/50 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                            title="Cancel Booking"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-600">
                          <p className="font-semibold text-slate-900 text-sm">
                            Patient: {booking.patientName}
                          </p>
                          <p className="flex items-center gap-1.5">
                            <span className="font-semibold">Department:</span>
                            <span className="text-brand-blue font-semibold">
                              {correspondingService?.name || 'General Consultation'}
                            </span>
                          </p>
                          <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-white/40 text-slate-500">
                            <div>
                              <span className="font-semibold text-slate-700 block">Date</span>
                              {new Date(booking.preferredDate).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </div>
                            <div>
                              <span className="font-semibold text-slate-700 block">Time</span>
                              {booking.preferredTime}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white/20 backdrop-blur-sm px-6 py-3 border-t border-white/30 text-[11px] text-slate-500 flex justify-between items-center shrink-0">
          <span className="flex items-center gap-1 font-semibold">
            <Shield className="w-3.5 h-3.5 text-brand-green" />
            Reliable Patient Desk
          </span>
          <span className="font-semibold">Raigarh Helpline: 07506 180000</span>
        </div>
      </motion.div>
    </div>
  );
}
