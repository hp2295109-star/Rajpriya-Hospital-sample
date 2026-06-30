export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  iconName: string;
  category: 'Clinical' | 'Support' | 'Wellness';
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  preferredDate: string;
  preferredTime: string;
  serviceId: string;
  notes?: string;
  status: 'Scheduled' | 'Confirmed';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  relation: string; // e.g. "Patient", "Patient's Son"
  avatarUrl: string;
}
