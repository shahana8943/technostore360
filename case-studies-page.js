/* ==========================================================================
   TECHNOSTORE360 — CASE STUDIES LISTING & FEATURED PORTFOLIO CONTROLLER
   Components: CaseStudiesPage, CaseStudyFilters, CaseStudySearch,
               CaseStudyGrid, CaseStudyPagination, FeaturedProjectCarousel
   ========================================================================== */

(function (global) {
  'use strict';

  const CATEGORIES = [
    'All',
    'Email & Cloud Migration',
    'Odoo ERP Success Stories',
    'Zoho Implementation Success Stories',
    'HR & Payroll Solutions',
    'Business Automation',
    'School Management System',
    'Biometric Attendance & Access Control',
  ];

  const ALL_CASE_STUDIES = [
    {
      id: 'holborn-assets',
      category: 'Email & Cloud Migration',
      location: 'Dubai, UAE',
      company: 'Holborn Assets',
      industry: 'Wealth & Asset Management',
      tech: 'Microsoft 365, Google Workspace, Google Vault',
      title: 'How Holborn Assets Moved Its Workspace and Google Vault Records to Microsoft 365',
      metricValue: '100%',
      metricNumeric: 100,
      metricPrefix: '',
      metricSuffix: '%',
      metricLabel: 'Data integrity',
      pastelClass: 'csp-pastel-blue',
      description:
        'Holborn Assets is a Dubai-based wealth and asset management firm with clients and teams in several regions. It needed a digital workspace that met stricter security and compliance needs, so it moved from Google Workspace to Microsoft 365, including the legal-hold and archive data held in Google Vault.',
      highlights: [
        'Complete mailbox, shared drive, and calendar migration with zero operational downtime',
        'Verified chain-of-custody transfer for Google Vault legal-hold and archival records',
        'Unified Microsoft 365 security, conditional access, and regional governance',
      ],
      visualHtml: `
        <svg width="240" height="106" viewBox="0 0 260 112" fill="none" role="img" aria-label="Google Workspace to Microsoft 365 migration">
          <rect x="16" y="20" width="76" height="72" rx="18" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <path fill="#4285F4" d="M65.5 56.3c0-.8-.07-1.6-.21-2.36H54v4.47h6.16c-.27 1.43-1.07 2.64-2.28 3.45v2.87h3.69c2.16-1.99 3.93-4.91 3.93-8.43Z" />
          <path fill="#34A853" d="M54 67.5c3.08 0 5.67-1.02 7.56-2.77l-3.69-2.87c-1.02.68-2.33 1.09-3.87 1.09-2.98 0-5.51-2.01-6.41-4.72h-3.8v2.95C45.68 64.94 49.55 67.5 54 67.5Z" />
          <path fill="#FBBC05" d="M47.59 58.23a6.85 6.85 0 0 1 0-4.46v-2.95h-3.8a11.42 11.42 0 0 0 0 10.36l3.8-2.95Z" />
          <path fill="#EA4335" d="M54 49.05c1.68 0 3.18.58 4.37 1.71l3.28-3.28C59.66 45.63 57.08 44.5 54 44.5c-4.45 0-8.32 2.56-10.21 6.32l3.8 2.95c.9-2.71 3.43-4.72 6.41-4.72Z" />
          <path d="M96 56H164" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 4" />
          <circle cx="130" cy="56" r="16" fill="#FFF0F6" stroke="#E50070" stroke-width="1.5" />
          <path d="M124 56h12m0 0-4-4m4 4-4 4" stroke="#E50070" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="168" y="20" width="76" height="72" rx="18" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <rect x="191" y="41" width="14" height="14" rx="1.5" fill="#F25022" />
          <rect x="207" y="41" width="14" height="14" rx="1.5" fill="#7FBA00" />
          <rect x="191" y="57" width="14" height="14" rx="1.5" fill="#00A4EF" />
          <rect x="207" y="57" width="14" height="14" rx="1.5" fill="#FFB900" />
        </svg>
      `,
    },
    {
      id: 'leotech-saudi',
      category: 'Odoo ERP Success Stories',
      location: 'Saudi Arabia',
      company: 'Leotech Saudi Energy Company',
      industry: 'Energy & Maintenance Services',
      tech: 'Odoo ERP, HR, Projects, Finance, AMC',
      title: 'How Leotech Saudi Energy Connected HR, Projects, Finance and Maintenance Contracts in Odoo ERP',
      metricValue: '8+',
      metricNumeric: 8,
      metricPrefix: '',
      metricSuffix: '+',
      metricLabel: 'Odoo modules connected',
      pastelClass: 'csp-pastel-orange',
      description:
        'Leotech Saudi Energy Company runs project work and annual maintenance contracts (AMC) in Saudi Arabia. Its teams depend on a steady flow of staff, materials, tools and approvals, and management wanted a live view of project cost and company performance. Febno Technologies configured and customised Odoo ERP to run these operations in one system.',
      highlights: [
        'Connected 8+ Odoo ERP modules across HR, Finance, Inventory, and AMC tracking',
        'Live visibility into project costing, material approvals, and service contract margins',
        'Standardized executive dashboards across multi-site field operations in Saudi Arabia',
      ],
      visualHtml: `
        <svg width="240" height="90" viewBox="0 0 248 94" fill="none" role="img" aria-label="Leotech Saudi Energy Company logo">
          <path d="M40 16L62 28.5V53.5L40 66L18 53.5V28.5L40 16Z" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.4" />
          <path d="M43 26L31 44H41L37 57L50 39H40L43 26Z" fill="#EA580C" />
          <text x="78" y="44" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="25" font-weight="800" letter-spacing="0.04em" fill="#102B50">LEOTECH</text>
          <text x="79" y="61" font-family="Inter, sans-serif" font-size="10.2" font-weight="700" letter-spacing="0.14em" fill="#EA580C">SAUDI ENERGY COMPANY</text>
        </svg>
      `,
    },
    {
      id: 'mens-grooming-salon',
      category: 'Odoo ERP Success Stories',
      location: 'Oman',
      company: "Men's Grooming Salon",
      industry: 'Personal Care & Retail',
      tech: 'Odoo Online, Website, Appointments, POS, Sales',
      title: "How a Men's Salon in Oman Brought Online Booking, Walk-ins and POS into Odoo Online",
      metricValue: '2',
      metricNumeric: 2,
      metricPrefix: '',
      metricSuffix: '',
      metricLabel: 'Users',
      pastelClass: 'csp-pastel-lavender',
      description:
        "A single-branch men's grooming salon in Oman needed one system for appointments and day-to-day business. Febno Technologies implemented Odoo Online with Website, Appointments, Sales, Purchase and Point of Sale for a two-user team.",
      highlights: [
        'Unified online appointment booking with walk-in queue management',
        'Connected Point of Sale billing directly to daily sales and inventory purchasing',
        'Lightweight 2-user Odoo Online deployment tailored for rapid salon operations',
      ],
      visualHtml: `
        <svg width="220" height="84" viewBox="0 0 220 84" fill="none" role="img" aria-label="Odoo Online Salon">
          <rect x="24" y="14" width="172" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <text x="110" y="48" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="26" font-weight="800">
            <tspan fill="#714B67">o</tspan><tspan fill="#8F8F8F">doo</tspan><tspan fill="#E50070" font-size="13" dx="6">POS</tspan>
          </text>
        </svg>
      `,
    },
    {
      id: 'aero-door-freights',
      category: 'Email & Cloud Migration',
      location: 'Dubai, UAE',
      company: 'Aero Door Freights',
      industry: 'Freight Forwarding & Logistics',
      tech: 'Microsoft 365, GoDaddy Migration, Tenant Control',
      title: 'How Aero Door Freights Moved from GoDaddy-Hosted Email to Its Own Microsoft 365 Tenant',
      metricValue: '10',
      metricNumeric: 10,
      metricPrefix: '',
      metricSuffix: '',
      metricLabel: 'Mailboxes migrated',
      pastelClass: 'csp-pastel-blue',
      description:
        'Aero Door Freights, a Dubai freight forwarder, ran its email on a GoDaddy-managed Microsoft platform. To get direct control of its tenant, licences and security settings, it moved 10 mailboxes to a Microsoft 365 tenant of its own.',
      highlights: [
        'Migrated 10 business mailboxes from GoDaddy-managed environment to direct Microsoft 365',
        'Restored full administrator control over licensing, DNS, and security policies',
        'Zero lost shipment correspondence during cutover',
      ],
      visualHtml: `
        <svg width="220" height="86" viewBox="0 0 220 86" fill="none" role="img" aria-label="Aero Door Freights Microsoft 365">
          <rect x="22" y="15" width="176" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <rect x="42" y="31" width="11" height="11" fill="#F25022" />
          <rect x="55" y="31" width="11" height="11" fill="#7FBA00" />
          <rect x="42" y="44" width="11" height="11" fill="#00A4EF" />
          <rect x="55" y="44" width="11" height="11" fill="#FFB900" />
          <text x="78" y="48" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#102B50">AERO DOOR</text>
        </svg>
      `,
    },
    {
      id: 'westhill-international',
      category: 'Email & Cloud Migration',
      location: 'India',
      company: 'Westhill International',
      industry: 'Education Consultancy',
      tech: 'Google Workspace, Zoho Mail Migration',
      title: 'How Westhill International Moved Its Team from Google Workspace to Zoho Mail in One Week',
      metricValue: '13',
      metricNumeric: 13,
      metricPrefix: '',
      metricSuffix: '',
      metricLabel: 'Mailboxes migrated',
      pastelClass: 'csp-pastel-pink',
      description:
        'Westhill International, an Indian education consultancy supporting students applying overseas, communicates daily with students, universities and partners by email. To lower costs while keeping a reliable, secure platform, it moved its 13 mailboxes from Google Workspace to Zoho Mail.',
      highlights: [
        'Completed full 13-mailbox Google Workspace to Zoho Mail transition within one week',
        'Preserved university & student communication archives seamlessly',
        'Reduced recurring email licensing overhead without sacrificing security',
      ],
      visualHtml: `
        <svg width="232" height="86" viewBox="0 0 232 86" fill="none" role="img" aria-label="Westhill International Zoho Mail">
          <rect x="18" y="15" width="196" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <rect x="36" y="34" width="12" height="12" rx="2.5" stroke="#E42527" stroke-width="1.8" />
          <rect x="50" y="34" width="12" height="12" rx="2.5" stroke="#00A651" stroke-width="1.8" />
          <rect x="64" y="34" width="12" height="12" rx="2.5" stroke="#0088CE" stroke-width="1.8" />
          <text x="88" y="47" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#102B50">WESTHILL</text>
        </svg>
      `,
    },
    {
      id: 'ramad-pay',
      category: 'Zoho Implementation Success Stories',
      location: 'Minneapolis, United States',
      company: 'Ramad Pay',
      industry: 'Fintech & Payment Services',
      tech: 'Zoho CRM, Zoho Creator, Agent Onboarding',
      title: 'How Ramad Pay Digitised Agent Onboarding and Compliance on Zoho',
      metricValue: '2,000+',
      metricNumeric: 2000,
      metricPrefix: '',
      metricSuffix: '+',
      metricLabel: 'Agents and users supported',
      pastelClass: 'csp-pastel-mint',
      description:
        'Ramad Pay is a money transfer business based in Minneapolis, United States, with an agent network across Somalia. As the network grew past 2,000 agents, paper forms, manual checks and disconnected training slowed activation and made audits hard. Febno Technologies built a connected onboarding and compliance platform on Zoho.',
      highlights: [
        'Supports 2,000+ agents and platform users on a unified Zoho compliance stack',
        'Replaced paper forms and disconnected training with digital KYC verification',
        'Audit-ready partner onboarding workflows across international corridors',
      ],
      visualHtml: `
        <svg width="248" height="90" viewBox="0 0 268 94" fill="none" role="img" aria-label="Ramad Pay logo">
          <rect x="14" y="20" width="46" height="46" rx="14" fill="#059669" />
          <path d="M29 51V33h9.5c3.2 0 5.5 1.9 5.5 4.8 0 2.4-1.6 4.1-4 4.6l4.4 8.6h-4.5l-4-8h-3v8H29Zm3.9-11.2h5.1c1.3 0 2.2-.8 2.2-1.9s-.9-1.9-2.2-1.9h-5.1v3.8Z" fill="#FFFFFF" />
          <text x="74" y="49" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="25" font-weight="800" letter-spacing="-0.02em">
            <tspan fill="#102B50">RAMAD </tspan><tspan fill="#059669">PAY</tspan>
          </text>
          <text x="75" y="65" font-family="Inter, sans-serif" font-size="9.4" font-weight="600" letter-spacing="0.1em" fill="#526078">GLOBAL REMITTANCE &amp; FINTECH</text>
        </svg>
      `,
    },
    {
      id: 'safeway-groups',
      category: 'HR & Payroll Solutions',
      location: 'Abu Dhabi, UAE',
      company: 'Safeway Groups',
      industry: 'Interior Design & Fit-Out',
      tech: 'Zoho People, ZKTeco Biometric Devices',
      title: 'How Safeway Groups Automated Attendance Across Its Sites with Zoho People and Biometric Devices',
      metricValue: '100%',
      metricNumeric: 100,
      metricPrefix: '',
      metricSuffix: '%',
      metricLabel: 'Automated attendance capture',
      pastelClass: 'csp-pastel-blue',
      description:
        'Safeway Groups is an Abu Dhabi interior design and fit-out company established in 1985, with engineers, designers and project teams working across multiple sites. Attendance was tracked manually and overtime and grace-period rules were applied inconsistently. Febno Technologies implemented Zoho People integrated with ZKTeco biometric devices.',
      highlights: [
        '100% automated biometric attendance sync across Abu Dhabi project sites',
        'Standardized overtime and grace-period calculations inside Zoho People',
        'Eliminated manual timesheet reconciliation errors for HR teams',
      ],
      visualHtml: `
        <svg width="232" height="86" viewBox="0 0 232 86" fill="none" role="img" aria-label="Safeway Groups Zoho People">
          <rect x="18" y="15" width="196" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <circle cx="48" cy="43" r="14" fill="#EDF6FC" stroke="#102B50" stroke-width="1.8" />
          <path d="M43 43l3 3 7-7" stroke="#E50070" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <text x="72" y="48" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#102B50">SAFEWAY GROUPS</text>
        </svg>
      `,
    },
    {
      id: 'arabian-bedding',
      category: 'HR & Payroll Solutions',
      location: 'Dubai, UAE',
      company: 'Arabian Bedding Trading L.L.C',
      industry: 'Manufacturing & Retail Distribution',
      tech: 'Zoho People, Biometric Sync, Payroll',
      title: 'How Arabian Bedding Centralised Attendance and Cut Payroll Processing Time with Zoho People',
      metricValue: '~60%',
      metricNumeric: 60,
      metricPrefix: '~',
      metricSuffix: '%',
      metricLabel: 'Less payroll processing time',
      pastelClass: 'csp-pastel-pink',
      description:
        "Arabian Bedding Trading L.L.C manufactures and distributes mattresses, bedding and foam products in Dubai through wholesale and retail channels. Each branch and factory kept its own attendance database, and staff moved between stores. Febno Technologies implemented Zoho People connected to the company's biometric devices.",
      highlights: [
        'Centralized multi-branch factory and retail attendance into Zoho People',
        'Cut monthly payroll preparation time by ~60% through automated biometric sync',
        'Seamless tracking for staff rotating across Dubai wholesale & retail outlets',
      ],
      visualHtml: `
        <svg width="244" height="86" viewBox="0 0 244 86" fill="none" role="img" aria-label="Arabian Bedding Trading">
          <rect x="14" y="15" width="216" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <text x="122" y="47" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#102B50">ARABIAN BEDDING</text>
        </svg>
      `,
    },
    {
      id: 'fit-out-technical',
      category: 'Zoho Implementation Success Stories',
      location: '',
      company: 'Fit-out and technical services company',
      industry: 'Fit-Out & Technical Services',
      tech: 'Zoho Books Professional, Custom HTML Templates',
      title: 'How a Fit-out and Technical Services Company Got Custom Quotations and Invoices with Zoho Books',
      metricValue: 'Professional',
      metricNumeric: null,
      metricPrefix: '',
      metricSuffix: '',
      metricLabel: 'Zoho Books edition',
      pastelClass: 'csp-pastel-lavender',
      description:
        'A fit-out and technical services company needed Zoho Books to support sales operations, quotations, invoices and document management in its own layout. Febno Technologies set up Zoho Books Professional, built custom HTML quotation and invoice templates, and trained the team.',
      highlights: [
        'Configured Zoho Books Professional for end-to-end project quoting & invoicing',
        'Built custom HTML quotation and invoice layouts matching corporate branding',
        'Delivered hands-on finance & sales team onboarding',
      ],
      visualHtml: `
        <svg width="236" height="86" viewBox="0 0 236 86" fill="none" role="img" aria-label="Zoho Books Professional">
          <rect x="16" y="15" width="204" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <text x="118" y="47" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800">
            <tspan fill="#102B50">ZOHO BOOKS </tspan><tspan fill="#E50070">PRO</tspan>
          </text>
        </svg>
      `,
    },
    /* Page 2 verified ecosystem category stories */
    {
      id: 'retail-pos-automation',
      category: 'Business Automation',
      location: 'UAE',
      company: 'Multi-Branch Retail Group',
      industry: 'Retail & Distribution',
      tech: 'WaslaSoft POS, Automated Inventory',
      title: 'How a Multi-Branch Retail Operator Automated Inventory Sync & Billing with WaslaSoft POS',
      metricValue: '100%',
      metricNumeric: 100,
      metricPrefix: '',
      metricSuffix: '%',
      metricLabel: 'Real-time branch stock sync',
      pastelClass: 'csp-pastel-mint',
      description:
        'A multi-branch retail operator unified counter checkout, barcode stock control, and VAT reporting across outlets with WaslaSoft POS automation.',
      highlights: [
        'Offline-resilient POS checkout with centralized branch inventory sync',
        'Automated VAT invoicing and supplier reorder alerts',
      ],
      visualHtml: `
        <svg width="220" height="84" viewBox="0 0 220 84" fill="none" role="img" aria-label="WaslaSoft Retail POS">
          <rect x="20" y="14" width="180" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <text x="110" y="48" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800">
            <tspan fill="#1E3A8A">wasla</tspan><tspan fill="#1C9AD6">soft</tspan>
          </text>
        </svg>
      `,
    },
    {
      id: 'school-erp-management',
      category: 'School Management System',
      location: 'Oman',
      company: 'Private K-12 Academy',
      industry: 'Education',
      tech: 'Odoo Education, Fee Billing, Parent Portal',
      title: 'How a K-12 Academy Streamlined Admissions, Attendance and Fee Billing in One System',
      metricValue: '1',
      metricNumeric: 1,
      metricPrefix: '',
      metricSuffix: '',
      metricLabel: 'Unified academic & finance hub',
      pastelClass: 'csp-pastel-blue',
      description:
        'A regional school unified student admissions, daily attendance, timetable scheduling, and automated term fee invoicing on one cloud platform.',
      highlights: [
        'Connected admissions, classroom attendance, and automated fee reminders',
        'Transparent parent portal and real-time financial reconciliation',
      ],
      visualHtml: `
        <svg width="220" height="84" viewBox="0 0 220 84" fill="none" role="img" aria-label="School Management System">
          <rect x="20" y="14" width="180" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <text x="110" y="48" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#102B50">SCHOOL ERP HUB</text>
        </svg>
      `,
    },
    {
      id: 'biometric-access-logistics',
      category: 'Biometric Attendance & Access Control',
      location: 'Dubai, UAE',
      company: 'Regional Logistics Operator',
      industry: 'Warehousing & Logistics',
      tech: 'ZKTeco Biometric Devices, Zoho People',
      title: 'How a Multi-Warehouse Operator Synced Biometric Gate Access with Shift Attendance',
      metricValue: '24/7',
      metricNumeric: null,
      metricPrefix: '',
      metricSuffix: '',
      metricLabel: 'Live biometric gate sync',
      pastelClass: 'csp-pastel-orange',
      description:
        'Warehouse shift logs and biometric access terminals were connected directly to centralized HR schedules, eliminating manual punch exports.',
      highlights: [
        'Real-time push sync from warehouse ZKTeco terminals to shift schedules',
        'Automated overtime compliance across rotating logistics shifts',
      ],
      visualHtml: `
        <svg width="220" height="84" viewBox="0 0 220 84" fill="none" role="img" aria-label="Biometric Access Control">
          <rect x="20" y="14" width="180" height="56" rx="16" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <text x="110" y="48" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#102B50">BIOMETRIC SYNC</text>
        </svg>
      `,
    },
  ];

  /* 4 Featured Portfolio Slides (Ramad Pay + 3 verified implementations) */
  const FEATURED_PORTFOLIO = [
    {
      id: 'ramad-pay',
      company: 'Ramad Pay',
      meta: 'Minneapolis, United States | Fintech & Payment Services | Zoho Implementation Success Stories',
      title: 'How Ramad Pay Digitised Agent Onboarding and Compliance on Zoho',
      description:
        'Ramad Pay is a money transfer business based in Minneapolis, United States, with an agent network across Somalia. As the network grew past 2,000 agents, paper forms, manual checks and disconnected training slowed activation and made audits hard. Febno Technologies built a connected onboarding and compliance platform on Zoho.',
      benefit1Title: 'Agents and users supported',
      benefit1Desc: 'On a cloud platform built to scale with the network.',
      benefit2Title: 'Application processing time',
      benefit2Desc: 'Faster onboarding enabled quicker network growth.',
      visualHtml: ALL_CASE_STUDIES.find((c) => c.id === 'ramad-pay').visualHtml,
    },
    {
      id: 'holborn-assets',
      company: 'Holborn Assets',
      meta: 'Dubai, UAE | Wealth & Asset Management | Email & Cloud Migration',
      title: 'How Holborn Assets Moved Its Workspace and Google Vault Records to Microsoft 365',
      description:
        'Holborn Assets is a Dubai-based wealth and asset management firm with clients and teams in several regions. It needed a digital workspace that met stricter security and compliance needs, so it moved from Google Workspace to Microsoft 365, including the legal-hold and archive data held in Google Vault.',
      benefit1Title: 'Data integrity verified',
      benefit1Desc: '100% integrity across mailboxes and Google Vault compliance archives.',
      benefit2Title: 'Global team continuity',
      benefit2Desc: 'Zero downtime cutover across international advisory offices.',
      visualHtml: ALL_CASE_STUDIES.find((c) => c.id === 'holborn-assets').visualHtml,
    },
    {
      id: 'leotech-saudi',
      company: 'Leotech Saudi Energy Company',
      meta: 'Saudi Arabia | Energy & Maintenance Services | Odoo ERP Success Stories',
      title: 'How Leotech Saudi Energy Connected HR, Projects, Finance and Maintenance Contracts in Odoo ERP',
      description:
        'Leotech Saudi Energy Company runs project work and annual maintenance contracts (AMC) in Saudi Arabia. Its teams depend on a steady flow of staff, materials, tools and approvals, and management wanted a live view of project cost and company performance. Febno Technologies configured and customised Odoo ERP to run these operations in one system.',
      benefit1Title: '8+ Odoo modules connected',
      benefit1Desc: 'HR, field projects, finance, and AMC workflows unified on one platform.',
      benefit2Title: 'Live project visibility',
      benefit2Desc: 'Real-time tracking of project costs, approvals, and contract status.',
      visualHtml: ALL_CASE_STUDIES.find((c) => c.id === 'leotech-saudi').visualHtml,
    },
    {
      id: 'safeway-groups',
      company: 'Safeway Groups',
      meta: 'Abu Dhabi, UAE | Interior Design & Fit-Out | HR & Payroll Solutions',
      title: 'How Safeway Groups Automated Attendance Across Its Sites with Zoho People and Biometric Devices',
      description:
        'Safeway Groups is an Abu Dhabi interior design and fit-out company established in 1985, with engineers, designers and project teams working across multiple sites. Attendance was tracked manually and overtime and grace-period rules were applied inconsistently. Febno Technologies implemented Zoho People integrated with ZKTeco biometric devices.',
      benefit1Title: '100% Automated attendance capture',
      benefit1Desc: 'Direct biometric synchronization across multi-site engineering teams.',
      benefit2Title: 'Consistent payroll rules',
      benefit2Desc: 'Standardized overtime and grace-period policies in Zoho People.',
      visualHtml: ALL_CASE_STUDIES.find((c) => c.id === 'safeway-groups').visualHtml,
    },
  ];

  const PER_PAGE = 9;

  class CaseStudiesPage {
    constructor() {
      this.state = {
        category: 'All',
        query: '',
        page: 1,
        featuredIdx: 0,
      };

      this.tabsEl = document.getElementById('cspCategoryTabs');
      this.searchInput = document.getElementById('cspSearchInput');
      this.searchClear = document.getElementById('cspSearchClear');
      this.countNumEl = document.getElementById('cspCountNum');
      this.gridEl = document.getElementById('cspGrid');
      this.emptyEl = document.getElementById('cspEmptyState');
      this.clearFiltersBtn = document.getElementById('cspClearFiltersBtn');
      this.paginationEl = document.getElementById('cspPagination');
      this.resultsAnchor = document.getElementById('cspResultsAnchor');

      this.featBox = document.getElementById('cspFeaturedBox');
      this.featCounter = document.getElementById('cspFeaturedCounter');
      this.featProgress = document.getElementById('cspFeaturedProgress');
      this.featPrev = document.getElementById('cspFeatPrev');
      this.featNext = document.getElementById('cspFeatNext');

      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.animatedMetrics = new Set();

      this.init();
    }

    readUrlParams() {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category');
      const q = params.get('q');
      const page = parseInt(params.get('page') || '1', 10);
      const studyId = params.get('study');

      if (cat && CATEGORIES.includes(cat)) this.state.category = cat;
      if (q) this.state.query = q;
      if (!Number.isNaN(page) && page >= 1) this.state.page = page;

      if (this.searchInput && this.state.query) {
        this.searchInput.value = this.state.query;
        if (this.searchClear) this.searchClear.hidden = false;
      }

      if (studyId) {
        const match = ALL_CASE_STUDIES.find((c) => c.id === studyId);
        if (match) {
          setTimeout(() => this.openStudyModal(match, false), 80);
        }
      }
    }

    syncUrlParams(extraStudyId = null) {
      const params = new URLSearchParams();
      if (this.state.category !== 'All') params.set('category', this.state.category);
      if (this.state.query.trim()) params.set('q', this.state.query.trim());
      if (this.state.page > 1) params.set('page', String(this.state.page));
      if (extraStudyId) params.set('study', extraStudyId);
      const qs = params.toString();
      const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState({}, '', nextUrl);
    }

    getFilteredStudies() {
      const q = this.state.query.trim().toLowerCase();
      return ALL_CASE_STUDIES.filter((item) => {
        const catOk = this.state.category === 'All' || item.category === this.state.category;
        if (!catOk) return false;
        if (!q) return true;
        const haystack = [
          item.company,
          item.title,
          item.industry,
          item.location,
          item.tech,
          item.category,
          item.description,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    renderCategories() {
      if (!this.tabsEl) return;
      this.tabsEl.innerHTML = '';
      CATEGORIES.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `csp-cat-btn${this.state.category === cat ? ' is-active' : ''}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(this.state.category === cat));
        btn.textContent = cat;
        btn.addEventListener('click', () => {
          this.state.category = cat;
          this.state.page = 1;
          this.renderCategories();
          this.renderResults(true);
          this.syncUrlParams();
        });
        this.tabsEl.appendChild(btn);
      });
    }

    animateMetricEl(el, item) {
      if (item.metricNumeric === null || this.prefersReducedMotion || this.animatedMetrics.has(item.id)) {
        return;
      }
      this.animatedMetrics.add(item.id);

      const duration = 1200;
      const startTime = performance.now();
      const target = item.metricNumeric;
      const prefix = item.metricPrefix || '';
      const suffix = item.metricSuffix || '';
      el.textContent = `${prefix}0${suffix}`;

      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const val = Math.round(eased * target).toLocaleString('en-US');
        el.textContent = `${prefix}${val}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    renderResults(shouldScroll = false) {
      const filtered = this.getFilteredStudies();
      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
      if (this.state.page > totalPages) this.state.page = totalPages;

      if (this.countNumEl) {
        this.countNumEl.textContent = String(total);
      }
      const unitEl = document.getElementById('cspCountUnit');
      if (unitEl) {
        unitEl.textContent = total === 1 ? 'case study' : 'case studies';
      }

      const startIdx = (this.state.page - 1) * PER_PAGE;
      const pageItems = filtered.slice(startIdx, startIdx + PER_PAGE);

      if (this.emptyEl) this.emptyEl.hidden = total > 0;
      if (!this.gridEl) return;
      this.gridEl.innerHTML = '';

      pageItems.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'csp-card';
        card.setAttribute('role', 'listitem');
        card.style.setProperty('--csp-card-delay', `${(idx % 3) * 0.08}s`);

        const locationHtml = item.location
          ? `<span class="csp-location">
               <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                 <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/>
                 <circle cx="12" cy="10" r="3"/>
               </svg>
               <span>${item.location}</span>
             </span>`
          : '';

        const isTextMetric = item.metricNumeric === null;

        card.innerHTML = `
          <div class="csp-card-visual ${item.pastelClass}">
            <div class="csp-logo-stage">${item.visualHtml}</div>
          </div>
          <div class="csp-card-body">
            <div class="csp-meta-row">
              <span class="csp-cat-pill">${item.category}</span>
              ${locationHtml}
            </div>
            <span class="csp-company">${item.company}</span>
            <h3 class="csp-card-title">${item.title}</h3>
            <div class="csp-metric-strip">
              <span class="csp-metric-accent" aria-hidden="true"></span>
              <span class="csp-metric-val${isTextMetric ? ' is-text-metric' : ''}">${item.metricValue}</span>
              <span class="csp-metric-lbl">${item.metricLabel}</span>
            </div>
            <p class="csp-card-desc">${item.description}</p>
            <a href="case-studies.html?study=${item.id}" class="csp-read-btn" data-study-id="${item.id}">
              <span>Read Full Case Study</span>
              <svg class="csp-read-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12H19M19 12L13.5 6.5M19 12L13.5 17.5" />
              </svg>
            </a>
          </div>
        `;

        card.querySelector('.csp-read-btn')?.addEventListener('click', (e) => {
          e.preventDefault();
          this.openStudyModal(item, true);
        });

        this.gridEl.appendChild(card);

        const metricEl = card.querySelector('.csp-metric-val');
        if ('IntersectionObserver' in window) {
          const io = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  card.classList.add('is-revealed');
                  if (metricEl) this.animateMetricEl(metricEl, item);
                  io.unobserve(card);
                }
              });
            },
            { threshold: 0.1 }
          );
          io.observe(card);
        } else {
          card.classList.add('is-revealed');
        }
      });

      this.renderPagination(totalPages);

      if (shouldScroll && this.resultsAnchor) {
        const y = this.resultsAnchor.getBoundingClientRect().top + window.scrollY - 118;
        window.scrollTo({ top: Math.max(0, y), behavior: this.prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }

    renderPagination(totalPages) {
      if (!this.paginationEl) return;
      this.paginationEl.innerHTML = '';
      if (totalPages <= 1) return;

      const makeBtn = (label, targetPage, disabled, active = false) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `csp-page-btn${active ? ' is-active' : ''}`;
        btn.disabled = disabled;
        btn.innerHTML = label;
        if (active) btn.setAttribute('aria-current', 'page');
        btn.addEventListener('click', () => {
          this.state.page = targetPage;
          this.renderResults(true);
          this.syncUrlParams();
        });
        return btn;
      };

      this.paginationEl.appendChild(makeBtn('← Prev', this.state.page - 1, this.state.page <= 1));

      for (let p = 1; p <= totalPages; p += 1) {
        this.paginationEl.appendChild(makeBtn(String(p), p, false, p === this.state.page));
      }

      this.paginationEl.appendChild(makeBtn('Next →', this.state.page + 1, this.state.page >= totalPages));
    }

    renderFeaturedProject() {
      if (!this.featBox) return;
      const item = FEATURED_PORTFOLIO[this.state.featuredIdx];
      const total = FEATURED_PORTFOLIO.length;

      if (this.featCounter) {
        this.featCounter.textContent = `${String(this.state.featuredIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }
      if (this.featProgress) {
        this.featProgress.style.width = `${((this.state.featuredIdx + 1) / total) * 100}%`;
      }

      this.featBox.innerHTML = `
        <div class="csp-feat-grid">
          <div class="csp-feat-left">
            <span class="csp-feat-company">${item.company}</span>
            <div class="csp-feat-meta">${item.meta}</div>
            <h3 class="csp-feat-title">${item.title}</h3>
            <p class="csp-feat-desc">${item.description}</p>

            <div class="csp-feat-benefits-label">Results &amp; Benefits</div>
            <div class="csp-feat-benefits">
              <div class="csp-benefit-card">
                <span class="csp-benefit-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </span>
                <div>
                  <h4>${item.benefit1Title}</h4>
                  <p>${item.benefit1Desc}</p>
                </div>
              </div>
              <div class="csp-benefit-card">
                <span class="csp-benefit-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </span>
                <div>
                  <h4>${item.benefit2Title}</h4>
                  <p>${item.benefit2Desc}</p>
                </div>
              </div>
            </div>

            <div class="csp-feat-actions">
              <button type="button" class="csp-btn-primary" id="cspFeatSeeStudy">
                <span>See Full Case Study</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="M5 12H19M19 12L13.5 6.5M19 12L13.5 17.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <button type="button" class="csp-btn-secondary" id="cspFeatSimilar">Get Similar Project</button>
              <button type="button" class="csp-btn-secondary" id="cspFeatDemo">Request Custom Demo</button>
            </div>
          </div>

          <div class="csp-feat-right">
            ${item.visualHtml}
          </div>
        </div>
      `;

      document.getElementById('cspFeatSeeStudy')?.addEventListener('click', () => {
        const study = ALL_CASE_STUDIES.find((c) => c.id === item.id);
        if (study) this.openStudyModal(study, true);
      });
      document.getElementById('cspFeatSimilar')?.addEventListener('click', () => this.openConsultationModal());
      document.getElementById('cspFeatDemo')?.addEventListener('click', () => this.openConsultationModal());
    }

    openConsultationModal() {
      const modalBackdrop = document.getElementById('modalBackdrop');
      const modalBody = document.getElementById('modalBody');
      if (!modalBackdrop || !modalBody) return;

      modalBody.innerHTML = `
        <span class="modal-badge">Enterprise Consultation</span>
        <h2 class="modal-title" id="modalTitle">Talk to an Enterprise Consultant</h2>
        <p class="modal-sub">Share your requirements and our solutions architects will prepare a custom deployment plan.</p>
        <form class="modal-form" id="cspConsultForm">
          <input type="text" class="modal-input" placeholder="Full Name & Company" required />
          <input type="email" class="modal-input" placeholder="Work Email Address" required />
          <input type="text" class="modal-input" placeholder="Solution Focus (ERP, Zoho, M365, Biometrics)" required />
          <button type="submit" class="modal-submit">Request Consultation →</button>
        </form>
      `;

      modalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';

      document.getElementById('cspConsultForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        modalBody.innerHTML = `
          <span class="modal-badge">Confirmed</span>
          <h2 class="modal-title" id="modalTitle">Consultation Request Received</h2>
          <p class="modal-sub">Our solutions architect team will reach out shortly with tailored guidance.</p>
          <button type="button" class="modal-submit" id="cspDoneBtn" style="width:100%;">Back to Case Studies</button>
        `;
        document.getElementById('cspDoneBtn')?.addEventListener('click', () => {
          modalBackdrop.hidden = true;
          document.body.style.overflow = '';
        });
      });
    }

    openStudyModal(item, updateUrl = true) {
      const modalBackdrop = document.getElementById('modalBackdrop');
      const modalBody = document.getElementById('modalBody');
      if (!modalBackdrop || !modalBody) return;

      if (updateUrl) this.syncUrlParams(item.id);

      const highlightsHtml = item.highlights.map((h) => `<li>${h}</li>`).join('');
      const locText = item.location ? ` · ${item.location}` : '';

      modalBody.innerHTML = `
        <span class="modal-badge">${item.category}${locText}</span>
        <h2 class="modal-title" id="modalTitle">${item.title}</h2>
        <p class="modal-sub"><strong>${item.company}</strong> — ${item.description}</p>
        <ul class="modal-feature-list">${highlightsHtml}</ul>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:12px;background:#FFF0F6;margin-bottom:16px;">
          <span style="font-size:20px;font-weight:800;color:#E50070;">${item.metricValue}</span>
          <span style="font-size:13px;font-weight:700;color:#102B50;">${item.metricLabel}</span>
        </div>
        <button type="button" class="modal-submit" id="cspStudyQuoteBtn" style="width:100%;">Request Similar Implementation →</button>
      `;

      modalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';

      document.getElementById('cspStudyQuoteBtn')?.addEventListener('click', () => this.openConsultationModal());
    }

    setupEvents() {
      let debounceTimer = null;
      this.searchInput?.addEventListener('input', (e) => {
        const val = e.target.value;
        if (this.searchClear) this.searchClear.hidden = !val;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          this.state.query = val;
          this.state.page = 1;
          this.renderResults(false);
          this.syncUrlParams();
        }, 180);
      });

      this.searchClear?.addEventListener('click', () => {
        if (this.searchInput) this.searchInput.value = '';
        this.searchClear.hidden = true;
        this.state.query = '';
        this.state.page = 1;
        this.renderResults(false);
        this.syncUrlParams();
      });

      this.clearFiltersBtn?.addEventListener('click', () => {
        this.state.category = 'All';
        this.state.query = '';
        this.state.page = 1;
        if (this.searchInput) this.searchInput.value = '';
        if (this.searchClear) this.searchClear.hidden = true;
        this.renderCategories();
        this.renderResults(false);
        this.syncUrlParams();
      });

      this.featPrev?.addEventListener('click', () => {
        const total = FEATURED_PORTFOLIO.length;
        this.state.featuredIdx = (this.state.featuredIdx - 1 + total) % total;
        this.renderFeaturedProject();
      });

      this.featNext?.addEventListener('click', () => {
        const total = FEATURED_PORTFOLIO.length;
        this.state.featuredIdx = (this.state.featuredIdx + 1) % total;
        this.renderFeaturedProject();
      });

      document.getElementById('cspConsultantBtn')?.addEventListener('click', () => this.openConsultationModal());

      // Clear ?study param when closing modal
      document.getElementById('modalClose')?.addEventListener('click', () => this.syncUrlParams());
      document.getElementById('modalBackdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'modalBackdrop') this.syncUrlParams();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this.syncUrlParams();
      });
    }

    init() {
      this.readUrlParams();
      this.renderCategories();
      this.renderResults(false);
      this.renderFeaturedProject();
      this.setupEvents();
    }
  }

  global.CaseStudiesPage = CaseStudiesPage;

  document.addEventListener('DOMContentLoaded', () => {
    new CaseStudiesPage();
  });
})(window);
