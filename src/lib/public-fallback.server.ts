import { notFound } from "@tanstack/react-router";

const PAGE_SIZE = 9;

// Sample catalog shown only when Supabase is unconfigured or unreachable so public routes stay browsable.
const SPECIALTIES = [
  {
    id: "11111111-0000-0000-0000-000000000001",
    name: "Cardiology",
    slug: "cardiology",
    description: "Heart and vascular care, from diagnostics to surgical procedures.",
    icon: "heart",
  },
  {
    id: "11111111-0000-0000-0000-000000000002",
    name: "Orthopedics",
    slug: "orthopedics",
    description: "Joint, bone and spine treatments including replacements.",
    icon: "bone",
  },
  {
    id: "11111111-0000-0000-0000-000000000003",
    name: "Oncology",
    slug: "oncology",
    description: "Cancer evaluation, second opinions and treatment planning.",
    icon: "ribbon",
  },
  {
    id: "11111111-0000-0000-0000-000000000004",
    name: "Fertility",
    slug: "fertility",
    description: "Assisted reproduction consultations and procedures.",
    icon: "baby",
  },
  {
    id: "11111111-0000-0000-0000-000000000005",
    name: "Ophthalmology",
    slug: "ophthalmology",
    description: "Vision correction and eye surgery.",
    icon: "eye",
  },
  {
    id: "11111111-0000-0000-0000-000000000006",
    name: "Dental Care",
    slug: "dental-care",
    description: "Implants, restorations and cosmetic dentistry.",
    icon: "smile",
  },
];

const BLOG_CATEGORIES = [
  { id: "22222222-0000-0000-0000-000000000001", name: "Patient Guides", slug: "patient-guides" },
  {
    id: "22222222-0000-0000-0000-000000000002",
    name: "Treatment Explainers",
    slug: "treatment-explainers",
  },
];

const HOSPITALS = [
  {
    id: "33333333-0000-0000-0000-000000000001",
    name: "[DEMO] Harbourview Medical Centre",
    slug: "demo-harbourview-medical-centre",
    cover_url: "/images/hospital-1.jpg",
    logo_url: null,
    gallery: ["/images/hospital-1.jpg", "/images/hospital-2.jpg"],
    overview:
      "Sample listing used to demonstrate the hospital profile layout. Harbourview is a fictional multi-specialty centre with dedicated cardiac and orthopaedic units.",
    country: "Sampleland",
    city: "Port City",
    address: "1 Example Avenue, Port City",
    facilities: [
      "24/7 emergency",
      "Cardiac catheterisation lab",
      "Physiotherapy unit",
      "Private rooms",
    ],
    accreditations: [{ name: "International accreditation (example)", status: "unverified" }],
    international_services: [
      "Airport pickup coordination",
      "Interpreter services",
      "Visa invitation letters",
      "Accommodation guidance",
    ],
    phone: "+00 111 111 1111",
    email: "demo@example.com",
    website: "https://example.com",
    specialtySlugs: ["cardiology", "orthopedics"],
    treatmentSlugs: ["coronary-artery-bypass-grafting", "total-knee-replacement"],
  },
  {
    id: "33333333-0000-0000-0000-000000000002",
    name: "[DEMO] Lakeside University Hospital",
    slug: "demo-lakeside-university-hospital",
    cover_url: "/images/hospital-2.jpg",
    logo_url: null,
    gallery: ["/images/hospital-2.jpg", "/images/hospital-3.jpg"],
    overview:
      "Sample listing. A fictional teaching hospital profile showing how oncology and fertility departments can be presented.",
    country: "Exampleton",
    city: "Lake District",
    address: "22 Sample Road, Lake District",
    facilities: ["Oncology day unit", "IVF laboratory", "Diagnostic imaging (MRI/CT)"],
    accreditations: [{ name: "National accreditation (example)", status: "pending" }],
    international_services: [
      "International patient desk",
      "Interpreter services",
      "Medical record translation",
    ],
    phone: "+00 222 222 2222",
    email: "demo@example.com",
    website: "https://example.com",
    specialtySlugs: ["oncology", "fertility"],
    treatmentSlugs: ["oncology-second-opinion", "ivf-treatment"],
  },
  {
    id: "33333333-0000-0000-0000-000000000003",
    name: "[DEMO] Northgate Eye & Dental Clinic",
    slug: "demo-northgate-eye-dental-clinic",
    cover_url: "/images/hospital-3.jpg",
    logo_url: null,
    gallery: ["/images/hospital-3.jpg"],
    overview:
      "Sample listing. A fictional specialist clinic profile for ophthalmology and dental care.",
    country: "Sampleland",
    city: "Northgate",
    address: "5 Placeholder Street, Northgate",
    facilities: ["Laser vision suite", "Digital dental lab"],
    accreditations: [{ name: "Quality certification (example)", status: "unverified" }],
    international_services: ["Appointment coordination", "Interpreter services"],
    phone: "+00 333 333 3333",
    email: "demo@example.com",
    website: "https://example.com",
    specialtySlugs: ["ophthalmology", "dental-care"],
    treatmentSlugs: ["lasik-eye-surgery", "dental-implants"],
  },
];

