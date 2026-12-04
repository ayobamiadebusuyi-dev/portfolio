export const person = {
  name: "Adebusuyi Ayobami",
  title: "Full-stack developer",
  headline:
    "I build and run software for Nigerian businesses, from the database to real payments.",
  intro:
    "Full-stack developer working with Next.js, TypeScript, Postgres, Convex and React Native, with workflow automation in n8n. I have shipped a hotel management SaaS, a school platform with online fee payments, a JAMB exam app and an offline-capable retail system, and I stay after launch to fix what real staff run into.",
  stack: "Next.js · TypeScript · Postgres · Convex · React Native",
  location: "Benin City, Nigeria (WAT, UTC+1)",
  status: "Open to remote software development roles",
  whatsappNumber: "2348169030070",
  phoneDisplay: "0816 903 0070",
  email: "ayobamiadebusuyi@gmail.com",
  github: "https://github.com/ayobamiadebusuyi-dev",
  linkedin: "https://linkedin.com/in/ayobami-adebusuyi",
  cv: "/Adebusuyi_Ayobami_CV.pdf", // put the PDF in /public
};

// Public demo of Prime Tech. It runs on its own database with made-up data that resets every night.
export const primeTechDemo = {
  url: "https://prime-tech-demo.vercel.app",
  email: "demo@user.com",
  password: "demo123!",
};

export const stats = [
  { value: "3", label: "schools on SkoolPad" },
  { value: "283", label: "students on the platform" },
  { value: "2", label: "hotels on Lodge Lite" },
  { value: "15", label: "bookings processed" },
  { value: "30", label: "online payments processed" },
  { value: "25", label: "SpJAMBPrep users" },
];

export type Project = {
  name: string;
  tagline: string;
  link?: { href: string; label: string };
  points: string[];
  stack: string;
  images: { src: string; caption: string }[];
};

