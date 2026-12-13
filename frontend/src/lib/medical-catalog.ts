export interface MedicalSpecialtyItem {
  id: string;
  slug: string;
  name: string;
  doctorType: string;
  shortDesc: string;
  procedures: string[];
  categoryGroup: "Surgical & Organ" | "Internal & -logy" | "Women, Child & Reconstructive";
  iconName: string;
}

export interface PatientServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  details: string;
  highlights: string[];
  iconName: string;
}

export interface PatientStoryItem {
  id: string;
  patientName: string;
  country: string;
  treatment: string;
  specialty: string;
  hospital: string;
  quote: string;
}

/**
 * Complete directory of medical "-logy" specialties & doctor types
 * aligned with international medical tourism standards (Global Health Trip reference).
 */
export const MEDICAL_SPECIALTIES: MedicalSpecialtyItem[] = [
  {
    id: "cardiology",
    slug: "cardiology",
    name: "Cardiology & Cardiac Surgery",
    doctorType: "Cardiologist & Cardiac Surgeon",
    shortDesc: "Heart bypass (CABG), angioplasty, valve repair, pacemakers, and paediatric heart surgery.",
    procedures: ["CABG Bypass Surgery", "Valve Replacement", "Angioplasty & Stents", "Paediatric Cardiology"],
    categoryGroup: "Surgical & Organ",
    iconName: "heart",
  },
  {
    id: "oncology",
    slug: "oncology",
    name: "Oncology (Cancer Care)",
    doctorType: "Medical, Surgical & Radiation Oncologist",
    shortDesc: "Multidisciplinary cancer surgery, targeted immunotherapy, CyberKnife, and radiation therapy.",
    procedures: ["Surgical Oncology", "Chemotherapy & Immunotherapy", "Radiation / Proton Therapy", "Second Opinion"],
    categoryGroup: "Surgical & Organ",
    iconName: "ribbon",
  },
  {
    id: "neurology",
    slug: "neurology",
    name: "Neurology & Neurosurgery",
    doctorType: "Neurologist & Neurosurgeon",
    shortDesc: "Brain tumor resection, deep brain stimulation (DBS), epilepsy, stroke, and complex spine surgery.",
    procedures: ["Brain Tumor Surgery", "Deep Brain Stimulation", "Microdiscectomy & Spine", "Epilepsy Care"],
    categoryGroup: "Surgical & Organ",
    iconName: "brain",
  },
  {
    id: "orthopaedics",
    slug: "orthopaedics",
    name: "Orthopaedics & Traumatology",
    doctorType: "Orthopaedic & Joint Surgeon",
    shortDesc: "Robotic knee & hip replacements, sports arthroscopy, scoliosis, and limb reconstruction.",
    procedures: ["Total Knee Replacement", "Total Hip Replacement", "Spine Deformity Surgery", "ACL Arthroscopy"],
    categoryGroup: "Surgical & Organ",
    iconName: "bone",
  },
  {
    id: "hepatology",
    slug: "hepatology",
    name: "Hepatology & Organ Transplant",
    doctorType: "Hepatologist & Transplant Surgeon",
    shortDesc: "Living-donor liver transplant, kidney transplant, heart-lung transplant, and cirrhosis management.",
    procedures: ["Liver Transplant", "Kidney Transplant", "Heart & Lung Transplant", "HPB Surgery"],
    categoryGroup: "Surgical & Organ",
    iconName: "activity",
  },
  {
    id: "nephrology",
    slug: "nephrology",
    name: "Nephrology",
    doctorType: "Nephrologist (Kidney Specialist)",
    shortDesc: "Chronic kidney disease (CKD), dialysis programs, glomerular disorders, and pre-transplant evaluation.",
    procedures: ["CKD Management", "Renal Biopsy", "ABO-Incompatible Transplant Prep", "Dialysis Care"],
    categoryGroup: "Internal & -logy",
    iconName: "droplets",
  },
  {
    id: "urology",
    slug: "urology",
    name: "Urology & Andrology",
    doctorType: "Urologist & Uro-Oncologist",
    shortDesc: "Robotic prostatectomy, laser kidney stone removal (RIRS), urethral stricture, and male urology.",
    procedures: ["Robotic Prostate Surgery", "Laser Kidney Stone (RIRS)", "Renal Transplant", "Reconstructive Urology"],
    categoryGroup: "Surgical & Organ",
    iconName: "shield",
  },
  {
    id: "gastroenterology",
    slug: "gastroenterology",
    name: "Gastroenterology",
    doctorType: "Gastroenterologist & GI Surgeon",
    shortDesc: "Advanced GI endoscopy, ERCP, colorectal surgery, inflammatory bowel disease, and pancreatic care.",
    procedures: ["Therapeutic Endoscopy", "Colorectal Surgery", "Pancreatic & Biliary Care", "Laparoscopic GI Surgery"],
    categoryGroup: "Internal & -logy",
    iconName: "stethoscope",
  },
  {
    id: "haematology",
    slug: "haematology",
    name: "Haematology & BMT",
    doctorType: "Haematologist & BMT Specialist",
    shortDesc: "Bone marrow transplantation, sickle cell anemia, thalassemia, leukemia, and lymphoma care.",
    procedures: ["Bone Marrow Transplant (BMT)", "Sickle Cell Treatment", "Leukemia & Lymphoma", "CAR-T Therapy"],
    categoryGroup: "Internal & -logy",
    iconName: "microscope",
  },
  {
    id: "pulmonology",
    slug: "pulmonology",
    name: "Pulmonology & Thoracic",
    doctorType: "Pulmonologist & Thoracic Surgeon",
    shortDesc: "Interstitial lung disease, severe asthma, bronchoscopy, sleep apnea, and minimally invasive VATS.",
    procedures: ["Bronchoscopy & EBUS", "VATS Thoracic Surgery", "COPD & ILD Care", "Lung Transplant Eval"],
    categoryGroup: "Internal & -logy",
    iconName: "wind",
  },
  {
    id: "endocrinology",
    slug: "endocrinology",
    name: "Endocrinology & Diabetology",
    doctorType: "Endocrinologist & Diabetologist",
    shortDesc: "Complex thyroid surgery, pituitary tumors, adrenal disorders, and advanced diabetes management.",
    procedures: ["Thyroidectomy", "Pituitary Disorder Care", "Diabetes Complication Care", "Hormonal Evaluation"],
    categoryGroup: "Internal & -logy",
    iconName: "thermometer",
  },
  {
    id: "rheumatology",
    slug: "rheumatology",
    name: "Rheumatology & Immunology",
    doctorType: "Rheumatologist",
    shortDesc: "Rheumatoid arthritis, lupus (SLE), ankylosing spondylitis, and biologic therapy protocols.",
    procedures: ["Autoimmune Diagnostics", "Biologic Infusions", "Joint Preservation", "Vasculitis Care"],
    categoryGroup: "Internal & -logy",
    iconName: "sparkles",
  },
  {
    id: "ophthalmology",
    slug: "ophthalmology",
    name: "Ophthalmology (Eye Care)",
    doctorType: "Ophthalmologist & Eye Surgeon",
    shortDesc: "Corneal transplant, vitreoretinal surgery, cataract phacoemulsification, glaucoma, and LASIK.",
    procedures: ["Corneal Transplant", "Vitreoretinal Surgery", "Cataract & IOL", "Glaucoma & LASIK"],
    categoryGroup: "Women, Child & Reconstructive",
    iconName: "eye",
  },
  {
    id: "otolaryngology",
    slug: "otolaryngology",
    name: "Otolaryngology (ENT)",
    doctorType: "Otolaryngologist (ENT Surgeon)",
    shortDesc: "Cochlear implants, endoscopic sinus surgery (FESS), skull base tumors, and voice restoration.",
    procedures: ["Cochlear Implant", "Endoscopic Sinus Surgery", "Head & Neck Surgery", "Thyroid & Parotid"],
    categoryGroup: "Women, Child & Reconstructive",
    iconName: "ear",
  },
  {
    id: "gynaecology",
    slug: "gynaecology",
    name: "Gynaecology & Obstetrics",
    doctorType: "Gynaecologist & Obstetrician",
    shortDesc: "Robotic fibroid removal, endometriosis surgery, gynaecologic oncology, and high-risk obstetrics.",
    procedures: ["Laparoscopic Myomectomy", "Hysterectomy", "Endometriosis Surgery", "Gynaec Oncology"],
    categoryGroup: "Women, Child & Reconstructive",
    iconName: "heart",
  },
  {
    id: "fertility",
    slug: "fertility",
    name: "Reproductive Medicine & IVF",
    doctorType: "Fertility & IVF Specialist",
    shortDesc: "IVF, ICSI, pre-implantation genetic testing (PGT), egg freezing, and male infertility solutions.",
    procedures: ["IVF & ICSI Cycles", "PGT Genetic Screening", "Laparoscopic Fertility", "Egg & Embryo Freezing"],
    categoryGroup: "Women, Child & Reconstructive",
    iconName: "baby",
  },
  {
    id: "dermatology",
    slug: "dermatology",
    name: "Dermatology & Venereology",
    doctorType: "Dermatologist",
    shortDesc: "Vitiligo melanocyte surgery, severe psoriasis, laser scar revision, and clinical skin oncology.",
    procedures: ["Vitiligo Surgery", "Psoriasis Biologics", "Laser Dermatology", "Skin Cancer Excision"],
    categoryGroup: "Internal & -logy",
    iconName: "sparkles",
  },
  {
    id: "paediatrics",
    slug: "paediatrics",
    name: "Paediatrics & Neonatology",
    doctorType: "Paediatrician & Paediatric Surgeon",
    shortDesc: "Congenital heart repair, paediatric neurosurgery, paediatric oncology, and neonatal intensive care.",
    procedures: ["Paediatric Heart Surgery", "Paediatric Oncology", "Paediatric Liver Transplant", "NICU Care"],
    categoryGroup: "Women, Child & Reconstructive",
    iconName: "baby",
  },
  {
    id: "bariatrics",
    slug: "bariatrics",
    name: "Bariatrics & Metabolic Surgery",
    doctorType: "Bariatric & Laparoscopic Surgeon",
    shortDesc: "Sleeve gastrectomy, Roux-en-Y gastric bypass, mini gastric bypass, and metabolic diabetes reversal.",
    procedures: ["Sleeve Gastrectomy", "Gastric Bypass", "Revisional Bariatrics", "Metabolic Surgery"],
    categoryGroup: "Surgical & Organ",
    iconName: "activity",
  },
  {
    id: "plastic-surgery",
    slug: "plastic-surgery",
    name: "Plastic & Reconstructive Surgery",
    doctorType: "Plastic & Reconstructive Surgeon",
    shortDesc: "Post-trauma microsurgery, burn contracture release, cleft lip/palate, and aesthetic surgery.",
    procedures: ["Reconstructive Microsurgery", "Rhinoplasty", "Burn Reconstruction", "Breast Reconstruction"],
    categoryGroup: "Women, Child & Reconstructive",
    iconName: "sparkles",
  },
  {
    id: "dental",
    slug: "dental",
    name: "Dentistry & Maxillofacial",
    doctorType: "Dental & Maxillofacial Surgeon",
    shortDesc: "Full-mouth All-on-4/6 dental implants, zygomatic implants, jaw reconstruction, and smile design.",
    procedures: ["All-on-4 / All-on-6 Implants", "Maxillofacial Trauma", "Zirconia Crowns", "Jaw Correction"],
    categoryGroup: "Women, Child & Reconstructive",
    iconName: "smile",
  },
  {
    id: "psychiatry",
    slug: "psychiatry",
    name: "Psychiatry & Behavioural Health",
    doctorType: "Psychiatrist & Neuro-Psychiatrist",
    shortDesc: "Neuro-psychiatric rehabilitation, neuromodulation (rTMS), and holistic behavioural care.",
    procedures: ["rTMS Therapy", "Neuro-Psychiatric Eval", "Addiction Rehabilitation", "Sleep Medicine"],
    categoryGroup: "Internal & -logy",
    iconName: "brain",
  },
];