const TREATMENTS = [
  {
    id: "44444444-0000-0000-0000-000000000001",
    name: "Coronary Artery Bypass Grafting (CABG)",
    slug: "coronary-artery-bypass-grafting",
    category_id: "11111111-0000-0000-0000-000000000001",
    category: { name: "Cardiology", slug: "cardiology" },
    summary: "Surgery that improves blood flow to the heart by bypassing narrowed arteries.",
    overview:
      "CABG is a surgical procedure that uses a blood vessel from another part of the body to bypass blocked coronary arteries. Suitability depends on a full cardiac assessment by a qualified cardiologist and cardiac surgeon.",
    procedures: [
      "Pre-operative cardiac assessment",
      "On-pump or off-pump bypass",
      "Post-operative cardiac rehabilitation",
    ],
    faqs: [
      {
        q: "How long is a typical hospital stay?",
        a: "Stays vary by patient and hospital; your treating team will advise after assessment.",
      },
      {
        q: "Can I travel home soon after?",
        a: "Fitness to fly is decided by your surgeon. Coordinators can help plan follow-up.",
      },
    ],
    show_price: false,
    price_from: null,
    price_currency: "USD",
    price_note: null,
    disclaimer:
      "This page is general information only and not medical advice. Treatment decisions must be made with qualified medical professionals.",
    seo_title: "CABG Surgery Abroad – Overview & Planning",
    seo_description:
      "Learn what coronary artery bypass grafting involves and how to plan an assessment with partner hospitals.",
  },
  {
    id: "44444444-0000-0000-0000-000000000002",
    name: "Total Knee Replacement",
    slug: "total-knee-replacement",
    category_id: "11111111-0000-0000-0000-000000000002",
    category: { name: "Orthopedics", slug: "orthopedics" },
    summary: "Replacing a damaged knee joint with an artificial implant.",
    overview:
      "Total knee replacement may be considered for advanced arthritis or joint damage after conservative treatments. An orthopaedic surgeon will review imaging and your medical history.",
    procedures: [
      "Orthopaedic consultation and imaging review",
      "Knee arthroplasty",
      "Inpatient physiotherapy",
    ],
    faqs: [
      {
        q: "When can I walk after surgery?",
        a: "Many patients begin assisted walking early, but recovery plans are individual.",
      },
    ],
    show_price: false,
    price_from: null,
    price_currency: "USD",
    price_note: null,
    disclaimer: "This page is general information only and not medical advice.",
    seo_title: null,
    seo_description: null,
  },
  {
    id: "44444444-0000-0000-0000-000000000003",
    name: "Oncology Second Opinion",
    slug: "oncology-second-opinion",
    category_id: "11111111-0000-0000-0000-000000000003",
    category: { name: "Oncology", slug: "oncology" },
    summary: "An independent specialist review of a cancer diagnosis and treatment plan.",
    overview:
      "A second opinion involves a specialist reviewing existing reports, imaging and pathology. It can help you understand options. Reports are only requested after you speak with a coordinator.",
    procedures: [
      "Report review",
      "Multidisciplinary tumour board review (where offered)",
      "Written summary of options",
    ],
    faqs: [],
    show_price: false,
    price_from: null,
    price_currency: "USD",
    price_note: null,
    disclaimer: "This page is general information only and not medical advice.",
    seo_title: null,
    seo_description: null,
  },
  {
    id: "44444444-0000-0000-0000-000000000004",
    name: "IVF Treatment",
    slug: "ivf-treatment",
    category_id: "11111111-0000-0000-0000-000000000004",
    category: { name: "Fertility", slug: "fertility" },
    summary: "In vitro fertilisation consultations and treatment cycles.",
    overview:
      "IVF involves ovarian stimulation, egg retrieval, fertilisation in a laboratory and embryo transfer. Outcomes vary significantly between individuals.",
    procedures: [
      "Fertility assessment",
      "Ovarian stimulation",
      "Egg retrieval and embryo transfer",
    ],
    faqs: [],
    show_price: false,
    price_from: null,
    price_currency: "USD",
    price_note: null,
    disclaimer: "This page is general information only and not medical advice.",
    seo_title: null,
    seo_description: null,
  },
  {
    id: "44444444-0000-0000-0000-000000000005",
    name: "LASIK Eye Surgery",
    slug: "lasik-eye-surgery",
    category_id: "11111111-0000-0000-0000-000000000005",
    category: { name: "Ophthalmology", slug: "ophthalmology" },
    summary: "Laser vision correction for certain refractive errors.",
    overview:
      "LASIK reshapes the cornea to correct refractive errors. Candidacy depends on a detailed eye examination.",
    procedures: ["Corneal topography", "LASIK procedure", "Post-operative check-ups"],
    faqs: [],
    show_price: false,
    price_from: null,
    price_currency: "USD",
    price_note: null,
    disclaimer: "This page is general information only and not medical advice.",
    seo_title: null,
    seo_description: null,
  },
  {
    id: "44444444-0000-0000-0000-000000000006",
    name: "Dental Implants",
    slug: "dental-implants",
    category_id: "11111111-0000-0000-0000-000000000006",
    category: { name: "Dental Care", slug: "dental-care" },
    summary: "Replacing missing teeth with titanium implant posts and crowns.",
    overview:
      "Dental implants are typically placed in stages over several months. A dentist will assess bone density and oral health.",
    procedures: ["CBCT scan", "Implant placement", "Crown fitting"],
    faqs: [],
    show_price: false,
    price_from: null,
    price_currency: "USD",
    price_note: null,
    disclaimer: "This page is general information only and not medical advice.",
    seo_title: null,
    seo_description: null,
  },
];