export const projects: Project[] = [
  {
    name: "SkoolPad",
    tagline: "Multi-tenant school administration platform",
    link: { href: "https://skoolpad.com.ng", label: "skoolpad.com.ng" },
    points: [
      "One platform for many schools: students, classes, attendance, results and report cards with automatic totals, positions and grades, fees, payroll, announcements and holidays.",
      "Parents see results and pay fees online through Paystack, with webhook confirmation.",
      "Computer-based exams with a question bank and timed attempts, plus e-lessons and lesson materials.",
      "Push notifications, PDF report cards, background jobs for scheduled work, and a 45-table data model.",
    ],
    stack:
      "Next.js 16 · TypeScript · Prisma 7 · Postgres · Auth.js · Paystack · Cloudinary · Resend · Web Push · PWA",
    images: [
      { src: "/shots/skoolpad-results-entry-1.png", caption: "Bulk results entry with record-book scan (sample data)" },
      { src: "/shots/skoolpad-report-card-1.png", caption: "Report card, top (sample data)" },
      { src: "/shots/skoolpad-report-card-2.png", caption: "Report card, comments and totals (sample data)" },
      { src: "/shots/skoolpad-admin-dashboard.png", caption: "Admin dashboard: result readiness by class" },
      { src: "/shots/skoolpad-parent-dashboard.png", caption: "Parent dashboard" },
    ],
  },
  {
    name: "Lodge Lite",
    tagline: "Multi-tenant hotel management SaaS",
    link: { href: "https://app.lodgelite.com.ng", label: "app.lodgelite.com.ng" },
    points: [
      "Bookings, check-in and check-out, room calendar, housekeeping, restaurant and bar, stock, attendance and payroll in one system.",
      "Double bookings are blocked by the database itself, using a Postgres exclusion constraint, not just by the screen.",
      "Five staff roles with permissions checked on the server for every action, plus an audit log.",
      "Hotels pay subscriptions through Paystack, guests book from a public page, and an agent referral system tracks commission.",
      "Installable on a phone as an app, with Sentry error monitoring in production.",
    ],
    stack:
      "Next.js 15 · TypeScript · Prisma · Neon Postgres · Auth.js · Paystack · Resend · Sentry · Vercel",
    images: [
      { src: "/shots/lodgelite-dashboard.png", caption: "Front-desk dashboard" },
      { src: "/shots/lodgelite-rooms.png", caption: "Live room status" },
      { src: "/shots/lodgelite-bookings.png", caption: "Bookings and payments" },
      { src: "/shots/lodgelite-modules.png", caption: "All modules in one place" },
    ],
  },
  {
    name: "LendLoop",
    tagline: "Neighbourhood tool-lending app with signed webhooks and n8n automation",
    link: { href: "https://lendloop-omega.vercel.app", label: "Try the live app" },
    points: [
      "Neighbours list tools and request to borrow them for set dates. Overlapping requests are rejected, and owners approve or decline.",
      "Admin and user roles, and a limit on open requests per borrower, all checked on the server.",
      "n8n automations: owners are emailed on new requests, borrowers on approval or decline, a daily workflow sends overdue reminders, and an error workflow alerts me when something fails.",
      "Convex sends HMAC-signed webhooks with a replay window, retries and duplicate protection. Owners only see a borrower's display name, never their email.",
    ],
    stack: "Next.js 16 · TypeScript · Convex · Clerk · n8n · Tailwind CSS · Vercel",
    images: [
      { src: "/shots/lendloop-tools.png", caption: "Browse tools by category (sample data)" },
      { src: "/shots/lendloop-borrow.png", caption: "Request to borrow for set dates (sample data)" },
      { src: "/shots/lendloop-requests.png", caption: "Owners approve or decline requests (sample data)" },
      { src: "/shots/lendloop-email.png", caption: "Owner email sent automatically by n8n" },
      { src: "/shots/lendloop-n8n.png", caption: "n8n workflow: signature check, duplicate protection, email" },
    ],
  },
  {
    name: "SpJAMBPrep",
    tagline: "Android app for JAMB and Post-UTME preparation",
    points: [
      "A full computer-based test engine with multi-subject tabs, JAMB-accurate question counts, timers and auto-submit.",
      "Practice mode with shuffled past questions, and a study materials library mapped to standard textbooks.",
      "Real-time chat with image and voice-note sharing, and an AI tutor built on the Gemini API.",
      "An admin panel for sign-ups, payments and content. A browser version via react-native-web is in progress.",
    ],
    stack: "React Native 0.74 · Firebase Auth · Firestore · Cloud Messaging · Gemini API",
    images: [
      { src: "/shots/spjambprep-cbt.jpeg", caption: "Timed CBT exam" },
      { src: "/shots/spjambprep-practice.jpeg", caption: "Practice by subject" },
      { src: "/shots/spjambprep-study.jpeg", caption: "Study materials" },
    ],
  },
  {
    name: "Prime Tech",
    tagline: "Management system for a phone and electronics shop",
    link: { href: "https://prime-tech-demo.vercel.app", label: "Try the live demo (sample data)" },
    points: [
      "Seventeen modules including inventory, sales, orders, customers, suppliers, expenses, debts, resellers and a daily cash close.",
      "IMEI tracking with barcode scanning and warranty records, because phones are sold by serial number.",
      "Keeps selling when the network drops, then syncs queued sales when it returns.",
      "Owner, manager and salesperson roles, with an activity log for the owner.",
    ],
    stack: "Next.js 16 · TypeScript · Supabase · Recharts · PWA with offline queue",
    images: [
      { src: "/shots/primetech-new-sale.png", caption: "Fast checkout with IMEI and barcode scan" },
      { src: "/shots/primetech-warranty-imei.png", caption: "IMEI and warranty tracking (sample data)" },
      { src: "/shots/primetech-swap-and-buy.png", caption: "Swap and buy deals (sample data)" },
    ],
  },
];