/**
 * Complete suite of international medical tourism services modeled after Global Health Trip.
 */
export const PATIENT_SERVICES: PatientServiceItem[] = [
  {
    id: "second-opinion",
    slug: "free-medical-opinion",
    title: "Free Medical Opinion & Doctor Matching",
    shortDesc: "Receive clinical treatment plans from senior Indian specialists within 24–48 hours.",
    details:
      "Share your diagnostic scans, biopsy reports, or discharge summaries securely. We coordinate with board-certified department heads across top JCI & NABH accredited hospitals to return structured treatment plans and doctor recommendations at zero cost.",
    highlights: [
      "Compare opinions from 2–3 accredited hospital networks",
      "Direct review by senior surgeons & -logy department heads",
      "Zero facilitator fees or hidden agency markup",
    ],
    iconName: "stethoscope",
  },
  {
    id: "video-consultation",
    slug: "online-consultation",
    title: "Online Video Consultation (Telemedicine)",
    shortDesc: "Speak face-to-face with your shortlisted specialist before booking flights.",
    details:
      "Schedule a pre-travel video consultation with your treating doctor to discuss surgical options, expected hospital stay, recovery timeline, and clarify every question with your family present.",
    highlights: [
      "Direct video call with treating specialist",
      "Family members can join from anywhere in the world",
      "Clear pre-travel diagnostic checklist",
    ],
    iconName: "video",
  },
  {
    id: "cost-estimate",
    slug: "free-quote",
    title: "Transparent Treatment Estimate & Free Quote",
    shortDesc: "Itemized hospital cost estimates tailored to your exact clinical protocol.",
    details:
      "Avoid financial surprises. We provide direct hospital-issued estimates covering surgical fees, ICU/ward days, diagnostics, and implants so you can plan your medical budget with confidence.",
    highlights: [
      "Direct hospital billing — pay the hospital directly",
      "Clear breakdown of ward, ICU, and procedure inclusions",
      "Options across Economy, Executive, and Suite room tiers",
    ],
    iconName: "file-text",
  },
  {
    id: "visa",
    slug: "medical-visa",
    title: "Medical Visa & FRRO Assistance",
    shortDesc: "Fast-track hospital Visa Invitation Letters (VIL) for patients and attendants.",
    details:
      "We coordinate official Visa Invitation Letters directly from your chosen Indian hospital for Medical Visas (M-Visa) and Medical Attendant Visas (MX-Visa), plus FRRO registration and visa extensions if recovery requires additional stay.",
    highlights: [
      "Official hospital Visa Invitation Letter within 24 hours",
      "Dedicated support for African, Middle Eastern & global embassies",
      "In-country FRRO registration and medical visa extensions",
    ],
    iconName: "passport",
  },
  {
    id: "airport",
    slug: "airport-transfers",
    title: "24/7 Airport Pick-up, Drop & Ambulance",
    shortDesc: "Complimentary airport reception and seamless transfers to your hotel or hospital.",
    details:
      "Our ground coordination team meets you right outside arrivals with a welcome placard. For critical or wheelchair-bound patients, we arrange air-conditioned ICU ambulances or wheelchair-accessible vehicles directly from the tarmac.",
    highlights: [
      "Complimentary 24/7 airport reception & hospital transfers",
      "Wheelchair & ICU ambulance availability on request",
      "Local Indian SIM card & currency exchange guidance on arrival",
    ],
    iconName: "plane",
  },
  {
    id: "accommodation",
    slug: "accommodation",
    title: "Accommodation & Family Stay",
    shortDesc: "Clean, comfortable guest houses, serviced apartments, and hotels near the hospital.",
    details:
      "Recovery requires rest and convenience. We arrange verified guest houses with kitchen facilities (ideal for African & international dietary preferences) as well as 3-star to 5-star partner hotels walking distance from your hospital.",
    highlights: [
      "Serviced apartments with self-catering kitchens",
      "Budget guest houses to 5-star partner hotels",
      "Proximity to hospital for effortless outpatient visits",
    ],
    iconName: "hotel",
  },
  {
    id: "interpreter",
    slug: "language-interpreter",
    title: "Dedicated Language Interpreters",
    shortDesc: "Medical translation in French, Arabic, Swahili, Portuguese, Russian & more.",
    details:
      "Never miss a single medical detail due to language barriers. Complimentary hospital interpreters accompany you during doctor consultations, consent briefings, and discharge explanations.",
    highlights: [
      "French, Arabic, Swahili, Somali, Portuguese & Russian",
      "In-person medical interpretation during consultations",
      "Translated discharge summaries upon request",
    ],
    iconName: "languages",
  },
  {
    id: "case-manager",
    slug: "case-manager",
    title: "Dedicated International Case Manager",
    shortDesc: "One personal coordinator guiding admission, diagnostics, and daily hospital rounds.",
    details:
      "From priority registration at the International Patient Lounge to coordinating lab tests, pharmacy pickups, and billing clearances, your dedicated coordinator handles logistics so you focus strictly on healing.",
    highlights: [
      "Priority outpatient appointments & zero waiting lines",
      "Single WhatsApp point of contact 24/7",
      "Assistance with forex, local transport & daily needs",
    ],
    iconName: "heart-handshake",
  },
  {
    id: "follow-up",
    slug: "post-treatment-followup",
    title: "Post-Treatment Follow-up Care",
    shortDesc: "Continued specialist review and recovery tracking after you return home.",
    details:
      "Our care does not end at airport drop-off. We schedule online follow-up reviews with your Indian specialist, help share follow-up blood work or scans from your home country, and ensure smooth long-term recovery.",
    highlights: [
      "Post-discharge telemedicine check-ins with your surgeon",
      "Coordination of follow-up lab report reviews",
      "Long-term medication & physiotherapy guidance",
    ],
    iconName: "shield-check",
  },
];

