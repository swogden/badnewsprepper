/**
 * BAD NEWS PREPPER — SITE CONFIG & BOOK CATALOG
 * Update Amazon URLs, ASINs, prices, cover images, and printable PDFs here.
 * Every page on the site pulls from this single file.
 */

const SITE_CONFIG = {
  siteTitle: "The Bad News Prepper",
  siteUrl: "https://badnewsprepper.com",
  author: "Steve Ogden",
  imprint: "Higher Ground Press",
  contactEmail: "steve@badnewsprepper.com", // Update if using a different inbox
  // Paste your Brevo, MailerLite, Buttondown, or Formspree form action URL here:
  newsletterActionUrl: "",
  newsletterProviderName: "Brevo" // Used in Privacy Policy disclosure
};

const BOOKS = [
  {
    number: 1,
    slug: "72-hour-quick-start-emergency-plan",
    title: "72-Hour Quick-Start Emergency Plan",
    subtitle: "A No-Panic, Step-by-Step Checklist for Water, Food, Power Outages, and Family Safety When You're Starting Late",
    hook: "The weekend baseline: water math, open-and-eat pantry, blackout light and heat, sanitation, and a 20-minute go-bag.",
    accent: "#FFC20E",
    accentName: "Safety Yellow",
    accentTextDark: true,
    status: "available", // "available" | "coming-soon"
    statusLabel: "Available Now",
    coverImage: "", // e.g., "assets/img/covers/book-1.jpg" — leaves crisp CSS cover if empty
    paperbackPrice: "$9.99",
    kindlePrice: "$4.99",
    asinPaperback: "PLACEHOLDER_B1_PB",
    asinKindle: "PLACEHOLDER_B1_EB",
    amazonPaperbackUrl: "https://www.amazon.com/dp/PLACEHOLDER_B1_PB",
    amazonKindleUrl: "https://www.amazon.com/dp/PLACEHOLDER_B1_EB",
    printablePdf: {
      available: true,
      title: "Book 1 Printable Worksheets (Letter, 8.5 x 11)",
      fileUrl: "assets/downloads/Bad-News-Prepper-Book-1-Printable-Worksheets-Letter.pdf",
      fileName: "Bad News Prepper Book 1 - Printable Worksheets (Letter).pdf",
      pages: 22,
      description: "All 13 chapter action boxes plus 7 household planning sheets (Household at a Glance, Supply Inventory, Utility Shutoff Map, Local Emergency Info, Outage Log, 6-Month Check Log, and After-Action Notes)."
    }
  },
  {
    number: 2,
    slug: "7-day-storm-empty-shelf-pantry",
    title: "7-Day Storm & Empty-Shelf Pantry",
    subtitle: "What to Buy, Store, and Cook Without Power When Bad Weather or Supply Disruptions Hit Your Town",
    hook: "How to shop overlooked grocery aisles when bread and milk are gone, stretch water to 7 days, and cook safely with zero power.",
    accent: "#F7811E",
    accentName: "Pantry Orange",
    accentTextDark: true,
    status: "coming-soon",
    statusLabel: "Coming Soon",
    coverImage: "",
    paperbackPrice: "$9.99",
    kindlePrice: "$4.99",
    asinPaperback: "",
    asinKindle: "",
    amazonPaperbackUrl: "",
    amazonKindleUrl: "",
    printablePdf: {
      available: false,
      title: "Book 2 Printable Worksheets (Coming with Book 2)",
      fileUrl: "",
      pages: null,
      description: "21-meal no-power pantry grid, 7-day water calculator, and monthly rotation log."
    }
  },
  {
    number: 3,
    slug: "apartment-small-space-emergency-setup",
    title: "Apartment & Small-Space Emergency Setup",
    subtitle: "Renter-Safe Water Storage, Compact Power Backups, and Discreet Readiness for Tight Floor Plans",
    hook: "Indoor-safe battery power stations, under-bed water storage, and lease-friendly readiness without a garage, yard, or generator.",
    accent: "#00BEB4",
    accentName: "Teal",
    accentTextDark: true,
    status: "coming-soon",
    statusLabel: "Coming Soon",
    coverImage: "",
    paperbackPrice: "$9.99",
    kindlePrice: "$4.99",
    asinPaperback: "",
    asinKindle: "",
    amazonPaperbackUrl: "",
    amazonKindleUrl: "",
    printablePdf: {
      available: false,
      title: "Book 3 Printable Worksheets (Coming with Book 3)",
      fileUrl: "",
      pages: null,
      description: "6-square-foot apartment audit, watt-hour sizing worksheet, and high-rise evacuation checklist."
    }
  },
  {
    number: 4,
    slug: "car-commute-stranded-away-from-home-kit",
    title: "Car, Commute & Stranded-Away-From-Home Kit",
    subtitle: "Compact Trunk Gear, Winter & Severe Weather Breakdown Plans, and Get-Home Checklists for Everyday Drivers",
    hook: "A single-crate trunk setup, overnight winter/summer dead-car survival, and a commuter get-home bag for everyday drivers.",
    accent: "#2ECC60",
    accentName: "Highway Green",
    accentTextDark: true,
    status: "coming-soon",
    statusLabel: "Coming Soon",
    coverImage: "",
    paperbackPrice: "$9.99",
    kindlePrice: "$4.99",
    asinPaperback: "",
    asinKindle: "",
    amazonPaperbackUrl: "",
    amazonKindleUrl: "",
    printablePdf: {
      available: false,
      title: "Book 4 Printable Worksheets (Coming with Book 4)",
      fileUrl: "",
      pages: null,
      description: "All-season trunk tote checklist, glovebox weather action cards, and under-seat get-home bag list."
    }
  },
  {
    number: 5,
    slug: "home-first-aid-medicine-cabinet-backup",
    title: "Home First-Aid & Medicine Cabinet Backup",
    subtitle: "A Plain-English Kit, Prescription Buffer, and Sick-Day Plan for When Clinics, Pharmacies, or Power Are Down",
    hook: "Upgrading a drugstore kit, protecting temperature-sensitive prescriptions, handling storm-cleanup injuries, and knowing when to go.",
    accent: "#FF5C5C",
    accentName: "First-Aid Red",
    accentTextDark: true,
    status: "coming-soon",
    statusLabel: "Coming Soon",
    coverImage: "",
    paperbackPrice: "$9.99",
    kindlePrice: "$4.99",
    asinPaperback: "",
    asinKindle: "",
    amazonPaperbackUrl: "",
    amazonKindleUrl: "",
    printablePdf: {
      available: false,
      title: "Book 5 Printable Worksheets (Coming with Book 5)",
      fileUrl: "",
      pages: null,
      description: "Fridge red-flag card, bin-by-bin first-aid checklist, and family medication/device inventory."
    }
  },
  {
    number: 6,
    slug: "grab-and-go-binder",
    title: "Grab-and-Go Binder",
    subtitle: "Emergency Cash, Document Backups, Home Inventory, and Insurance Claim Checklists for Storms, Fires & Banking Outages",
    hook: "Small-bill cash math, encrypted ID/policy backups, a 10-minute home video inventory, and spotting post-storm contractor scams.",
    accent: "#DEBA80",
    accentName: "Manila Tan",
    accentTextDark: true,
    status: "coming-soon",
    statusLabel: "Coming Soon",
    coverImage: "",
    paperbackPrice: "$9.99",
    kindlePrice: "$4.99",
    asinPaperback: "",
    asinKindle: "",
    amazonPaperbackUrl: "",
    amazonKindleUrl: "",
    printablePdf: {
      available: false,
      title: "Book 6 Printable Worksheets (Coming with Book 6)",
      fileUrl: "",
      pages: null,
      description: "Tab-by-tab binder divider sheets, small-bill cash worksheet, claim-day checklist, and annual reset calendar."
    }
  }
];