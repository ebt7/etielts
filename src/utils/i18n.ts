export type SupportedLanguage = 'en' | 'bn' | 'hi' | 'ar' | 'es' | 'fr' | 'zh' | 'id';

export interface AppTranslations {
  // Navigation & UI Chrome
  navHome: string;
  navReading: string;
  navListening: string;
  navWriting: string;
  navSpeaking: string;
  navNotes: string;
  navMockExam: string;
  navAdmin: string;
  sidebarCorePractice: string;
  sidebarToolsProgress: string;
  sidebarSupport: string;
  sidebarWeaknessHeatmap: string;
  sidebarBandDiff: string;
  sidebarThoughtBridge: string;
  sidebarWhatsAppTeacher: string;
  sidebarExpand: string;
  sidebarCollapse: string;
  startFullExamCta: string;
  fullExamTitle: string;
  fullExamBeginBtn: string;
  fullExamResumeBtn: string;
  fullExamExitBtn: string;
  fullExamFinishNextBtn: string;
  fullExamFinishGradeBtn: string;
  fullExamIntermissionTitle: string;
  fullExamStartNowBtn: string;

  // Landing Page
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  startFreeMock: string;
  exploreModules: string;

  statReadingTests: string;
  statWritingTests: string;
  statInterface: string;
  statGrader: string;

  modulesEyebrow: string;
  modulesTitle: string;
  modulesSubtitle: string;
  openReading: string;
  openListening: string;
  openWriting: string;
  openSpeaking: string;

  howItWorksEyebrow: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;

  whyStandsOutEyebrow: string;
  whyStandsOutTitle: string;
  whyStandsOutSubtitle: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  feature4Title: string;
  feature4Desc: string;

  testimonialsEyebrow: string;
  testimonialsTitle: string;

  faqEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  faq4Q: string;
  faq4A: string;

  footerAdTag: string;
  footerAdDesc: string;
  footerTagline: string;
  practiceModules: string;
  quickActions: string;
  backToTop: string;
  copyright: string;

  // Admin Login & Controls
  adminLoginTitle: string;
  adminLoginSubtitle: string;
  adminPasswordLabel: string;
  adminPasswordPlaceholder: string;
  adminLoginButton: string;
  adminVerifying: string;
  adminErrorMessage: string;
  adminLockoutMessage: string;
  adminLogoutButton: string;
  adminSecurityNotice: string;
  adminLoggedInBadge: string;
  whatsAppConfigTitle: string;
  whatsAppConfigDesc: string;
  whatsAppNumberLabel: string;
  whatsAppNumberPlaceholder: string;
  saveChanges: string;

  // Expert Teacher WhatsApp Section & Review Buttons
  expertEyebrow: string;
  expertTitle: string;
  expertSubtitle: string;
  expertModuleLabel: string;
  expertModuleReading: string;
  expertModuleListening: string;
  expertModuleWriting: string;
  expertModuleSpeaking: string;
  expertModuleGeneral: string;
  expertInputLabel: string;
  expertInputPlaceholder: string;
  expertSendBtn: string;
  expertRequestReviewBtn: string;
  expertResponseNote: string;
  requestHumanReview: string;
}

export type AdminTranslations = AppTranslations;
export type TranslationKey = keyof AppTranslations;

