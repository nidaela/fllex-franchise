export type DeepDive = {
  id: string;
  title: string;
  subtitle: string;
  kpis: string[];
  implNotes: string;
  howItWorks: { label: string; value: string }[]; // pares "Who/Pain/How/Features/Outcomes"
  panels: {
    title: "Privacy & Compliance" | "Customer Experience" | "Integration";
    text: string;
  }[];
};

export const deepDive: DeepDive[] = [
  {
    id: "retailers",
    title: "For Retailers",
    subtitle:
      "Turn point-of-sale approvals into completed checkouts with one-tap enrollment and clear consent.",
    kpis: ["Checkout conversion", "Approval-to-activation rate", "Time-to-fund"],
    implNotes:
      "Embed the widget in PDP and checkout; use the explainer modal before any lock action.",
    howItWorks: [
      { label: "Who", value: "Phone stores, electronics chains, marketplace sellers." },
      { label: "Pain", value: "Customers drop off when extra steps or paper contracts appear." },
      {
        label: "How GetMobi helps",
        value:
          "Pre-approved device lock profile + instant QR consent + transparent repayment simulator at checkout.",
      },
      {
        label: "Features",
        value:
          "SDK for POS apps, iFrame checkout module, consent log, multilingual screens, offline fallback.",
      },
      {
        label: "Outcomes",
        value: "Higher conversion, lower manual review, fewer returns on financed orders.",
      },
    ],
    panels: [
      {
        title: "Privacy & Compliance",
        text: "No personal data extraction; consent receipts and audit logs by IMEI/SKU. Configurable grace periods and emergency access per local law.",
      },
      {
        title: "Customer Experience",
        text: "Plain-language screens, icon-led education, and a preview of lock states before purchase. One-tap reactivation after payment.",
      },
      {
        title: "Integration",
        text: "REST/webhooks, batch CSV, and SDKs for POS/app. Sandbox with test IMEIs to validate policies before go-live.",
      },
    ],
  },
  {
    id: "distributors",
    title: "For Distributors",
    subtitle:
      "Reduce in-transit losses and accelerate stock rotation with lock-backed inventory modes.",
    kpis: ["Shrinkage rate", "Days-in-inventory", "Consignment recovery time"],
    implNotes: "Start with pilot lanes; tag devices by lot to trace exceptions quickly.",
    howItWorks: [
      { label: "Who", value: "Importers, wholesalers, corporate resellers." },
      { label: "Pain", value: "Leakage during last-mile and consignment shipments." },
      {
        label: "How",
        value: "IMEI batch onboarding + geo-window unlock + timed demo mode that auto-relocks.",
      },
      {
        label: "Features",
        value:
          "Batch CSV/API, warehouse scanner app, audit trail per IMEI, role-based unlock tokens.",
      },
      {
        label: "Outcomes",
        value: "Better chain-of-custody, faster sell-through for demo stock, fewer write-offs.",
      },
    ],
    panels: [
      {
        title: "Privacy & Compliance",
        text: "No personal data extraction; consent receipts and audit logs by IMEI/SKU. Configurable grace periods and emergency access per local law.",
      },
      {
        title: "Customer Experience",
        text: "Plain-language screens, icon-led education, and a preview of lock states before purchase. One-tap reactivation after payment.",
      },
      {
        title: "Integration",
        text: "REST/webhooks, batch CSV, and SDKs for POS/app. Sandbox with test IMEIs to validate policies before go-live.",
      },
    ],
  },
  {
    id: "microfinance",
    title: "For Microfinance",
    subtitle:
      "Lift recoveries ethically with reminder nudges and graduated restrictions that preserve dignity.",
    kpis: ["NPL", "Roll rate 30→60", "Self-cure within 7 days"],
    implNotes: "Align messages with consumer-protection scripts; publish consent receipts.",
    howItWorks: [
      { label: "Who", value: "MFIs offering handset-linked microloans." },
      { label: "Pain", value: "High field collection costs and long delinquency tails." },
      {
        label: "How",
        value:
          "SMS + lock-screen education + grace periods + partial-function modes (emergency calls, wallet).",
      },
      {
        label: "Features",
        value: "Local language templates, holiday calendars, hardship flows, agent unlock codes.",
      },
      {
        label: "Outcomes",
        value: "Fewer home visits, faster self-cure, improved customer satisfaction.",
      },
    ],
    panels: [
      {
        title: "Privacy & Compliance",
        text: "No personal data extraction; consent receipts and audit logs by IMEI/SKU. Configurable grace periods and emergency access per local law.",
      },
      {
        title: "Customer Experience",
        text: "Plain-language screens, icon-led education, and a preview of lock states before purchase. One-tap reactivation after payment.",
      },
      {
        title: "Integration",
        text: "REST/webhooks, batch CSV, and SDKs for POS/app. Sandbox with test IMEIs to validate policies before go-live.",
      },
    ],
  },
  {
    id: "banks",
    title: "For Banks",
    subtitle: "Mitigate defaults on device-secured credit lines without repossession friction.",
    kpis: ["LGD", "Days-past-due", "Promise-to-pay kept"],
    implNotes: "Run A/B by risk bucket; keep emergency access whitelisted per regulation.",
    howItWorks: [
      { label: "Who", value: "Retail banks, digital lenders, credit unions." },
      { label: "Pain", value: "Rising charge-offs and slow collateral recovery." },
      {
        label: "How",
        value:
          "Policy engine triggers graduated lock when risk thresholds hit; instant reactivation after payment.",
      },
      {
        label: "Features",
        value: "Core banking/webhook integration, dispute timer, court/ombudsman hold flags.",
      },
      {
        label: "Outcomes",
        value: "Lower loss-given-default and operational burden on collections.",
      },
    ],
    panels: [
      {
        title: "Privacy & Compliance",
        text: "No personal data extraction; consent receipts and audit logs by IMEI/SKU. Configurable grace periods and emergency access per local law.",
      },
      {
        title: "Customer Experience",
        text: "Plain-language screens, icon-led education, and a preview of lock states before purchase. One-tap reactivation after payment.",
      },
      {
        title: "Integration",
        text: "REST/webhooks, batch CSV, and SDKs for POS/app. Sandbox with test IMEIs to validate policies before go-live.",
      },
    ],
  },
  {
    id: "bnpl",
    title: "For BNPL Providers",
    subtitle: "Retain users with supportive, step-by-step engagement instead of hard cutoffs.",
    kpis: ["On-time rate", "Churn after DPD event", "Reactivation within 72h"],
    implNotes: "Explain lock behavior during onboarding; show a sandbox preview.",
    howItWorks: [
      { label: "Who", value: "Pay-in-4, pay-in-6, subscription device programs." },
      { label: "Pain", value: "Missed installments trigger churn and app uninstall." },
      {
        label: "How",
        value: "Gentle reminders → soft mode → limited mode, paired with one-tap repayment links.",
      },
      {
        label: "Features",
        value:
          "Deep links to wallet payments, rewards on on-time streaks, flexible hardship plans.",
      },
      {
        label: "Outcomes",
        value: "More on-time payments and fewer cancellations.",
      },
    ],
    panels: [
      {
        title: "Privacy & Compliance",
        text: "No personal data extraction; consent receipts and audit logs by IMEI/SKU. Configurable grace periods and emergency access per local law.",
      },
      {
        title: "Customer Experience",
        text: "Plain-language screens, icon-led education, and a preview of lock states before purchase. One-tap reactivation after payment.",
      },
      {
        title: "Integration",
        text: "REST/webhooks, batch CSV, and SDKs for POS/app. Sandbox with test IMEIs to validate policies before go-live.",
      },
    ],
  },
  {
    id: "telcos",
    title: "For Telcos",
    subtitle: "Protect leased and post-paid devices with automated policy locks that respect CX.",
    kpis: ["Return rate", "Fraud rate", "Retention at renewal"],
    implNotes:
      "Coordinate with customer-care scripts; allow temporary unlock for travel if compliant.",
    howItWorks: [
      { label: "Who", value: "MNOs/MVNOs with leasing or postpaid handset plans." },
      { label: "Pain", value: "Bill-shock disputes and device flight at contract end." },
      {
        label: "How",
        value: "Contract-aware lock profiles + SIM/IMEI pairing + end-of-term return reminders.",
      },
      {
        label: "Features",
        value: "BSS/OSS adapters, SIM swap guard, roaming rules, retail return scan.",
      },
      {
        label: "Outcomes",
        value: "Higher retention/returns and fewer fraud-driven losses.",
      },
    ],
    panels: [
      {
        title: "Privacy & Compliance",
        text: "No personal data extraction; consent receipts and audit logs by IMEI/SKU. Configurable grace periods and emergency access per local law.",
      },
      {
        title: "Customer Experience",
        text: "Plain-language screens, icon-led education, and a preview of lock states before purchase. One-tap reactivation after payment.",
      },
      {
        title: "Integration",
        text: "REST/webhooks, batch CSV, and SDKs for POS/app. Sandbox with test IMEIs to validate policies before go-live.",
      },
    ],
  },
];