const DOCTORS = [
  {
    id: "55555555-0000-0000-0000-000000000001",
    name: "[DEMO] Dr. Alex Morgan",
    slug: "demo-dr-alex-morgan",
    photo_url: null,
    title: "Consultant Cardiac Surgeon",
    qualifications: ["MBBS (example)", "MS General Surgery (example)"],
    experience_years: 15,
    languages: ["English", "Arabic"],
    profile:
      "Fictional sample profile used to demonstrate the doctor page layout. Not a real practitioner.",
    consultation_details: "Video consultation can be arranged through our coordinators.",
    verification_status: "unverified" as const,
    seo_title: null,
    seo_description: null,
    specialtySlugs: ["cardiology"],
    hospitalSlugs: ["demo-harbourview-medical-centre"],
    treatmentSlugs: ["coronary-artery-bypass-grafting"],
  },
  {
    id: "55555555-0000-0000-0000-000000000002",
    name: "[DEMO] Dr. Priya Raman",
    slug: "demo-dr-priya-raman",
    photo_url: null,
    title: "Orthopaedic Surgeon",
    qualifications: ["MBBS (example)", "MS Orthopaedics (example)"],
    experience_years: 12,
    languages: ["English", "Hindi"],
    profile: "Fictional sample profile. Not a real practitioner.",
    consultation_details: "In-person and video consultations by arrangement.",
    verification_status: "unverified" as const,
    seo_title: null,
    seo_description: null,
    specialtySlugs: ["orthopedics"],
    hospitalSlugs: ["demo-harbourview-medical-centre"],
    treatmentSlugs: ["total-knee-replacement"],
  },
  {
    id: "55555555-0000-0000-0000-000000000003",
    name: "[DEMO] Dr. Samuel Okafor",
    slug: "demo-dr-samuel-okafor",
    photo_url: null,
    title: "Medical Oncologist",
    qualifications: ["MD (example)"],
    experience_years: 18,
    languages: ["English", "French"],
    profile: "Fictional sample profile. Not a real practitioner.",
    consultation_details: "Report reviews available on request.",
    verification_status: "pending" as const,
    seo_title: null,
    seo_description: null,
    specialtySlugs: ["oncology"],
    hospitalSlugs: ["demo-lakeside-university-hospital"],
    treatmentSlugs: ["oncology-second-opinion"],
  },
  {
    id: "55555555-0000-0000-0000-000000000004",
    name: "[DEMO] Dr. Lena Fischer",
    slug: "demo-dr-lena-fischer",
    photo_url: null,
    title: "Ophthalmologist",
    qualifications: ["MD (example)", "FRCS Ophth (example)"],
    experience_years: 10,
    languages: ["English", "German"],
    profile: "Fictional sample profile. Not a real practitioner.",
    consultation_details: "Consultations by arrangement.",
    verification_status: "unverified" as const,
    seo_title: null,
    seo_description: null,
    specialtySlugs: ["ophthalmology"],
    hospitalSlugs: ["demo-northgate-eye-dental-clinic"],
    treatmentSlugs: ["lasik-eye-surgery"],
  },
];

