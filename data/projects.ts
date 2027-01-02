/**
 * ============================================================
 * PROJECT DATA — VECTOR CODES
 * ============================================================
 * Add new projects by appending to this array. The projects
 * page, home page and case-study routes all read from here.
 *
 * HONESTY RULES:
 * - Never present unfinished work as completed client work.
 * - category distinguishes Client Projects, Internal Products
 *   and projects In Development.
 * - Never invent outcomes or client feedback.
 *
 * SCREENSHOTS: save a WebP screenshot (~100-150KB) to
 * /public/projects/<slug>.webp and set `screenshot`.
 * ============================================================
 */

export type ProjectCategory = "Client Project" | "Internal Product" | "In Development" | "Concept" | "Demo";

export interface CaseStudy {
  overview: string;
  heroOutcome?: string;
  whatBuilt?: string[];
  duration?: string;
  location?: string;
  clientQuote?: { quote: string; author: string; role?: string; source?: string };
  problem: string;
  solution: string;
  process: string;
  /** Only include verified, real outcomes. */
  result?: string;
}

export interface Project {
  slug: string;
  name: string;
  industry: string;
  type: string;
  category: ProjectCategory;
  deliveryStatus?: "delivered" | "in-progress";
  productStatus?: "active" | "pilot" | "paused";
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  screenshot?: string;
  featured?: boolean;
  /** Present only when there is enough truthful detail. */
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: "shupify",
    name: "Shupify",
    industry: "E-commerce / Marketplace",
    type: "Multi-vendor E-commerce Marketplace",
    category: "Client Project",
    deliveryStatus: "in-progress",
    description:
      "A multi-vendor marketplace for Shupify, bringing customer shopping, seller onboarding and approval, store management, guest checkout, secure order tracking and seller payout workflows into one web application. Final payment validation is in progress.",
    tech: ["Next.js", "Supabase", "Paystack", "Resend", "Vercel"],
    featured: true,
    caseStudy: {
      overview:
        "Shupify is a multi-vendor e-commerce marketplace developed by Vector Codes for a client. The platform brings buyers, independent sellers and marketplace administration into one web application, with workflows for seller approval, storefront management, order handling and payment distribution.",
      heroOutcome:
        "A marketplace experience that connects customer shopping, seller onboarding and platform commission workflows in one web application.",
      problem:
        "The business needed more than a standard online store. It needed a marketplace where multiple sellers could apply, receive approval, establish stores, manage products and receive their share of completed sales, while customers could shop without unnecessary account barriers.",
      solution:
        "Vector Codes developed a multi-vendor marketplace with separate buyer, seller and administrator workflows. The implementation includes seller approval and onboarding, store visibility after approval, product management, guest checkout, order tracking and Paystack-based payment distribution. Final payment and payout validation is being completed.",
      whatBuilt: [
        "Customer-facing marketplace storefront and product discovery",
        "Seller registration, application review and approval workflow",
        "Post-approval store setup and seller payout-account collection",
        "Seller product listing and management workflow",
        "Guest checkout and direct product checkout without a forced buyer account",
        "Shopping cart with a visible item counter",
        "Order confirmation and secure guest order tracking using a reusable order access code",
        "Marketplace commission workflow designed around a 10% platform share and 90% seller share",
        "Paystack integration and webhook configuration for payment processing",
        "Transactional email integration and deployment infrastructure"
      ],
      process:
        "The marketplace was developed with Next.js and Supabase, deployed through Vercel, with Paystack used for payment processing and seller payment distribution workflows and Resend for transactional email. Work included database and workflow updates, seller and buyer experience improvements, domain and deployment configuration, webhook setup and payment validation. The final payment and payout checks remain in progress.",
      result:
        "The marketplace application has been deployed for client review, with the core storefront and seller workflows implemented. Final payment, payout verification and production handover checks are still in progress.",
      location: "Nigeria"
    },
  },

  {
    slug: "safekey-pro",
    name: "SafeKey Pro",
    industry: "Real Estate / PropTech",
    type: "Property Verification Engine",
    category: "Client Project",
    deliveryStatus: "delivered",
    description:
      "Property verification platform delivered for Techlaza, with secure agent access and admin-led listing approvals. Live at safekeypro.com.ng.",
    tech: ["WordPress (Headless-ish)", "PHP 8.2", "MySQL", "Vanilla JS", "CSS Grid/Flexbox", "Custom Nonce Handling", "RBAC", "Shield Security Pro", "AfeesHost LiteSpeed Enterprise"],
    liveUrl: "https://safekeypro.com.ng/",
    featured: true,
    caseStudy: {
      overview: "SafeKey Pro is a property verification platform delivered for Techlaza. Vector Codes handled the platform architecture and development, including secure agent access and listing approval workflows.",
      heroOutcome: "A live property platform gives agents a dedicated listing workflow while keeping listing approvals and verification controls with administrators.",
      problem: "The client needed a property platform where agents could submit listings without being exposed to the WordPress administration area. Generic themes and weak access controls did not provide the focused, secure workflow required.",
      solution: "A custom frontend-first property platform built around restricted agent access, administrator-led listing verification and a mobile-friendly experience.",
      whatBuilt: [
        "A custom property listing interface",
        "Role-based agent access without WordPress admin access",
        "An administrator verification hub to approve or reject listings",
        "Public verification badges that reflect approval status",
        "An installable progressive web app experience",
        "Image and script optimisation for mobile use"
      ],
      process: "Architected and delivered as Lead Developer & Architect: a headless-ish WordPress core with PHP 8.2 and MySQL; a vanilla JS and CSS Grid/Flexbox frontend; custom nonce handling, role-based access control (RBAC) and input sanitisation; and hosting tuned on AfeesHost LiteSpeed Enterprise.",
      result: "Agents use a dedicated frontend workflow to submit property listings, while administrators retain control of approvals and public verification status. The platform is live at safekeypro.com.ng.",
      clientQuote: {
        quote: "When you deliver this well, we have more projects.",
        author: "Samuel",
        role: "Techlaza"
      }
    },
  },
  {
    slug: "ugoo-uzoho",
    name: "Ugoo Uzoho & Company",
    industry: "Legal Services",
    type: "Professional Law Firm Website",
    category: "Client Project",
    deliveryStatus: "delivered",
    description:
      "A professional law firm website for a Port Harcourt practice — attorney profiles, practice areas and consultation booking, built for speed and trust.",
    tech: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://ugoouzoho.com.ng/",
    featured: true,
    caseStudy: {
      overview: "A corporate website for Ugoo Uzoho & Company, a law practice in Port Harcourt — establishing the firm's first professional digital presence.",
      heroOutcome: "A professional online presence now helps prospective clients review the firm, understand its services and request a consultation.",
      problem: "The practice relied on word-of-mouth for visibility. Prospective clients had no central place to review the firm's credibility, learn about its attorneys or request a consultation.",
      solution: "A fast, mobile-first corporate website with attorney profiles, practice-area sections, consultation booking via WhatsApp and professional email routing on a .com.ng domain.",
      whatBuilt: [
        "A mobile-first law firm website",
        "Attorney profile and firm information sections",
        "Practice-area information pages",
        "WhatsApp consultation enquiry path",
        "Professional email routing on the firm's .com.ng domain"
      ],
      process: "Structured in stages: information architecture, design, development with Next.js and Tailwind CSS, content integration, performance optimisation and deployment to Vercel.",
      result: "Prospective clients can now find the firm's services and attorney information online and use the website to request a consultation, instead of relying only on word-of-mouth.",
      location: "Port Harcourt, Nigeria"
    },
  },
  {
    slug: "absu-verified-sellers",
    name: "ABSU Trade",
    industry: "Marketplace / EdTech",
    type: "Student Marketplace & E-commerce Platform",
    category: "Internal Product",
    description:
      "A student marketplace for Abia State University, with seller verification, reporting and moderation. Built by Vector Codes and live at absutrade.com.ng.",
    tech: ["Next.js", "Supabase", "Vercel", "Paystack"],
    liveUrl: "https://absutrade.com.ng",
    featured: true,
    caseStudy: {
      overview:
        "ABSU Trade is a student-focused online marketplace designed to connect students of Abia State University (ABSU) with trusted sellers within their university community — an independent Vector Codes product, built and launched.",
      problem:
        "Students often struggle to find reliable sellers and access products within their university community. At the same time, student entrepreneurs need a better way to showcase their products and reach potential customers.",
      solution:
        "A dedicated marketplace that makes product discovery and seller participation easy: student-focused product discovery, seller registration and onboarding, seller verification and trust-focused features, product listings and management, reporting for suspicious sellers, administrative moderation, a mobile-friendly experience, and SEO optimisation for Google search and AI discoverability.",
      process:
        "Built with Next.js on a Supabase backend, deployed on Vercel, mobile-first from day one. The dedicated Paystack account is live, and the marketplace commission-based payment workflow is being implemented for the next release.",
      result:
        "ABSU Trade establishes a dedicated digital marketplace for the ABSU community — an opportunity for student entrepreneurs to showcase their businesses and for students to discover products without depending on scattered WhatsApp groups and informal channels.",
    },
  },
  {
    slug: "testify-one",
    name: "TESTIFY ONE",
    industry: "Identity & Trust Technology",
    type: "Identity and Document Verification Platform",
    category: "In Development",
    productStatus: "pilot",
    description:
      "A Vector Codes verification product being prepared for pilot partners in Nigeria and international markets, with identity and document verification workflows.",
    tech: ["Next.js", "Supabase", "Paystack", "Vercel"],
    liveUrl: "https://testifyone.com.ng/",
    featured: true,
    caseStudy: {
      overview:
        "TESTIFY ONE is a verification platform developed by Vector Codes to help organisations review identity and document submissions through a structured digital workflow. The product is being prepared for a founding pilot programme.",
      problem:
        "Organisations that need to establish trust can face fragmented document collection, manual review and difficulty giving people a clear way to confirm verification outcomes. TESTIFY ONE is being shaped to make these workflows more structured and accessible.",
      solution:
        "The platform has been developed around identity and document verification requests, review and approval workflows, certificate generation, QR-based public verification and customer-facing account experiences. The product direction serves Nigerian and international markets.",
      process:
        "Vector Codes developed the web application and its verification workflow, then refined the product identity and experience under the TESTIFY ONE name. The product is moving through a controlled founding pilot, with additional partners being onboarded to test real workflows, provide feedback and help refine the service before a broader launch.",
    },
  },
  {
    slug: "vector-control",
    name: "Vector Control",
    industry: "Business Operations / Internal Systems",
    type: "Company Operations & Team Management Platform",
    category: "Internal Product",
    description:
      "Vector Codes' internal operating system for coordinating staff, client activity, projects, approvals, finances and multiple business workspaces.",
    tech: ["Next.js", "Supabase", "Vercel"],
    liveUrl: "https://control.vectorcodes.com.ng/",
    featured: true,
    caseStudy: {
      overview:
        "Vector Control is the internal operating platform being built to help Vector Codes coordinate its growing operations from one central environment.",
      problem:
        "As the company developed client projects, internal products and a growing team, important information and workflows needed a more organised home than scattered spreadsheets and messages.",
      solution:
        "Vector Control brings together staff access, client and project records, activity visibility, approvals, financial tracking and separate business workspaces. It is designed to support clearer oversight while keeping operational decisions under founder control.",
      process:
        "The platform has been developed as a web-based internal system, with a separate staff registration experience and a central control dashboard. Its workflows are being expanded as the company's operating needs become clearer.",
    },
  },
  {
    slug: "vector-codes-growth",
    name: "Building Vector Codes",
    industry: "Technology Company Development",
    type: "Company Growth & Operating Model",
    category: "Internal Product",
    description:
      "The evolution of Vector Codes from a founder-led starting point towards a structured technology company building client solutions and independent digital products.",
    tech: ["Internal operations", "Client prospecting", "Digital product development"],
    featured: true,
    caseStudy: {
      overview:
        "This case study documents the work behind building Vector Codes itself: developing a service business, creating internal infrastructure, shaping a product portfolio and establishing repeatable ways to find and serve clients.",
      problem:
        "Starting with limited resources meant the founder had to build the company's capabilities, credibility, delivery processes and customer pipeline while learning and developing technology at the same time.",
      solution:
        "Vector Codes has been developing a portfolio that combines client delivery with independent products, supported by Vector Control, structured prospecting missions and defined team responsibilities. The company is positioning itself as a software engineering and technology solutions business rather than only a website vendor.",
      process:
        "The journey has included delivering client projects, building products such as TESTIFY ONE and ABSU Trade, developing internal operations software, organising staff prospecting and preparing a founding pilot programme for TESTIFY ONE. These initiatives are ongoing and are being advanced in stages.",
    },
  },
  {
    slug: "operra",
    name: "Operra",
    industry: "Business Software / SaaS",
    type: "Business Management & Appointment Platform",
    category: "In Development",
    productStatus: "paused",
    description:
      "A Vector Codes business management product currently paused. Development and marketing are on hold while its existing codebase, database and deployment are preserved for a future restart.",
    tech: ["Next.js", "Supabase", "TypeScript", "Vercel"],
    featured: true,
    caseStudy: {
      overview:
        "Operra is a Vector Codes software product being developed for service businesses that want a clearer way to manage daily operations.",
      problem:
        "Appointments, customer details, invoices and payment records can become scattered across notebooks, spreadsheets and messaging apps as a service business grows.",
      solution:
        "Operra brings appointment management, customer records, service information, invoicing, payment tracking and business reporting into one workspace.",
      process:
        "Developed as a web-based SaaS product using Next.js and Supabase. The product is currently paused; no active beta or public launch is being promoted.",
    },
  },
  {
    slug: "techlaza",
    name: "Techlaza",
    industry: "E-commerce",
    type: "WordPress / WooCommerce Store",
    category: "Client Project",
    deliveryStatus: "delivered",
    description:
      "An online store built with WordPress and WooCommerce, designed to showcase products and turn visitors into enquiries and orders.",
    tech: ["WordPress", "WooCommerce", "Elementor"],
    liveUrl: "https://techlaza.com.ng/",
    featured: true,
    caseStudy: {
      overview: "An e-commerce website for Techlaza, a Nigerian tech retail brand, built on WordPress with WooCommerce.",
      heroOutcome: "Techlaza now has a permanent online storefront where customers can browse its product catalogue and make enquiries.",
      problem: "The business sold through social media alone. Products had no permanent, searchable storefront, and customer enquiries arrived as scattered direct messages.",
      solution: "A structured online store with a product catalogue, clear enquiry paths and a mobile-friendly buying experience.",
      whatBuilt: [
        "A WordPress and WooCommerce online store",
        "Structured product catalogue and product pages",
        "Store navigation to help visitors browse products",
        "Clear customer enquiry paths",
        "A mobile-friendly storefront"
      ],
      process: "Built on WordPress with WooCommerce and Elementor: catalogue structure, product pages, mobile optimisation and deployment.",
      result: "Customers can now browse Techlaza's products through a dedicated online storefront and use its enquiry paths, rather than depending solely on social-media posts and direct messages.",
      location: "Nigeria",
      clientQuote: {
        quote: "This guy is good at what he does, and understands how to follow client details. The site he built for me is really good.",
        author: "Samuel Chukwuemeka",
        role: "Founder, Techlaza",
        source: "Verified Google Review"
      }
    },
  },
  {
    slug: "cumberland-hvac",
    name: "Cumberland Tech (Nig.)",
    industry: "HVAC & Refrigeration",
    type: "Industrial & Domestic HVAC Business Website",
    category: "Client Project",
    deliveryStatus: "delivered",
    description:
      "A Next.js business website for Cumberland Tech (Nig.), presenting residential and industrial air-conditioning and refrigeration services across Warri, Effurun and Delta State.",
    tech: ["Next.js"],
    liveUrl: "https://www.cumberlandhvac.com.ng/",
    featured: true,
    caseStudy: {
      overview: "Cumberland Tech (Nig.) is an HVAC and refrigeration service provider based in Effurun, Warri, Delta State. Vector Codes built its business website to present its services, service locations and contact channels to residential and commercial customers.",
      heroOutcome: "A dedicated business website now presents Cumberland Tech's HVAC services, coverage areas and direct contact options to prospective customers.",
      problem: "Prospective customers needed a clear way to understand the company's industrial and domestic HVAC capabilities. They also needed to check service coverage and request a service or quotation.",
      solution: "A Next.js business website organised around service discovery, local coverage, recent work and direct customer enquiries.",
      whatBuilt: [
        "Service information for residential and industrial HVAC work",
        "Air-conditioning installation, repair and maintenance service details",
        "Refrigeration, freezer and kitchen canopy service information",
        "A recent-work gallery",
        "Service-area information for Warri, Effurun, Ughelli and Sapele",
        "WhatsApp, phone and business contact details"
      ],
      process: "Built with Next.js and deployed on the company's domain. Website content and calls to action are organised around service discovery, local coverage and direct customer enquiries.",
      result: "Customers can now review Cumberland Tech's service offering and stated coverage areas online, then contact the business directly through the website to discuss a service or quotation.",
      location: "Effurun, Warri, Delta State, Nigeria"
    },
  },
  {
    slug: "pixelvault",
    name: "PixelVault",
    industry: "Digital Products",
    type: "Digital Platform",
    category: "Internal Product",
    description:
      "A mobile-first digital products discovery platform from Vector Codes.",
    tech: [],
    liveUrl: "https://pixelvault-zeta.vercel.app/",
  },
  {
    slug: "seunbloom-chic",
    name: "Seunbloom Chic",
    industry: "Fashion",
    type: "Fashion Brand Website Demonstration",
    category: "Concept",
    description:
      "A demonstration concept for a fashion brand — showing our approach to industry-specific, professional website experiences.",
    tech: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://seunbloom-chic.vercel.app/",
  },
  {
    slug: "law-firm-demo",
    name: "Law Firm Website Demo",
    industry: "Legal Services",
    type: "Corporate Website Demonstration",
    category: "Demo",
    description:
      "A demonstration concept for a law firm website — professional service presentation, corporate information architecture and a trust-focused layout.",
    tech: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://client-demo-law-firm.vercel.app/",
  },
  {
    slug: "vectorvault",
    name: "VectorVault",
    industry: "Developer Tools",
    type: "Code Hosting & Collaboration Platform",
    category: "In Development",
    description:
      "VectorVault is a Vector Codes product in development: a simple code hosting and collaboration platform for African developers.",
    tech: [],
    repoUrl: "https://github.com/ericprince957-cloud/vectorvault",
    caseStudy: {
      overview:
        "VectorVault is a Vector Codes product in active development — not a finished platform, and we say so openly. The mission: to build a simple, accessible code hosting and collaboration platform that serves the next generation of African developers.",
      problem:
        "The code hosting tools most developers use are built for teams with fast networks, foreign payment systems and bandwidth to spare. Young African developers need something simple, accessible and dependable in their own context — a place to host, share and collaborate on their work without friction.",
      solution:
        "VectorVault is being designed around simplicity and accessibility first: straightforward repositories, easy sharing, and collaboration flows that work well on local networks — with the realities of African developers as a first-class design constraint, not an afterthought.",
      process:
        "The product is being built in public: the architecture and core features are taking shape in an open GitHub repository, and progress is shared as it happens. This section will be updated as the platform develops.",
    },
  },
];

export const projectCategories: ProjectCategory[] = [
  "Client Project",
  "Internal Product",
  "In Development",
  "Concept",
  "Demo",
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Verified client review — real Google review from the Techlaza founder. */
export const verifiedReview = {
  quote:
    "This guy is good at what he does, and understands how to follow client details. The site he built for me is really good.",
  author: "Samuel Chukwuemeka",
  role: "Founder, Techlaza",
  source: "Verified Google Review",
};
