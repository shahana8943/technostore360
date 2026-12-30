/* ==========================================================================
   TECHNOSTORE360 — VERIFIED PRODUCT CATALOG, BRANDS & CMS ADAPTER
   Source-of-truth adapter supporting live Strapi/CMS endpoints + verified local catalog
   ========================================================================== */

(function (global) {
  'use strict';

  const BRAND_LOGOS = {
    microsoft: 'https://t360strapi.blob.core.windows.net/server-media/brands/Microsoft_Logo_512px_d5cjhG8.png',
    zoho: 'https://t360strapi.blob.core.windows.net/server-media/brands/ZOHO_New.png',
    google: 'https://t360strapi.blob.core.windows.net/server-media/brands/Google-Logo-PNG-File-1_L8MRf5w.png',
  };

  /* All 39 unique enterprise catalogue brands (alphabetical, deduplicated) */
  const ALL_BRANDS = [
    'Acer',
    'Acronis',
    'Assa Abloy',
    'Casjet',
    'Dell',
    'Dinstar',
    'EasyPos',
    'Eltex',
    'Fanvil',
    'Flipkart',
    'Fortinet',
    'Generic',
    'Google Workspace',
    'Grandstream',
    'Hikvision',
    'Landi',
    'MEVA',
    'Microsoft',
    'Odoo',
    'Palo Alto Network',
    'Posway',
    'Primebook',
    'RETEK',
    'RETEK Xylem',
    'Ricoh',
    'SSL Certificates',
    'Samsung',
    'SiteLock',
    'SonicWall',
    'Sunmi',
    'Synology',
    'Tally',
    'Ubiquiti',
    'VT Headsets',
    'Vultr',
    'Wasla Soft',
    'Yealink',
    'Zoho',
    'ZKTeco',
  ];

  /* Universal Category Tab Definitions (exact routes & query filters) */
  const CATEGORIES = [
    { id: 'all', label: 'All', href: '/products', paramType: null, paramValue: null },
    { id: 'email-collab', label: 'Email & Collaboration', href: '/products?search=Universal-Email-Collab', paramType: 'search', paramValue: 'Universal-Email-Collab' },
    { id: 'sales-crm', label: 'Sales & CRM', href: '/products?search=Universal-Sales-CRM', paramType: 'search', paramValue: 'Universal-Sales-CRM' },
    { id: 'finance-erp', label: 'Finance & ERP', href: '/products?search=Universal-Finance-ERP', paramType: 'search', paramValue: 'Universal-Finance-ERP' },
    { id: 'security', label: 'Security & Identity', href: '/products?search=Universal-Security', paramType: 'search', paramValue: 'Universal-Security' },
    { id: 'hr-people', label: 'HR & People', href: '/products?search=Universal-HR-People', paramType: 'search', paramValue: 'Universal-HR-People' },
    { id: 'projects-apps', label: 'Projects & Apps', href: '/products?search=Universal-Projects-Apps', paramType: 'search', paramValue: 'Universal-Projects-Apps' },
    { id: 'electronics', label: 'Hardware & Devices', href: '/products?category=electronics', paramType: 'category', paramValue: 'electronics' },
  ];

  /* Regional currency configuration (INR primary, AED & OMR regional enterprise billing) */
  const CURRENCIES = {
    INR: { code: 'INR', label: 'INR', symbol: 'INR ', decimals: 2, rateFromInr: 1 },
    AED: { code: 'AED', label: 'AED', symbol: 'AED ', decimals: 2, rateFromInr: 0.0439 },
    OMR: { code: 'OMR', label: 'OMR', symbol: 'OMR ', decimals: 3, rateFromInr: 0.0046 },
    USD: { code: 'USD', label: 'USD', symbol: 'USD ', decimals: 2, rateFromInr: 0.01195 },
    EUR: { code: 'EUR', label: 'EUR', symbol: 'EUR ', decimals: 2, rateFromInr: 0.011 },
  };

  /* Verified local catalog built strictly from existing catalog & supplied product table */
  const VERIFIED_PRODUCTS = [
    {
      id: 'google-workspace-starter',
      sku: 'GWS-STARTER',
      name: 'Google Workspace Starter',
      brand: 'Google Workspace',
      brandKey: 'google',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: true,
      priceInr: 148.5,
      originalPriceInr: 270.0,
      discountLabel: 'Save 45%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-01',
      popularRank: 1,
      slug: null,
      detailUrl: null,
      features: [
        'Custom @company.com business Gmail',
        '30 GB pooled cloud Drive storage per user',
        'Google Docs, Sheets, Slides & HD Meet conferencing',
      ],
    },
    {
      id: 'microsoft-365-business-basic',
      sku: 'M365-BUS-BASIC',
      name: 'Microsoft 365 Business Basic',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: true,
      priceInr: 153.0,
      originalPriceInr: 170.0,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-02',
      popularRank: 2,
      slug: null,
      detailUrl: null,
      features: [
        'Web & mobile Word, Excel, PowerPoint & OneNote',
        'Microsoft Teams chat, calling & video meetings',
        '1 TB OneDrive storage & Exchange 50 GB mailbox',
      ],
    },
    {
      id: 'odoo-standard',
      sku: 'ODOO-STANDARD',
      name: 'Odoo Standard',
      brand: 'Odoo',
      brandKey: 'odoo',
      categoryLabel: 'Finance & ERP',
      universalTags: ['Universal-Finance-ERP', 'Universal-Sales-CRM', 'Universal-HR-People'],
      department: 'software',
      popular: true,
      priceInr: 580.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-20',
      popularRank: 3,
      slug: null,
      detailUrl: null,
      features: [
        'Access all standard Odoo ERP applications',
        'Cloud hosting, automated backups & upgrades included',
        'Double-entry accounting, CRM, inventory & sales pipelines',
      ],
    },
    {
      id: 'waslasoft-retail',
      sku: 'WASLA-RETAIL-POS',
      name: 'WaslaSoft Retail',
      brand: 'Wasla Soft',
      brandKey: 'wasla',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM', 'Universal-Finance-ERP'],
      department: 'software',
      popular: true,
      priceInr: 15000.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '',
      billing: 'One-time license',
      createdAt: '2026-02-18',
      popularRank: 4,
      slug: null,
      detailUrl: null,
      features: [
        'High-speed POS billing with offline resilience',
        'Multi-branch inventory sync & supplier management',
        'Built-in GST / VAT reporting & thermal receipt support',
      ],
    },
    {
      id: 'zoho-workplace-crm',
      sku: 'ZOHO-WPL-CRM',
      name: 'ZOHO Workplace & CRM',
      brand: 'Zoho',
      brandKey: 'zoho',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM', 'Universal-Email-Collab'],
      department: 'software',
      popular: true,
      priceInr: 210.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-24',
      popularRank: 5,
      slug: null,
      detailUrl: null,
      features: [
        'Business email, Cliq chat & cloud file collaboration',
        'Omnichannel CRM lead, deal & pipeline tracking',
        'Automated workflows & unified mobile productivity',
      ],
    },
    {
      id: 'office-365-extra-file-storage',
      sku: 'CFQ7TTC0LH09',
      name: 'Office 365 Extra File Storage',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Projects & Apps',
      universalTags: ['Universal-Projects-Apps', 'Universal-Email-Collab'],
      department: 'software',
      popular: false,
      priceInr: 13.45,
      originalPriceInr: 14.94,
      discountLabel: 'Save 10%',
      unit: '/ GB / month',
      billing: 'Billed annually',
      createdAt: '2026-02-10',
      popularRank: 18,
      slug: null,
      detailUrl: null,
      features: [
        'Expand SharePoint Online tenant storage capacity',
        'Seamless Microsoft 365 admin center provisioning',
      ],
    },
    {
      id: 'zoho-people',
      sku: 'ZOHO-PEOPLE',
      name: 'Zoho People',
      brand: 'Zoho',
      brandKey: 'zoho',
      categoryLabel: 'HR & People',
      universalTags: ['Universal-HR-People'],
      department: 'software',
      popular: true,
      priceInr: 47.92,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-15',
      popularRank: 7,
      slug: null,
      detailUrl: null,
      features: [
        'Employee onboarding, attendance & shift scheduling',
        'Leave approvals, performance reviews & HR self-service',
      ],
    },
    {
      id: 'microsoft-teams-essentials',
      sku: 'CFQ7TTC0J478',
      name: 'Microsoft Teams Essentials',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 93.15,
      originalPriceInr: 103.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-14',
      popularRank: 8,
      slug: null,
      detailUrl: null,
      features: [
        'Unlimited group video meetings up to 30 hours',
        '10 GB cloud storage per user & persistent team chat',
      ],
    },
    {
      id: 'zoho-workplace',
      sku: 'ZOHO-WORKPLACE',
      name: 'Zoho Workplace',
      brand: 'Zoho',
      brandKey: 'zoho',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 99.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-12',
      popularRank: 9,
      slug: null,
      detailUrl: null,
      features: [
        'Zoho Mail, WorkDrive, Writer, Sheet, Show & Cliq',
        'Unified enterprise collaboration dashboard',
      ],
    },
    {
      id: 'exchange-online-kiosk-cfq7ttc0lh0l-0001',
      sku: 'CFQ7TTC0LH0L-0001',
      name: 'Exchange Online Kiosk',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab'],
      department: 'software',
      popular: false,
      priceInr: 133.65,
      originalPriceInr: 148.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-28',
      popularRank: 10,
      slug: 'exchange-online-kiosk-cfq7ttc0lh0l-0001',
      detailUrl: 'https://www.technostore360.com/products/exchange-online-kiosk-cfq7ttc0lh0l-0001',
      features: [
        '2 GB mailbox & Outlook on the web for frontline teams',
        'Anti-malware and anti-spam filtering included',
      ],
    },
    {
      id: 'microsoft-cloud-pki-cfq7ttc0p4wt-0005',
      sku: 'CFQ7TTC0P4WT-0005',
      name: 'Microsoft Cloud PKI',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 133.65,
      originalPriceInr: 148.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-26',
      popularRank: 11,
      slug: 'microsoft-cloud-pki-cfq7ttc0p4wt-0005',
      detailUrl: 'https://www.technostore360.com/products/microsoft-cloud-pki-cfq7ttc0p4wt-0005',
      features: [
        'Cloud-managed public key infrastructure with Intune',
        'Automated certificate issuance and lifecycle renewal',
      ],
    },
    {
      id: 'microsoft-defender-endpoint-f1',
      sku: 'CFQ7TTC0M1-DEF-F1',
      name: 'Microsoft Defender for Endpoint F1',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 133.65,
      originalPriceInr: 148.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-24',
      popularRank: 12,
      slug: null,
      detailUrl: null,
      features: [
        'Frontline worker endpoint attack surface reduction',
        'Next-gen protection and centralized security portal',
      ],
    },
    {
      id: 'microsoft-defender-office-365-p1',
      sku: 'CFQ7TTC0LH16-MDO1',
      name: 'Microsoft Defender for Office 365 Plan 1',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security', 'Universal-Email-Collab'],
      department: 'software',
      popular: true,
      priceInr: 133.65,
      originalPriceInr: 148.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-05',
      popularRank: 6,
      slug: null,
      detailUrl: null,
      features: [
        'Safe Links & Safe Attachments phishing defense',
        'Real-time protection across Exchange, Teams & SharePoint',
      ],
    },
    {
      id: 'microsoft-viva-glint',
      sku: 'CFQ7TTC0VIVA-GLINT',
      name: 'Microsoft Viva Glint',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'HR & People',
      universalTags: ['Universal-HR-People'],
      department: 'software',
      popular: false,
      priceInr: 133.65,
      originalPriceInr: 148.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-22',
      popularRank: 13,
      slug: null,
      detailUrl: null,
      features: [
        'Continuous employee engagement surveys & people science',
        'Actionable leadership analytics inside Microsoft Teams',
      ],
    },
    {
      id: 'microsoft-intune-remote-help-flw',
      sku: 'CFQ7TTC0INT-RH-FLW',
      name: 'Microsoft Intune Remote Help for FLW',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 157.95,
      originalPriceInr: 175.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-22',
      popularRank: 14,
      slug: null,
      detailUrl: null,
      features: [
        'Cloud-based remote assistance for frontline devices',
        'Role-based access controls and compliance elevation',
      ],
    },
    {
      id: 'microsoft-defender-cloud-apps-f1',
      sku: 'CFQ7TTC0MDC-F1',
      name: 'Microsoft Defender for Cloud Apps F1',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 162.0,
      originalPriceInr: 180.0,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-20',
      popularRank: 15,
      slug: null,
      detailUrl: null,
      features: [
        'Cloud app discovery, shadow IT detection & CASB controls',
        'Data governance for frontline SaaS access',
      ],
    },
    {
      id: 'microsoft-365-f1-no-teams',
      sku: 'CFQ7TTC0M365-F1NT',
      name: 'Microsoft 365 F1 (no Teams)',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 170.1,
      originalPriceInr: 189.0,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-19',
      popularRank: 16,
      slug: null,
      detailUrl: null,
      features: [
        'Intune & Entra ID P1 management for frontline staff',
        'SharePoint & Viva Connections intranet access',
      ],
    },
    {
      id: 'microsoft-intune-plan-1-device',
      sku: 'CFQ7TTC0INT-P1D',
      name: 'Microsoft Intune Plan 1 Device',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 178.2,
      originalPriceInr: 198.0,
      discountLabel: 'Save 10%',
      unit: '/ device / month',
      billing: 'Billed annually',
      createdAt: '2026-01-18',
      popularRank: 17,
      slug: null,
      detailUrl: null,
      features: [
        'Unified MDM & MAM device policy enforcement per device',
        'Supports Windows, macOS, iOS and Android endpoints',
      ],
    },
    {
      id: 'zoho-campaigns',
      sku: 'ZOHO-CAMPAIGNS',
      name: 'Zoho Campaigns',
      brand: 'Zoho',
      brandKey: 'zoho',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 180.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ month',
      billing: 'Billed annually',
      createdAt: '2026-02-08',
      popularRank: 19,
      slug: 'zoho-campaigns',
      detailUrl: 'https://www.technostore360.com/products/zoho-campaigns',
      features: [
        'Automated email & SMS marketing journeys synced with CRM',
        'Deliverability analytics, A/B testing & subscriber segmentation',
      ],
    },
    {
      id: 'microsoft-intune-plan-2-flw',
      sku: 'CFQ7TTC0INT-P2FLW',
      name: 'Microsoft Intune Plan 2 for FLW',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 182.25,
      originalPriceInr: 202.5,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-16',
      popularRank: 20,
      slug: null,
      detailUrl: null,
      features: [
        'Specialty device & Microsoft Tunnel VPN management',
        'Advanced endpoint analytics add-on capabilities',
      ],
    },
    {
      id: 'microsoft-defender-for-business',
      sku: 'CFQ7TTC0MDB',
      name: 'Microsoft Defender for Business',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: true,
      priceInr: 202.5,
      originalPriceInr: 225.0,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-11',
      popularRank: 21,
      slug: null,
      detailUrl: null,
      features: [
        'Enterprise-grade EDR & ransomware mitigation for SMBs',
        'Automated investigation & threat vulnerability scoring',
      ],
    },
    {
      id: 'microsoft-defender-for-endpoint-p1',
      sku: 'CFQ7TTC0MDEP1',
      name: 'Microsoft Defender for Endpoint P1',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 202.5,
      originalPriceInr: 225.0,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-14',
      popularRank: 22,
      slug: null,
      detailUrl: null,
      features: [
        'Unified security platform with centralized attack surface rules',
        'Next-generation anti-malware across desktop & mobile OS',
      ],
    },
    {
      id: 'office-365-data-loss-prevention',
      sku: 'CFQ7TTC0LHSW-0001',
      name: 'Office 365 Data Loss Prevention',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security', 'Universal-Email-Collab'],
      department: 'software',
      popular: false,
      priceInr: 202.5,
      originalPriceInr: 225.0,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-01-12',
      popularRank: 23,
      slug: 'office-365-data-loss-prevention-cfq7ttc0lhsw-0001',
      detailUrl: 'https://www.technostore360.com/products/office-365-data-loss-prevention-cfq7ttc0lhsw-0001',
      features: [
        'Policy-driven sensitive info detection & leak prevention across Exchange & SharePoint',
        'Protects financial, PII and compliance documents automatically',
      ],
    },
    {
      id: 'microsoft-entra-internet-access-flw',
      sku: 'CFQ7TTC0ENTRA-IA',
      name: 'Microsoft Entra Internet Access for FLW',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 226.8,
      originalPriceInr: 252.0,
      discountLabel: 'Save 10%',
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-02-28',
      popularRank: 24,
      slug: 'microsoft-entra-internet-access-flw',
      detailUrl: null,
      features: [
        'Identity-centric Secure Web Gateway for SaaS & internet traffic',
        'Conditional Access policies bound to compliant user sessions',
      ],
    },
    {
      id: 'google-workspace-enterprise',
      sku: 'GWS-ENTERPRISE',
      name: 'Google Workspace Enterprise',
      brand: 'Google Workspace',
      brandKey: 'google',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Security'],
      department: 'software',
      popular: true,
      priceInr: 830.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-03',
      popularRank: 25,
      slug: 'google-workspace-enterprise',
      detailUrl: 'https://www.technostore360.com/products/google-workspace-enterprise',
      features: [
        'Enterprise Gmail, pooled cloud Drive storage & Vault eDiscovery',
        'DLP, S/MIME encryption, and advanced endpoint security',
      ],
    },
    {
      id: 'microsoft-365-business-standard-with-copilot-cfq7ttc0ldpb-001x',
      sku: 'CFQ7TTC0LDPB-001X',
      name: 'Microsoft 365 Business Standard with Copilot',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: true,
      priceInr: 1583.55,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-04',
      popularRank: 26,
      slug: 'microsoft-365-business-standard-with-copilot-cfq7ttc0ldpb-001x',
      detailUrl: 'https://www.technostore360.com/products/microsoft-365-business-standard-with-copilot-cfq7ttc0ldpb-001x',
      features: [
        'Desktop Word, Excel, PowerPoint & Teams with AI Copilot integrated',
        'Smart drafting, meeting recap & cross-app Microsoft 365 assistance',
      ],
    },
    {
      id: 'microsoft-defender-and-purview-suites-for-microsoft-365-business-premium-cfq7ttc10rsn-0003',
      sku: 'CFQ7TTC10RSN-0003',
      name: 'Microsoft Defender and Purview Suites for Microsoft 365 Business Premium',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 1012.5,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-05',
      popularRank: 27,
      slug: 'microsoft-defender-and-purview-suites-for-microsoft-365-business-premium-cfq7ttc10rsn-0003',
      detailUrl: 'https://www.technostore360.com/products/microsoft-defender-and-purview-suites-for-microsoft-365-business-premium-cfq7ttc10rsn-0003',
      features: [
        'Unified Defender threat defense & Purview compliance add-on',
        'Information protection, DLP, and insider risk controls',
      ],
    },
    {
      id: 'built-in-security-exchange-on-premises-mailboxes-add-on',
      sku: 'CFQ7TTC0LH12-EXOP-SEC',
      name: 'Built-in security Exchange on-premises mailboxes add-on',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 67.39,
      originalPriceInr: 74.88,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-06',
      popularRank: 28,
      slug: 'built-in-security-exchange-on-premises-mailboxes-add-on',
      detailUrl: null,
      features: [
        'Defender anti-malware & anti-spam cloud filtering for on-premises Exchange mailboxes',
        'Zero-day attachment and URL protection routed through Exchange Online Protection',
      ],
    },
    {
      id: 'microsoft-365-business-basic-no-teams-cfq7ttc0lh18-0001',
      sku: 'CFQ7TTC0LH18-0001',
      name: 'Microsoft 365 Business Basic (no Teams)',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 105.3,
      originalPriceInr: 117.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-07',
      popularRank: 29,
      slug: 'microsoft-365-business-basic-no-teams-cfq7ttc0lh18-0001',
      detailUrl: null,
      features: [
        'Web & mobile Word, Excel, PowerPoint, OneDrive (1 TB) and Exchange 50 GB mail without Teams',
        'Microsoft CSP SKU CFQ7TTC0LH18-0001 annual licensing option',
      ],
    },
    {
      id: 'microsoft-365-business-basic-no-teams-cfq7ttc0lh18-0002',
      sku: 'CFQ7TTC0LH18-0002',
      name: 'Microsoft 365 Business Basic (no Teams)',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 130.15,
      originalPriceInr: 144.61,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-08',
      popularRank: 30,
      slug: 'microsoft-365-business-basic-no-teams-cfq7ttc0lh18-0002',
      detailUrl: null,
      features: [
        'Web & mobile Word, Excel, PowerPoint, OneDrive (1 TB) and Exchange 50 GB mail without Teams',
        'Microsoft CSP SKU CFQ7TTC0LH18-0002 commercial licensing tier',
      ],
    },
    {
      id: 'microsoft-stream-plan-2-for-office-365-add-on',
      sku: 'CFQ7TTC0LH19-STRM2',
      name: 'Microsoft Stream Plan 2 for Office 365 Add-On',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 133.65,
      originalPriceInr: 148.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-09',
      popularRank: 31,
      slug: 'microsoft-stream-plan-2-for-office-365-add-on',
      detailUrl: null,
      features: [
        'Enterprise video hosting, deep speech-to-text search & automatic transcripts',
        'Face detection timeline & secure organization-wide video portals',
      ],
    },
    {
      id: 'multi-geo-capabilities-in-office-365',
      sku: 'CFQ7TTC0LH20-MGEO',
      name: 'Multi-Geo Capabilities in Office 365',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 133.65,
      originalPriceInr: 148.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-10',
      popularRank: 32,
      slug: 'multi-geo-capabilities-in-office-365',
      detailUrl: null,
      features: [
        'Store Exchange Online, OneDrive & SharePoint data at rest across chosen regional geographies',
        'Data residency compliance inside a single global Microsoft 365 tenant',
      ],
    },
    {
      id: 'exchange-online-archiving-for-exchange-online-cfq7ttc0lh0j-0001',
      sku: 'CFQ7TTC0LH0J-0001',
      name: 'Exchange Online Archiving for Exchange Online',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 202.5,
      originalPriceInr: 225.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-11',
      popularRank: 33,
      slug: 'exchange-online-archiving-for-exchange-online-cfq7ttc0lh0j-0001',
      detailUrl: 'https://www.technostore360.com/products/exchange-online-archiving-for-exchange-online-cfq7ttc0lh0j-0001',
      features: [
        'Cloud-based enterprise archiving, retention policies & in-place legal hold for Exchange Online mailboxes',
        'Unlimited auto-expanding archive capacity for compliant long-term email retention',
      ],
    },
    {
      id: 'exchange-online-archiving-for-exchange-server-cfq7ttc0lhq5-0001',
      sku: 'CFQ7TTC0LHQ5-0001',
      name: 'Exchange Online Archiving for Exchange Server',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Security'],
      department: 'software',
      popular: false,
      priceInr: 202.5,
      originalPriceInr: 225.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-12',
      popularRank: 34,
      slug: 'exchange-online-archiving-for-exchange-server-cfq7ttc0lhq5-0001',
      detailUrl: 'https://www.technostore360.com/products/exchange-online-archiving-for-exchange-server-cfq7ttc0lhq5-0001',
      features: [
        'Hybrid cloud email archiving add-on for on-premises Microsoft Exchange Server deployments',
        'Centralized eDiscovery, litigation hold & compliant message retention policies',
      ],
    },
    {
      id: 'microsoft-365-f1-cfq7ttc0mbmd-0002',
      sku: 'CFQ7TTC0MBMD-0002',
      name: 'Microsoft 365 F1',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Security', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 202.5,
      originalPriceInr: 225.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-13',
      popularRank: 35,
      slug: 'microsoft-365-f1-cfq7ttc0mbmd-0002',
      detailUrl: 'https://www.technostore365.com/products/microsoft-365-f1-cfq7ttc0mbmd-0002'.replace('365', '360'),
      features: [
        'Frontline worker suite with Microsoft Teams, SharePoint, Viva & Intune endpoint management',
        'Zero-trust Entra ID P1 identity protection across shared and mobile devices',
      ],
    },
    {
      id: 'office-365-f3-no-teams-cfq7ttc0lgzw-001f',
      sku: 'CFQ7TTC0LGZW-001F',
      name: 'Office 365 F3 (no Teams)',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 234.9,
      originalPriceInr: 261.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-14',
      popularRank: 36,
      slug: 'office-365-f3-no-teams-cfq7ttc0lgzw-001f',
      detailUrl: 'https://www.technostore360.com/products/office-365-f3-no-teams-cfq7ttc0lgzw-001f',
      features: [
        'Frontline productivity suite with 2 GB Exchange mailbox, 2 GB OneDrive & Power Platform access without Teams',
        'Includes web & mobile Office apps for task-focused shift workers',
      ],
    },
    {
      id: 'exchange-online-plan-1-cfq7ttc0lh16-0001',
      sku: 'CFQ7TTC0LH16-0001',
      name: 'Exchange Online (Plan 1)',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab'],
      department: 'software',
      popular: true,
      priceInr: 271.35,
      originalPriceInr: 301.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-15',
      popularRank: 37,
      slug: 'exchange-online-plan-1-cfq7ttc0lh16-0001',
      detailUrl: 'https://www.technostore360.com/products/exchange-online-plan-1-cfq7ttc0lh16-0001',
      features: [
        '50 GB business email mailbox, shared calendars, contacts & tasks via Outlook and Outlook on the web',
        'Custom domain email hosting with 99.9% uptime SLA and anti-malware protection',
      ],
    },
    {
      id: 'office-365-f3-cfq7ttc0lgzw-0001',
      sku: 'CFQ7TTC0LGZW-0001',
      name: 'Office 365 F3',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: true,
      priceInr: 271.35,
      originalPriceInr: 301.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-16',
      popularRank: 38,
      slug: 'office-365-f3-cfq7ttc0lgzw-0001',
      detailUrl: 'https://www.technostore360.com/products/office-365-f3-cfq7ttc0lgzw-0001',
      features: [
        'Includes Microsoft Teams, 2 GB Exchange mailbox, SharePoint intranet & Viva Connections for frontline staff',
        'Web & mobile Office apps with shift scheduling and workflow automation',
      ],
    },
    {
      id: 'teams-phone-standard-flw-cfq7ttc0lh0t-001d',
      sku: 'CFQ7TTC0LH0T-001D',
      name: 'Teams Phone Standard FLW',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 336.15,
      originalPriceInr: 373.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-17',
      popularRank: 39,
      slug: 'teams-phone-standard-flw-cfq7ttc0lh0t-001d',
      detailUrl: 'https://www.technostore360.com/products/teams-phone-standard-flw-cfq7ttc0lh0t-001d',
      features: [
        'Cloud PBX call control, call queues, auto-attendants & PSTN voice integration inside Microsoft Teams',
        'Tailored frontline telephony add-on supporting Direct Routing and Operator Connect',
      ],
    },
    {
      id: 'microsoft-365-e5-insider-risk-management-cfq7ttc0hd6s-0001',
      sku: 'CFQ7TTC0HD6S-0001',
      name: 'Microsoft 365 E5 Insider Risk Management',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security', 'Universal-Email-Collab'],
      department: 'software',
      popular: false,
      priceInr: 405.0,
      originalPriceInr: 450.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-18',
      popularRank: 40,
      slug: 'microsoft-365-e5-insider-risk-management-cfq7ttc0hd6s-0001',
      detailUrl: 'https://www.technostore360.com/products/microsoft-365-e5-insider-risk-management-cfq7ttc0hd6s-0001',
      features: [
        'Detect & investigate malicious or inadvertent data exfiltration across email, devices and cloud apps',
        'Microsoft Purview adaptive protection policies & privacy-preserving risk workflows',
      ],
    },
    {
      id: 'microsoft-365-e5-ediscovery-and-audit-cfq7ttc0hd6v-0001',
      sku: 'CFQ7TTC0HD6V-0001',
      name: 'Microsoft 365 E5 eDiscovery and Audit',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security', 'Universal-Email-Collab'],
      department: 'software',
      popular: false,
      priceInr: 405.0,
      originalPriceInr: 450.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-19',
      popularRank: 41,
      slug: 'microsoft-365-e5-ediscovery-and-audit-cfq7ttc0hd6v-0001',
      detailUrl: 'https://www.technostore360.com/products/microsoft-365-e5-ediscovery-and-audit-cfq7ttc0hd6v-0001',
      features: [
        'Purview eDiscovery (Premium) case workflows, legal hold & 10-year audit log retention',
        'End-to-end review across Exchange Online, Teams chats and SharePoint repositories',
      ],
    },
    {
      id: 'office-365-e1-no-teams-cfq7ttc0lf8q-001s',
      sku: 'CFQ7TTC0LF8Q-001S',
      name: 'Office 365 E1 (no Teams)',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Email & Collaboration',
      universalTags: ['Universal-Email-Collab', 'Universal-Projects-Apps'],
      department: 'software',
      popular: false,
      priceInr: 457.65,
      originalPriceInr: 508.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-20',
      popularRank: 42,
      slug: 'office-365-e1-no-teams-cfq7ttc0lf8q-001s',
      detailUrl: 'https://www.technostore360.com/products/office-365-e1-no-teams-cfq7ttc0lf8q-001s',
      features: [
        'Enterprise web Office apps, 50 GB Exchange mailbox, SharePoint & 1 TB+ OneDrive storage without Teams',
        'Enterprise SLA compliance for organizations using separate conferencing platforms',
      ],
    },
    {
      id: 'microsoft-365-e5-information-protection-and-governance-cfq7ttc0hd6t-0001',
      sku: 'CFQ7TTC0HD6T-0001',
      name: 'Microsoft 365 E5 Information Protection and Governance',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Security & Identity',
      universalTags: ['Universal-Security', 'Universal-Email-Collab'],
      department: 'software',
      popular: false,
      priceInr: 469.8,
      originalPriceInr: 522.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'Billed annually',
      createdAt: '2026-03-21',
      popularRank: 43,
      slug: 'microsoft-365-e5-information-protection-and-governance-cfq7ttc0hd6t-0001',
      detailUrl: 'https://www.technostore360.com/products/microsoft-365-e5-information-protection-and-governance-cfq7ttc0hd6t-0001',
      features: [
        'Automated data classification, sensitivity labeling, encryption & records management across M365',
        'Auto-labeling across Exchange Online, SharePoint, OneDrive and Windows endpoints',
      ],
    },
    {
      id: 'zoho-bigin',
      sku: 'ZOHO-BIGIN',
      name: 'Zoho Bigin',
      brand: 'Zoho',
      brandKey: 'zoho',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 420.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-22',
      popularRank: 44,
      slug: 'zoho-bigin',
      detailUrl: 'https://www.technostore360.com/products/zoho-bigin',
      features: [
        'Pipeline-centric CRM built for small businesses & fast-moving customer operations',
        'Built-in telephony, workflow automation & multi-pipeline deal tracking',
      ],
    },
    {
      id: 'zoho-crm',
      sku: 'ZOHO-CRM',
      name: 'Zoho CRM',
      brand: 'Zoho',
      brandKey: 'zoho',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 800.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-23',
      popularRank: 45,
      slug: 'zoho-crm',
      detailUrl: 'https://www.technostore360.com/products/zoho-crm',
      features: [
        'Omnichannel sales automation, lead scoring & custom deal workflows',
        'Real-time revenue forecasting, email insights & Zia AI sales assistant',
      ],
    },
    {
      id: 'dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0001',
      sku: 'CFQ7TTC0LH21-0001',
      name: 'Dynamics 365 Sales Enterprise Attach to Qualifying Dynamics 365 Base Offer',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 1666.93,
      originalPriceInr: 1852.15,
      discountLabel: null,
      unit: '/ user / month',
      billing: '',
      createdAt: '2026-03-24',
      popularRank: 46,
      slug: 'dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0001',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0001',
      features: [
        'Dynamics 365 Sales Enterprise attach license for qualifying Dynamics 365 base deployments',
        'Embedded Microsoft 365 collaboration, custom sales playbooks & pipeline intelligence',
      ],
    },
    {
      id: 'dynamics-365-sales-professional-attach-cfq7ttc0lh22-0001',
      sku: 'CFQ7TTC0LH22-0001',
      name: 'Dynamics 365 Sales Professional Attach to Qualifying Dynamics 365 Base Offer',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 1666.93,
      originalPriceInr: 1852.15,
      discountLabel: null,
      unit: '/ user / month',
      billing: '',
      createdAt: '2026-03-25',
      popularRank: 47,
      slug: 'dynamics-365-sales-professional-attach-cfq7ttc0lh22-0001',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-professional-attach-cfq7ttc0lh22-0001',
      features: [
        'Streamlined Dynamics 365 Sales Professional attach capacity for existing Dynamics base users',
        'Account, opportunity & quote lifecycle integrated natively with Outlook and Teams',
      ],
    },
    {
      id: 'zoho-crm-plus',
      sku: 'ZOHO-CRM-PLUS',
      name: 'Zoho CRM Plus',
      brand: 'Zoho',
      brandKey: 'zoho',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 2900.0,
      originalPriceInr: null,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-26',
      popularRank: 48,
      slug: 'zoho-crm-plus',
      detailUrl: 'https://www.technostore360.com/products/zoho-crm-plus',
      features: [
        'Unified customer experience platform uniting Sales, Marketing, Desk & Analytics',
        'Cross-team customer journey orchestration with Zia AI insights',
      ],
    },
    {
      id: 'dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0002',
      sku: 'CFQ7TTC0LH21-0002',
      name: 'Dynamics 365 Sales Enterprise Attach to Qualifying Dynamics 365 Base Offer',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 4045.95,
      originalPriceInr: 4495.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-27',
      popularRank: 49,
      slug: 'dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0002',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0002',
      features: [
        'Annual CSP tier for Dynamics 365 Sales Enterprise Attach with advanced forecasting & AI insights',
        'Seamless Microsoft Power Platform extensibility across enterprise teams',
      ],
    },
    {
      id: 'dynamics-365-sales-professional-attach-cfq7ttc0lh22-0002',
      sku: 'CFQ7TTC0LH22-0002',
      name: 'Dynamics 365 Sales Professional Attach to Qualifying Dynamics 365 Base Offer',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 4045.95,
      originalPriceInr: 4495.5,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-03-28',
      popularRank: 50,
      slug: 'dynamics-365-sales-professional-attach-cfq7ttc0lh22-0002',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-professional-attach-cfq7ttc0lh22-0002',
      features: [
        'Annual commercial CSP tier for Dynamics 365 Sales Professional Attach deployments',
        'Guided sales process automation and customizable executive dashboards',
      ],
    },
    {
      id: 'dynamics-365-sales-insights-cfq7ttc0lh23-0001',
      sku: 'CFQ7TTC0LH23-0001',
      name: 'Dynamics 365 Sales Insights',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 4164.82,
      originalPriceInr: 4627.58,
      discountLabel: null,
      unit: '/ user / month',
      billing: '',
      createdAt: '2026-03-29',
      popularRank: 51,
      slug: 'dynamics-365-sales-insights-cfq7ttc0lh23-0001',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-insights-cfq7ttc0lh23-0001',
      features: [
        'AI-driven conversation intelligence, predictive lead scoring & relationship health signals',
        'Automated call transcripts, talking points & next-best-action coaching',
      ],
    },
    {
      id: 'dynamics-365-sales-professional-cfq7ttc0lh24-0001',
      sku: 'CFQ7TTC0LH24-0001',
      name: 'Dynamics 365 Sales Professional',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 5416.27,
      originalPriceInr: 6018.08,
      discountLabel: null,
      unit: '/ user / month',
      billing: '',
      createdAt: '2026-03-30',
      popularRank: 52,
      slug: 'dynamics-365-sales-professional-cfq7ttc0lh24-0001',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-professional-cfq7ttc0lh24-0001',
      features: [
        'Core Dynamics 365 CRM base license for lead-to-cash workflow management',
        'Microsoft 365 & SharePoint document synchronization out of the box',
      ],
    },
    {
      id: 'dynamics-365-sales-enterprise-edition-cfq7ttc0lh25-0001',
      sku: 'CFQ7TTC0LH25-0001',
      name: 'Dynamics 365 Sales Enterprise Edition',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 8745.13,
      originalPriceInr: 9716.81,
      discountLabel: null,
      unit: '/ user / month',
      billing: '',
      createdAt: '2026-03-31',
      popularRank: 53,
      slug: 'dynamics-365-sales-enterprise-edition-cfq7ttc0lh25-0001',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-enterprise-edition-cfq7ttc0lh25-0001',
      features: [
        'Full enterprise CRM automation with unlimited custom entities, territory planning & playbooks',
        'Embedded Microsoft Sales Copilot assistance, sequence automation & revenue intelligence',
      ],
    },
    {
      id: 'dynamics-365-sales-insights-cfq7ttc0lh23-0002',
      sku: 'CFQ7TTC0LH23-0002',
      name: 'Dynamics 365 Sales Insights',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 10108.8,
      originalPriceInr: 11232.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-04-01',
      popularRank: 54,
      slug: 'dynamics-365-sales-insights-cfq7ttc0lh23-0002',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-insights-cfq7ttc0lh23-0002',
      features: [
        'Enterprise annual subscription for AI pipeline analytics, Who Knows Whom & predictive forecasting',
        'Deep telemetry across Dynamics 365 Sales Enterprise & Microsoft Exchange interactions',
      ],
    },
    {
      id: 'dynamics-365-sales-premium-cfq7ttc0lh26-0001',
      sku: 'CFQ7TTC0LH26-0001',
      name: 'Dynamics 365 Sales Premium',
      brand: 'Microsoft',
      brandKey: 'microsoft',
      categoryLabel: 'Sales & CRM',
      universalTags: ['Universal-Sales-CRM'],
      department: 'software',
      popular: false,
      priceInr: 10108.8,
      originalPriceInr: 11232.0,
      discountLabel: null,
      unit: '/ user / month',
      billing: 'billed annually',
      createdAt: '2026-04-02',
      popularRank: 55,
      slug: 'dynamics-365-sales-premium-cfq7ttc0lh26-0001',
      detailUrl: 'https://www.technostore360.com/products/dynamics-365-sales-premium-cfq7ttc0lh26-0001',
      features: [
        'Combines Dynamics 365 Sales Enterprise Edition with full AI-driven Sales Insights capabilities',
        'Unified coaching, relationship analytics, sales acceleration & automated lead prioritization',
      ],
    },
  ];

  /* Sales & CRM Page 1 exact Recommended order */
  const SALES_CRM_PAGE_1_SLUGS = [
    'zoho-bigin',
    'zoho-crm',
    'dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0001',
    'dynamics-365-sales-professional-attach-cfq7ttc0lh22-0001',
    'zoho-crm-plus',
    'dynamics-365-sales-enterprise-attach-cfq7ttc0lh21-0002',
    'dynamics-365-sales-professional-attach-cfq7ttc0lh22-0002',
    'dynamics-365-sales-insights-cfq7ttc0lh23-0001',
    'dynamics-365-sales-professional-cfq7ttc0lh24-0001',
    'dynamics-365-sales-enterprise-edition-cfq7ttc0lh25-0001',
    'dynamics-365-sales-insights-cfq7ttc0lh23-0002',
    'dynamics-365-sales-premium-cfq7ttc0lh26-0001',
  ];

  /* Default Recommended Page 1 priority order for /products */
  const RECOMMENDED_PAGE_1_SLUGS = [
    'exchange-online-archiving-for-exchange-online-cfq7ttc0lh0j-0001',
    'exchange-online-archiving-for-exchange-server-cfq7ttc0lhq5-0001',
    'microsoft-365-f1-cfq7ttc0mbmd-0002',
    'office-365-data-loss-prevention-cfq7ttc0lhsw-0001',
    'office-365-f3-no-teams-cfq7ttc0lgzw-001f',
    'exchange-online-plan-1-cfq7ttc0lh16-0001',
    'office-365-f3-cfq7ttc0lgzw-0001',
    'teams-phone-standard-flw-cfq7ttc0lh0t-001d',
    'microsoft-365-e5-insider-risk-management-cfq7ttc0hd6s-0001',
    'microsoft-365-e5-ediscovery-and-audit-cfq7ttc0hd6v-0001',
    'office-365-e1-no-teams-cfq7ttc0lf8q-001s',
    'microsoft-365-e5-information-protection-and-governance-cfq7ttc0hd6t-0001',
  ];

  VERIFIED_PRODUCTS.forEach((product) => {
    const pIdx = RECOMMENDED_PAGE_1_SLUGS.indexOf(product.slug || product.id);
    product.popularRank = pIdx >= 0 ? pIdx + 1 : 100 + Number(product.popularRank || 99);
  });

  function getSvgFallback(brandKey, brandName) {
    const key = (brandKey || '').toLowerCase();
    if (key === 'microsoft') {
      return `
        <svg width="136" height="64" viewBox="0 0 124 78" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Microsoft">
          <rect x="43" y="6" width="18" height="18" fill="#F25022"/>
          <rect x="63" y="6" width="18" height="18" fill="#7FBA00"/>
          <rect x="43" y="26" width="18" height="18" fill="#00A4EF"/>
          <rect x="63" y="26" width="18" height="18" fill="#FFB900"/>
          <text x="62" y="69" text-anchor="middle" fill="#526078" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="19.5" font-weight="600" letter-spacing="-0.4">Microsoft</text>
        </svg>`;
    }
    if (key === 'google') {
      return `
        <svg width="126" height="64" viewBox="0 0 110 78" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google Workspace">
          <path d="M74.4 25.3c0-1.4-.12-2.75-.35-4.05H55v7.67h10.9c-.47 2.53-1.9 4.68-4.04 6.12v5.08h6.54c3.83-3.53 6-8.72 6-14.82Z" fill="#4285F4"/>
          <path d="M55 45c5.47 0 10.06-1.81 13.4-4.9l-6.54-5.08c-1.81 1.21-4.13 1.93-6.86 1.93-5.28 0-9.75-3.56-11.35-8.35h-6.76v5.24C40.21 40.44 47.07 45 55 45Z" fill="#34A853"/>
          <path d="M43.65 28.6a11.96 11.96 0 0 1 0-7.6V15.76h-6.76a20.17 20.17 0 0 0 0 18.08l6.76-5.24Z" fill="#FBBC05"/>
          <path d="M55 12.65c2.97 0 5.64 1.02 7.74 3.03l5.8-5.8C65.05 6.62 60.46 4.6 55 4.6c-7.93 0-14.79 4.56-18.11 11.16l6.76 5.24c1.6-4.79 6.07-8.35 11.35-8.35Z" fill="#EA4335"/>
          <text x="55" y="70" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="21" font-weight="600" letter-spacing="-0.6">
            <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC05">o</tspan><tspan fill="#4285F4">g</tspan><tspan fill="#34A853">l</tspan><tspan fill="#EA4335">e</tspan>
          </text>
        </svg>`;
    }
    if (key === 'zoho') {
      return `
        <div class="pl-zoho-fallback" aria-label="Zoho">
          <svg width="54" height="22" viewBox="0 0 48 20" fill="none" aria-hidden="true">
            <rect x="1" y="3" width="10" height="10" rx="2" transform="rotate(-7 1 3)" fill="#FFFFFF" stroke="#E42527" stroke-width="1.7" />
            <rect x="12" y="2" width="10" height="10" rx="2" transform="rotate(6 12 2)" fill="#FFFFFF" stroke="#00A651" stroke-width="1.7" />
            <rect x="23" y="3.5" width="10" height="10" rx="2" transform="rotate(-5 23 3.5)" fill="#FFFFFF" stroke="#0088CE" stroke-width="1.7" />
            <rect x="34" y="2.5" width="10" height="10" rx="2" transform="rotate(7 34 2.5)" fill="#FFFFFF" stroke="#F7B500" stroke-width="1.7" />
          </svg>
          <span class="pl-zoho-word">ZOHO</span>
        </div>`;
    }
    if (key === 'odoo') {
      return `
        <svg width="132" height="50" viewBox="0 0 114 40" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Odoo">
          <circle cx="17" cy="22" r="9.5" stroke="#714B67" stroke-width="4"/>
          <circle cx="43" cy="22" r="9.5" stroke="#8F8F8F" stroke-width="4"/>
          <path d="M52.5 8v23" stroke="#8F8F8F" stroke-width="4" stroke-linecap="round"/>
          <circle cx="70" cy="22" r="9.5" stroke="#8F8F8F" stroke-width="4"/>
          <circle cx="96" cy="22" r="9.5" stroke="#8F8F8F" stroke-width="4"/>
        </svg>`;
    }
    if (key === 'wasla') {
      return `
        <svg width="146" height="62" viewBox="0 0 146 60" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="WaslaSoft">
          <text x="73" y="21" text-anchor="middle" fill="#1C9AD6" font-family="Segoe UI, Tahoma, sans-serif" font-size="16" font-weight="700">وصله سوفت</text>
          <text x="73" y="48" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" letter-spacing="-0.5">
            <tspan fill="#1E3A8A">wasla</tspan><tspan fill="#1C9AD6">soft</tspan>
          </text>
        </svg>`;
    }
    return `<span class="pl-brand-wordmark">${escapeHtml(brandName || 'TechnoStore360')}</span>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderBrandLogoHtml(product, eager = false) {
    const brandKey = (product.brandKey || '').toLowerCase();
    const imgUrl = product.logoUrl || BRAND_LOGOS[brandKey];
    const fallbackHtml = getSvgFallback(brandKey, product.brand);

    if (imgUrl) {
      return `
        <img
          src="${escapeHtml(imgUrl)}"
          alt="${escapeHtml(product.brand)} logo"
          class="pl-brand-logo-img"
          loading="${eager ? 'eager' : 'lazy'}"
          decoding="async"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
        />
        <span class="pl-brand-fallback" style="display:none">${fallbackHtml}</span>
      `;
    }
    return `<span class="pl-brand-fallback">${fallbackHtml}</span>`;
  }

  function convertInrPrice(inrAmount, currencyCode) {
    const cfg = CURRENCIES[currencyCode] || CURRENCIES.INR;
    return Number((Number(inrAmount) * cfg.rateFromInr).toFixed(cfg.decimals));
  }

  function formatMoney(amount, currencyCode) {
    const cfg = CURRENCIES[currencyCode] || CURRENCIES.INR;
    const formatted = Number(amount).toLocaleString('en-IN', {
      minimumFractionDigits: cfg.decimals,
      maximumFractionDigits: cfg.decimals,
    });
    return `${cfg.symbol}${formatted}`;
  }

  function normalizeCmsRecord(raw) {
    const attrs = raw.attributes || raw;
    const brandName = attrs.brand?.data?.attributes?.name || attrs.brand || 'Microsoft';
    const priceInr = Number(attrs.selling_price ?? attrs.priceInr ?? attrs.price ?? 0);
    const originalPriceInr = attrs.original_price != null ? Number(attrs.original_price) : attrs.originalPriceInr ?? null;
    const slug = attrs.slug || null;
    return {
      id: attrs.sku || slug || String(raw.id),
      sku: attrs.sku || String(raw.id || ''),
      name: attrs.name || attrs.title || 'Enterprise License',
      brand: brandName,
      brandKey: brandName.toLowerCase().includes('google')
        ? 'google'
        : brandName.toLowerCase().includes('zoho')
          ? 'zoho'
          : brandName.toLowerCase().includes('odoo')
            ? 'odoo'
            : brandName.toLowerCase().includes('wasla')
              ? 'wasla'
              : brandName.toLowerCase(),
      categoryLabel: attrs.category?.data?.attributes?.name || attrs.categoryLabel || 'Software Solutions',
      universalTags: Array.isArray(attrs.universalTags) ? attrs.universalTags : [],
      department: attrs.department || 'software',
      popular: Boolean(attrs.popular),
      priceInr,
      originalPriceInr,
      discountLabel:
        originalPriceInr && originalPriceInr > priceInr
          ? `Save ${Math.round(((originalPriceInr - priceInr) / originalPriceInr) * 100)}%`
          : null,
      unit: attrs.unit || '/ user / month',
      billing: attrs.billing || 'Billed annually',
      createdAt: attrs.publishedAt || '2026-01-01',
      popularRank: Number(attrs.rank || 999),
      slug,
      detailUrl: slug ? `https://www.technostore360.com/products/${slug}` : null,
      logoUrl: attrs.brand?.data?.attributes?.logo?.data?.attributes?.url || null,
      features: Array.isArray(attrs.features) ? attrs.features : [],
    };
  }

  /* Optional live CMS/API loader with verified local catalog fallback */
  async function loadCatalog(options = {}) {
    const apiEndpoint = options.apiUrl || global.TECHNOSTORE_CMS_API || '';
    if (apiEndpoint) {
      try {
        const res = await fetch(apiEndpoint, { headers: { Accept: 'application/json' } });
        if (res.ok) {
          const payload = await res.json();
          const list = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : [];
          if (list.length > 0) {
            return {
              source: 'cms',
              products: list.map(normalizeCmsRecord),
              totalCount: payload?.meta?.pagination?.total || list.length,
            };
          }
        }
      } catch (_) {
        /* Fallback cleanly to bundled verified catalog when offline */
      }
    }

    return {
      source: 'local-verified',
      products: VERIFIED_PRODUCTS.slice(),
      totalCount: VERIFIED_PRODUCTS.length,
    };
  }

  function getProductSlug(product) {
    return product.slug || product.id;
  }

  function getProductHref(product) {
    const slug = getProductSlug(product);
    if (window.location.protocol === 'file:') {
      return `product-detail.html?slug=${encodeURIComponent(slug)}`;
    }
    return `/products/${encodeURIComponent(slug)}`;
  }

  /* Verified rich detail profiles keyed by slug/id; dynamic fallback for all other catalog SKUs */
  const DETAIL_PROFILES = {
    'exchange-online-kiosk-cfq7ttc0lh0l-0001': {
      displayTitle: 'Exchange Online Kiosk – Yearly',
      shortDescription:
        'Exchange Online Kiosk: a small 2 GB business mailbox with email, calendar, contacts and tasks for deskless and light-use staff.',
      plans: [
        {
          id: 'yearly',
          label: 'Yearly',
          priceInr: 133.65,
          originalPriceInr: 148.5,
          discountPct: 10,
          unit: '/ user / month',
          annualTotalPerUnitInr: 1603.8,
          billingSummary: 'Billed yearly at INR 1,603.80 per user.',
          billingTerm: 'Yearly',
        },
      ],
      summaryParagraphs: [
        'Not every employee needs a 50 GB mailbox. For staff who only check email occasionally, Exchange Online Kiosk offers a business-class mailbox at the lightest end of the range.',
        "What you get: one Exchange mailbox with email, calendar, contacts and tasks. Microsoft's limits table sets the Kiosk mailbox at 2 GB, with warning and send-block thresholds just under that, and a UK government marketplace listing says it includes anti-malware and spam filtering.",
        'It is aimed at deskless workers.',
        'What to check before buying: the 2 GB limit is firm, and Kiosk has fewer features than Exchange Online Plan 1, so confirm which features your staff rely on, such as archiving or larger attachments.',
        'Frontline suites such as Office 365 F3 already include a Kiosk mailbox, so check you are not duplicating it.',
        'Ask us to confirm eligibility, quantity, term, billing and current price.',
        'First steps after you get the licence: assign it to the right users, tell them about the mailbox size and set up mobile access where supported.',
        'Buy from TechnoStore360, run by Febno Technologies.',
      ],
      partnerLink: { label: 'Febno Technologies — Microsoft Solutions Partner', url: 'https://www.febno.com/microsoft' },
      specs: [
        { label: 'Category', value: 'Software Solutions' },
        { label: 'Publisher / Brand', value: 'Microsoft' },
        { label: 'License Type', value: 'Cloud / SaaS' },
        { label: 'Product Name', value: 'Exchange Online Kiosk' },
        { label: 'Mailbox Capacity', value: '2 GB' },
        { label: 'Billing Term', value: 'Yearly' },
      ],
      faqs: [
        {
          q: 'How big is the mailbox?',
          a: 'Microsoft lists 2 GB for the Kiosk mailbox. Ask us if that suits your users.',
        },
        {
          q: 'Who is it for?',
          a: 'It is aimed at deskless workers and light-use staff who only check company email occasionally and do not need a 50 GB mailbox.',
        },
        {
          q: 'What does it include?',
          a: 'One Exchange business mailbox with email, calendar, contacts and tasks, plus anti-malware and spam filtering.',
        },
        {
          q: 'Is it in Office 365 F3?',
          a: 'Yes. Frontline suites such as Office 365 F3 already include a Kiosk mailbox, so verify your licensing before buying standalone seats.',
        },
        {
          q: 'How does it differ from Plan 1?',
          a: 'The 2 GB mailbox limit is firm, and Kiosk offers fewer features than Exchange Online Plan 1 — excluding capabilities like archiving and larger mailbox limits.',
        },
        {
          q: 'Why choose TechnoStore360 to buy Exchange Online Kiosk?',
          a: 'TechnoStore360, run by Febno Technologies, provides authorized Microsoft provisioning, direct cloud tenant assignment, and GST / VAT compliant corporate invoicing.',
        },
      ],
      relatedSlugs: [
        'google-workspace-enterprise',
        'zoho-workplace',
        'microsoft-365-business-standard-with-copilot-cfq7ttc0ldpb-001x',
        'microsoft-defender-and-purview-suites-for-microsoft-365-business-premium-cfq7ttc10rsn-0003',
      ],
    },
  };

  function getTrustIndicators(product) {
    const brandName = product.brand || 'Enterprise';
    const isSaaS = (product.department || 'software') === 'software';
    const first =
      brandName === 'Microsoft'
        ? 'Authorized Microsoft License Provisioning'
        : `Authorized ${brandName} ${isSaaS ? 'License Provisioning' : 'Enterprise Partner'}`;
    const second = isSaaS
      ? 'Instant Cloud Activation & Direct Tenant Assignment'
      : 'Verified Regional Fulfillment & Technical Deployment';
    return [first, second, 'Official Tax Invoicing with GST / VAT Input Credit'];
  }

  function buildProductDetail(product, catalogList) {
    const slug = getProductSlug(product);
    const custom = DETAIL_PROFILES[slug] || DETAIL_PROFILES[product.id];

    const discountPct =
      product.originalPriceInr && product.originalPriceInr > product.priceInr
        ? Math.round(((product.originalPriceInr - product.priceInr) / product.originalPriceInr) * 100)
        : null;

    const isMonthlyUnit = String(product.unit || '').includes('/ month');
    const isAnnualBilling = String(product.billing || '').toLowerCase().includes('annual') || String(product.billing || '').toLowerCase().includes('year');
    const annualPerUnit = isMonthlyUnit && isAnnualBilling ? Number((product.priceInr * 12).toFixed(2)) : null;

    const plans = custom?.plans || [
      {
        id: isAnnualBilling ? 'yearly' : 'standard',
        label: isAnnualBilling ? 'Yearly' : product.billing || 'Standard License',
        priceInr: product.priceInr,
        originalPriceInr: product.originalPriceInr,
        discountPct,
        unit: product.unit || '',
        annualTotalPerUnitInr: annualPerUnit,
        billingSummary: annualPerUnit
          ? `Billed yearly at ${formatMoney(annualPerUnit, 'INR')} per ${String(product.unit || '').includes('device') ? 'device' : 'user'}.`
          : product.billing || 'Verified license term.',
        billingTerm: isAnnualBilling ? 'Yearly' : product.billing || 'One-time license',
      },
    ];

    const specs = custom?.specs || [
      { label: 'Category', value: product.categoryLabel || 'Software Solutions' },
      { label: 'Publisher / Brand', value: product.brand },
      { label: 'License Type', value: product.department === 'electronics' ? 'Enterprise Hardware' : 'Cloud / SaaS' },
      { label: 'Product Name', value: product.name },
      { label: 'SKU Reference', value: product.sku || slug.toUpperCase() },
      { label: 'Billing Term', value: plans[0].billingTerm },
    ];

    const faqs = custom?.faqs || [
      {
        q: `What is included in ${product.name}?`,
        a:
          product.features && product.features.length
            ? `${product.name} includes: ${product.features.join('; ')}.`
            : `${product.name} is supplied as an official ${product.brand} corporate subscription through TechnoStore360.`,
      },
      {
        q: `How is ${product.name} licensed and billed?`,
        a: `Pricing starts at ${formatMoney(product.priceInr, 'INR')}${product.unit ? ` ${product.unit}` : ''}. ${plans[0].billingSummary}`,
      },
      {
        q: 'Does TechnoStore360 provide GST or VAT invoices?',
        a: 'Yes. Every corporate purchase includes official regional tax invoicing with GST / VAT input credit documentation.',
      },
      {
        q: 'Can I request a custom quote for multi-user or volume deployment?',
        a: 'Yes. Adjust your user/seat quantity and use the Request Quote button to submit requirements directly to our enterprise sales team.',
      },
    ];

    const summaryParagraphs = custom?.summaryParagraphs || [
      `${product.name} by ${product.brand} is available through TechnoStore360 for corporate procurement and streamlined tenant provisioning.`,
      ...(product.features || []).map((f) => f),
      'Ask our specialists to confirm seat eligibility, quantity tiers, contract term, and localized regional billing before deployment.',
      'Buy from TechnoStore360, operated by Febno Technologies.',
    ];

    let relatedProducts = [];
    if (custom?.relatedSlugs) {
      relatedProducts = custom.relatedSlugs
        .map((relSlug) => catalogList.find((p) => getProductSlug(p) === relSlug || p.id === relSlug))
        .filter(Boolean);
    }
    if (relatedProducts.length < 4) {
      const seen = new Set([getProductSlug(product), ...relatedProducts.map(getProductSlug)]);
      const sameCategory = catalogList.filter(
        (p) => !seen.has(getProductSlug(p)) && (p.categoryLabel === product.categoryLabel || p.brand === product.brand)
      );
      const fallbackOthers = catalogList.filter((p) => !seen.has(getProductSlug(p)));
      for (const candidate of [...sameCategory, ...fallbackOthers]) {
        if (relatedProducts.length >= 4) break;
        const s = getProductSlug(candidate);
        if (!seen.has(s)) {
          seen.add(s);
          relatedProducts.push(candidate);
        }
      }
    }

    return {
      product,
      slug,
      displayTitle: custom?.displayTitle || (isAnnualBilling && !String(product.name).toLowerCase().includes('yearly') ? product.name : product.name),
      shortDescription:
        custom?.shortDescription ||
        (product.features && product.features.length
          ? `${product.name}: ${product.features.join('. ')}.`
          : `${product.name} enterprise license provisioned through TechnoStore360.`),
      plans,
      summaryParagraphs,
      partnerLink: custom?.partnerLink || null,
      specs,
      faqs,
      trustIndicators: getTrustIndicators(product),
      relatedProducts,
    };
  }

  async function loadProductBySlug(slugOrId) {
    const cleanTarget = decodeURIComponent(String(slugOrId || '')).trim().toLowerCase();
    const { products, source } = await loadCatalog();
    const found =
      products.find((p) => getProductSlug(p).toLowerCase() === cleanTarget || p.id.toLowerCase() === cleanTarget) ||
      products.find((p) => p.slug === 'exchange-online-kiosk-cfq7ttc0lh0l-0001') ||
      products[0];
    return {
      source,
      catalog: products,
      detail: buildProductDetail(found, products),
    };
  }

  function getDiscountBadge(product) {
    if (product.discountLabel) return product.discountLabel;
    if (product.originalPriceInr != null && Number(product.originalPriceInr) > Number(product.priceInr)) {
      const pct = Math.round(((Number(product.originalPriceInr) - Number(product.priceInr)) / Number(product.originalPriceInr)) * 100);
      return pct > 0 ? `Save ${pct}%` : null;
    }
    return null;
  }

  global.TechnoStoreCatalog = {
    ALL_BRANDS,
    CATEGORIES,
    CURRENCIES,
    BRAND_LOGOS,
    VERIFIED_PRODUCTS,
    SALES_CRM_PAGE_1_SLUGS,
    renderBrandLogoHtml,
    convertInrPrice,
    formatMoney,
    getDiscountBadge,
    loadCatalog,
    loadProductBySlug,
    getProductSlug,
    getProductHref,
    escapeHtml,
  };
})(window);
