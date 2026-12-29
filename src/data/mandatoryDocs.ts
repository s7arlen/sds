export interface MandatoryDoc {
  slug: string;
  title: string;
  category:
    | "Academic Information"
    | "Affiliation & Recognition"
    | "Fee & Administrative Documents"
    | "Infrastructure & Safety Compliance"
    | "Mandatory Disclosure & Governance";
  description: string;
  pdf: string | null;
}

export const mandatoryDocCategories: {
  name: MandatoryDoc["category"];
  icon: string;
  description: string;
}[] = [
  {
    name: "Academic Information",
    icon: "fas fa-graduation-cap",
    description:
      "Board results, teaching staff rosters, annual reports, class strength, textbook lists, and the 2026-27 academic calendar.",
  },
  {
    name: "Affiliation & Recognition",
    icon: "fas fa-certificate",
    description:
      "Official CBSE affiliation details, state NOC certificate, recognition letter, and institutional self-declaration.",
  },
  {
    name: "Fee & Administrative Documents",
    icon: "fas fa-file-invoice-dollar",
    description:
      "Published school fee structure and sample Transfer Certificate format.",
  },
  {
    name: "Infrastructure & Safety Compliance",
    icon: "fas fa-shield-alt",
    description:
      "Certified compliance records for land, building safety, fire safety, and drinking water & sanitation.",
  },
  {
    name: "Mandatory Disclosure & Governance",
    icon: "fas fa-landmark",
    description:
      "Trust deed, School Managing Committee, PTA Executive Committee members, and statutory disclosures.",
  },
];

export const mandatoryDocs: MandatoryDoc[] = [
  {
    slug: "board-examination-result",
    title: "Board Examination Result",
    category: "Academic Information",
    description: "Official CBSE Class X board examination performance summary.",
    pdf: "/uploads/docs/board-examination-result.pdf",
  },
  {
    slug: "tgt",
    title: "TGT",
    category: "Academic Information",
    description: "Details of Trained Graduate Teachers (TGT) at St. Dominic's School.",
    pdf: "/uploads/docs/tgt.pdf",
  },
  {
    slug: "prt",
    title: "PRT",
    category: "Academic Information",
    description: "Details of Primary Teachers (PRT) at St. Dominic's School.",
    pdf: "/uploads/docs/prt.pdf",
  },
  {
    slug: "annual-report",
    title: "Annual Report",
    category: "Academic Information",
    description: "Click here to download/view the Annual Report.",
    pdf: "/uploads/docs/annual-report.pdf",
  },
  {
    slug: "class-strength",
    title: "Class Strength",
    category: "Academic Information",
    description: "Click here to download/view Class Strength details.",
    pdf: "/uploads/docs/class-strength.pdf",
  },
  {
    slug: "school-calendar-2026-27",
    title: "School Calendar 2026-27",
    category: "Academic Information",
    description: "Academic calendar and schedule for the 2026-27 school year.",
    pdf: "/uploads/docs/school-calendar-2026-27.pdf",
  },
  {
    slug: "books-list-2024-2025",
    title: "Books List (2026-2027)",
    category: "Academic Information",
    description: "Class-wise textbook list for the academic year 2026-2027.",
    pdf: "/uploads/docs/books-list-2024-2025.pdf",
  },
  {
    slug: "details-of-teaching-staff",
    title: "Details of Teaching Staff",
    category: "Academic Information",
    description: "Click here to download/view details of our Teaching Staff.",
    pdf: "/uploads/docs/details-of-teaching-staff.pdf",
  },
  {
    slug: "self-declaration",
    title: "Self Declaration",
    category: "Affiliation & Recognition",
    description: "Click here to download the Self Declaration document.",
    pdf: "/uploads/docs/self-declaration.pdf",
  },
  {
    slug: "noc-certificate",
    title: "NOC Certificate",
    category: "Affiliation & Recognition",
    description:
      "Click here to download/view the NOC Certificate issued by the Department of Education, Karnataka.",
    pdf: "/uploads/docs/noc-certificate.pdf",
  },
  {
    slug: "recognition-certificate",
    title: "Recognition Certificate",
    category: "Affiliation & Recognition",
    description: "Click here to download/view the Recognition Certificate.",
    pdf: "/uploads/docs/recognition-certificate.pdf",
  },
  {
    slug: "cbse-affiliation-details",
    title: "CBSE Affiliation Details",
    category: "Affiliation & Recognition",
    description: "Click here to download/view details of our CBSE affiliation.",
    pdf: "/uploads/docs/cbse-affiliation-details.pdf",
  },
  {
    slug: "transfer-certificate",
    title: "Transfer Certificate",
    category: "Fee & Administrative Documents",
    description: "Click here to download/view a sample Transfer Certificate.",
    pdf: "/uploads/docs/transfer-certificate.pdf",
  },
  {
    slug: "fee-structure",
    title: "Fee Structure",
    category: "Fee & Administrative Documents",
    description: "Click here to download/view the Fee Structure.",
    pdf: "/uploads/docs/fee-structure.pdf",
  },
  {
    slug: "certificate-of-land",
    title: "Certificate of Land",
    category: "Infrastructure & Safety Compliance",
    description:
      "Click here to download/view the Land Certificate issued by the Sub Registrar.",
    pdf: "/uploads/docs/certificate-of-land.pdf",
  },
  {
    slug: "water-sanitation-certificate",
    title: "Water & Sanitation Certificate",
    category: "Infrastructure & Safety Compliance",
    description:
      "Click here to download/view the Water and Sanitation Safety Certificate.",
    pdf: "/uploads/docs/water-sanitation-certificate.pdf",
  },
  {
    slug: "fire-safety-certificate",
    title: "Fire & Safety Certificate",
    category: "Infrastructure & Safety Compliance",
    description:
      "Click here to download/view the Fire & Safety Certificate issued by the Fire Department.",
    pdf: "/uploads/docs/fire-safety-certificate.pdf",
  },
  {
    slug: "building-safety-certificate",
    title: "Building Safety Certificate",
    category: "Infrastructure & Safety Compliance",
    description:
      "Click here to download/view the Building Safety Certificate (English & Kannada) issued by PWD.",
    pdf: "/uploads/docs/building-safety-certificate.pdf",
  },
  {
    slug: "pta-committee-members",
    title: "PTA Committee Members",
    category: "Mandatory Disclosure & Governance",
    description: "Click here to view details of the PTA Committee Members.",
    pdf: "/uploads/docs/pta-committee-members.pdf",
  },
  {
    slug: "school-managing-committee",
    title: "School Managing Committee",
    category: "Mandatory Disclosure & Governance",
    description:
      "Click here to download/view details of the School Managing Committee.",
    pdf: "/uploads/docs/school-managing-committee.pdf",
  },
  {
    slug: "trust-deed",
    title: "Trust Deed",
    category: "Mandatory Disclosure & Governance",
    description: "Click here to download/view the Trust Deed.",
    pdf: "/uploads/docs/trust-deed.pdf",
  },
  {
    slug: "mandatory-disclosure-details",
    title: "Mandatory Disclosure Details",
    category: "Mandatory Disclosure & Governance",
    description:
      "Mandatory Public Disclosure overview and supporting statutory records are organized across the categories above.",
    pdf: null,
  },
];