const POSTS = [
  {
    id: "66666666-0000-0000-0000-000000000001",
    title: "How to Prepare for Medical Treatment Abroad",
    slug: "how-to-prepare-for-medical-treatment-abroad",
    excerpt:
      "A practical checklist for planning treatment in another country — documents, questions to ask, and travel logistics.",
    content:
      "Planning treatment abroad involves more than choosing a hospital. This sample article outlines the main steps.\n\n## Gather the right information\n\nStart with a clear summary of your diagnosis from your local doctor. You do not need to send full records with an initial enquiry — a coordinator will tell you what is needed.\n\n## Questions to ask a hospital\n\n- Which specialist will treat me?\n- What does the estimate include and exclude?\n- What follow-up care is available after I return home?\n\n## Travel and recovery\n\nAsk your treating team about fitness to fly and expected recovery time before booking travel.\n\n## Next steps\n\nIf you are exploring [Total Knee Replacement](/treatments/total-knee-replacement) or other procedures, you can request an estimate and a coordinator will respond.",
    featured_image: "/images/blog-1.jpg",
    featured_image_alt: "Traveller with passport and medical folder at an airport window",
    category_id: "22222222-0000-0000-0000-000000000001",
    category: { name: "Patient Guides", slug: "patient-guides" },
    tags: ["planning", "travel"],
    author_name: "MedJourney Editorial (sample)",
    published_at: "2026-10-15T00:00:00.000Z",
    updated_at: "2026-10-15T00:00:00.000Z",
    seo_title: null,
    seo_description: null,
    treatmentSlugs: ["total-knee-replacement"],
    hospitalSlugs: [] as string[],
  },
  {
    id: "66666666-0000-0000-0000-000000000002",
    title: "Understanding Second Opinions in Cancer Care",
    slug: "understanding-second-opinions-in-cancer-care",
    excerpt:
      "What a second opinion is, when patients seek one, and what to expect from the process.",
    content:
      "A second opinion is an independent review of a diagnosis or treatment plan. This is a sample article.\n\n## Why patients seek one\n\nPatients may want reassurance, more information about options, or access to specialised expertise.\n\n## What is reviewed\n\nTypically pathology reports, imaging and the proposed plan. Only share records after speaking with a coordinator through a secure channel.\n\n## Important note\n\nA second opinion does not replace your treating team; it adds perspective.",
    featured_image: "/images/blog-2.jpg",
    featured_image_alt: "Doctor reviewing medical scans on a screen",
    category_id: "22222222-0000-0000-0000-000000000002",
    category: { name: "Treatment Explainers", slug: "treatment-explainers" },
    tags: ["oncology"],
    author_name: "MedJourney Editorial (sample)",
    published_at: "2026-10-17T00:00:00.000Z",
    updated_at: "2026-10-17T00:00:00.000Z",
    seo_title: null,
    seo_description: null,
    treatmentSlugs: ["oncology-second-opinion"],
    hospitalSlugs: ["demo-lakeside-university-hospital"],
  },
];

function paginate<T>(items: T[], page: number) {
  const start = (page - 1) * PAGE_SIZE;
  return items.slice(start, start + PAGE_SIZE);
}

export function fallbackHome() {
  return {
    specialties: SPECIALTIES,
    hospitals: HOSPITALS.slice(0, 3),
    doctors: DOCTORS.slice(0, 4),
    posts: POSTS.slice(0, 3),
    treatments: TREATMENTS.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
  };
}

export function fallbackTreatmentOptions() {
  return TREATMENTS.map((t) => ({ id: t.id, name: t.name, slug: t.slug }));
}

export function fallbackTreatmentsPage(q?: string) {
  const query = q?.trim().toLowerCase();
  const treatments = query
    ? TREATMENTS.filter((t) => t.name.toLowerCase().includes(query))
    : TREATMENTS;
  return {
    categories: SPECIALTIES.map(({ id, name, slug, description }) => ({
      id,
      name,
      slug,
      description,
    })),
    treatments,
  };
}

export function fallbackSpecialty(slug: string) {
  const category = SPECIALTIES.find((c) => c.slug === slug);
  if (!category) throw notFound();
  return {
    category,
    treatments: TREATMENTS.filter((t) => t.category_id === category.id),
    hospitals: HOSPITALS.filter((h) => h.specialtySlugs.includes(slug)),
    doctors: DOCTORS.filter((d) => d.specialtySlugs.includes(slug)),
  };
}