export const inDevelopment = [
  {
    name: "Agric Advisor",
    status: "In design",
    description:
      "An offline, multilingual crop-protection and storage app for Nigerian smallholder farmers. A farmer photographs a leaf, an on-device model suggests the likely pest or disease with a confidence score, and the app gives safe advice in their language, or sends the case to an agronomist when it isn't sure. A pilot is planned with tomato farmers around Benin City.",
    stack:
      "Planned stack: Flutter · TFLite · SQLite (Drift) · Supabase · Next.js admin panel",
  },
  {
    name: "KeysPro",
    status: "In design",
    description:
      "An offline-first music app for church keyboardists, vocalists, beat producers and music teachers: live layered sounds from a USB keyboard, a simple studio, automatic score writing, lessons, and a voice module that lets a singer design their own sound and hand the sound engineer a one-page spec. Built first for Windows laptops, with an honest, measured approach to latency.",
    stack:
      "Planned stack: Next.js · TypeScript · Tone.js · Web MIDI · Supabase · PWA",
  },
];

export const testimonials = [
  {
    quote:
      "This is so impressive. It solved all our problems and relieved us of stress.",
    name: "Miss Deborah",
    role: "Head Teacher, Cloverleaf International School",
  },
  {
    quote: "Every school must hear about SkoolPad. It is really a game changer.",
    name: "Mrs Fawale",
    role: "Assistant Head Teacher",
  },
];

export const caseStudies = [
  {
    title: "Lodge Lite: making double bookings impossible",
    problem:
      "Hotels that run on paper or WhatsApp double-book rooms, especially when two receptionists work at the same time.",
    decision:
      "I added a Postgres exclusion constraint on room and date range, so the database refuses overlapping bookings whichever screen, user or API call tries to create one.",
    why: "The rule holds even under concurrent requests, which an app-level check can't promise. I rebuilt the idea as a small public project with 25-way concurrency tests and CI.",
    link: {
      href: "https://github.com/ayobamiadebusuyi-dev/no-double-booking",
      label: "View the code on GitHub",
    },
  },
  {
    title: "Prime Tech: selling through network drops",
    problem:
      "The shop loses its connection during trading hours, and a sale that can't be recorded is money lost.",
    decision:
      "Sales are queued on the device and synced when the network returns. Each queued sale carries a unique reference, and before sending it the app checks whether that sale already reached the database, so a retry can't record it twice.",
    why: "The shop keeps trading during outages and the books still add up.",
  },
  {
    title: "LendLoop: automation that can't be spoofed or double-sent",
    problem:
      "A webhook that triggers emails can be called by anyone who finds its URL, and retries can send the same email twice.",
    decision:
      "Convex signs every event with HMAC-SHA256 and a timestamp. n8n verifies the signature, rejects old requests and removes duplicates by event ID. Failed sends retry on a schedule, and an error workflow emails an alert.",
    why: "Only real events from the app trigger emails, a retry never sends twice, and failures get noticed instead of silently lost.",
    link: {
      href: "https://github.com/ayobamiadebusuyi-dev/lendloop",
      label: "View the code on GitHub",
    },
  },
];

export const howIWork = [
  "Security and permissions are part of the first version: roles checked on the server, audit logs, and verified Paystack webhooks.",
  "I test with real staff, listen to what confuses them, and fix that first.",
  "Automated checks run on GitHub Actions, and production errors are tracked with Sentry.",
  "Automations are built to be safe to retry: signed events, duplicate protection and error alerts.",
  "Clear written updates in English, and comfortable working across time zones.",
];

export const about =
  "I'm a Nigerian developer who also teaches. I've taught science for two years at Godly Seed Academy, for a year at Cloverleaf International School in Benin City, and at Holy Trinity Grammar School, and I've tutored JAMB and Post-UTME candidates, 80% of whom were admitted the same year. That is why SkoolPad and SpJAMBPrep come from watching what teachers and students need, and Cloverleaf, where I taught, now runs on SkoolPad. I hold a B.Sc. in Microbiology from the University of Benin. I also run BamTunes Academy, a music school, and led a choir to first place in the South-South regional competition. Teaching and music taught me to plan for a whole group and give each person a clear part.";
