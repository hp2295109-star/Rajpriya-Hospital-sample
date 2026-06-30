import { Service, Testimonial } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'general-consultation',
    name: 'General Medical Consultation',
    description: 'Professional medical evaluation and treatment for common illnesses and health concerns.',
    longDescription: 'Our experienced general physicians provide thorough physical evaluations, diagnostic assessments, and personalized treatment plans for a wide range of acute and chronic health issues. From managing common colds, fevers, and infections to monitoring blood pressure, diabetes, and overall wellness, we serve as your primary care partner.',
    iconName: 'Stethoscope',
    category: 'Clinical',
  },
  {
    id: 'preventive-healthcare',
    name: 'Preventive Healthcare',
    description: 'Routine health check-ups, screenings, and preventive guidance to help maintain long-term wellness.',
    longDescription: 'Prevention is better than cure. We offer comprehensive, age-appropriate wellness screening packages and general health exams. Our screening services cover essential parameters such as lipid profiles, kidney function, liver health, and diabetic markers to help detect potential risk factors early and empower you with healthy lifestyle adjustments.',
    iconName: 'ShieldAlert',
    category: 'Wellness',
  },
  {
    id: 'emergency-support',
    name: 'Emergency Medical Support',
    description: 'Prompt medical attention for urgent health conditions requiring immediate care.',
    longDescription: 'Our emergency team is trained and equipped to handle urgent medical emergencies around the clock. Whether it is sudden acute pain, minor injuries, severe allergic reactions, or respiratory distress, we provide rapid evaluation, stabilization, and immediate medical intervention to ensure patient safety and recovery.',
    iconName: 'Activity',
    category: 'Clinical',
  },
  {
    id: 'inpatient-care',
    name: 'Inpatient Care',
    description: 'Comfortable hospital admission facilities with continuous medical monitoring and nursing support.',
    longDescription: 'For patients requiring continuous observation and hospital stay, we offer comfortable inpatient rooms with dedicated round-the-clock nursing care. Our medical staff is dedicated to monitoring vitals, administering treatments promptly, and facilitating a peaceful recovery environment for every admitted patient.',
    iconName: 'BedDouble',
    category: 'Clinical',
  },
  {
    id: 'outpatient-services',
    name: 'Outpatient Services',
    description: 'Convenient consultation and follow-up care without hospital admission.',
    longDescription: 'We provide specialized and general outpatient services for smooth, day-to-day medical management. Patients can consult with specialists, undergo diagnostic testing, receive treatments, and follow up on their recovery—all in a timely, streamlined manner that lets them return home the same day.',
    iconName: 'HeartHandshake',
    category: 'Clinical',
  },
  {
    id: 'diagnostic-support',
    name: 'Diagnostic Support',
    description: 'Access to essential diagnostic services to assist doctors in accurate evaluation and treatment planning.',
    longDescription: 'Accurate treatment starts with an accurate diagnosis. Rajpriya Hospital provides fundamental diagnostic support with reliable laboratory testing and basic imaging. Our diagnostics enable our clinical team to make precise, evidence-based medical decisions for your treatment.',
    iconName: 'ClipboardList',
    category: 'Support',
  },
  {
    id: 'patient-counseling',
    name: 'Patient Counseling',
    description: 'Guidance and healthcare education to help patients understand treatment plans and maintain healthy lifestyles.',
    longDescription: 'We believe informed patients make healthier decisions. Our patient counseling services offer clear guidance on medication compliance, nutritional instructions, postoperative recovery steps, and therapeutic lifestyle modifications, ensuring that patients and families feel confident and supported.',
    iconName: 'Users',
    category: 'Support',
  },
  {
    id: 'follow-up-care',
    name: 'Follow-up Care',
    description: 'Continuous monitoring and support to ensure better recovery and improved patient outcomes.',
    longDescription: 'Your healthcare journey does not end when you leave the hospital. We emphasize proactive post-treatment follow-ups to monitor recovery progress, adjust medications if necessary, and prevent potential complications. We are committed to your absolute health and long-term well-being.',
    iconName: 'CalendarCheck',
    category: 'Support',
  },
];

export const VALUES_DATA = [
  {
    title: 'Compassion',
    description: 'We treat every patient like family, offering empathy, emotional support, and kind-hearted care in all interactions.',
    iconName: 'Heart',
  },
  {
    title: 'Patient-Centered Care',
    description: 'Your health, comfort, and unique requirements drive our clinical protocols and hospital operations.',
    iconName: 'User',
  },
  {
    title: 'Integrity',
    description: 'We uphold the highest ethical standards of honesty, transparency, and medical professionalism in everything we do.',
    iconName: 'FileCheck',
  },
  {
    title: 'Professional Excellence',
    description: 'Our qualified doctors, nurses, and technicians deliver medical services of high reliability and skill.',
    iconName: 'Award',
  },
  {
    title: 'Safety',
    description: 'We prioritize a clean, sterile, and structured environment to ensure patient, visitor, and staff safety.',
    iconName: 'Shield',
  },
  {
    title: 'Respect',
    description: 'We value the dignity, background, privacy, and perspectives of every individual who enters our facility.',
    iconName: 'Smile',
  },
  {
    title: 'Trust',
    description: 'We are committed to building long-term, reliable relationships with the community of Raigarh based on dependable medical care.',
    iconName: 'Users',
  },
];

export const PATIENT_CHECKLIST = [
  { id: 'checklist-id', label: 'Government-issued ID (Aadhaar, PAN, etc.)' },
  { id: 'checklist-records', label: 'Previous medical records & test reports' },
  { id: 'checklist-meds', label: 'Current medications & prescriptions' },
  { id: 'checklist-insurance', label: 'Health insurance card & documents (if applicable)' },
  { id: 'checklist-referral', label: 'Referral letters or documents (if available)' },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rajesh Patel',
    rating: 5,
    text: 'The medical consultation at Rajpriya Hospital was exceptional. The doctor explained my treatment plan very patiently, and the staff was extremely gentle.',
    relation: 'Inpatient Recoveree',
    avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 'test-2',
    name: 'Suman Mandavi',
    rating: 5,
    text: 'Clean surroundings, convenient parking, and highly professional general consultation. Recommended hospital in Raigarh for genuine primary care.',
    relation: 'Outpatient Visitor',
    avatarUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 'test-3',
    name: 'Ankit Sharma',
    rating: 5,
    text: 'My father was admitted here for follow-up care. The nursing support is constant and highly compassionate. We are truly grateful to Rajpriya Hospital.',
    relation: 'Patient\'s Son',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  },
];
