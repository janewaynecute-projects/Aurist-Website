/**
 * ============================================================================
 *  AURIST HEALTH CARE — CENTRAL HOSPITAL CONFIGURATION
 * ============================================================================
 *  Update the values below to personalize the entire website in one place.
 *
 *  IMPORTANT — WHATSAPP NUMBER FORMAT:
 *  Use digits only with your country code (no "+", spaces, dashes, or parens).
 *  Examples:
 *    - Nigeria:      "2349017574187"
 *    - UK:           "442079460958"
 *    - US / Canada:  "15550192834"
 */

window.HOSPITAL_CONFIG = {
  name: "Aurist Health Care",
  shortName: "Aurist",
  tagline: "Multi-Specialty, ENT & Dental Care",
  establishedYear: 2012,

  // Hospital WhatsApp Business number (digits only with country code for wa.me)
  whatsappNumber: "2349017574187",
  whatsappDisplay: "09017574187",
  whatsappResponseTime: "Usually replies in under 10 minutes",

  // Phone numbers
  emergencyPhone: "09017574187",
  emergencyPhoneHref: "tel:+2349017574187",
  mainPhone: "09017574187",
  mainPhoneHref: "tel:+2349017574187",

  // Email & Location
  email: "ibrahim.m@auristhealthcare.com",
  secondaryEmail: "auristltd@gmail.com",
  address: "Gaa-Odota, Ilorin, Kwara State, Nigeria",
  addressShort: "Gaa-Odota, Ilorin, Kwara State",
  mapsUrl: "https://maps.google.com/?q=Gaa-Odota+Ilorin+Kwara+State+Nigeria",

  // Operating Hours
  hours: {
    emergency: "Open 24 hours, 7 days a week (24/7)",
    outpatient: "Open 24 hours, 7 days a week (24/7)",
    visiting: "Daily — 24/7 Patient & Family Support",
    pharmacy: "Open 24 hours, 7 days a week (24/7)",
    lab: "Open 24 hours, 7 days a week (24/7)",
  },

  // Campus access details for Location tabs
  campusAccess: [
    {
      id: "main",
      label: "Main Entrance",
      title: "Main Reception — Outpatient & Consultation Desk",
      description:
        "Check in anytime for scheduled appointments, ENT & dental consultations, diagnostic imaging, and pharmacy services. Wheelchair assistance is available at the front entrance.",
      details: [
        "Step-free patient drop-off at Gaa-Odota, Ilorin",
        "24/7 Reception & Patient Navigation Desk directly inside lobby",
        "Courtesy wheelchairs and patient support staff on duty",
      ],
      hours: "Open 24 hours daily (24/7)",
    },
    {
      id: "emergency",
      label: "Emergency ER",
      title: "24/7 Emergency & Rapid Triage Unit",
      description:
        "Dedicated ambulance and walk-in emergency access with immediate clinical triage day and night.",
      details: [
        "Direct ambulance and walk-in emergency access",
        "Immediate 24/7 triage with rapid stabilization readiness",
        "Short-term emergency drop-off space right at the entrance",
      ],
      hours: "Open 24/7, 365 days a year",
    },
    {
      id: "parking",
      label: "Parking & Directions",
      title: "On-Site Patient Parking & Easy Access",
      description:
        "Convenient on-site parking is available for patients and visitors directly within the Aurist Health Care compound at Gaa-Odota, Ilorin.",
      details: [
        "Complimentary on-site parking for patients and visitors",
        "Accessible drop-off bays close to the main doors",
        "Easily accessible along Gaa-Odota Road, Ilorin, Kwara State",
      ],
      hours: "Open 24 hours daily (24/7)",
    },
  ],

  // Key trust statistics
  stats: [
    { value: "24/7", label: "Emergency & Trauma Care" },
    { value: "140+", label: "Board-Certified Specialists" },
    { value: "18+", label: "Medical Departments" },
    { value: "15 min", label: "Average ER Triage" },
  ],

  // Medical Departments Directory
  departments: [
    {
      id: "emergency",
      name: "Emergency & Trauma",
      category: "core",
      categoryLabel: "Core Care",
      floor: "Ground Floor · North Wing",
      hours: "24/7 Always Open",
      icon: "cross",
      summary:
        "Round-the-clock rapid response for acute illnesses, injuries, cardiac events, and trauma care.",
      services: ["24/7 Triage", "Cardiac Response", "Trauma Care", "Pediatric ER"],
    },
    {
      id: "cardiology",
      name: "Cardiology & Heart Care",
      category: "specialty",
      categoryLabel: "Specialty",
      floor: "Floor 3 · East Pavilion",
      hours: "Open 24/7",
      icon: "heart",
      summary:
        "Comprehensive heart diagnostics, preventive screening, interventional care, and cardiac rehab.",
      services: ["Echocardiography", "ECG & Stress Test", "Hypertension", "Cardiac Rehab"],
    },
    {
      id: "internal-medicine",
      name: "Internal Medicine",
      category: "core",
      categoryLabel: "Core Care",
      floor: "Floor 2 · Main Atrium",
      hours: "Open 24/7",
      icon: "stethoscope",
      summary:
        "Primary adult care, chronic condition management, preventive health screenings, and checkups.",
      services: ["Annual Physicals", "Diabetes Care", "Immunizations", "Chronic Care"],
    },
    {
      id: "pediatrics",
      name: "Pediatrics",
      category: "core",
      categoryLabel: "Core Care",
      floor: "Floor 2 · South Garden",
      hours: "Open 24/7",
      icon: "child",
      summary:
        "Gentle, family-centered healthcare from newborns through adolescence in a welcoming space.",
      services: ["Well-Child Visits", "Vaccinations", "Sick Visits", "Growth Tracking"],
    },
    {
      id: "ent",
      name: "Ear, Nose & Throat (ENT)",
      category: "specialty",
      categoryLabel: "Specialty",
      floor: "Floor 2 · Main Wing",
      hours: "Open 24/7",
      icon: "stethoscope",
      summary:
        "Specialized diagnostics and treatment for hearing, sinus, voice, allergy, and throat conditions.",
      services: ["Audiology & Hearing", "Sinus & Allergy", "Throat & Voice Care", "ENT Endoscopy"],
    },
    {
      id: "womens-health",
      name: "Women's Health & Maternity",
      category: "specialty",
      categoryLabel: "Specialty",
      floor: "Floor 5 · Harbor Wing",
      hours: "Open 24/7",
      icon: "maternity",
      summary:
        "Dedicated obstetric, gynecologic, and family-friendly maternity suites with neonatal support.",
      services: ["Prenatal Care", "Birthing Suites", "Gynecology", "Lactation Support"],
    },
    {
      id: "dental",
      name: "Dental & Oral Care",
      category: "specialty",
      categoryLabel: "Specialty",
      floor: "Floor 2 · East Wing",
      hours: "Open 24/7",
      icon: "heart",
      summary:
        "Preventive, restorative, cosmetic, and surgical dentistry delivered with gentle modern techniques.",
      services: ["Routine Checkups", "Orthodontics", "Root Canal & Implants", "Emergency Dental"],
    },
    {
      id: "diagnostics",
      name: "Radiology & Lab Diagnostics",
      category: "diagnostics",
      categoryLabel: "Diagnostics",
      floor: "Floor 1 · West Wing",
      hours: "Open 24/7",
      icon: "scan",
      summary:
        "Fast, accurate imaging and clinical laboratory testing with same-day digital result notifications.",
      services: ["3T MRI & CT", "Digital X-Ray", "Ultrasound", "Blood & Pathology"],
    },
  ],

  // Physician Directory
  doctors: [
    {
      id: "dr-claire-bennett",
      name: "Dr. Claire Bennett",
      credentials: "MD, FACC",
      role: "Chief of Cardiology",
      departmentId: "cardiology",
      departmentName: "Cardiology & Heart Care",
      experience: "16 years",
      languages: ["English", "Spanish"],
      availability: "Mon, Wed, Fri",
      education: "Johns Hopkins University",
      initials: "CB",
      accent: "#0F4F5A",
      bio: "Specializes in preventive cardiology, heart failure management, and non-invasive cardiac imaging.",
    },
    {
      id: "dr-marcus-osei",
      name: "Dr. Marcus Osei",
      credentials: "MD, FACEP",
      role: "Director, Emergency Medicine",
      departmentId: "emergency",
      departmentName: "Emergency & Trauma",
      experience: "14 years",
      languages: ["English", "French"],
      availability: "24/7 Rotating Shifts",
      education: "Columbia University",
      initials: "MO",
      accent: "#1B5E6B",
      bio: "Leads our rapid-triage trauma team with expertise in critical care and acute cardiac resuscitation.",
    },
    {
      id: "dr-priya-nair",
      name: "Dr. Priya Nair",
      credentials: "MD, FAAP",
      role: "Senior Pediatrician",
      departmentId: "pediatrics",
      departmentName: "Pediatrics",
      experience: "11 years",
      languages: ["English", "Hindi", "Malayalam"],
      availability: "Tue, Wed, Thu, Sat",
      education: "Stanford University",
      initials: "PN",
      accent: "#2E6F65",
      bio: "Passionate about newborn care, childhood immunization guidance, and asthma management for families.",
    },
    {
      id: "dr-david-alvarez",
      name: "Dr. David Alvarez",
      credentials: "MD, FACS",
      role: "Lead ENT Specialist",
      departmentId: "ent",
      departmentName: "Ear, Nose & Throat (ENT)",
      experience: "13 years",
      languages: ["English", "Spanish"],
      availability: "Mon, Tue, Thu, Sat",
      education: "University of Michigan",
      initials: "DA",
      accent: "#194C58",
      bio: "Focuses on sinus disorders, hearing restoration, pediatric ENT, and minimally invasive endoscopic procedures.",
    },
    {
      id: "dr-hannah-kim",
      name: "Dr. Hannah Kim",
      credentials: "DDS, FAGD",
      role: "Chief Dental Surgeon",
      departmentId: "dental",
      departmentName: "Dental & Oral Care",
      experience: "12 years",
      languages: ["English", "Korean"],
      availability: "Mon, Wed, Thu, Fri",
      education: "University of Pennsylvania",
      initials: "HK",
      accent: "#3F736B",
      bio: "Provides gentle restorative dentistry, implants, orthodontics, and preventive family oral health care.",
    },
    {
      id: "dr-samuel-brooks",
      name: "Dr. Samuel Brooks",
      credentials: "MD",
      role: "Internal Medicine Physician",
      departmentId: "internal-medicine",
      departmentName: "Internal Medicine",
      experience: "9 years",
      languages: ["English"],
      availability: "Mon – Fri",
      education: "University of Washington",
      initials: "SB",
      accent: "#135A67",
      bio: "Dedicated to long-term wellness, preventive screening, diabetes care, and coordinated specialist referrals.",
    },
  ],

  // WhatsApp Quick Chat Prompts inside the floating widget
  whatsappQuickTopics: [
    {
      label: "Book an appointment",
      message: "Hello Aurist Health Care Desk, I would like to book an appointment. Could you help me with available dates?",
    },
    {
      label: "ENT & Dental consultation",
      message: "Hello Aurist Health Care, I would like to inquire about an ENT or Dental consultation.",
    },
    {
      label: "Visiting hours & location",
      message: "Hello, could you please confirm today's visiting hours and directions to Aurist Health Care?",
    },
    {
      label: "Lab & billing inquiry",
      message: "Hello, I have a question regarding lab results, insurance, or billing at Aurist Health Care.",
    },
  ],
};

/**
 * Builds a properly encoded WhatsApp click-to-chat URL targeting the
 * hospital's configured WhatsApp number.
 */
window.buildWhatsAppUrl = function buildWhatsAppUrl(message) {
  const digits = String(window.HOSPITAL_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  const encoded = encodeURIComponent(message || "Hello, I would like to speak with the hospital care desk.");
  return `https://wa.me/${digits}?text=${encoded}`;
};