export function fallbackTreatment(slug: string) {
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) throw notFound();
  return {
    treatment,
    hospitals: HOSPITALS.filter((h) => h.treatmentSlugs.includes(slug)),
    doctors: DOCTORS.filter((d) => d.treatmentSlugs.includes(slug)),
  };
}

export function fallbackHospitals(data: {
  q?: string;
  country?: string;
  specialty?: string;
  page?: number;
}) {
  const page = data.page ?? 1;
  const query = data.q?.trim().toLowerCase();
  const filtered = HOSPITALS.filter((h) => {
    if (query && !h.name.toLowerCase().includes(query)) return false;
    if (data.country && h.country !== data.country) return false;
    if (data.specialty && !h.specialtySlugs.includes(data.specialty)) return false;
    return true;
  });
  return {
    items: paginate(filtered, page),
    total: filtered.length,
    page,
    pageSize: PAGE_SIZE,
    countries: Array.from(new Set(HOSPITALS.map((h) => h.country))).sort(),
    specialties: SPECIALTIES.map(({ name, slug }) => ({ name, slug })),
  };
}

export function fallbackHospital(slug: string) {
  const hospital = HOSPITALS.find((h) => h.slug === slug);
  if (!hospital) throw notFound();
  return {
    hospital,
    specialties: SPECIALTIES.filter((s) => hospital.specialtySlugs.includes(s.slug)).map(
      ({ name, slug: sSlug }) => ({ name, slug: sSlug }),
    ),
    treatments: TREATMENTS.filter((t) => hospital.treatmentSlugs.includes(t.slug)),
    doctors: DOCTORS.filter((d) => d.hospitalSlugs.includes(slug)),
  };
}

export function fallbackDoctors(data: { q?: string; specialty?: string; page?: number }) {
  const page = data.page ?? 1;
  const query = data.q?.trim().toLowerCase();
  const filtered = DOCTORS.filter((d) => {
    if (query && !d.name.toLowerCase().includes(query)) return false;
    if (data.specialty && !d.specialtySlugs.includes(data.specialty)) return false;
    return true;
  });
  return {
    items: paginate(filtered, page),
    total: filtered.length,
    page,
    pageSize: PAGE_SIZE,
    specialties: SPECIALTIES.map(({ name, slug }) => ({ name, slug })),
  };
}

export function fallbackDoctor(slug: string) {
  const doctor = DOCTORS.find((d) => d.slug === slug);
  if (!doctor) throw notFound();
  return {
    doctor,
    specialties: SPECIALTIES.filter((s) => doctor.specialtySlugs.includes(s.slug)).map(
      ({ name, slug: sSlug }) => ({ name, slug: sSlug }),
    ),
    hospitals: HOSPITALS.filter((h) => doctor.hospitalSlugs.includes(h.slug)),
    treatments: TREATMENTS.filter((t) => doctor.treatmentSlugs.includes(t.slug)).map(
      ({ name, slug: tSlug }) => ({ name, slug: tSlug }),
    ),
  };
}

export function fallbackPosts(data: { page?: number; category?: string }) {
  const page = data.page ?? 1;
  const cat = data.category ? BLOG_CATEGORIES.find((c) => c.slug === data.category) : undefined;
  const filtered = data.category
    ? cat
      ? POSTS.filter((p) => p.category_id === cat.id)
      : []
    : POSTS;
  return {
    items: paginate(filtered, page),
    total: filtered.length,
    page,
    pageSize: PAGE_SIZE,
    categories: BLOG_CATEGORIES,
  };
}

export function fallbackPost(slug: string) {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw notFound();
  return {
    post,
    treatments: TREATMENTS.filter((t) => post.treatmentSlugs.includes(t.slug)),
    hospitals: HOSPITALS.filter((h) => post.hospitalSlugs.includes(h.slug)),
  };
}

export function fallbackSitemapDynamicUrls(): { loc: string; lastmod?: string }[] {
  return [
    ...SPECIALTIES.map((r) => ({ loc: `/treatments/category/${r.slug}` })),
    ...TREATMENTS.map((r) => ({ loc: `/treatments/${r.slug}` })),
    ...HOSPITALS.map((r) => ({ loc: `/hospitals/${r.slug}` })),
    ...DOCTORS.map((r) => ({ loc: `/doctors/${r.slug}` })),
    ...POSTS.map((r) => ({ loc: `/blog/${r.slug}`, lastmod: r.updated_at })),
  ];
}
