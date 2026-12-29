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
      floor: "Gaa Odota, Ilorin",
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
      floor: "Gaa Odota, Ilorin",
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
      floor: "Gaa Odota, Ilorin",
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
      floor: "Gaa Odota, Ilorin",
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
      floor: "Gaa Odota, Ilorin",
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
      floor: "Gaa Odota, Ilorin",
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
      floor: "Gaa Odota, Ilorin",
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
      floor: "Gaa Odota, Ilorin",
      hours: "Open 24/7",
      icon: "scan",
      summary:
        "Fast, accurate imaging and clinical laboratory testing with same-day digital result notifications.",
      services: ["3T MRI & CT", "Digital X-Ray", "Ultrasound", "Blood & Pathology"],
    },
  ],

  // Physician Directory (UITH & KWASUTH, Ilorin, Kwara State, Nigeria)
  doctors: [
    {
      id: "prof-abdulrahman-afolabi",
      name: "Prof. Abdulrahman Olushola Afolabi",
      credentials: "UITH",
      role: "Consultant Otorhinolaryngologist (ENT)",
      departmentId: "ent",
      departmentName: "Ear, Nose & Throat (ENT)",
      experience: "Professor & HOD (ENT)",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "UITH, Ilorin",
      initials: "AA",
      accent: "#0F4F5A",
      bio: "Professor of Otorhinolaryngology and Head of ENT at University of Ilorin Teaching Hospital (UITH), focusing on rhinology and endoscopic sinus surgery.",
    },
    {
      id: "dr-moshood-adeyemi",
      name: "Dr. Moshood Folorunsho Adeyemi",
      credentials: "UITH",
      role: "Consultant Oral & Maxillofacial Surgeon",
      departmentId: "dental",
      departmentName: "Dental & Oral Care",
      experience: "Reader & Consultant",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "UITH, Ilorin",
      initials: "MA",
      accent: "#1B5E6B",
      bio: "Consultant in Oral & Maxillofacial Surgery at UITH, specializing in oral oncology, jaw trauma, surgical reconstruction, and cleft lip/palate rehabilitation.",
    },
    {
      id: "prof-philip-kolo",
      name: "Prof. Philip Manma Kolo",
      credentials: "UITH",
      role: "Consultant Cardiologist",
      departmentId: "cardiology",
      departmentName: "Cardiology & Heart Care",
      experience: "Professor of Medicine",
      languages: ["English"],
      availability: "By Appointment",
      education: "UITH, Ilorin",
      initials: "PK",
      accent: "#194C58",
      bio: "Professor of Medicine and Consultant Cardiologist at UITH focusing on hypertension, heart failure, echocardiography, coronary artery disease, and preventive cardiology.",
    },
    {
      id: "prof-muhammed-adeboye",
      name: "Prof. Muhammed A. N. Adeboye",
      credentials: "UITH",
      role: "Consultant Paediatrician",
      departmentId: "pediatrics",
      departmentName: "Pediatrics",
      experience: "Professor & HOD",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "UITH, Ilorin",
      initials: "MA",
      accent: "#2E6F65",
      bio: "Professor of Paediatrics & Child Health and Head of Department at UITH, specializing in paediatric neurology and comprehensive child healthcare.",
    },
    {
      id: "dr-ogunlaja-pauline",
      name: "Dr. Ogunlaja Idowu Pauline",
      credentials: "KWASUTH",
      role: "Consultant Obstetrician & Gynaecologist",
      departmentId: "womens-health",
      departmentName: "Women's Health & Maternity",
      experience: "CMAC & Consultant",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "KWASUTH, Ilorin",
      initials: "OP",
      accent: "#3F736B",
      bio: "Chairman, Medical Advisory Committee (CMAC) at Kwara State University Teaching Hospital (KWASUTH), specializing in obstetrics, gynaecology, and women's health.",
    },
    {
      id: "dr-obalowu-ismail",
      name: "Dr. Obalowu Ismail Aberi",
      credentials: "KWASUTH",
      role: "Consultant Family Medicine Physician",
      departmentId: "internal-medicine",
      departmentName: "Internal Medicine",
      experience: "DCMAC & Consultant",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "KWASUTH, Ilorin",
      initials: "OI",
      accent: "#135A67",
      bio: "Deputy Chairman, Medical Advisory Committee (DCMAC) at KWASUTH, specializing in family medicine, primary adult care, and integrative oncology.",
    },
    {
      id: "dr-ahmed-abdulkadir",
      name: "Dr. Ahmed Bola Abdulkadir",
      credentials: "KWASUTH",
      role: "Consultant Orthopedic Surgeon",
      departmentId: "emergency",
      departmentName: "Emergency & Trauma",
      experience: "CMD & Consultant",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "KWASUTH, Ilorin",
      initials: "AA",
      accent: "#0F4F5A",
      bio: "Chief Medical Director (CMD) at Kwara State University Teaching Hospital (KWASUTH) and Senior Consultant Orthopedic & Trauma Surgeon.",
    },
    {
      id: "dr-adebayo-kehinde",
      name: "Dr. Adebayo Kehinde",
      credentials: "KWASUTH",
      role: "Head of Dental Department",
      departmentId: "dental",
      departmentName: "Dental & Oral Care",
      experience: "HOD Dental Clinic",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "KWASUTH, Ilorin",
      initials: "AK",
      accent: "#1B5E6B",
      bio: "Head of the Dental Clinic & Department at KWASUTH, leading preventive oral healthcare, restorative dentistry, and emergency dental care.",
    },
    {
      id: "dr-owolabi-baliqis",
      name: "Dr. Owolabi Baliqis",
      credentials: "KWASUTH",
      role: "Consultant Paediatrician",
      departmentId: "pediatrics",
      departmentName: "Pediatrics",
      experience: "HOD Paediatrics",
      languages: ["English", "Yoruba"],
      availability: "By Appointment",
      education: "KWASUTH, Ilorin",
      initials: "OB",
      accent: "#2E6F65",
      bio: "Head of the Department of Paediatrics at KWASUTH, providing dedicated newborn, child, and adolescent clinical care.",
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