export const translations: Record<SupportedLanguage, AppTranslations> = {
  en: {
    navHome: 'Home',
    navReading: 'Reading',
    navListening: 'Listening',
    navWriting: 'Writing',
    navSpeaking: 'Speaking',
    navNotes: 'Notes',
    navAdmin: 'Admin Panel',
    sidebarCorePractice: 'Core Practice',
    sidebarToolsProgress: 'Tools & Progress',
    sidebarSupport: 'Support',
    sidebarWeaknessHeatmap: 'Weakness Heatmap',
    sidebarBandDiff: 'Band 7 vs 9 Diff',
    sidebarThoughtBridge: 'IELTS DNA™',
    sidebarWhatsAppTeacher: 'WhatsApp Teacher',
    sidebarExpand: 'Expand navigation menu',
    sidebarCollapse: 'Collapse navigation menu',
    navMockExam: 'Mock Exam',
    startFullExamCta: 'Start Full Exam (All 4 Modules)',
    fullExamTitle: 'Complete Exam Simulation',
    fullExamBeginBtn: 'Begin Exam Now',
    fullExamResumeBtn: 'Resume Saved Exam',
    fullExamExitBtn: 'Exit Exam',
    fullExamFinishNextBtn: 'Finish & Continue to Next Module',
    fullExamFinishGradeBtn: 'Finish & View Final Report',
    fullExamIntermissionTitle: 'Module Completed — Proceeding to',
    fullExamStartNowBtn: 'Start Immediately',

    heroEyebrow: 'ET IELTS · Computer-Delivered Simulation Practice Suite',
    heroTitle: 'Master IELTS with the Real Computer-Delivered Exam Experience',
    heroDescription:
      'Prepare calmly in a workspace built to match IDP and British Council exams—with resizable split-screen passages, drag-and-drop headings, strict audio-lock timing, and instant browser-based Band Score feedback.',
    startFreeMock: 'Start Free Mock Test',
    exploreModules: 'Explore Modules',

    statReadingTests: 'Full Reading Mock Tests',
    statWritingTests: 'Academic Writing Tests',
    statInterface: 'Split-Screen Exam Interface',
    statGrader: 'Instant Band Score & Model Answers',

    modulesEyebrow: 'Complete Four-Skill Practice Suite',
    modulesTitle: 'Choose Your IELTS Module',
    modulesSubtitle:
      'Every section mirrors real computer-delivered test mechanics, timing rules, and scoring criteria—select any module below to begin.',
    openReading: 'Open Reading Section',
    openListening: 'Open Listening Section',
    openWriting: 'Open Writing Section',
    openSpeaking: 'Open Speaking Section',

    howItWorksEyebrow: 'Simple Exam Workflow',
    howItWorksTitle: 'How It Works',
    howItWorksSubtitle:
      'Go from selecting a mock pack to reviewing your full Band Score breakdown in three calm, structured steps.',
    step1Title: 'Choose a Module',
    step1Desc:
      'Select Academic Reading (41+ tests), Listening, Academic Writing (16 tests), or guided Speaking practice from the four-skill suite.',
    step2Title: 'Simulate Real Exam Conditions',
    step2Desc:
      'Work inside the authentic computer-delivered split-screen workspace with countdown timers, Drag & Drop headings, highlights, sticky notes, and IDP audio lock.',
    step3Title: 'Get Instant Band Score & Feedback',
    step3Desc:
      'Review exact passage or transcript evidence, weighted Band Scores, inline Writing grammar & vocabulary fixes, and side-by-side Band 9 model answers.',

    whyStandsOutEyebrow: 'Engineered for Exam Accuracy',
    whyStandsOutTitle: 'Why ET IELTS Stands Out',
    whyStandsOutSubtitle:
      'Built specifically around computer-delivered test ergonomics so nothing surprises you on exam day.',
    feature1Title: 'CD-IELTS Parity',
    feature1Desc:
      'Resizable split-screen passage and essay panes, bottom numbered question palette, review flags, and strict IDP audio-lock progression.',
    feature2Title: 'Universal Highlight & Sticky Notes',
    feature2Desc:
      'Select or right-click across reading passages, question statements, and listening prompts to highlight key phrases and attach movable study notes.',
    feature3Title: 'Dark & High-Contrast Modes',
    feature3Desc:
      'Switch anytime between Black on White, White on Black, and Yellow on Black accessibility themes alongside Standard, Large, and XL text scaling.',
    feature4Title: 'Progress Tracking',
    feature4Desc:
      'Automatic essay auto-save, completion indicators across every Reading, Listening, and Writing mock pack, and persisted Band Score history.',

    testimonialsEyebrow: 'Candidate Outcomes',
    testimonialsTitle: 'Trusted by High-Scoring Candidates',

    faqEyebrow: 'Common Questions',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle:
      'Quick answers on pricing, exam-interface accuracy, and how Band Scores are computed.',
    faq1Q: 'Is it really free?',
    faq1A:
      'Yes. Every Reading mock test, Listening simulation, Academic Writing test, and Speaking practice set—including highlights, sticky notes, countdown timers, and offline Band Score evaluation—is completely free with no subscriptions or locked passages.',
    faq2Q: 'Does it match the real IDP exam interface?',
    faq2A:
      'Yes. The layout replicates the exact computer-delivered IELTS testing software used by IDP and British Council centres worldwide.',
    faq3Q: 'How does the Band Score grading work?',
    faq3A:
      'Reading and Listening convert raw correct answers into standard 0–9 IELTS band scores. Writing and Speaking use a robust local TypeScript assessment engine evaluating Task Response, Coherence, Lexical Resource, and Grammar.',
    faq4Q: 'Do I need any API key or subscription for Writing & Speaking feedback?',
    faq4A:
      'No. All grading is fully client-side and runs instantly inside your browser without needing external AI keys, API subscriptions, or backend servers.',

    footerAdTag: 'Advertisement',
    footerAdDesc: 'Sponsored horizontal slot ready for partner or study resource placement.',
    footerTagline:
      'Computer-delivered IELTS preparation across Reading, Listening, Academic Writing, and Speaking with zero distractions.',
    practiceModules: 'Practice Modules',
    quickActions: 'Quick Actions',
    backToTop: 'Back to Top',
    copyright: '© ET IELTS. All rights reserved.',

    adminLoginTitle: 'Admin Panel Login',
    adminLoginSubtitle:
      'Enter your administrator password to manage mock tests, branding assets, and platform settings.',
    adminPasswordLabel: 'Administrator Password',
    adminPasswordPlaceholder: 'Enter admin password...',
    adminLoginButton: 'Login',
    adminVerifying: 'Verifying...',
    adminErrorMessage: 'Incorrect password. Access denied.',
    adminLockoutMessage:
      'Too many failed attempts. Login locked for {seconds} seconds.',
    adminLogoutButton: 'Lock / Logout',
    adminSecurityNotice:
      'Single-owner session. Authenticated sessions automatically expire when you close this browser tab.',
    adminLoggedInBadge: 'Administrator Session Active',
    whatsAppConfigTitle: 'WhatsApp Expert Teacher Support',
    whatsAppConfigDesc:
      'Configure the WhatsApp contact number for student support and speaking practice feedback.',
    whatsAppNumberLabel: 'WhatsApp Support Number (International format)',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: 'Save Changes',

    expertEyebrow: 'Direct Human Mentorship',
    expertTitle: 'Need Personal Feedback? Connect with an Expert Teacher',
    expertSubtitle:
      'Get your Writing or Speaking answers reviewed by a real IELTS teacher, or ask any exam question directly on WhatsApp with one click.',
    expertModuleLabel: 'Select Module',
    expertModuleReading: 'Reading',
    expertModuleListening: 'Listening',
    expertModuleWriting: 'Writing',
    expertModuleSpeaking: 'Speaking',
    expertModuleGeneral: 'General Question',
    expertInputLabel: 'Your Question, Essay Excerpt, or Cue Card Note',
    expertInputPlaceholder:
      'Type your doubt, paste a Writing paragraph, or share a Speaking cue card note you want reviewed...',
    expertSendBtn: 'Send to Expert Teacher',
    expertRequestReviewBtn: 'Request Review',
    expertResponseNote:
      'Opens directly in WhatsApp Web or Mobile with your message pre-filled — no account signup needed.',
    requestHumanReview: 'Request Review',
  },
  bn: {
    navHome: 'হোম',
    navReading: 'রিডিং',
    navListening: 'লিসেনিং',
    navWriting: 'রাইটিং',
    navSpeaking: 'স্পিকিং',
    navNotes: 'নোটস',
    navAdmin: 'অ্যাডমিন প্যানেল',
    sidebarCorePractice: 'মূল অনুশীলন',
    sidebarToolsProgress: 'টুলস ও অগ্রগতি',
    sidebarSupport: 'সহায়তা',
    sidebarWeaknessHeatmap: 'দুর্বলতার হিটম্যাপ',
    sidebarBandDiff: 'ব্যান্ড ৭ বনাম ৯ পার্থক্য',
    sidebarThoughtBridge: 'থট ব্রিজ ও ফিক্সার',
    sidebarWhatsAppTeacher: 'হোয়াটসঅ্যাপ শিক্ষক',
    sidebarExpand: 'সাইডবার মেনু খুলুন',
    sidebarCollapse: 'সাইডবার মেনু বন্ধ করুন',
    navMockExam: 'মক এক্সাম',
    startFullExamCta: 'সম্পূর্ণ মক এক্সাম শুরু করুন (৪ মডিউল)',
    fullExamTitle: 'সম্পূর্ণ এক্সাম সিমুলেশন',
    fullExamBeginBtn: 'এখনই পরীক্ষা শুরু করুন',
    fullExamResumeBtn: 'সংরক্ষিত পরীক্ষা পুনরায় শুরু করুন',
    fullExamExitBtn: 'পরীক্ষা থেকে বের হন',
    fullExamFinishNextBtn: 'শেষ করে পরবর্তী মডিউলে যান',
    fullExamFinishGradeBtn: 'শেষ করে চূড়ান্ত রিপোর্ট দেখুন',
    fullExamIntermissionTitle: 'মডিউল সম্পন্ন — পরবর্তী ধাপ:',
    fullExamStartNowBtn: 'এখনই শুরু করুন',

    heroEyebrow: 'ET IELTS · কম্পিউটার-ডেলিভারড সিমুলেশন প্র্যাকটিস স্যুট',
    heroTitle: 'রিয়েল কম্পিউটার-ডেলিভারড পরীক্ষার অভিজ্ঞতার সাথে IELTS মাস্টার করুন',
    heroDescription:
      'IDP এবং ব্রিটিশ কাউন্সিলের পরীক্ষার সাথে মিল রেখে তৈরি ওয়ার্কস্পেসে প্রস্তুতি নিন—রিসাইজযোগ্য স্প্লিট-স্ক্রিন প্যাসেজ, ড্র্যাগ-অ্যান্ড-ড্রপ হেডিং, কঠোর অডিও-লক টাইমিং এবং তাৎক্ষণিক ব্রাউজার-ভিত্তিক ব্যান্ড স্কোর ফিডব্যাক।',
    startFreeMock: 'ফ্রি মক টেস্ট শুরু করুন',
    exploreModules: 'মডিউল ব্রাউজ করুন',

    statReadingTests: 'পূর্ণাঙ্গ রিডিং মক টেস্ট',
    statWritingTests: 'একাডেমিক রাইটিং টেস্ট',
    statInterface: 'স্প্লিট-স্ক্রিন পরীক্ষার ইন্টারফেস',
    statGrader: 'তাৎক্ষণিক ব্যান্ড স্কোর ও মডেল উত্তর',

    modulesEyebrow: 'সম্পূর্ণ চার-দক্ষতার প্র্যাকটিস স্যুট',
    modulesTitle: 'আপনার IELTS মডিউল বেছে নিন',
    modulesSubtitle:
      'প্রতিটি বিভাগ আসল কম্পিউটার-ডেলিভারড পরীক্ষার মেকানিক্স, টাইমিং নিয়ম এবং স্কোরিং মানদণ্ড প্রতিফলিত করে—শুরু করতে নিচের যেকোনো মডিউলে ক্লিক করুন।',
    openReading: 'রিডিং সেকশন খুলুন',
    openListening: 'লিসেনিং সেকশন খুলুন',
    openWriting: 'রাইটিং সেকশন খুলুন',
    openSpeaking: 'স্পিকিং সেকশন খুলুন',

    howItWorksEyebrow: 'সহজ পরীক্ষার কর্মপ্রবাহ',
    howItWorksTitle: 'এটি কীভাবে কাজ করে',
    howItWorksSubtitle:
      'একটি মক প্যাক নির্বাচন করা থেকে শুরু করে তিনটি সহজ ও গোছানো ধাপে আপনার পূর্ণ ব্যান্ড স্কোর বিশ্লেষণ দেখতে পাবেন।',
    step1Title: 'একটি মডিউল বেছে নিন',
    step1Desc:
      'একাডেমিক রিডিং (৪১+ টেস্ট), লিসেনিং, একাডেমিক রাইটিং (১৬ টেস্ট), অথবা নির্দেশিত স্পিকিং প্র্যাকটিস নির্বাচন করুন।',
    step2Title: 'আসল পরীক্ষার পরিবেশ সিমুলেট করুন',
    step2Desc:
      'কাউন্টডাউন টাইমার, ড্র্যাগ-অ্যান্ড-ড্রপ হেডিং, হাইলাইট, স্টিকি নোট এবং IDP অডিও লকসহ আসল স্প্লিট-স্ক্রিন ওয়ার্কস্পেসে কাজ করুন।',
    step3Title: 'তাৎক্ষণিক ব্যান্ড স্কোর ও ফিডব্যাক পান',
    step3Desc:
      'সঠিক প্যাসেজ বা ট্রান্সক্রিপ্ট প্রমাণ, ওয়েইটেড ব্যান্ড স্কোর, ইনলাইন রাইটিং গ্রামার ও ভোকাবুলারি সংশোধন এবং পাশাপাশি ব্যান্ড ৯ মডেল উত্তর পর্যালোচনা করুন।',

    whyStandsOutEyebrow: 'পরীক্ষার নির্ভুলতার জন্য প্রকৌশলিত',
    whyStandsOutTitle: 'কেন ET IELTS আলাদা',
    whyStandsOutSubtitle:
      'কম্পিউটার-ডেলিভারড পরীক্ষার কথা মাথায় রেখে বিশেষভাবে তৈরি যাতে পরীক্ষার দিন কোনো কিছু আপনার কাছে নতুন না লাগে।',
    feature1Title: 'CD-IELTS সামঞ্জস্য',
    feature1Desc:
      'রিসাইজযোগ্য স্প্লিট-স্ক্রিন প্যাসেজ এবং এসতেহাল প্যান, নিচের নাম্বারিং করা প্রশ্ন প্যালেট, রিভিউ ফ্ল্যাগ এবং কঠোর IDP অডিও-লক অগ্রগতি।',
    feature2Title: 'ইউনিভার্সাল হাইলাইট ও স্টিকি নোট',
    feature2Desc:
      'রিডিং প্যাসেজ, প্রশ্নের বিবৃতি এবং লিসেনিং প্রম্পটে হাইলাইট করতে এবং মুভেবল স্টাডি নোট যোগ করতে টেক্সট সিলেক্ট বা রাইট-ক্লিক করুন।',
    feature3Title: 'ডার্ক ও হাই-কনট্রাস্ট মোড',
    feature3Desc:
      'স্ট্যান্ডার্ড, লার্জ এবং XL টেক্সট স্কেলিংয়ের পাশাপাশি ব্ল্যাক অন হোয়াইট, হোয়াইট অন ব্ল্যাক এবং ইয়েলো অন ব্ল্যাক থিমের মধ্যে যেকোনো সময় স্যুইচ করুন।',
    feature4Title: 'অগ্রগতি ট্র্যাকিং',
    feature4Desc:
      'স্বয়ংক্রিয় এসতেহাল সেভ, প্রতিটি রিডিং, লিসেনিং এবং রাইটিং মক প্যাকের সম্পূর্ণতা নির্দেশক এবং সংরক্ষিত ব্যান্ড স্কোর ইতিহাস।',

    testimonialsEyebrow: 'পরীক্ষার্থীদের ফলাফল',
    testimonialsTitle: 'উচ্চ স্কোর অর্জনকারীদের আস্থার প্রতীক',

    faqEyebrow: 'সাধারণ প্রশ্নাবলী',
    faqTitle: 'সচরাচর জিজ্ঞাসિત প্রশ্ন',
    faqSubtitle:
      'মূল্য নির্ধারণ, পরীক্ষার ইন্টারফেসের নির্ভুলতা এবং ব্যান্ড স্কোর কীভাবে গণনা করা হয় সে সম্পর্কে দ্রুত উত্তর।',
    faq1Q: 'এটি কি সত্যিই সম্পূর্ণ ফ্রি?',
    faq1A:
      'হ্যাঁ। প্রতিটি রিডিং মক টেস্ট, লিসেনিং সিমুলেশন, একাডেমিক রাইটিং টেস্ট এবং স্পিকিং প্র্যাকটিস সেট—হাইলাইট, স্টিকি নোট, কাউন্টডাউন টাইমার এবং অফলাইন ব্যান্ড স্কোর মূল্যায়নসহ সম্পূর্ণ ফ্রি, কোনো সাবস্ক্রিপশন বা লক করা প্যাসেজ নেই।',
    faq2Q: 'এটি কি আসল IDP পরীক্ষার ইন্টারফেসের সাথে মিলে?',
    faq2A:
      'হ্যাঁ। লেআউটটি বিশ্বব্যাপী IDP এবং ব্রিটিশ কাউন্সিল কেন্দ্রগুলিতে ব্যবহৃত আসল কম্পিউটার-ডেলিভারড IELTS টেস্টিং সফটওয়্যারের হুবহু নকল।',
    faq3Q: 'ব্যান্ড স্কোর গ্রেডিং কীভাবে কাজ করে?',
    faq3A:
      'রিডিং এবং লিসেনিং কাঁচা সঠিক উত্তরগুলোকে স্ট্যান্ডার্ড ০-৯ IELTS ব্যান্ড স্কোরে রূপান্তর করে। রাইটিং এবং স্পিকিং টাস্ক রেসপন্স, কোহেরেন্স, লেক্সিক্যাল রিসোর্স এবং গ্রামার মূল্যায়নের জন্য শক্তিশালী লোকাল টাইপস্ক্রিপ্ট ইঞ্জিন ব্যবহার করে।',
    faq4Q: 'রাইটিং এবং স্পিকিং ফিডব্যাকের জন্য কি কোনো এপিআই কি বা সাবস্ক্রিপশন লাগবে?',
    faq4A:
      'না। সমস্ত গ্রেডিং সম্পূর্ণ ক্লায়েন্ট-সাইড এবং বাহ্যিক এআই কি, এপিআই সাবস্ক্রিপশন বা ব্যাকএন্ড সার্ভার ছাড়াই আপনার ব্রাউজারে তাৎক্ষণিকভাবে চলে।',

    footerAdTag: 'বিজ্ঞাপন',
    footerAdDesc: 'অংশীদার বা স্টাডি রিসোর্স প্লেসমেন্টের জন্য স্পন্সরড হরাইজন্টাল স্লট।',
    footerTagline:
      'কোনো বিভ্রান্তি ছাড়াই রিডিং, লিসেনিং, একাডেমিক রাইটিং এবং স্পিকিং জুড়ে কম্পিউটার-ডেলিভারড IELTS প্রস্তুতি।',
    practiceModules: 'প্র্যাকটিস মডিউল',
    quickActions: 'দ্রুত পদক্ষেপ',
    backToTop: 'উপরে ফিরে যান',
    copyright: '© ET IELTS। সর্বস্বত্ব সংরক্ষিত।',

    adminLoginTitle: 'অ্যাডমিন প্যানেল লগইন',
    adminLoginSubtitle:
      'মক টেস্ট, ব্র্যান্ডিং এসেট এবং সেটিংস পরিচালনার জন্য অ্যাডমিনিস্ট্রেটর পাসওয়ার্ড লিখুন।',
    adminPasswordLabel: 'অ্যাডমিনিস্ট্রেটর পাসওয়ার্ড',
    adminPasswordPlaceholder: 'পাসওয়ার্ড লিখুন...',
    adminLoginButton: 'লগইন করুন',
    adminVerifying: 'যাচাই করা হচ্ছে...',
    adminErrorMessage: 'ভুল পাসওয়ার্ড। প্রবেশাধিকার প্রত্যাখ্যাত হয়েছে।',
    adminLockoutMessage:
      'খুব বেশি ব্যর্থ প্রচেষ্টা। লগইন {seconds} সেকেন্ডের জন্য লক করা হয়েছে।',
    adminLogoutButton: 'লক / লগআউট',
    adminSecurityNotice:
      'একক মালিকানা সেশন। ব্রাউজার ট্যাব বন্ধ করলে সেশন স্বয়ংক্রিয়ভাবে শেষ হবে।',
    adminLoggedInBadge: 'অ্যাডমিনিস্ট্রেটর সেশন সক্রিয়',
    whatsAppConfigTitle: 'হোয়াটসঅ্যাপ এক্সপার্ট শিক্ষক সহায়তা',
    whatsAppConfigDesc:
      'শিক্ষার্থীদের সহায়তা ও স্পিকিং ফিডব্যাকের জন্য হোয়াটসঅ্যাপ নম্বর কনফিগার করুন।',
    whatsAppNumberLabel: 'হোয়াটসঅ্যাপ নম্বর',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: 'সংরক্ষণ করুন',

    expertEyebrow: 'সরাসরি শিক্ষকের সহায়তা',
    expertTitle: 'ব্যক্তিগত ফিডব্যাক দরকার? একজন এক্সপার্ট শিক্ষকের সাথে যোগাযোগ করুন',
    expertSubtitle:
      'একজন আসল IELTS শিক্ষকের কাছ থেকে আপনার রাইটিং বা স্পিকিং উত্তর পর্যালোচনা করিয়ে নিন অথবা সরাসরি হোয়াটসঅ্যাপে যেকোনো প্রশ্ন করুন।',
    expertModuleLabel: 'মডিউল নির্বাচন করুন',
    expertModuleReading: 'রিডিং',
    expertModuleListening: 'লিসেনিং',
    expertModuleWriting: 'রাইটিং',
    expertModuleSpeaking: 'স্পিকিং',
    expertModuleGeneral: 'সাধারণ প্রশ্ন',
    expertInputLabel: 'আপনার প্রশ্ন, রচনা বা কিউ কার্ড নোট',
    expertInputPlaceholder:
      'আপনার প্রশ্ন লিখুন, রাইটিং অনুচ্ছেদ পেস্ট করুন বা স্পিকিং কিউ কার্ড নোট লিখুন...',
    expertSendBtn: 'এক্সপার্ট শিক্ষকের কাছে পাঠান',
    expertRequestReviewBtn: 'রিভিউ অনুরোধ করুন',
    expertResponseNote:
      'আপনার বার্তা আগে থেকেই পূরণ করে সরাসরি হোয়াটসঅ্যাপ ওয়েব বা মোবাইলে খুলবে।',
    requestHumanReview: 'রিভিউ অনুরোধ করুন',
  },
  hi: {
    navHome: 'होम',
    navReading: 'रीडिंग',
    navListening: 'लिसनिंग',
    navWriting: 'राइटिंग',
    navSpeaking: 'स्पीकिंग',
    navNotes: 'नोट्स',
    navAdmin: 'एडमिन पैनल',
    sidebarCorePractice: 'मुख्य अभ्यास',
    sidebarToolsProgress: 'टूल और प्रगति',
    sidebarSupport: 'सहायता',
    sidebarWeaknessHeatmap: 'कमजोरी हीटमैप',
    sidebarBandDiff: 'बैंड 7 बनाम 9 तुलना',
    sidebarThoughtBridge: 'थॉट ब्रिज टूल',
    sidebarWhatsAppTeacher: 'व्हाट्सएप शिक्षक',
    sidebarExpand: 'नेविगेशन मेनू खोलें',
    sidebarCollapse: 'नेविगेशन मेनू बंद करें',
    navMockExam: 'मॉक परीक्षा',
    startFullExamCta: 'पूर्ण परीक्षा शुरू करें (सभी 4 मॉड्यूल)',
    fullExamTitle: 'पूर्ण परीक्षा सिमुलेशन',
    fullExamBeginBtn: 'अभी परीक्षा शुरू करें',
    fullExamResumeBtn: 'सहेजी गई परीक्षा जारी रखें',
    fullExamExitBtn: 'परीक्षा छोड़ें',
    fullExamFinishNextBtn: 'समाप्त करें और अगले मॉड्यूल पर जाएं',
    fullExamFinishGradeBtn: 'समाप्त करें और अंतिम रिपोर्ट देखें',
    fullExamIntermissionTitle: 'मॉड्यूल पूरा — अगला मॉड्यूल:',
    fullExamStartNowBtn: 'तुरंत शुरू करें',

    heroEyebrow: 'ET IELTS · कंप्यूटर-डिलीवर्ड सिमुलेशन प्रैक्टिस सुइट',
    heroTitle: 'वास्तविक कंप्यूटर-डिलीवर्ड परीक्षा अनुभव के साथ IELTS में महारत हासिल करें',
    heroDescription:
      'IDP और ब्रिटिश काउंसिल परीक्षाओं से मेल खाने वाले वर्कस्पेस में तैयारी करें—रीसाइज़ेबल स्प्लिट-स्क्रीन गद्यांश, ड्रैग-एंड-ड्रॉप हेडिंग, सख्त ऑडियो-लॉक टाइमिंग और तत्काल ब्राउज़र-आधारित बैंड स्कोर फीडबैक।',
    startFreeMock: 'मुफ्त मॉक टेस्ट शुरू करें',
    exploreModules: 'मॉड्यूल देखें',

    statReadingTests: 'पूर्ण रीडिंग मॉक टेस्ट',
    statWritingTests: 'एकेडमिक राइटिंग टेस्ट',
    statInterface: 'स्प्लिट-स्क्रीन परीक्षा इंटरफ़ेस',
    statGrader: 'तत्काल बैंड स्कोर और मॉडल उत्तर',

    modulesEyebrow: 'पूर्ण चार-कौशल अभ्यास सुइट',
    modulesTitle: 'अपना IELTS मॉड्यूल चुनें',
    modulesSubtitle:
      'प्रत्येक अनुभाग वास्तविक कंप्यूटर-डिलीवर्ड परीक्षा मैकेनिक्स, टाइमिंग नियमों और स्कोरिंग मानदंडों को दर्शाता है—शुरू करने के लिए नीचे दिए गए किसी भी मॉड्यूल पर क्लिक करें।',
    openReading: 'रीडिंग सेक्शन खोलें',
    openListening: 'लिसनिंग सेक्शन खोलें',
    openWriting: 'राइटिंग सेक्शन खोलें',
    openSpeaking: 'स्पीकिंग सेक्शन खोलें',

    howItWorksEyebrow: 'सरल परीक्षा कार्यप्रवाह',
    howItWorksTitle: 'यह कैसे काम करता है',
    howItWorksSubtitle:
      'मॉक पैक चुनने से लेकर तीन सरल और संरचित चरणों में अपने पूर्ण बैंड स्कोर विवरण की समीक्षा करने तक।',
    step1Title: 'एक मॉड्यूल चुनें',
    step1Desc:
      'एकेडमिक रीडिंग (41+ टेस्ट), लिसनिंग, एकेडमिक राइटिंग (16 टेस्ट), या निर्देशित स्पीकिंग अभ्यास चुनें।',
    step2Title: 'वास्तविक परीक्षा स्थितियों का अनुकरण करें',
    step2Desc:
      'काउंटडाउन टाइमर, ड्रैग-एंड-ड्रॉप हेडिंग, हाइलाइट्स, स्टिकी नोट्स और IDP ऑडियो लॉक के साथ प्रामाणिक स्प्लिट-स्क्रीन वर्कस्पेस में काम करें।',
    step3Title: 'तत्काल बैंड स्कोर और फीडबैक प्राप्त करें',
    step3Desc:
      'सटीक गद्यांश या ट्रांसक्रिप्ट साक्ष्य, भारित बैंड स्कोर, इनलाइन राइटिंग व्याकरण और शब्दावली सुधार, और साइड-बाय-साइड बैंड 9 मॉडल उत्तरों की समीक्षा करें।',

    whyStandsOutEyebrow: 'परीक्षा सटीकता के लिए इंजीनियर किया गया',
    whyStandsOutTitle: 'ET IELTS क्यों अलग है',
    whyStandsOutSubtitle:
      'विशेष रूप से कंप्यूटर-डिलीवर्ड परीक्षा की एर्गोनॉमिक्स के आसपास बनाया गया है ताकि परीक्षा के दिन आपको कोई आश्चर्य न हो।',
    feature1Title: 'CD-IELTS समानता',
    feature1Desc:
      'रीसाइज़ेबल स्प्लिट-स्क्रीन गद्यांश और निबंध फलक, नीचे क्रमांकित प्रश्न पैलेट, समीक्षा फ़्लैग और सख्त IDP ऑडियो-लॉक प्रगति।',
    feature2Title: 'सार्वभौमिक हाइलाइट और स्टिकी नोट्स',
    feature2Desc:
      'मुख्य वाक्यांशों को हाइलाइट करने और चलने योग्य अध्ययन नोट्स संलग्न करने के लिए रीडिंग गद्यांश, प्रश्न विवरण और लिसनिंग संकेतों पर चयन करें या राइट-क्लिक करें।',
    feature3Title: 'डार्क और हाई-कंट्रास्ट मोड',
    feature3Desc:
      'मानक, बड़े और XL पाठ स्केलिंग के साथ ब्लैक ऑन व्हाइट, व्हाइट ऑन ब्लैक और येलो ऑन ब्लैक एक्सेसिबिलिटी थीम के बीच कभी भी स्विच करें।',
    feature4Title: 'प्रगति ट्रैकिंग',
    feature4Desc:
      'स्वचालित निबंध ऑटो-सेव, प्रत्येक रीडिंग, लिसनिंग और राइटिंग मॉक पैक में पूर्णता संकेतक, और स्थायी बैंड स्कोर इतिहास।',

    testimonialsEyebrow: 'उम्मीदवार के परिणाम',
    testimonialsTitle: 'उच्च स्कोर करने वाले उम्मीदवारों द्वारा विश्वसनीय',

    faqEyebrow: 'सामान्य प्रश्न',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqSubtitle:
      'मूल्य निर्धारण, परीक्षा-इंटरफ़ेस सटीकता और बैंड स्कोर की गणना कैसे की जाती है, इस पर त्वरित उत्तर।',
    faq1Q: 'क्या यह वास्तव में मुफ्त है?',
    faq1A:
      'हाँ। प्रत्येक रीडिंग मॉक टेस्ट, लिसनिंग सिमुलेशन, एकेडमिक राइटिंग टेस्ट और स्पीकिंग अभ्यास सेट—हाइलाइट्स, स्टिकी नोट्स, काउंटडाउन टाइमर और ऑफ़लाइन बैंड स्कोर मूल्यांकन सहित—बिना किसी सदस्यता या लॉक किए गए गद्यांश के पूरी तरह से मुफ्त है।',
    faq2Q: 'क्या यह वास्तविक IDP परीक्षा इंटरफ़ेस से मेल खाता है?',
    faq2A:
      'हाँ। लेआउट दुनिया भर के IDP और ब्रिटिश काउंसिल केंद्रों द्वारा उपयोग किए जाने वाले सटीक कंप्यूटर-डिलीवर्ड IELTS परीक्षण सॉफ्टवेयर की नकल करता है।',
    faq3Q: 'बैंड स्कोर ग्रेडिंग कैसे काम करती है?',
    faq3A:
      'रीडिंग और लिसनिंग कच्चे सही उत्तरों को मानक 0-9 IELTS बैंड स्कोर में परिवर्तित करते हैं। राइटिंग और स्पीकिंग टास्क रिस्पांस, कोहेरेंस, लेक्सिकल रिसोर्स और व्याकरण का मूल्यांकन करने के लिए एक मजबूत स्थानीय TypeScript इंजन का उपयोग करते हैं।',
    faq4Q: 'क्या मुझे राइटिंग और स्पीकिंग फीडबैक के लिए किसी एपीआई कुंजी या सदस्यता की आवश्यकता है?',
    faq4A:
      'नहीं। सभी ग्रेडिंग पूरी तरह से क्लाइंट-साइड है और बाहरी एआई कुंजी, एपीआई सदस्यता या बैकएंड सर्वर की आवश्यकता के बिना आपके ब्राउज़र के भीतर तुरंत चलती है।',

    footerAdTag: 'विज्ञापनों',
    footerAdDesc: 'भागीदार या अध्ययन संसाधन प्लेसमेंट के लिए प्रायोजित क्षैतिज स्लॉट।',
    footerTagline:
      'शून्य विकर्षणों के साथ रीडिंग, लिसनिंग, एकेडमिक राइटिंग और स्पीकिंग में कंप्यूटर-डिलीवर्ड IELTS तैयारी।',
    practiceModules: 'अभ्यास मॉड्यूल',
    quickActions: 'त्वरित कार्रवाई',
    backToTop: 'शीर्ष पर वापस जाएं',
    copyright: '© ET IELTS। सर्वाधिकार सुरक्षित।',

    adminLoginTitle: 'एडमिन पैनल लॉगिन',
    adminLoginSubtitle:
      'मॉक टेस्ट, ब्रांडिंग और सेटिंग्स प्रबंधित करने के लिए एडमिनिस्ट्रेटर पासवर्ड दर्ज करें।',
    adminPasswordLabel: 'एडमिनिस्ट्रेटर पासवर्ड',
    adminPasswordPlaceholder: 'पासवर्ड दर्ज करें...',
    adminLoginButton: 'लॉगिन',
    adminVerifying: 'सत्यापन हो रहा है...',
    adminErrorMessage: 'गलत पासवर्ड। प्रवेश अस्वीकृत।',
    adminLockoutMessage:
      'अत्यधिक असफल प्रयास। लॉगिन {seconds} सेकंड के लिए बंद है।',
    adminLogoutButton: 'लॉक / लॉगआउट',
    adminSecurityNotice:
      'सिंगल-ओनर सत्र। यह ब्राउज़र टैब बंद करते ही सत्र समाप्त हो जाएगा।',
    adminLoggedInBadge: 'एडमिनिस्ट्रेटर सत्र सक्रिय',
    whatsAppConfigTitle: 'व्हाट्सएप एक्सपर्ट शिक्षक सहायता',
    whatsAppConfigDesc:
      'छात्र सहायता के लिए व्हाट्सएप संपर्क नंबर कॉन्फ़िगर करें।',
    whatsAppNumberLabel: 'व्हाट्सएप नंबर',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: 'सहेजें',

    expertEyebrow: 'प्रत्यक्ष शिक्षक मार्गदर्शन',
    expertTitle: 'व्यक्तिगत फीडबैक चाहिए? विशेषज्ञ शिक्षक से जुड़ें',
    expertSubtitle:
      'किसी वास्तविक IELTS शिक्षक से अपने राइटिंग या स्पीकिंग उत्तरों की समीक्षा करवाएं या सीधे व्हाट्सएप पर कोई भी प्रश्न पूछें।',
    expertModuleLabel: 'मॉड्यूल चुनें',
    expertModuleReading: 'रीडिंग',
    expertModuleListening: 'लिसनिंग',
    expertModuleWriting: 'राइटिंग',
    expertModuleSpeaking: 'स्पीकिंग',
    expertModuleGeneral: 'सामान्य प्रश्न',
    expertInputLabel: 'आपका प्रश्न, निबंध अंश, या क्यू कार्ड नोट',
    expertInputPlaceholder:
      'अपना संदेह लिखें, राइटिंग पैराग्राफ पेस्ट करें, या स्पीकिंग क्यू कार्ड नोट साझा करें...',
    expertSendBtn: 'विशेषज्ञ शिक्षक को भेजें',
    expertRequestReviewBtn: 'समीक्षा का अनुरोध करें',
    expertResponseNote:
      'आपके संदेश के साथ सीधे व्हाट्सएप वेब या मोबाइल ऐप में खुलता है।',
    requestHumanReview: 'समीक्षा का अनुरोध करें',
  },
  ar: {
    navHome: 'الرئيسية',
    navReading: 'القراءة',
    navListening: 'الاستماع',
    navWriting: 'الكتابة',
    navSpeaking: 'المحادثة',
    navNotes: 'ملاحظات',
    navAdmin: 'لوحة التحكم',
    sidebarCorePractice: 'التدريب الأساسي',
    sidebarToolsProgress: 'الأدوات والتقدم',
    sidebarSupport: 'الدعم',
    sidebarWeaknessHeatmap: 'خريطة نقاط الضعف',
    sidebarBandDiff: 'مقارنة باند 7 و 9',
    sidebarThoughtBridge: 'جسر التفكير',
    sidebarWhatsAppTeacher: 'معلم واتساب',
    sidebarExpand: 'توسيع القائمة الجانبية',
    sidebarCollapse: 'طي القائمة الجانبية',
    navMockExam: 'اختبار كامل',
    startFullExamCta: 'ابدأ الاختبار الكامل (4 مهارات)',
    fullExamTitle: 'محاكاة الاختبار الكامل',
    fullExamBeginBtn: 'ابدأ الاختبار الآن',
    fullExamResumeBtn: 'استكمال الاختبار المحفوظ',
    fullExamExitBtn: 'الخروج من الاختبار',
    fullExamFinishNextBtn: 'إنهاء والمتابعة للمهارة التالية',
    fullExamFinishGradeBtn: 'إنهاء وعرض التقرير النهائي',
    fullExamIntermissionTitle: 'اكتملت المهارة — الانتقال إلى:',
    fullExamStartNowBtn: 'ابدأ فوراً',

    heroEyebrow: 'ET IELTS · حزمة تدريب المحاكاة عبر الكمبيوتر',
    heroTitle: 'أتقن اختبار آيلتس مع تجربة الاختبار الحقيقية عبر الكمبيوتر',
    heroDescription:
      'استعد بهدوء في مساحة عمل مصممة خصيصاً لتطابق اختبارات IDP والمجلس الثقافي البريطاني - مع نصوص قابلة لتغيير الحجم، وعناوين سحب وإفلات، وتوقيت صارم للصوت، وتقييم فوري لدرجة الباند.',
    startFreeMock: 'ابدأ اختبار التجربة المجاني',
    exploreModules: 'استكشف الوحدات',

    statReadingTests: 'اختبارات قراءة كاملة',
    statWritingTests: 'اختبارات كتابة أكاديمية',
    statInterface: 'واجهة اختبار مقسمة الشاشة',
    statGrader: 'درجة باند فورية وإجابات نموذجية',

    modulesEyebrow: 'حزمة تدريب متكاملة للمهارات الأربع',
    modulesTitle: 'اختر وحدة الآيلتس الخاصة بك',
    modulesSubtitle:
      'تعكس كل وحدة بدقة آليات اختبار الكمبيوتر وقواعد التوقيت ومعايير التقييم - انقر أدناه للبدء.',
    openReading: 'افتح قسم القراءة',
    openListening: 'افتح قسم الاستماع',
    openWriting: 'افتح قسم الكتابة',
    openSpeaking: 'افتح قسم المحادثة',

    howItWorksEyebrow: 'سير عمل الاختبار البسيط',
    howItWorksTitle: 'كيف يعمل',
    howItWorksSubtitle:
      'انتقل من اختيار حزمة التجربة إلى مراجعة تقييمك التفصيلي في ثلاث خطوات منظمة.',
    step1Title: 'اختر وحدة',
    step1Desc:
      'اختر القراءة الأكاديمية (41+ اختباراً)، الاستماع، الكتابة الأكاديمية (16 اختباراً)، أو المحادثة الموجبة.',
    step2Title: 'محاكاة ظروف الاختبار الحقيقي',
    step2Desc:
      'اعمل داخل مساحة العمل الأصلية المقسمة مع مؤقتات العد التنازلي، والعناوين القابلة للسحب، والإبرازات، والملاحظات.',
    step3Title: 'احصل على تقييم فوري',
    step3Desc:
      'راجع أدلة النصوص بدقة، ودرجات الباند الموزونة، وتصحيحات القواعد، ونماذج الإجابات للباند 9.',

    whyStandsOutEyebrow: 'مصمم خصيصاً لدقة الاختبار',
    whyStandsOutTitle: 'لماذا يتفوق ET IELTS',
    whyStandsOutSubtitle:
      'مصمم بعناية ليطابق تماماً بيئة اختبارات الحاسوب لكي لا تفاجأ بشيء يوم الاختبار.',
    feature1Title: 'تطابق تام مع CD-IELTS',
    feature1Desc:
      'شاشات مقسمة مرنة، لوحة أسئلة سفلية مرقمة، علامات مراجعة، وتقدم صارم لقفل الصوت.',
    feature2Title: 'إبراز وملاحظات لاصقة عامة',
    feature2Desc:
      'حدد أو انقر بزر الماوس الأيمن عبر النصوص والأسئلة لإبراز العبارات الرئيسية وإرفاق الملاحظات.',
    feature3Title: 'وضعيات مريحة وتباين عالي',
    feature3Desc:
      'قم بالتبديل بين الثيمات (أسود على أبيض، أبيض على أسود، أصفر على أسود) مع أحجام خطوط مرنة.',
    feature4Title: 'تتبع التقدم',
    feature4Desc:
      'حفظ تلقائي للمقالات، مؤشرات إنجاز لكل حزمة تجريبية، وسجل درجات محفوظ.',

    testimonialsEyebrow: 'نتائج المرشحين',
    testimonialsTitle: 'موثوق من قبل المتقدمين الحاصلين على أعلى الدرجات',

    faqEyebrow: 'الأسئلة الشائعة',
    faqTitle: 'الأسئلة المتكررة',
    faqSubtitle: 'إجابات سريعة حول الأسعار ودقة واجهة الاختبار وحساب درجات الباند.',
    faq1Q: 'هل هو مجاني حقاً؟',
    faq1A:
      'نعم. جميع اختبارات القراءة والمحادثة والكتابة مجانية بالكامل بدون اشتراكات أو نصوص مقفلة.',
    faq2Q: 'هل يطابق واجهة اختبار IDP الحقيقية؟',
    faq2A:
      'نعم. تحاكي الواجهة بدقة برمجيات اختبارات آيلتس المستخدمة عالمياً.',
    faq3Q: 'كيف يعمل تقييم درجات الباند؟',
    faq3A:
      'تحول القراءة والاستماع الإجابات الصحيحة إلى درجات باند من 0 إلى 9. تستخدم الكتابة والمحادثة محرك تقييم متطور.',
    faq4Q: 'هل أحتاج إلى مفتاح API أو اشتراك لتقييم الكتابة والمحادثة؟',
    faq4A:
      'لا. يتم إجراء جميع التقييمات محلياً داخل متصفحك بشكل فوري ودون الحاجة لأي مفاتيح خارجية.',

    footerAdTag: 'إعلان',
    footerAdDesc: 'مساحة إعلانية مخصصة للموارد التعليمية والشركاء.',
    footerTagline: 'تحضير لاختبار آيلتس عبر الحاسوب للمهارات الأربع بدون أي تشتت.',
    practiceModules: 'وحدات التدريب',
    quickActions: 'إجراءات سريعة',
    backToTop: 'العودة للأعلى',
    copyright: '© ET IELTS. جميع الحقوق محفوظة.',

    adminLoginTitle: 'تسجيل دخول لوحة التحكم',
    adminLoginSubtitle:
      'أدخل كلمة مرور المسؤول لإدارة الاختبارات التجريبية والإعدادات.',
    adminPasswordLabel: 'كلمة مرور المسؤول',
    adminPasswordPlaceholder: 'أدخل كلمة المرور...',
    adminLoginButton: 'تسجيل الدخول',
    adminVerifying: 'جارٍ التحقق...',
    adminErrorMessage: 'كلمة المرور غير صحيحة. تم رفض الوصول.',
    adminLockoutMessage:
      'محاولات فاشلة كثيرة جدًا. تم قفل تسجيل الدخول لمدة {seconds} ثانية.',
    adminLogoutButton: 'قفل / تسجيل الخروج',
    adminSecurityNotice:
      'جلسة مالك واحد. تنتهي الجلسة تلقائيًا عند إغلاق علامة تبويب المتصفح.',
    adminLoggedInBadge: 'جلسة المسؤول نشطة',
    whatsAppConfigTitle: 'دعم معلم واتساب الخبير',
    whatsAppConfigDesc:
      'قم بتعيين رقم الواتساب لدعم الطلاب وملاحظات المحادثة.',
    whatsAppNumberLabel: 'رقم الواتساب',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: 'حفظ التغييرات',

    expertEyebrow: 'إرشاد بشري مباشر',
    expertTitle: 'هل تحتاج إلى تقييم شخصي؟ تواصل مع معلم خبير',
    expertSubtitle:
      'احصل على مراجعة حقيقية لإجابات الكتابة والمحادثة من معلم آيلتس متخصص أو اطرح أي سؤال مباشرة عبر واتساب.',
    expertModuleLabel: 'اختر الوحدة',
    expertModuleReading: 'القراءة',
    expertModuleListening: 'الاستماع',
    expertModuleWriting: 'الكتابة',
    expertModuleSpeaking: 'المحادثة',
    expertModuleGeneral: 'سؤال عام',
    expertInputLabel: 'سؤالك أو فقرة الكتابة أو ملاحظة بطاقة المحادثة',
    expertInputPlaceholder:
      'اكتب سؤالك أو الصق فقرة من مقالك أو شارك ملاحظة بطاقة المحادثة للمراجعة...',
    expertSendBtn: 'إرسال إلى المعلم الخبير',
    expertRequestReviewBtn: 'طلب مراجعة',
    expertResponseNote:
      'يفتح مباشرة في واتساب ويب أو التطبيق مع تجهيز رسالتك مسبقاً.',
    requestHumanReview: 'طلب مراجعة',
  },
  es: {
    navHome: 'Inicio',
    navReading: 'Lectura',
    navListening: 'Escucha',
    navWriting: 'Escritura',
    navSpeaking: 'Expresión Oral',
    navNotes: 'Notas',
    navAdmin: 'Panel de Admin',
    sidebarCorePractice: 'Práctica Principal',
    sidebarToolsProgress: 'Herramientas y Progreso',
    sidebarSupport: 'Soporte',
    sidebarWeaknessHeatmap: 'Mapa de Debilidades',
    sidebarBandDiff: 'Comparar Banda 7 vs 9',
    sidebarThoughtBridge: 'Puente de Ideas',
    sidebarWhatsAppTeacher: 'Profesor WhatsApp',
    sidebarExpand: 'Expandir menú lateral',
    sidebarCollapse: 'Contraer menú lateral',
    navMockExam: 'Examen Completo',
    startFullExamCta: 'Iniciar Examen Completo (4 Módulos)',
    fullExamTitle: 'Simulación de Examen Completo',
    fullExamBeginBtn: 'Comenzar Examen Ahora',
    fullExamResumeBtn: 'Reanudar Examen Guardado',
    fullExamExitBtn: 'Salir del Examen',
    fullExamFinishNextBtn: 'Finalizar y Continuar',
    fullExamFinishGradeBtn: 'Finalizar y Ver Informe',
    fullExamIntermissionTitle: 'Módulo Completado — Pasando a:',
    fullExamStartNowBtn: 'Iniciar de Inmediato',

    heroEyebrow: 'ET IELTS · Suite de Práctica de Simulación en Computadora',
    heroTitle: 'Domina IELTS con la Experiencia Real de Examen en Computadora',
    heroDescription:
      'Prepárate con calma en un espacio de trabajo diseñado para coincidir con los exámenes de IDP y British Council: pasajes en pantalla dividida, encabezados de arrastrar y soltar, temporizadores estrictos y retroalimentación instantánea de banda.',
    startFreeMock: 'Iniciar Examen Gratuito',
    exploreModules: 'Explorar Módulos',

    statReadingTests: 'Exámenes de Lectura Completos',
    statWritingTests: 'Exámenes de Escritura Académica',
    statInterface: 'Interfaz de Examen en Pantalla Dividida',
    statGrader: 'Puntuación Instantánea y Respuestas Modelo',

    modulesEyebrow: 'Suite Completa de Práctica de 4 Habilidades',
    modulesTitle: 'Elige tu Módulo IELTS',
    modulesSubtitle:
      'Cada sección refleja la mecánica exacta de la prueba en computadora, reglas de tiempo y criterios de puntuación.',
    openReading: 'Abrir Sección de Lectura',
    openListening: 'Abrir Sección de Escucha',
    openWriting: 'Abrir Sección de Escritura',
    openSpeaking: 'Abrir Sección Oral',

    howItWorksEyebrow: 'Flujo de Examen Simple',
    howItWorksTitle: 'Cómo Funciona',
    howItWorksSubtitle:
      'Desde seleccionar un simulacro hasta revisar tu desglose completo de banda en tres pasos.',
    step1Title: 'Elige un Módulo',
    step1Desc:
      'Selecciona Lectura Académica (41+ tests), Escucha, Escritura Académica (16 tests) o práctica guiada.',
    step2Title: 'Simula Condiciones Reales',
    step2Desc:
      'Trabaja en el espacio de trabajo en pantalla dividida con temporizadores y notas adhesivas.',
    step3Title: 'Obtén Calificación Instantánea',
    step3Desc:
      'Revisa evidencias exactas, puntuaciones de banda ponderadas y respuestas modelo de banda 9.',

    whyStandsOutEyebrow: 'Diseñado para la precisión',
    whyStandsOutTitle: 'Por qué destaca ET IELTS',
    whyStandsOutSubtitle:
      'Construido específicamente en torno a la ergonomía de la prueba en computadora.',
    feature1Title: 'Paridad CD-IELTS',
    feature1Desc:
      'Paneles divididos redimensionables, paleta de preguntas numerada y progresión de audio estricta.',
    feature2Title: 'Resaltado Universal y Notas',
    feature2Desc:
      'Selecciona o haz clic derecho en los textos y preguntas para resaltar y adjuntar notas.',
    feature3Title: 'Modos Oscuro y Alto Contraste',
    feature3Desc:
      'Cambia entre temas de accesibilidad Negro sobre Blanco, Blanco sobre Negro y Amarillo sobre Negro.',
    feature4Title: 'Seguimiento de Progreso',
    feature4Desc:
      'Autoguardado de ensayos, indicadores de finalización y persistencia de puntajes.',

    testimonialsEyebrow: 'Resultados de Candidatos',
    testimonialsTitle: 'Con la confianza de candidatos con puntajes altos',

    faqEyebrow: 'Preguntas Frecuentes',
    faqTitle: 'Preguntas Frecuentes',
    faqSubtitle: 'Respuestas rápidas sobre precios, precisión y cálculo de bandas.',
    faq1Q: '¿Es realmente gratuito?',
    faq1A:
      'Sí. Todas las pruebas, simulaciones y herramientas de evaluación son 100% gratuitas.',
    faq2Q: '¿Coincide con la interfaz real de IDP?',
    faq2A: 'Sí. Replica exactamente el software de IELTS en computadora.',
    faq3Q: '¿Cómo funciona la calificación de banda?',
    faq3A:
      'Convierte respuestas correctas en puntajes de banda 0–9 y evalúa ensayos mediante un motor local robusto.',
    faq4Q: '¿Necesito clave de API para retroalimentación de Escritura y Oral?',
    faq4A:
      'No. Todo el análisis se ejecuta localmente en tu navegador sin claves externas.',

    footerAdTag: 'Anuncio',
    footerAdDesc: 'Espacio publicitario patrocinado.',
    footerTagline:
      'Preparación IELTS en computadora para las cuatro habilidades sin distracciones.',
    practiceModules: 'Módulos de Práctica',
    quickActions: 'Acciones Rápidas',
    backToTop: 'Volver Arriba',
    copyright: '© ET IELTS. Todos los derechos reservados.',

    adminLoginTitle: 'Acceso al Panel de Administración',
    adminLoginSubtitle:
      'Ingrese su contraseña de administrador para gestionar exámenes de práctica y ajustes.',
    adminPasswordLabel: 'Contraseña de Administrador',
    adminPasswordPlaceholder: 'Ingrese contraseña de admin...',
    adminLoginButton: 'Iniciar Sesión',
    adminVerifying: 'Verificando...',
    adminErrorMessage: 'Contraseña incorrecta. Acceso denegado.',
    adminLockoutMessage:
      'Demasiados intentos fallidos. Acceso bloqueado por {seconds} segundos.',
    adminLogoutButton: 'Bloquear / Cerrar Sesión',
    adminSecurityNotice:
      'Sesión de propietario único. Se cerrará automáticamente al cerrar esta pestaña.',
    adminLoggedInBadge: 'Sesión de Administrador Activa',
    whatsAppConfigTitle: 'Soporte de Profesor Experto por WhatsApp',
    whatsAppConfigDesc:
      'Configure el número de WhatsApp para soporte y retroalimentación de speaking.',
    whatsAppNumberLabel: 'Número de WhatsApp',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: 'Guardar Cambios',

    expertEyebrow: 'Tutoría Humana Directa',
    expertTitle: '¿Necesitas Comentarios Personales? Conecta con un Profesor Experto',
    expertSubtitle:
      'Obtén revisión de tus respuestas de Escritura o Expresión Oral por un profesor real de IELTS o haz cualquier pregunta directamente por WhatsApp.',
    expertModuleLabel: 'Selecciona Módulo',
    expertModuleReading: 'Lectura',
    expertModuleListening: 'Escucha',
    expertModuleWriting: 'Escritura',
    expertModuleSpeaking: 'Expresión Oral',
    expertModuleGeneral: 'Pregunta General',
    expertInputLabel: 'Tu Pregunta, Extracto de Ensayo o Nota de Cue Card',
    expertInputPlaceholder:
      'Escribe tu duda, pega un párrafo de Writing o comparte una nota de Speaking para revisar...',
    expertSendBtn: 'Enviar al Profesor Experto',
    expertRequestReviewBtn: 'Solicitar Revisión',
    expertResponseNote:
      'Se abre directamente en WhatsApp Web o Móvil con tu mensaje listo para enviar.',
    requestHumanReview: 'Solicitar Revisión',
  },
  fr: {
    navHome: 'Accueil',
    navReading: 'Lecture',
    navListening: 'Écoute',
    navWriting: 'Expression Écrite',
    navSpeaking: 'Expression Orale',
    navNotes: 'Notes',
    navAdmin: 'Panneau Admin',
    sidebarCorePractice: 'Pratique Principale',
    sidebarToolsProgress: 'Outils et Progrès',
    sidebarSupport: 'Support',
    sidebarWeaknessHeatmap: 'Carte des Faiblesses',
    sidebarBandDiff: 'Diff Bande 7 vs 9',
    sidebarThoughtBridge: 'Passerelle Linguistique',
    sidebarWhatsAppTeacher: 'Professeur WhatsApp',
    sidebarExpand: 'Déplier le menu latéral',
    sidebarCollapse: 'Réduire le menu latéral',
    navMockExam: 'Examen Blanc',
    startFullExamCta: 'Démarrer l’Examen Complet (4 Modules)',
    fullExamTitle: 'Simulation d’Examen Complet',
    fullExamBeginBtn: 'Commencer Maintenant',
    fullExamResumeBtn: 'Reprendre l’Examen Sauvegardé',
    fullExamExitBtn: 'Quitter l’Examen',
    fullExamFinishNextBtn: 'Terminer et Continuer',
    fullExamFinishGradeBtn: 'Terminer et Voir le Rapport',
    fullExamIntermissionTitle: 'Module Terminé — Passage à :',
    fullExamStartNowBtn: 'Démarrer Immédiatement',

    heroEyebrow: 'ET IELTS · Suite de pratique de simulation sur ordinateur',
    heroTitle: "Maîtrisez l'IELTS avec l'expérience réelle d'examen sur ordinateur",
    heroDescription:
      "Préparez-vous sereinement dans un espace de travail conçu pour correspondre aux examens IDP et British Council—passages à écran partagé redimensionnables, rubriques par glisser-déposer, minutage audio strict et rétroaction instantanée sur la bande.",
    startFreeMock: "Commencer l'essai gratuit",
    exploreModules: 'Explorer les modules',

    statReadingTests: 'Tests de lecture complets',
    statWritingTests: "Tests d'écriture académique",
    statInterface: "Interface d'examen à écran partagé",
    statGrader: 'Score de bande instantané & modèles de réponses',

    modulesEyebrow: 'Suite complète de pratique à 4 compétences',
    modulesTitle: 'Choisissez votre module IELTS',
    modulesSubtitle:
      "Chaque section reflète fidèlement la mécanique des tests informatiques, les règles de temps et les critères de notation.",
    openReading: 'Ouvrir la section Lecture',
    openListening: "Ouvrir la section Écoute",
    openWriting: "Ouvrir la section Écriture",
    openSpeaking: "Ouvrir la section Expression Orale",

    howItWorksEyebrow: "Flux d'examen simple",
    howItWorksTitle: 'Comment ça marche',
    howItWorksSubtitle:
      "Passez de la sélection d'un pack d'entraînement à l'examen de votre score de bande détaillé en trois étapes.",
    step1Title: 'Choisissez un module',
    step1Desc:
      'Sélectionnez Lecture académique (41+ tests), Écoute, Écriture académique (16 tests) ou pratique guidée.',
    step2Title: "Simulez les conditions réelles",
    step2Desc:
      "Travaillez dans l'espace de travail à écran partagé avec comptes à rebours, notes adhésives et verrouillage audio.",
    step3Title: 'Obtenez un score instantané',
    step3Desc:
      "Examinez les preuves de texte exactes, les scores de bande pondérés et les réponses modèles de bande 9.",

    whyStandsOutEyebrow: "Conçu pour la précision de l'examen",
    whyStandsOutTitle: "Pourquoi ET IELTS se démarque",
    whyStandsOutSubtitle:
      "Construit spécifiquement autour de l'ergonomie des tests sur ordinateur.",
    feature1Title: 'Parité CD-IELTS',
    feature1Desc:
      "Panneaux partagés redimensionnables, palette de questions numérotée et progression audio stricte.",
    feature2Title: 'Surlignage universel et notes',
    feature2Desc:
      "Sélectionnez ou faites un clic droit sur les textes et questions pour surligner et attacher des notes.",
    feature3Title: 'Modes sombre et contraste élevé',
    feature3Desc:
      'Basculez entre les thèmes Noir sur Blanc, Blanc sur Noir et Jaune sur Noir avec mise à l’échelle du texte.',
    feature4Title: 'Suivi des progrès',
    feature4Desc:
      'Sauvegarde automatique des rédactions, indicateurs de complétion et historique persistant des scores.',

    testimonialsEyebrow: 'Résultats des candidats',
    testimonialsTitle: 'Recommandé par les meilleurs candidats',

    faqEyebrow: 'Questions fréquentes',
    faqTitle: 'Foire Aux Questions',
    faqSubtitle:
      "Réponses rapides sur les tarifs, la précision de l'interface et le calcul des scores.",
    faq1Q: 'Est-ce vraiment gratuit ?',
    faq1A:
      'Oui. Chaque test d’entraînement, simulation d’écoute et évaluation de bande est entièrement gratuit.',
    faq2Q: "Est-ce conforme à l'interface réelle d'IDP ?",
    faq2A:
      'Oui. Il reproduit exactement le logiciel de test IELTS sur ordinateur utilisé dans le monde entier.',
    faq3Q: 'Comment fonctionne la notation des bandes ?',
    faq3A:
      'La lecture et l’écoute convertissent les réponses en scores de bande de 0 à 9, tandis que l’écriture utilise un moteur local performant.',
    faq4Q: "Ai-je besoin d'une clé API pour l'évaluation de l'écriture et de l'oral ?",
    faq4A:
      'Non. Toutes les évaluations s’exécutent entièrement en local dans votre navigateur.',

    footerAdTag: 'Publicité',
    footerAdDesc: 'Emplacement publicitaire sponsorisé pour ressources d’étude.',
    footerTagline:
      "Préparation IELTS sur ordinateur pour les quatre compétences sans distractions.",
    practiceModules: 'Modules de pratique',
    quickActions: 'Actions rapides',
    backToTop: 'Retour en haut',
    copyright: '© ET IELTS. Tous droits réservés.',

    adminLoginTitle: 'Connexion au Panneau Admin',
    adminLoginSubtitle:
      'Entrez votre mot de passe administrateur pour gérer les tests, les actifs de marque et les paramètres.',
    adminPasswordLabel: 'Mot de passe administrateur',
    adminPasswordPlaceholder: 'Entrez le mot de passe admin...',
    adminLoginButton: 'Connexion',
    adminVerifying: 'Vérification...',
    adminErrorMessage: 'Mot de passe incorrect. Accès refusé.',
    adminLockoutMessage:
      'Trop de tentatives échouées. Connexion verrouillée pendant {seconds} secondes.',
    adminLogoutButton: 'Verrouiller / Déconnexion',
    adminSecurityNotice:
      "Session monopropriétaire. Les sessions authentifiées expirent automatiquement à la fermeture de l'onglet.",
    adminLoggedInBadge: 'Session administrateur active',
    whatsAppConfigTitle: 'Support Professeur Expert WhatsApp',
    whatsAppConfigDesc:
      'Configurez le numéro de contact WhatsApp officiel pour le support et le feedback de speaking.',
    whatsAppNumberLabel: 'Numéro WhatsApp (Format international)',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: 'Enregistrer',

    expertEyebrow: 'Accompagnement Humain Direct',
    expertTitle: 'Besoin d’un retour personnalisé ? Contactez un professeur expert',
    expertSubtitle:
      'Faites relire vos réponses d’Expression Écrite ou Orale par un vrai professeur IELTS ou posez votre question directement sur WhatsApp.',
    expertModuleLabel: 'Choisir le module',
    expertModuleReading: 'Lecture',
    expertModuleListening: 'Écoute',
    expertModuleWriting: 'Expression Écrite',
    expertModuleSpeaking: 'Expression Orale',
    expertModuleGeneral: 'Question générale',
    expertInputLabel: 'Votre question, extrait de rédaction ou note de sujet',
    expertInputPlaceholder:
      'Écrivez votre question, collez un paragraphe ou ajoutez une note de Speaking à faire corriger...',
    expertSendBtn: 'Envoyer au professeur expert',
    expertRequestReviewBtn: 'Demander une révision',
    expertResponseNote:
      'S’ouvre directement dans WhatsApp Web ou Mobile avec votre message prérempli.',
    requestHumanReview: 'Demander une révision',
  },
  zh: {
    navHome: '首页',
    navReading: '阅读',
    navListening: '听力',
    navWriting: '写作',
    navSpeaking: '口语',
    navNotes: '笔记',
    navAdmin: '管理后台',
    sidebarCorePractice: '核心练习',
    sidebarToolsProgress: '工具与进度',
    sidebarSupport: '支持',
    sidebarWeaknessHeatmap: '弱项热力图',
    sidebarBandDiff: '7分与9分对比',
    sidebarThoughtBridge: '思维转换工具',
    sidebarWhatsAppTeacher: 'WhatsApp 老师',
    sidebarExpand: '展开侧边栏菜单',
    sidebarCollapse: '收起侧边栏菜单',
    navMockExam: '全真模考',
    startFullExamCta: '开始全真模拟考试（全部4科）',
    fullExamTitle: '完整模拟考试',
    fullExamBeginBtn: '立即开始考试',
    fullExamResumeBtn: '继续已保存考试',
    fullExamExitBtn: '退出考试',
    fullExamFinishNextBtn: '完成并进入下一科目',
    fullExamFinishGradeBtn: '完成并查看最终报告',
    fullExamIntermissionTitle: '本科目已完成 — 即将进入：',
    fullExamStartNowBtn: '立即进入',

    heroEyebrow: 'ET IELTS · 机考模拟练习套件',
    heroTitle: '体验真实的雅思机考环境，助你冲刺高分',
    heroDescription:
      '在完全对标IDP与英国文化教育协会机考的界面中平静备考——支持分屏拖拽、高亮标注、便捷划词笔记及即时浏览器端多维度评分反馈。',
    startFreeMock: '开始免费模考',
    exploreModules: '探索考试模块',

    statReadingTests: '全真阅读模考套题',
    statWritingTests: '学术写作模拟测验',
    statInterface: '1:1 分屏机考界面',
    statGrader: '智能评分与满分范文参考',

    modulesEyebrow: '全四项技能专业练习套件',
    modulesTitle: '选择您的雅思备考模块',
    modulesSubtitle:
      '每个模块均完美还原机考机制、计时规则与评分标准——点击下方卡片即可开始。',
    openReading: '进入阅读模块',
    openListening: '进入听力模块',
    openWriting: '进入写作模块',
    openSpeaking: '进入口语模块',

    howItWorksEyebrow: '科学高效的备考流程',
    howItWorksTitle: '三步搞定雅思备考',
    howItWorksSubtitle: '从选择模考套题到查看详细的雅思分项得分，仅需三个直观步骤。',
    step1Title: '挑选练习模块',
    step1Desc:
      '选择学术阅读（41+套）、听力、学术写作（16套）或口语全真模拟练习。',
    step2Title: '沉浸式机考模拟',
    step2Desc:
      '在配备倒计时、分屏对照、高亮标记和便签功能的工作区内答题。',
    step3Title: '即时获取详尽评分',
    step3Desc:
      '查看客观题答案解析、智能加权雅思分数、写作语法与词汇优化建议及高分范文。',

    whyStandsOutEyebrow: '专为高分突破打造',
    whyStandsOutTitle: '为什么选择 ET IELTS',
    whyStandsOutSubtitle: '深度还原机考视听触觉体验，让你在真正的考场上游刃有余。',
    feature1Title: '1:1 机考还原',
    feature1Desc: '支持自由调节分屏比例、底部题号导航栏、题目标记与严格的音频播放控制。',
    feature2Title: '划词高亮与随手便签',
    feature2Desc: '在文章、题干或听力原文中随时右键高亮重点词句，并添加可移动的随手便签。',
    feature3Title: '多重护眼与高对比模式',
    feature3Desc:
      '提供黑白、黑底白字、黑底黄字等多种无障碍主题，并支持字号灵活缩放。',
    feature4Title: '详尽的进度追踪',
    feature4Desc: '自动保存写作草稿，记录各模块模考完成情况及历史得分曲线。',

    testimonialsEyebrow: '高分学员心声',
    testimonialsTitle: '备受高分考生的信赖与推崇',

    faqEyebrow: '常见疑问解答',
    faqTitle: '常见问题',
    faqSubtitle: '关于费用、机考还原度及评分标准的快速解答。',
    faq1Q: '平台真的是完全免费的吗？',
    faq1A:
      '是的。所有阅读、听力、写作、口语模考套题及其所有高亮、便签、计时和离线评分功能全部免费，绝无任何隐藏付费或锁定内容。',
    faq2Q: '界面与真实的 IDP 机考一致吗？',
    faq2A: '是的。我们的系统完美复刻了全球 IDP 及英国文化教育协会考场使用的机考软件界面与交互逻辑。',
    faq3Q: '雅思分数是如何计算的？',
    faq3A:
      '阅读和听力根据答对题数自动换算为 0–9 分雅思等级；写作和口语采用强大的本地引擎评估任务回应、连贯与衔接、词汇丰富度及语法多样性。',
    faq4Q: '获取写作和口语评分需要配置 API 密钥吗？',
    faq4A:
      '完全不需要。所有评分与分析逻辑均在您的浏览器本地即时完成，无需任何外部 AI 密钥、付费订阅或云端服务器。',

    footerAdTag: '广告赞助',
    footerAdDesc: '合作伙伴与优质学习资源展示专区。',
    footerTagline: '零干扰的雅思阅读、听力、写作、口语四项全能机考备考平台。',
    practiceModules: '练习模块',
    quickActions: '快捷操作',
    backToTop: '返回顶部',
    copyright: '© ET IELTS. 保留所有权利。',

    adminLoginTitle: '管理后台登录',
    adminLoginSubtitle: '请输入管理员密码以管理模拟考试、品牌资源和平台设置。',
    adminPasswordLabel: '管理员密码',
    adminPasswordPlaceholder: '输入管理员密码...',
    adminLoginButton: '登录',
    adminVerifying: '验证中...',
    adminErrorMessage: '密码错误，拒绝访问。',
    adminLockoutMessage: '失败尝试过多，登录已被锁定 {seconds} 秒。',
    adminLogoutButton: '锁定 / 退出',
    adminSecurityNotice: '单用户管理会话，关闭浏览器标签页将自动注销以确保安全。',
    adminLoggedInBadge: '管理员会话生效中',
    whatsAppConfigTitle: 'WhatsApp 专家名师支持',
    whatsAppConfigDesc: '配置 WhatsApp 联系电话以提供学员支持和口语模考反馈。',
    whatsAppNumberLabel: 'WhatsApp 联系电话',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: '保存更改',

    expertEyebrow: '真人名师一对一辅导',
    expertTitle: '需要个性化反馈？立即联系专家名师',
    expertSubtitle:
      '让经验丰富的雅思教师人工批改您的写作与口语答案，或通过 WhatsApp 一键随时提问。',
    expertModuleLabel: '选择模块',
    expertModuleReading: '阅读',
    expertModuleListening: '听力',
    expertModuleWriting: '写作',
    expertModuleSpeaking: '口语',
    expertModuleGeneral: '综合提问',
    expertInputLabel: '您的问题、作文片段或口语卡片笔记',
    expertInputPlaceholder:
      '输入您的疑问、粘贴写作段落，或填写需要老师点评的口语卡片笔记...',
    expertSendBtn: '发送给专家名师',
    expertRequestReviewBtn: '申请人工批改',
    expertResponseNote: '点击后将自动填充消息并直接打开 WhatsApp 网页版或手机应用。',
    requestHumanReview: '申请人工批改',
  },
  id: {
    navHome: 'Beranda',
    navReading: 'Membaca',
    navListening: 'Mendengarkan',
    navWriting: 'Menulis',
    navSpeaking: 'Berbicara',
    navNotes: 'Catatan',
    navAdmin: 'Panel Admin',
    sidebarCorePractice: 'Latihan Utama',
    sidebarToolsProgress: 'Alat & Kemajuan',
    sidebarSupport: 'Dukungan',
    sidebarWeaknessHeatmap: 'Peta Kelemahan',
    sidebarBandDiff: 'Banding Band 7 vs 9',
    sidebarThoughtBridge: 'Jembatan Bahasa',
    sidebarWhatsAppTeacher: 'Guru WhatsApp',
    sidebarExpand: 'Perluas menu samping',
    sidebarCollapse: 'Tutup menu samping',
    navMockExam: 'Ujian Lengkap',
    startFullExamCta: 'Mulai Ujian Lengkap (4 Modul)',
    fullExamTitle: 'Simulasi Ujian Lengkap',
    fullExamBeginBtn: 'Mulai Ujian Sekarang',
    fullExamResumeBtn: 'Lanjutkan Ujian Tersimpan',
    fullExamExitBtn: 'Keluar dari Ujian',
    fullExamFinishNextBtn: 'Selesai & Lanjut ke Modul Berikutnya',
    fullExamFinishGradeBtn: 'Selesai & Lihat Laporan Akhir',
    fullExamIntermissionTitle: 'Modul Selesai — Melanjutkan ke:',
    fullExamStartNowBtn: 'Mulai Sekarang',

    heroEyebrow: 'ET IELTS · Suite Latihan Simulasi Berbasis Komputer',
    heroTitle: 'Kuasai IELTS dengan Pengalaman Ujian Komputer yang Nyata',
    heroDescription:
      'Persiapkan diri dengan tenang di ruang kerja yang dirancang menyerupai ujian IDP dan British Council—teks layar terpisah yang dapat diubah ukurannya, judul seret dan lepas, waktu audio ketat, dan umpan balik skor instan.',
    startFreeMock: 'Mulai Tes Percobaan Gratis',
    exploreModules: 'Jelajahi Modul',

    statReadingTests: 'Tes Membaca Lengkap',
    statWritingTests: 'Tes Menulis Akademik',
    statInterface: 'Antarmuka Tes Layar Terpisah',
    statGrader: 'Skor Band Instan & Jawaban Model',

    modulesEyebrow: 'Suite Latihan 4 Keterampilan Lengkap',
    modulesTitle: 'Pilih Modul IELTS Anda',
    modulesSubtitle:
      'Setiap bagian mencerminkan mekanika tes komputer, aturan waktu, dan kriteria penilaian.',
    openReading: 'Buka Bagian Membaca',
    openListening: 'Buka Bagian Mendengarkan',
    openWriting: 'Buka Bagian Menulis',
    openSpeaking: 'Buka Bagian Berbicara',

    howItWorksEyebrow: 'Alur Ujian Sederhana',
    howItWorksTitle: 'Cara Kerja',
    howItWorksSubtitle:
      'Dari memilih paket tes hingga meninjau rincian skor band Anda dalam tiga langkah mudah.',
    step1Title: 'Pilih Modul',
    step1Desc:
      'Pilih Membaca Akademik (41+ tes), Mendengarkan, Menulis Akademik (16 tes), atau latihan Berbicara.',
    step2Title: 'Simulasikan Kondisi Ujian Asli',
    step2Desc:
      'Bekerja di ruang kerja layar terpisah dengan penghitung waktu, judul seret-lepas, dan catatan tempel.',
    step3Title: 'Dapatkan Skor & Umpan Balik Instan',
    step3Desc:
      'Tinjau bukti teks, skor band tertimbang, koreksi tata bahasa, dan model jawaban band 9 berdampingan.',

    whyStandsOutEyebrow: 'Dirancang untuk Keakuratan Ujian',
    whyStandsOutTitle: 'Mengapa ET IELTS Unggul',
    whyStandsOutSubtitle:
      'Dibangun khusus untuk ergonomi ujian berbasis komputer agar tidak ada kejutan.',
    feature1Title: 'Kesetaraan CD-IELTS',
    feature1Desc:
      'Panel terpisah yang dapat diubah ukurannya, palet nomor soal, dan progresi penguncian audio IDP.',
    feature2Title: 'Sorotan Universal & Catatan Tempel',
    feature2Desc:
      'Pilih atau klik kanan di seluruh teks dan pertanyaan untuk menyorot frasa kunci dan melampirkan catatan.',
    feature3Title: 'Mode Gelap & Kontras Tinggi',
    feature3Desc:
      'Beralih kapan saja antara tema Hitam di atas Putih, Putih di atas Hitam, dan Kuning di atas Hitam.',
    feature4Title: 'Pelacakan Kemajuan',
    feature4Desc:
      'Penyimpanan esai otomatis, indikator penyelesaian di setiap paket tes, dan riwayat skor band.',

    testimonialsEyebrow: 'Hasil Kandidat',
    testimonialsTitle: 'Dipercaya oleh Kandidat Peraih Skor Tinggi',

    faqEyebrow: 'Pertanyaan Umum',
    faqTitle: 'Pertanyaan yang Sering Diajukan',
    faqSubtitle: 'Jawaban cepat tentang harga, keakuratan antarmuka, dan perhitungan skor.',
    faq1Q: 'Apakah ini benar-benar gratis?',
    faq1A:
      'Ya. Semua tes latihan, simulasi mendengarkan, dan penilaian band sepenuhnya gratis tanpa langganan.',
    faq2Q: 'Apakah ini cocok dengan antarmuka ujian IDP asli?',
    faq2A:
      'Ya. Tata letak mereplikasi persis perangkat lunak pengujian IELTS komputer resmi.',
    faq3Q: 'Bagaimana cara kerja penilaian Skor Band?',
    faq3A:
      'Membaca dan Mendengarkan mengonversi jawaban benar menjadi skor band resmi 0–9.',
    faq4Q: 'Apakah saya memerlukan kunci API untuk umpan balik Menulis & Berbicara?',
    faq4A:
      'Tidak. Semua penilaian berjalan sepenuhnya di sisi klien di dalam browser Anda.',

    footerAdTag: 'Iklan',
    footerAdDesc: 'Slot horizontal bersponsor untuk penempatan sumber daya studi.',
    footerTagline:
      'Persiapan IELTS berbasis komputer untuk keempat keterampilan tanpa gangguan.',
    practiceModules: 'Modul Latihan',
    quickActions: 'Tindakan Cepat',
    backToTop: 'Kembali ke Atas',
    copyright: '© ET IELTS. Hak cipta dilindungi undang-undang.',

    adminLoginTitle: 'Masuk Panel Admin',
    adminLoginSubtitle:
      'Masukkan kata sandi administrator Anda untuk mengelola tes tiruan dan pengaturan platform.',
    adminPasswordLabel: 'Kata Sandi Administrator',
    adminPasswordPlaceholder: 'Masukkan kata sandi admin...',
    adminLoginButton: 'Masuk',
    adminVerifying: 'Memverifikasi...',
    adminErrorMessage: 'Kata sandi salah. Akses ditolak.',
    adminLockoutMessage:
      'Terlalu banyak percobaan gagal. Masuk dikunci selama {seconds} detik.',
    adminLogoutButton: 'Kunci / Keluar',
    adminSecurityNotice:
      'Sesi pemilik tunggal. Sesi terautentikasi otomatis kedaluwarsa saat tab ditutup.',
    adminLoggedInBadge: 'Sesi Administrator Aktif',
    whatsAppConfigTitle: 'Dukungan Guru Ahli WhatsApp',
    whatsAppConfigDesc:
      'Konfigurasikan nomor kontak WhatsApp untuk dukungan siswa dan umpan balik speaking.',
    whatsAppNumberLabel: 'Nomor WhatsApp (Format internasional)',
    whatsAppNumberPlaceholder: '8801810174792',
    saveChanges: 'Simpan Perubahan',

    expertEyebrow: 'Bimbingan Guru Langsung',
    expertTitle: 'Butuh Umpan Balik Pribadi? Hubungi Guru Ahli',
    expertSubtitle:
      'Dapatkan tinjauan langsung jawaban Writing atau Speaking dari guru IELTS berpengalaman atau ajukan pertanyaan lewat WhatsApp.',
    expertModuleLabel: 'Pilih Modul',
    expertModuleReading: 'Membaca',
    expertModuleListening: 'Mendengarkan',
    expertModuleWriting: 'Menulis',
    expertModuleSpeaking: 'Berbicara',
    expertModuleGeneral: 'Pertanyaan Umum',
    expertInputLabel: 'Pertanyaan, Kutipan Esai, atau Catatan Cue Card Anda',
    expertInputPlaceholder:
      'Tulis pertanyaan Anda, tempel paragraf Writing, atau bagikan catatan Speaking untuk ditinjau...',
    expertSendBtn: 'Kirim ke Guru Ahli',
    expertRequestReviewBtn: 'Minta Tinjauan',
    expertResponseNote:
      'Langsung membuka WhatsApp Web atau aplikasi ponsel dengan pesan terisi otomatis.',
    requestHumanReview: 'Minta Tinjauan',
  },
};

/**
 * Retrieves the localized string for a given key.
 * Defaults to English if the language or key is missing.
 */
export function t(
  key: TranslationKey,
  lang: SupportedLanguage = 'en',
  params?: Record<string, string | number>
): string {
  const dictionary = translations[lang] || translations.en;
  let text = dictionary[key] || translations.en[key] || key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return text;
}