export const PATIENT_STORIES: PatientStoryItem[] = [
  {
    id: "story-1",
    patientName: "Mr. Chinedu O.",
    country: "Lagos, Nigeria",
    treatment: "Bilateral Total Knee Replacement",
    specialty: "Orthopaedics & Traumatology",
    hospital: "Accredited Partner Hospital, Gurugram",
    quote:
      "From the medical visa invitation letter to airport pickup and my robotic knee surgery, the MedJourney team stood beside my family every single day. I walked without pain within a week.",
  },
  {
    id: "story-2",
    patientName: "Mrs. Amina K.",
    country: "Nairobi, Kenya",
    treatment: "Living-Donor Kidney Transplant",
    specialty: "Nephrology & Organ Transplant",
    hospital: "Multi-Super Specialty Network, New Delhi",
    quote:
      "Having a clear pre-travel video consultation with the nephrologist and transparent hospital estimates gave us complete peace of mind. Our coordinator arranged a nearby apartment with a kitchen for our 6-week stay.",
  },
  {
    id: "story-3",
    patientName: "Mr. Samuel M.",
    country: "Accra, Ghana",
    treatment: "Coronary Artery Bypass (CABG)",
    specialty: "Cardiology & Cardiac Surgery",
    hospital: "Tertiary Heart Institute, Chennai",
    quote:
      "My reports were reviewed by two senior cardiac surgeons within 24 hours. Even after returning to Accra, MedJourney arranged my 3-month online follow-up seamlessly.",
  },
];
