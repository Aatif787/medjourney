import { TREATMENT_DEPARTMENTS } from "./treatments-directory";

export interface AnatomyHotspot {
  id: string;
  code: string;
  title: string;
  status: string;
  tone: "sky" | "emerald" | "alert";
  desc: string;
  left: string;
  top: string;
  align: "left" | "right" | "center";
}

export interface ProcedureDetail {
  slug: string;
  title: string;
  shortTitle: string;
  departmentId: string;
  departmentTitle: string;
  eyebrow: string;
  summary: string;
  diagramImage: string;
  diagramTitle: string;
  stageLabels: [string, string, string];
  hotspots: AnatomyHotspot[];
  stats: {
    duration: string;
    stay: string;
    outcome: string;
    travel: string;
  };
  indicationsIntro: string;
  indications: { t: string; d: string }[];
  techniquesTitle: string;
  techniques: { tag: string; title: string; desc: string }[];
  safetyText: string;
  recoverySteps: { label: string; text: string }[];
  faqs: { q: string; a: string }[];
}

/**
 * Generates a clean, stable URL slug for any procedure in TREATMENT_DEPARTMENTS.
 */
export function slugifyProcedure(name: string): string {
  return name
    .replace(/\s+in India$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ============================================================================
// 7 Organ-Specific 3D Sci-Fi Glass HUD Visual Profiles
// ============================================================================

const VISUAL_PROFILES: Record<
  string,
  {
    image: string;
    title: string;
    stageLabels: [string, string, string];
    hotspots: AnatomyHotspot[];
  }
> = {
  heart: {
    image: "/images/cabg-before-after-3d.jpg",
    title: "3D Cardiac Bypass & Revascularization Map",
    stageLabels: ["Before · Blocked Arteries", "Coronary Plaque Cutaway", "After · Bypass Grafts"],
    hotspots: [
      {
        id: "aorta",
        code: "SYS-01 // AORTA",
        title: "Ascending Aorta",
        status: "O2 TRUNK: ACTIVE",
        tone: "sky",
        desc: "Main artery carrying fresh oxygen-rich blood out of the heart to the body.",
        left: "19%",
        top: "24%",
        align: "right",
      },
      {
        id: "rca",
        code: "ALERT-02 // RCA",
        title: "Right Coronary Artery",
        status: "FLOW: RESTRICTED ↓",
        tone: "alert",
        desc: "Supplies blood to the lower and right sides of the heart muscle.",
        left: "15.5%",
        top: "53%",
        align: "right",
      },
      {
        id: "lad",
        code: "ALERT-03 // LAD",
        title: "Left Anterior Artery",
        status: "FLOW: CRITICAL ↓",
        tone: "alert",
        desc: "Main front heart vessel — keeping it open prevents major heart attacks.",
        left: "26%",
        top: "60%",
        align: "right",
      },
      {
        id: "plaque",
        code: "SCAN-04 // LUMEN",
        title: "Plaque Narrowing",
        status: "NARROWING: >70%",
        tone: "sky",
        desc: "Fatty deposits tighten the artery wall and slow blood flow to the heart.",
        left: "50%",
        top: "49%",
        align: "center",
      },
      {
        id: "svg",
        code: "GRAFT-05 // BYPASS",
        title: "Vein Bypass Path",
        status: "FLOW: RESTORED ✓",
        tone: "emerald",
        desc: "A healthy vessel creates a smooth new path around the blocked section.",
        left: "73.5%",
        top: "43%",
        align: "left",
      },
      {
        id: "lima",
        code: "GRAFT-06 // LIMA",
        title: "Chest Artery Graft",
        status: "LONG-TERM: 95%+ ✓",
        tone: "emerald",
        desc: "Chest wall artery reroutes strong, lasting blood flow past the blockage.",
        left: "88.5%",
        top: "39%",
        align: "left",
      },
    ],
  },
  cardiacValve: {
    image: "/images/cardiac-valve-clean-3d.jpg",
    title: "3D Heart Valve & Prosthesis Replacement Map",
    stageLabels: ["Native Valves", "Implanted Chamber View", "Prosthetic Valve Ring"],
    hotspots: [
      {
        id: "native-valve",
        code: "VALVE-01 // NATIVE",
        title: "Aortic & Mitral Leaflets",
        status: "ASSESSED ✓",
        tone: "sky",
        desc: "Natural heart valve leaflets control one-way blood pumping without backflow.",
        left: "21%",
        top: "49%",
        align: "right",
      },
      {
        id: "implanted-chamber",
        code: "VALVE-02 // POSITION",
        title: "Valve Seated in Root",
        status: "SEAL: SECURE ✓",
        tone: "emerald",
        desc: "Replacement valve fits snugly into the heart ring via open or catheter delivery.",
        left: "52%",
        top: "52%",
        align: "center",
      },
      {
        id: "prosthetic-ring",
        code: "VALVE-03 // PROSTHESIS",
        title: "Bioprosthetic / Mechanical Valve",
        status: "FLOW: FULL ✓",
        tone: "emerald",
        desc: "Precision bileaflet or tissue leaflets open smoothly with every heartbeat.",
        left: "79%",
        top: "48%",
        align: "left",
      },
    ],
  },
  cardiacPacemaker: {
    image: "/images/cardiac-pacemaker-clean-3d.jpg",
    title: "3D Pacemaker, CRT & ICD Placement Map",
    stageLabels: ["Pulse Generator", "Atrial Lead Tip", "Ventricular Lead Tip"],
    hotspots: [
      {
        id: "generator",
        code: "DEV-01 // GENERATOR",
        title: "Sub-Collarbone Pulse Generator",
        status: "BATTERY: 10+ YRS ✓",
        tone: "sky",
        desc: "Small titanium device placed beneath the collarbone monitors heart rhythm 24/7.",
        left: "37%",
        top: "52%",
        align: "right",
      },
      {
        id: "atrial-tip",
        code: "LEAD-02 // ATRIUM",
        title: "Right Atrial Lead Tip",
        status: "SENSING: ACTIVE ✓",
        tone: "emerald",
        desc: "Delivers gentle electrical signals to coordinate upper chamber contraction.",
        left: "72%",
        top: "29%",
        align: "left",
      },
      {
        id: "ventricle-tip",
        code: "LEAD-03 // VENTRICLE",
        title: "Ventricular Pacing Tip",
        status: "RHYTHM: SYNCED ✓",
        tone: "emerald",
        desc: "Keeps lower chambers pumping steadily and prevents slow beats or arrhythmias.",
        left: "72%",
        top: "71%",
        align: "left",
      },
    ],
  },
  cardiacStent: {
    image: "/images/cardiac-stent-clean-3d.jpg",
    title: "3D Angioplasty & Coronary Stent Map",
    stageLabels: ["Target Vessel", "Catheter Delivery", "Expanded Mesh Stent"],
    hotspots: [
      {
        id: "coronary-origin",
        code: "ART-01 // TARGET",
        title: "Blocked Coronary Segment",
        status: "LOCALIZED ✓",
        tone: "sky",
        desc: "Guides doctors straight to the narrowed section of the coronary artery.",
        left: "21%",
        top: "61%",
        align: "right",
      },
      {
        id: "stent-mesh",
        code: "STENT-02 // MESH",
        title: "Expanded Metal Mesh Stent",
        status: "LUMENS: OPEN ✓",
        tone: "emerald",
        desc: "Tiny drug-eluting mesh scaffold holds the artery open cleanly.",
        left: "65%",
        top: "46%",
        align: "center",
      },
      {
        id: "catheter-tip",
        code: "CATH-03 // WIRE",
        title: "Balloon Catheter & Guide Wire",
        status: "KEYHOLE ACCESS ✓",
        tone: "sky",
        desc: "Thin flexible tube threads from the wrist or groin without open chest surgery.",
        left: "74%",
        top: "62%",
        align: "left",
      },
    ],
  },
  cardiacAngiogram: {
    image: "/images/cardiac-angiogram-clean-3d.jpg",
    title: "3D Vascular Catheterization & Angiography Map",
    stageLabels: ["Catheter Access Path", "Diagnostic Dye Flow", "Target Vessel View"],
    hotspots: [
      {
        id: "access-vein",
        code: "VASC-01 // PATHWAY",
        title: "Femoral / Radial Catheter Path",
        status: "MINIMAL ACCESS ✓",
        tone: "sky",
        desc: "Fine catheter enters smoothly through a small puncture in the groin or wrist.",
        left: "50%",
        top: "65%",
        align: "center",
      },
      {
        id: "heart-chamber-cath",
        code: "CATH-02 // CHAMBER",
        title: "Heart & Aortic Arch Imaging",
        status: "LIVE X-RAY ✓",
        tone: "emerald",
        desc: "Real-time contrast imaging pinpoints narrowing, aneurysms, or valve pressures.",
        left: "52%",
        top: "37%",
        align: "left",
      },
      {
        id: "systemic-branch",
        code: "VASC-03 // SYSTEMIC",
        title: "Upper & Peripheral Vessel Tree",
        status: "FLOW MAPPED ✓",
        tone: "sky",
        desc: "Evaluates blood flow across major chest, aortic, and peripheral arteries.",
        left: "37%",
        top: "33%",
        align: "right",
      },
    ],
  },
  cardiacAblation: {
    image: "/images/cardiac-ablation-clean-3d.jpg",
    title: "3D Cardiac Conduction & Ablation Map",
    stageLabels: ["Sinoatrial Pacemaker", "AV Relay Node", "Ventricular Conduction"],
    hotspots: [
      {
        id: "sa-node",
        code: "ELEC-01 // SA NODE",
        title: "Sinoatrial (SA) Node",
        status: "PACEMAKER SITE",
        tone: "sky",
        desc: "Heart's natural timer initiating every normal electrical heartbeat.",
        left: "40%",
        top: "32%",
        align: "right",
      },
      {
        id: "av-node",
        code: "ELEC-02 // AV NODE",
        title: "Atrioventricular Junction",
        status: "SIGNAL: MAPPED ✓",
        tone: "emerald",
        desc: "EPS catheters locate extra or faulty pathways causing fast arrhythmias.",
        left: "47%",
        top: "48%",
        align: "center",
      },
      {
        id: "bundle-branches",
        code: "ABL-03 // FIBERS",
        title: "Ventricular Conduction Fibers",
        status: "RHYTHM: STEADY ✓",
        tone: "emerald",
        desc: "Targeted radiofrequency energy calms abnormal beats without hurting normal flow.",
        left: "54%",
        top: "72%",
        align: "left",
      },
    ],
  },
  cardiacTransplant: {
    image: "/images/cardiac-transplant-clean-3d.jpg",
    title: "3D Heart Surgery & Donor Anastomosis Map",
    stageLabels: ["Preparation", "Precision Surgery", "Sutured Circulation"],
    hotspots: [
      {
        id: "pre-op-heart",
        code: "SURG-01 // STAGE A",
        title: "Cardiac Chamber Preparation",
        status: "GREAT VESSELS READY",
        tone: "sky",
        desc: "Major inflow and outflow vessels remain intact while supporting circulation safely.",
        left: "25%",
        top: "55%",
        align: "right",
      },
      {
        id: "vessel-sutures",
        code: "SURG-02 // SUTURES",
        title: "Aorta & Pulmonary Anastomosis",
        status: "SEAL: WATERTIGHT ✓",
        tone: "emerald",
        desc: "Micro-sutures join the aorta, pulmonary artery, and vena cava cleanly.",
        left: "71%",
        top: "34%",
        align: "left",
      },
      {
        id: "restored-pump",
        code: "SURG-03 // PUMP",
        title: "Restored Pumping Function",
        status: "PERFUSION: STRONG ✓",
        tone: "emerald",
        desc: "Healthy heart muscle immediately restores oxygen delivery to vital organs.",
        left: "74%",
        top: "59%",
        align: "left",
      },
    ],
  },
  cardiacSeptal: {
    image: "/images/cardiac-septal-clean-3d.jpg",
    title: "3D Septal Defect & Occluder Closure Map",
    stageLabels: ["Atrial Chambers", "Septal Defect Wall", "Mesh Closure Disc"],
    hotspots: [
      {
        id: "septal-wall",
        code: "SEP-01 // WALL",
        title: "Four-Chamber Heart Cutaway",
        status: "SHUNT STOPPED ✓",
        tone: "sky",
        desc: "Stops oxygen-rich and oxygen-poor blood from mixing across the heart chambers.",
        left: "26%",
        top: "42%",
        align: "right",
      },
      {
        id: "occluder-disc",
        code: "SEP-02 // OCCLUDER",
        title: "Self-Expanding Mesh Disc",
        status: "SEALED CLEANLY ✓",
        tone: "emerald",
        desc: "Catheter-delivered mesh disc seals ASD or VSD openings without open surgery.",
        left: "70%",
        top: "50%",
        align: "left",
      },
    ],
  },
  liver: {
    image: "/images/organ-liver-3d.jpg",
    title: "3D Liver, Portal & Biliary Anatomy Map",
    stageLabels: ["Right & Left Lobes", "Portal & Hepatic Vessels", "Biliary Drainage"],
    hotspots: [
      {
        id: "liver-lobe",
        code: "HEPAT-01 // LOBES",
        title: "Hepatic Parenchyma & Lobes",
        status: "REGENERATIVE ✓",
        tone: "emerald",
        desc: "Healthy liver segments naturally grow back to full capacity within weeks.",
        left: "44%",
        top: "45%",
        align: "right",
      },
      {
        id: "portal-vein",
        code: "HEPAT-02 // VESSELS",
        title: "Portal Vein & Hepatic Artery",
        status: "FLOW: RESTORED ✓",
        tone: "sky",
        desc: "Dual blood vessels bring nutrients and oxygen straight into liver tissue.",
        left: "54%",
        top: "38%",
        align: "left",
      },
      {
        id: "biliary",
        code: "HEPAT-03 // BILE",
        title: "Gallbladder & Bile Ducts",
        status: "DRAINAGE: CLEAR ✓",
        tone: "emerald",
        desc: "Delicate biliary connections ensure clean digestion and prevent jaundice.",
        left: "43%",
        top: "65%",
        align: "right",
      },
    ],
  },
  kidney: {
    image: "/images/organ-kidney-3d.jpg",
    title: "3D Kidney Cortex & Renal Vascular Map",
    stageLabels: ["Renal Vessels", "Cortex & Pyramids", "Ureter Drainage"],
    hotspots: [
      {
        id: "renal-vessels",
        code: "RENAL-01 // VESSELS",
        title: "Renal Artery & Vein",
        status: "FILTRATION: ACTIVE ✓",
        tone: "sky",
        desc: "Delivers blood directly into millions of microscopic filtering units.",
        left: "39%",
        top: "49%",
        align: "right",
      },
      {
        id: "renal-cortex",
        code: "RENAL-02 // CORTEX",
        title: "Renal Cortex & Calyces",
        status: "CLEANSING: 100% ✓",
        tone: "emerald",
        desc: "Filters waste and balances fluid, salts, and blood pressure every minute.",
        left: "51%",
        top: "40%",
        align: "center",
      },
      {
        id: "ureter",
        code: "RENAL-03 // URETER",
        title: "Renal Pelvis & Ureter",
        status: "FLOW: UNOBSTRUCTED ✓",
        tone: "emerald",
        desc: "Drains urine smoothly down to the bladder without stone blockage.",
        left: "42%",
        top: "64%",
        align: "right",
      },
    ],
  },
  urologyPelvic: {
    image: "/images/medical-body-3d.jpg",
    title: "3D Robotic Urological & Pelvic Care Map",
    stageLabels: ["Precision View", "Robotic Instruments", "Nerve-Sparing Care"],
    hotspots: [
      {
        id: "uro-pelvic",
        code: "URO-01 // PELVIC",
        title: "Prostate, Bladder & Pelvic Zone",
        status: "NERVE-SPARING ✓",
        tone: "emerald",
        desc: "Robotic wristed instruments preserve urinary control and delicate pelvic nerves.",
        left: "50%",
        top: "73%",
        align: "center",
      },
      {
        id: "uro-scope",
        code: "URO-02 // KEYHOLE",
        title: "3D Magnified Surgical View",
        status: "MINIMAL INVASION ✓",
        tone: "sky",
        desc: "Keyhole ports minimize blood loss and help patients walk within a day.",
        left: "49%",
        top: "56%",
        align: "center",
      },
    ],
  },
  brain: {
    image: "/images/neuro-brain-3d.jpg",
    title: "3D Brain & Neural Pathway Map",
    stageLabels: ["Cortical Mapping", "Deep Neural Tracts", "Brainstem Safety"],
    hotspots: [
      {
        id: "cortex",
        code: "NEURO-01 // CORTEX",
        title: "Motor & Speech Cortex",
        status: "3D MRI MAPPED ✓",
        tone: "sky",
        desc: "Pre-op functional mapping shields speech, memory, and movement zones.",
        left: "47%",
        top: "38%",
        align: "center",
      },
      {
        id: "deep-tracts",
        code: "NEURO-02 // DEEP",
        title: "Deep Brain Circuits",
        status: "PRECISION: SUB-MM ✓",
        tone: "emerald",
        desc: "Microsurgical and DBS navigation reach deep targets safely through tiny openings.",
        left: "53%",
        top: "56%",
        align: "left",
      },
    ],
  },
  spine: {
    image: "/images/neuro-spine-3d.jpg",
    title: "3D Spine, Disc & Nerve Root Map",
    stageLabels: ["Vertebral Column", "Intervertebral Discs", "Spinal Nerve Roots"],
    hotspots: [
      {
        id: "discs",
        code: "SPINE-01 // DISCS",
        title: "Intervertebral Cushion Discs",
        status: "DECOMPRESSED ✓",
        tone: "sky",
        desc: "Relieving disc pressure stops radiating arm, sciatica, and lower-back pain.",
        left: "37%",
        top: "38%",
        align: "right",
      },
      {
        id: "nerve-roots",
        code: "SPINE-02 // CORD",
        title: "Spinal Canal & Nerve Roots",
        status: "PROTECTED ✓",
        tone: "emerald",
        desc: "Keyhole stabilization keeps spine alignment strong with live nerve monitoring.",
        left: "59%",
        top: "48%",
        align: "left",
      },
    ],
  },
  neuro: {
    image: "/images/neuro-brain-spine-3d.jpg",
    title: "3D Central & Peripheral Nerve Map",
    stageLabels: ["Brain Signal Origin", "Neural Relay", "Spinal & Nerve Roots"],
    hotspots: [
      {
        id: "brain-signal",
        code: "NEURO-01 // CENTRAL",
        title: "Cranial Nerve Control",
        status: "MAPPED ✓",
        tone: "sky",
        desc: "Traces motor and sensory signals smoothly from the brain down to the limbs.",
        left: "27%",
        top: "46%",
        align: "right",
      },
      {
        id: "nerve-root",
        code: "NEURO-02 // PLEXUS",
        title: "Spinal & Peripheral Nerves",
        status: "REPAIRED ✓",
        tone: "emerald",
        desc: "Micro-nerve repair reconnects delicate fibers for grip, feeling, and strength.",
        left: "73%",
        top: "48%",
        align: "left",
      },
    ],
  },
  orthoKnee: {
    image: "/images/ortho-knee-3d.jpg",
    title: "3D Knee Joint & Implant Alignment Map",
    stageLabels: ["Before · Worn Cartilage", "Robotic Alignment", "After · Titanium Implant"],
    hotspots: [
      {
        id: "femur",
        code: "KNEE-01 // ARTHRITIS",
        title: "Worn Knee Joint Surface",
        status: "WEAR DETECTED",
        tone: "alert",
        desc: "Lost cartilage creates bone-on-bone stiffness and pain while walking.",
        left: "29%",
        top: "42%",
        align: "right",
      },
      {
        id: "implant-top",
        code: "KNEE-02 // TITANIUM",
        title: "Custom-Fitted Knee Implant",
        status: "ALIGNED: <1MM ✓",
        tone: "emerald",
        desc: "Smooth titanium-ceramic surface restores effortless bending and stability.",
        left: "74%",
        top: "44%",
        align: "left",
      },
      {
        id: "spacer",
        code: "KNEE-03 // SPACER",
        title: "Low-Friction Cushion Insert",
        status: "20+ YR DURABILITY ✓",
        tone: "sky",
        desc: "Medical-grade polymer acts like natural cartilage for smooth daily steps.",
        left: "74%",
        top: "58%",
        align: "left",
      },
    ],
  },
  orthoJoint: {
    image: "/images/ortho-knee-3d.jpg",
    title: "3D Joint & Prosthetic Alignment Map",
    stageLabels: ["Damaged Cartilage", "3D Robotic Planning", "Smooth Joint Implant"],
    hotspots: [
      {
        id: "bone-surface",
        code: "ORTHO-01 // SURFACE",
        title: "Articular Bone Surface",
        status: "CARTILAGE LOSS",
        tone: "alert",
        desc: "Eroded joint cushion leads to stiffness, inflammation, and limited motion.",
        left: "29%",
        top: "42%",
        align: "right",
      },
      {
        id: "prosthesis",
        code: "ORTHO-02 // IMPLANT",
        title: "Titanium-Ceramic Prosthesis",
        status: "PRECISION FIT ✓",
        tone: "emerald",
        desc: "Biocompatible joint implant recreates smooth, stable, pain-free movement.",
        left: "74%",
        top: "44%",
        align: "left",
      },
      {
        id: "bearing-spacer",
        code: "ORTHO-03 // BEARING",
        title: "Low-Friction Bearing Spacer",
        status: "GLIDE: OPTIMAL ✓",
        tone: "sky",
        desc: "Long-wear gliding insert absorbs load smoothly during standing and walking.",
        left: "74%",
        top: "58%",
        align: "left",
      },
    ],
  },
  eye: {
    image: "/images/ophthalmology-eye-3d.jpg",
    title: "3D Eye, Cornea & Retina Anatomy Map",
    stageLabels: ["Cornea & Lens", "Vitreous Chamber", "Retina & Optic Nerve"],
    hotspots: [
      {
        id: "cornea",
        code: "EYE-01 // CORNEA",
        title: "Cornea & Intraocular Lens",
        status: "CLARITY: SHARP ✓",
        tone: "sky",
        desc: "Blade-free micro-incisions restore clear focus for cataract, LASIK, or cornea care.",
        left: "38%",
        top: "49%",
        align: "right",
      },
      {
        id: "retina",
        code: "EYE-02 // RETINA",
        title: "Retina & Optic Nerve",
        status: "VISION PROTECTED ✓",
        tone: "emerald",
        desc: "High-precision vitreoretinal tools protect light-sensing tissue at the back of the eye.",
        left: "61%",
        top: "55%",
        align: "left",
      },
    ],
  },
  ear: {
    image: "/images/ent-ear-cochlea-3d.jpg",
    title: "3D Middle Ear & Cochlea Auditory Map",
    stageLabels: ["Ear Canal & Eardrum", "Ossicles", "Cochlea & Auditory Nerve"],
    hotspots: [
      {
        id: "ossicles",
        code: "ENT-01 // MIDDLE EAR",
        title: "Eardrum & Middle Ear Bones",
        status: "SOUND CONDUCTION ✓",
        tone: "sky",
        desc: "Micro-ear surgery repairs eardrum perforations and restores tiny hearing bones.",
        left: "46%",
        top: "54%",
        align: "right",
      },
      {
        id: "cochlea",
        code: "ENT-02 // COCHLEA",
        title: "Inner Ear Cochlea",
        status: "SPEECH CLARITY ✓",
        tone: "emerald",
        desc: "Cochlear electrodes gently stimulate hearing nerves to restore clear sound.",
        left: "59%",
        top: "56%",
        align: "left",
      },
    ],
  },
  dental: {
    image: "/images/dental-implant-3d.jpg",
    title: "3D Dental Implant & Jaw Restoration Map",
    stageLabels: ["Missing Root Socket", "Titanium Screw Fusion", "Ceramic Crown"],
    hotspots: [
      {
        id: "jaw-socket",
        code: "DENT-01 // BONE",
        title: "Jawbone & Tooth Socket",
        status: "3D CBCT MAPPED ✓",
        tone: "sky",
        desc: "3D jaw scans confirm bone density so implants seat securely on day one.",
        left: "30%",
        top: "58%",
        align: "right",
      },
      {
        id: "titanium-root",
        code: "DENT-02 // FIXTURE",
        title: "Biocompatible Titanium Implant",
        status: "FUSED TO BONE ✓",
        tone: "emerald",
        desc: "Medical-grade titanium post bonds naturally with jawbone like a real tooth root.",
        left: "79%",
        top: "64%",
        align: "left",
      },
      {
        id: "ceramic-crown",
        code: "DENT-03 // CROWN",
        title: "Zirconia / Ceramic Tooth Crown",
        status: "NATURAL BITE ✓",
        tone: "sky",
        desc: "Custom-shaded crown restores full chewing strength and a confident smile.",
        left: "79%",
        top: "42%",
        align: "left",
      },
    ],
  },
  oncology: {
    image: "/images/oncology-precision-3d.jpg",
    title: "3D Precision Oncology Targeting Map",
    stageLabels: ["Tumor Boundary", "Targeted Precision", "Healthy Tissue Spared"],
    hotspots: [
      {
        id: "margin",
        code: "ONCO-01 // TARGET",
        title: "Localized Tumor Cluster",
        status: "MAPPED: PET-CT ✓",
        tone: "alert",
        desc: "High-resolution scans pinpoint exact tumor edges before surgery or radiation.",
        left: "48%",
        top: "48%",
        align: "center",
      },
      {
        id: "beam",
        code: "ONCO-02 // PRECISION",
        title: "Targeted Therapy Beam",
        status: "ACCURACY: 99% ✓",
        tone: "sky",
        desc: "Focused robotic surgery, proton, or targeted drugs attack cancer cells directly.",
        left: "30%",
        top: "38%",
        align: "right",
      },
      {
        id: "immune",
        code: "ONCO-03 // IMMUNE",
        title: "Healthy Tissue Shield",
        status: "PROTECTED ✓",
        tone: "emerald",
        desc: "Modern protocols spare surrounding healthy organs and reduce side effects.",
        left: "70%",
        top: "56%",
        align: "left",
      },
    ],
  },
  body: {
    image: "/images/medical-body-3d.jpg",
    title: "3D Minimally Invasive Surgical Map",
    stageLabels: ["Keyhole Access", "Robotic Guidance", "Faster Recovery"],
    hotspots: [
      {
        id: "thorax",
        code: "SURG-01 // CHEST",
        title: "Keyhole Thoracic & Neck Zone",
        status: "MINIMAL SCAR ✓",
        tone: "sky",
        desc: "Tiny camera-guided ports avoid large open cuts and shorten hospital stay.",
        left: "48%",
        top: "34%",
        align: "center",
      },
      {
        id: "abdomen",
        code: "SURG-02 // ABDOMEN",
        title: "Digestive & Metabolic Zone",
        status: "LAPAROSCOPIC ✓",
        tone: "emerald",
        desc: "High-definition laparoscopic tools ensure less blood loss and quicker healing.",
        left: "50%",
        top: "54%",
        align: "center",
      },
      {
        id: "pelvis",
        code: "SURG-03 // PELVIC",
        title: "Pelvic & Reconstructive Zone",
        status: "NERVE-SPARING ✓",
        tone: "sky",
        desc: "Robotic wristed instruments protect delicate nearby nerves and organs.",
        left: "50%",
        top: "72%",
        align: "center",
      },
    ],
  },
};

function getVisualProfileForProcedure(deptId: string, procSlug: string) {
  if (deptId === "cardiology") {
    if (procSlug.includes("cabg") || procSlug.includes("bypass")) {
      return VISUAL_PROFILES.heart;
    }
    if (procSlug.includes("valve") || procSlug.includes("tavr") || procSlug.includes("mitral")) {
      return VISUAL_PROFILES.cardiacValve;
    }
    if (
      procSlug.includes("pacemaker") ||
      procSlug.includes("crt") ||
      procSlug.includes("aicd") ||
      procSlug.includes("resynchronization")
    ) {
      return VISUAL_PROFILES.cardiacPacemaker;
    }
    if (procSlug.includes("renal-angiogram")) {
      return VISUAL_PROFILES.kidney;
    }
    if (procSlug.includes("coronary-angioplasty") || procSlug.includes("ptca")) {
      return VISUAL_PROFILES.cardiacStent;
    }
    if (
      procSlug.includes("angiogram") ||
      procSlug.includes("catheterization") ||
      procSlug.includes("peripheral-angioplasty") ||
      procSlug.includes("stent-grafting") ||
      procSlug.includes("ivc")
    ) {
      return VISUAL_PROFILES.cardiacAngiogram;
    }
    if (
      procSlug.includes("ablation") ||
      procSlug.includes("electrophysiology") ||
      procSlug.includes("arrest")
    ) {
      return VISUAL_PROFILES.cardiacAblation;
    }
    if (
      procSlug.includes("asd") ||
      procSlug.includes("vsd") ||
      procSlug.includes("pediatric")
    ) {
      return VISUAL_PROFILES.cardiacSeptal;
    }
    return VISUAL_PROFILES.cardiacTransplant;
  }

  if (deptId === "hepatology") {
    if (procSlug.includes("kidney")) return VISUAL_PROFILES.kidney;
    if (procSlug.includes("heart")) return VISUAL_PROFILES.cardiacTransplant;
    return VISUAL_PROFILES.liver;
  }

  if (deptId === "nephrology") {
    return VISUAL_PROFILES.kidney;
  }

  if (deptId === "urology") {
    if (
      procSlug.includes("kidney") ||
      procSlug.includes("rirs") ||
      procSlug.includes("pcnl") ||
      procSlug.includes("nephrectomy")
    ) {
      return VISUAL_PROFILES.kidney;
    }
    return VISUAL_PROFILES.urologyPelvic;
  }

  if (deptId === "neurology" || deptId === "psychiatry") {
    if (
      procSlug.includes("spine") ||
      procSlug.includes("microdiscectomy") ||
      procSlug.includes("spinal") ||
      procSlug.includes("disc") ||
      procSlug.includes("scoliosis")
    ) {
      return VISUAL_PROFILES.spine;
    }
    if (procSlug.includes("brachial") || procSlug.includes("peripheral-nerve")) {
      return VISUAL_PROFILES.neuro;
    }
    return VISUAL_PROFILES.brain;
  }

  if (deptId === "orthopaedics") {
    if (procSlug.includes("scoliosis") || procSlug.includes("spine")) {
      return VISUAL_PROFILES.spine;
    }
    if (procSlug.includes("knee") || procSlug.includes("acl") || procSlug.includes("meniscus")) {
      return VISUAL_PROFILES.orthoKnee;
    }
    return VISUAL_PROFILES.orthoJoint;
  }

  if (deptId === "ophthalmology") {
    return VISUAL_PROFILES.eye;
  }

  if (deptId === "otolaryngology") {
    if (
      procSlug.includes("cochlear") ||
      procSlug.includes("tympanoplasty") ||
      procSlug.includes("stapedectomy") ||
      procSlug.includes("mastoidectomy")
    ) {
      return VISUAL_PROFILES.ear;
    }
    return VISUAL_PROFILES.body;
  }

  if (deptId === "dental") {
    return VISUAL_PROFILES.dental;
  }

  if (deptId === "oncology" || deptId === "haematology") {
    return VISUAL_PROFILES.oncology;
  }

  return VISUAL_PROFILES.body;
}

// ============================================================================
// Hand-Crafted Plain-English Clinical Profiles for Key Procedures
// ============================================================================

type PartialProcedureOverride = Partial<
  Pick<
    ProcedureDetail,
    "summary" | "stats" | "indications" | "techniques" | "safetyText" | "recoverySteps"
  >
>;

const PROCEDURE_OVERRIDES: Record<string, PartialProcedureOverride> = {
  "coronary-artery-bypass-grafting-cabg-surgery": {
    summary:
      "Heart bypass surgery (CABG) creates a fresh path for blood to reach your heart muscle around blocked arteries. Surgeons take a healthy blood vessel from your chest, arm, or leg and connect it past the blockage so your heart gets steady oxygen again.",
    stats: {
      duration: "3 – 5 Hours",
      stay: "6 – 8 Days",
      outcome: "98%+ at JCI Centers",
      travel: "2 – 3 Weeks",
    },
    indications: [
      {
        t: "Multiple Blocked Arteries",
        d: "When two or more main heart arteries are narrowed and limit blood flow.",
      },
      {
        t: "Left Main Artery Narrowing",
        d: "Blockage in the main artery feeding most of the left side of the heart.",
      },
      {
        t: "Stents Not Enough",
        d: "When angioplasty cannot safely open the blockage or arteries narrowed again.",
      },
      {
        t: "Diabetes with Heart Disease",
        d: "Diabetic patients with several blockages usually do better long-term with bypass.",
      },
    ],
    techniques: [
      {
        tag: "Most Common",
        title: "Beating-Heart (Off-Pump) CABG",
        desc: "Done while the heart keeps beating on its own. Often means lower risk and smoother recovery.",
      },
      {
        tag: "Classic Method",
        title: "On-Pump CABG",
        desc: "A heart-lung machine supports circulation while the surgeon works on a still heart for complex cases.",
      },
      {
        tag: "Small Cut",
        title: "Minimally Invasive (MIDCAB)",
        desc: "Uses a small side chest opening instead of splitting the breastbone, for selected single-vessel cases.",
      },
    ],
  },
  "heart-transplant": {
    summary:
      "A heart transplant replaces a severely weakened heart with a healthy donor heart. It is recommended for patients with end-stage heart failure when medicines and devices can no longer keep the heart pumping strongly.",
    stats: {
      duration: "4 – 6 Hours",
      stay: "14 – 21 Days",
      outcome: "85–90% 1-Yr Survival",
      travel: "6 – 8 Weeks",
    },
    indications: [
      { t: "End-Stage Heart Failure", d: "Severe weakening of the heart muscle despite full medical therapy." },
      { t: "Advanced Cardiomyopathy", d: "Dilated or restrictive heart muscle disease that limits daily life." },
      { t: "Severe Congenital Defects", d: "Complex heart defects from birth that cannot be repaired further." },
      { t: "Life-Threatening Arrhythmias", d: "Dangerous rhythm problems that do not respond to ablation or devices." },
    ],
    techniques: [
      { tag: "Standard", title: "Orthotopic Heart Transplant", desc: "The damaged heart is removed and the donor heart is connected to the main vessels." },
      { tag: "Bridge Support", title: "LVAD Bridge-to-Transplant", desc: "A mechanical pump supports blood flow safely while waiting for a matched donor." },
      { tag: "Post-Care", title: "Personalized Immune Protection", desc: "Tailored anti-rejection medicines and regular biopsy checks keep the new heart healthy." },
    ],
  },
  "tavr-transcatheter-aortic-valve-replacement": {
    summary:
      "TAVR replaces a stiff, narrowed aortic heart valve without open-heart surgery. Doctors guide a new collapsible valve through a small tube in the leg artery right into place inside the beating heart.",
    stats: {
      duration: "1 – 2 Hours",
      stay: "3 – 5 Days",
      outcome: "97%+ Technical Success",
      travel: "10 – 14 Days",
    },
    indications: [
      { t: "Severe Aortic Stenosis", d: "A tight aortic valve causing breathlessness, chest pressure, or dizziness." },
      { t: "Older or High-Risk Patients", d: "Ideal when open-chest surgery carries higher risk due to age or other conditions." },
      { t: "Faster Recovery Need", d: "No breastbone cut means most patients walk the very next day." },
      { t: "Worn Bioprosthetic Valve", d: "A new valve can be placed inside an older failing tissue valve (valve-in-valve)." },
    ],
    techniques: [
      { tag: "Preferred", title: "Transfemoral TAVR", desc: "Delivered gently through a tiny puncture in the groin artery under light sedation." },
      { tag: "Alternative", title: "Transapical / Subclavian", desc: "Used if leg blood vessels are too narrow for standard catheter access." },
      { tag: "Imaging", title: "3D CT Valve Sizing", desc: "Exact CT measurements match the replacement valve to your anatomy before the procedure." },
    ],
  },
  "coronary-angioplasty": {
    summary:
      "Coronary angioplasty opens a narrowed heart artery using a tiny balloon and places a small mesh tube (stent) to keep blood flowing freely. It is done through the wrist or groin without open surgery.",
    stats: {
      duration: "45 – 90 Mins",
      stay: "2 – 3 Days",
      outcome: "98%+ Vessel Opening",
      travel: "5 – 7 Days",
    },
    indications: [
      { t: "Chest Pain (Angina)", d: "Relieves tightness or pain triggered by walking or exertion." },
      { t: "Localized Blockages", d: "Best suited for one or two clear blockages seen on an angiogram." },
      { t: "Heart Attack Care", d: "Rapidly restores blood flow during or right after a heart attack." },
      { t: "Short Recovery", d: "Most patients sit up within hours and return home in a few days." },
    ],
  },
  "permanent-pacemaker-implant-ppi": {
    summary:
      "A permanent pacemaker is a small battery-powered device placed under the skin near the collarbone. It monitors your heartbeat continuously and sends gentle signals whenever your heart beats too slowly.",
    stats: {
      duration: "1 – 2 Hours",
      stay: "2 – 3 Days",
      outcome: "99% Safe Implantation",
      travel: "7 – 10 Days",
    },
  },
  "robotic-total-knee-replacement-tkr": {
    summary:
      "Robotic knee replacement resurfaces worn joint bone with smooth metal and medical-grade plastic implants. Robotic mapping helps the surgeon align the new knee to the millimeter so walking feels natural again.",
    stats: {
      duration: "1.5 – 2 Hours",
      stay: "4 – 5 Days",
      outcome: "96%+ Pain Relief",
      travel: "2 – 3 Weeks",
    },
  },
  "living-donor-liver-transplant": {
    summary:
      "In a living-donor liver transplant, a healthy family member donates a portion of their liver to replace a failing liver. Because the liver naturally regrows, both donor and recipient regain full liver function within weeks.",
    stats: {
      duration: "8 – 12 Hours",
      stay: "14 – 21 Days",
      outcome: "90%+ 1-Yr Survival",
      travel: "6 – 8 Weeks",
    },
  },
  "living-donor-kidney-transplant": {
    summary:
      "A kidney transplant places one healthy donor kidney into the lower abdomen to take over blood filtering. It frees patients from regular dialysis and dramatically improves energy and daily life.",
    stats: {
      duration: "3 – 4 Hours",
      stay: "7 – 10 Days",
      outcome: "95%+ 1-Yr Graft Survival",
      travel: "4 – 6 Weeks",
    },
  },
};

// ============================================================================
// Department-Specific Clinical Defaults (Plain English, Accurate, Zero Clichés)
// ============================================================================

const DEPT_DEFAULTS: Record<
  string,
  {
    eyebrow: string;
    stats: ProcedureDetail["stats"];
    indications: { t: string; d: string }[];
    techniques: { tag: string; title: string; desc: string }[];
    safetyText: string;
    recoverySteps: { label: string; text: string }[];
  }
> = {
  cardiology: {
    eyebrow: "Cardiac Sciences",
    stats: { duration: "1.5 – 4 Hours", stay: "3 – 7 Days", outcome: "97%+ at JCI Centers", travel: "1 – 3 Weeks" },
    indications: [
      { t: "Blocked or Narrowed Vessels", d: "When reduced blood flow causes chest pain, fatigue, or shortness of breath." },
      { t: "Valve or Rhythm Issues", d: "Stiff valves, leaking valves, or irregular heartbeats needing targeted correction." },
      { t: "When Medicines Aren't Enough", d: "Recommended if tablets and lifestyle changes no longer control symptoms safely." },
      { t: "Preventing Future Events", d: "Restores steady heart function and lowers the risk of heart attack or heart failure." },
    ],
    techniques: [
      { tag: "Catheter-Based", title: "Minimally Invasive / Endovascular", desc: "Performed through a small wrist or groin vessel with tiny instruments and rapid recovery." },
      { tag: "Precision Surgery", title: "Beating-Heart / Keyhole", desc: "Avoids large incisions whenever clinically safe, lowering pain and hospital stay." },
      { tag: "Comprehensive", title: "Open Surgical Correction", desc: "Used for complex multi-vessel or structural cases requiring direct surgical access." },
    ],
    safetyText:
      "Every heart procedure is planned after reviewing your angiography, echo, and blood work. Accredited Indian cardiac centers use dedicated heart ICUs, 24/7 intensivist monitoring, and strict infection control to keep risks very low.",
    recoverySteps: [
      { label: "Day 1–2:", text: "Close monitoring in the cardiac ICU with gentle breathing and sitting exercises." },
      { label: "Day 3–6:", text: "Move to a private room, assisted walking, and medication fine-tuning before discharge." },
      { label: "Week 2–3:", text: "Outpatient follow-up check, wound review, and doctor clearance to fly home safely." },
    ],
  },
  oncology: {
    eyebrow: "Oncology & Cancer Care",
    stats: { duration: "2 – 5 Hours", stay: "4 – 8 Days", outcome: "Tumor-Board Guided", travel: "2 – 4 Weeks" },
    indications: [
      { t: "Confirmed Biopsy Diagnosis", d: "Planned after pathology, PET-CT, or MRI confirms the exact tumor type and stage." },
      { t: "Tumor Removal & Margin Safety", d: "Removes cancerous tissue cleanly while protecting healthy nearby organs." },
      { t: "Targeted or Combined Care", d: "Often paired with chemotherapy, immunotherapy, or precision radiation for best control." },
      { t: "Second-Opinion Review", d: "Ideal when you want a multidisciplinary tumor board to confirm the safest plan." },
    ],
    techniques: [
      { tag: "Precision", title: "Robotic & Keyhole Cancer Surgery", desc: "Tiny incisions and magnified 3D vision preserve nerves and speed up recovery." },
      { tag: "Targeted", title: "IMRT / Proton / CyberKnife", desc: "Shaped radiation beams focus energy on the tumor while sparing healthy cells." },
      { tag: "Systemic", title: "Immunotherapy & Molecular Care", desc: "Genetic profiling matches medicines to your specific tumor markers." },
    ],
    safetyText:
      "Cancer treatment in India's JCI centers is reviewed by a full Tumor Board (surgical, medical, and radiation oncologists together) so your plan is accurate, evidence-based, and tailored to your health.",
    recoverySteps: [
      { label: "Pre-Op:", text: "PET-CT / biopsy review and Tumor Board confirmation within 24–48 hours." },
      { label: "Hospital Stay:", text: "Pain-controlled recovery, nutrition support, and final histopathology review." },
      { label: "Follow-Up:", text: "Clear long-term schedule and online video check-ins with your oncologist after flying home." },
    ],
  },
  orthopaedics: {
    eyebrow: "Orthopaedics & Joint Care",
    stats: { duration: "1.5 – 3 Hours", stay: "4 – 6 Days", outcome: "96%+ Mobility Gain", travel: "2 – 3 Weeks" },
    indications: [
      { t: "Daily Joint Pain", d: "Persistent knee, hip, shoulder, or spine pain that disrupts sleep or walking." },
      { t: "Advanced Arthritis", d: "X-rays showing worn-out cartilage with bone-on-bone stiffness." },
      { t: "Sports or Ligament Tears", d: "Instability or locking that physiotherapy alone cannot fix." },
      { t: "Deformity or Fracture", d: "Restores straight alignment and stable weight-bearing." },
    ],
    techniques: [
      { tag: "High Precision", title: "Robotic-Assisted Surgery", desc: "3D joint mapping places implants accurately for smooth, natural movement." },
      { tag: "Keyhole", title: "Arthroscopic Repair", desc: "Uses a tiny camera and two small ports for ligament and meniscus tears." },
      { tag: "Fast Track", title: "Muscle-Sparing Protocols", desc: "Modern anesthesia and gentle incisions help most patients stand within 24 hours." },
    ],
    safetyText:
      "Modular zero-bacteria laminar airflow operating rooms and FDA-approved implants keep infection risk minimal. Dedicated physiotherapists start guided movement early to prevent stiffness or clots.",
    recoverySteps: [
      { label: "Day 1–2:", text: "Stand and take assisted steps with a physiotherapist right beside you." },
      { label: "Day 3–5:", text: "Independent walking with support, stair training, and comfortable discharge." },
      { label: "Week 2–3:", text: "Suture removal, strengthening sessions, and travel clearance home." },
    ],
  },
  neurology: {
    eyebrow: "Neurology & Spine",
    stats: { duration: "2 – 5 Hours", stay: "4 – 7 Days", outcome: "Sub-mm Navigation", travel: "2 – 3 Weeks" },
    indications: [
      { t: "Nerve or Cord Compression", d: "Disc prolapse or spinal stenosis causing numbness, weakness, or shooting pain." },
      { t: "Brain or Pituitary Lesions", d: "Safe removal or radiosurgery for tumors pressing on vital areas." },
      { t: "Movement Disorders", d: "Parkinson's tremors or dystonia not controlled by medicines alone." },
      { t: "Vascular or Epilepsy Needs", d: "Aneurysm repair or targeted epilepsy surgery for seizure control." },
    ],
    techniques: [
      { tag: "Keyhole", title: "Microscopic & Endoscopic", desc: "Tiny tubes and high-power microscopes reach targets without wide muscle cuts." },
      { tag: "Guided", title: "3D Neuronavigation", desc: "Real-time MRI mapping protects speech, vision, and movement pathways." },
      { tag: "Non-Invasive", title: "Gamma Knife / CyberKnife", desc: "Pinpoint outpatient radiosurgery with zero scalp incision for eligible cases." },
    ],
    safetyText:
      "Intraoperative nerve monitoring tracks brain and spinal signals continuously during surgery so surgeons can protect every critical function safely.",
    recoverySteps: [
      { label: "Day 1–2:", text: "Neuro-ICU observation, scan confirmation, and gentle bedside movement." },
      { label: "Day 3–6:", text: "Guided walking and neuro-physiotherapy tailored to your balance and strength." },
      { label: "Week 2–3:", text: "Follow-up review with your neurosurgeon and safe flight clearance." },
    ],
  },
  hepatology: {
    eyebrow: "Organ Transplant & Hepatology",
    stats: { duration: "4 – 10 Hours", stay: "10 – 21 Days", outcome: "90%+ Center Success", travel: "4 – 8 Weeks" },
    indications: [
      { t: "End-Stage Organ Failure", d: "When liver or kidney function drops too low for medicines alone." },
      { t: "Cirrhosis Complications", d: "Fluid buildup, jaundice, or bleeding that signals need for transplant review." },
      { t: "Liver Tumors", d: "Early-stage tumors best cured by resection or transplant." },
      { t: "Donor Compatibility", d: "Includes ABO-incompatible protocols when blood groups do not match directly." },
    ],
    techniques: [
      { tag: "Living Donor", title: "Living-Donor Transplant", desc: "Carefully screened family donor gives a healthy lobe or kidney with high success." },
      { tag: "Minimally Invasive", title: "Laparoscopic / Robotic Donor", desc: "Smaller cuts for the donor mean faster healing and minimal scarring." },
      { tag: "Interventional", title: "TACE / TARE / Resection", desc: "Targeted tumor-shrinking or partial removal when full transplant is not needed." },
    ],
    safetyText:
      "Transplant boards review donor safety, ethics approvals, and crossmatch labs strictly before scheduling. Dedicated transplant ICUs and hepatologists oversee recovery 24/7.",
    recoverySteps: [
      { label: "Week 1:", text: "Legal/ethics clearance, donor-recipient matching, and pre-transplant preparation." },
      { label: "Week 2–3:", text: "Transplant ICU recovery, daily blood monitoring, and diet progression." },
      { label: "Week 4–8:", text: "Nearby apartment stay for weekly clinic labs before flying home with a follow-up plan." },
    ],
  },
};

function getDeptFallback(deptId: string, deptTitle: string) {
  if (DEPT_DEFAULTS[deptId]) return DEPT_DEFAULTS[deptId];
  return {
    eyebrow: deptTitle,
    stats: { duration: "1 – 3 Hours", stay: "2 – 5 Days", outcome: "JCI & NABH Care", travel: "1 – 2 Weeks" },
    indications: [
      { t: "Confirmed Specialist Diagnosis", d: "Recommended after reviewing your scans, lab tests, and medical history." },
      { t: "Persistent Symptoms", d: "Helps resolve ongoing pain, discomfort, or health limits that medicines haven't fixed." },
      { t: "Targeted Long-Term Relief", d: "Addresses the root medical cause rather than only masking symptoms." },
      { t: "Second Opinion Clarity", d: "Senior Indian specialists confirm whether surgery or non-surgical care is best for you." },
    ],
    techniques: [
      { tag: "Minimally Invasive", title: "Keyhole / Endoscopic Approach", desc: "Smaller openings mean less pain, minimal scarring, and quicker return to normal routine." },
      { tag: "High Precision", title: "Robotic & Image-Guided", desc: "3D cameras and navigation tools improve accuracy and protect healthy tissue." },
      { tag: "Personalized", title: "Tailored Clinical Protocol", desc: "Every step is adjusted to your age, lab results, and overall health." },
    ],
    safetyText:
      "All partner hospitals follow international JCI and NABH safety standards with experienced specialists, modern ICUs, and dedicated international patient coordinators.",
    recoverySteps: [
      { label: "Day 1–2:", text: "Specialist evaluation, pre-procedure tests, and clear explanation of every step." },
      { label: "Hospital Stay:", text: "Comfortable inpatient care with pain management and daily doctor rounds." },
      { label: "Before Flying:", text: "Final check-up, discharge summary, and online follow-up schedule once you return home." },
    ],
  };
}

// ============================================================================
// Public Resolver: Resolves ANY of the 200+ procedures in TREATMENT_DEPARTMENTS
// ============================================================================

export function getProcedureDetailBySlug(slug: string): ProcedureDetail | null {
  for (const dept of TREATMENT_DEPARTMENTS) {
    for (const proc of dept.procedures) {
      const procSlug = slugifyProcedure(proc);
      if (procSlug === slug) {
        const shortTitle = proc.replace(/\s+in India$/i, "");
        const visual = getVisualProfileForProcedure(dept.id, procSlug);
        const fallback = getDeptFallback(dept.id, dept.title);
        const override = PROCEDURE_OVERRIDES[procSlug];

        return {
          slug: procSlug,
          title: proc,
          shortTitle,
          departmentId: dept.id,
          departmentTitle: dept.title,
          eyebrow: fallback.eyebrow,
          summary:
            override?.summary ??
            `${shortTitle} is performed at India's leading JCI and NABH accredited hospitals by experienced ${dept.title.toLowerCase()} specialists. Our coordinators review your reports with senior doctors so you know the exact treatment plan before you travel.`,
          diagramImage: visual.image,
          diagramTitle: visual.title,
          stageLabels: visual.stageLabels,
          hotspots: visual.hotspots,
          stats: override?.stats ?? fallback.stats,
          indicationsIntro: `Doctors typically recommend ${shortTitle} in the following situations:`,
          indications: override?.indications ?? fallback.indications,
          techniquesTitle: `How ${shortTitle} Is Done`,
          techniques: override?.techniques ?? fallback.techniques,
          safetyText: override?.safetyText ?? fallback.safetyText,
          recoverySteps: override?.recoverySteps ?? fallback.recoverySteps,
          faqs: [
            {
              q: "How do I get a doctor's opinion before traveling to India?",
              a: `Share your recent scans, lab reports, or doctor notes through the form below. We get them reviewed by senior ${dept.title.toLowerCase()} specialists and send back clear hospital options within 24–48 hours.`,
            },
            {
              q: "Are meals, stay, and airport pickup arranged for international patients?",
              a: "Yes. Inpatient room stay and meals are coordinated with the hospital, and our team arranges complimentary airport pickup, nearby guest houses or apartments, and language interpreters.",
            },
            {
              q: "Will you help with my Medical Visa Invitation Letter?",
              a: "Yes. Once you choose your hospital and doctor, we arrange the official hospital Visa Invitation Letter (VIL) for both the patient and medical attendant.",
            },
          ],
        };
      }
    }
  }
  return null;
}
