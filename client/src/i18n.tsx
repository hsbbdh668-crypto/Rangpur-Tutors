// Bilingual UI (Bangla default, English optional).
//
// The chosen language is kept in localStorage ("baraka-lang") so it survives
// reloads. Every UI string in the app goes through the dictionary below:
// Bangla mode shows Bangla everywhere; English mode shows English everywhere
// (user-written content such as post titles stays as the author wrote it).

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Lang } from "./lib";

export type { Lang };

const S = {
  /* shell */
  appName: { bn: "বারাকা টিউটরস", en: "Baraka Tutors" },
  appSub: { bn: "Baraka Tutors · রংপুর", en: "Rangpur, Bangladesh" },
  navBoard: { bn: "বোর্ড", en: "Board" },
  navFavorites: { bn: "প্রিয়", en: "Favorites" },
  navAdmin: { bn: "অ্যাডমিন", en: "Admin" },
  mainMenu: { bn: "প্রধান মেনু", en: "Main menu" },
  languageLabel: { bn: "ভাষা", en: "Language" },
  footerLine1: {
    bn: "বারাকা টিউটরস (Baraka Tutors) — রংপুরের সব এলাকার টিউশন ও টিউটর এক ঠিকানায়।",
    en: "Baraka Tutors — tuition and tutors from every area of Rangpur, all in one place.",
  },
  footerLine2: {
    bn: "যোগাযোগের আগে বেতন ও সময় ভালোভাবে নিশ্চিত হয়ে নিন।",
    en: "Please confirm the salary and schedule carefully before making contact.",
  },

  /* landing (Tasnim-style home) */
  navHome: { bn: "হোম", en: "Home" },
  navPost: { bn: "পোস্ট", en: "Post" },
  navPostDin: { bn: "পোস্ট দিন", en: "Post Now" },
  navSearch: { bn: "খুঁজুন", en: "Find" },
  navLogin: { bn: "লগইন", en: "Login" },
  navFindTutor: { bn: "টিউটর খুঁজুন", en: "Find a Tutor" },
  navJobs: { bn: "টিউশন জব", en: "Tuition Jobs" },
  navAbout: { bn: "অ্যাবাউট", en: "About" },
  navTrust: { bn: "যাচাই", en: "Trust Check" },
  becomeTutorBtn: { bn: "টিউটর হোন", en: "Become a Tutor" },
  headerLoginBtn: { bn: "লগইন", en: "Login" },
  menuAria: { bn: "মেনু খুলুন", en: "Open menu" },
  heroBadge: { bn: "রংপুরের বিশ্বস্ত টিউশন প্ল্যাটফর্ম", en: "Rangpur's Trusted Tuition Platform" },
  /* H1 (SEO spec P0 #4): bn reads exactly "রংপুরে সঠিক হোম টিউটর খুঁজুন"
     (start + accent + end, accent big/bold/white as before). */
  heroTitleStart: { bn: "রংপুরে সঠিক", en: "Find the Right" },
  heroTitleAccent: { bn: "হোম টিউটর", en: "Home Tutor" },
  heroTitleEnd: { bn: "খুঁজুন", en: "in Rangpur" },
  heroSub: {
    bn: "বেগম রোকেয়া বিশ্ববিদ্যালয়, রংপুর মেডিকেল, কারমাইকেল কলেজসহ রংপুরের সেরা প্রতিষ্ঠানের অভিজ্ঞ টিউটর — বাসায় কিংবা অনলাইনে।",
    en: "Experienced tutors from Begum Rokeya University, Rangpur Medical College, Carmichael College and other leading Rangpur institutions — at home or online.",
  },
  heroFindBtn: { bn: "টিউটর খুঁজুন", en: "Find a Tutor" },
  heroJobsBtn: { bn: "টিউশন জব দেখুন", en: "Browse Tuition Jobs" },
  /* Hero restyle (Property64-style heading section): kicker line above the
     H1, segmented toggle + pill search bar. All Baraka Tutors' own words. */
  heroKicker: { bn: "রংপুরের টিউশন মার্কেটপ্লেস", en: "RANGPUR TUITION MARKETPLACE" },
  heroSearchBtn: { bn: "খুঁজুন", en: "Search" },
  heroSubjectPh: { bn: "বিষয় বেছে নিন", en: "Subject" },
  heroAreaPh: { bn: "এলাকার নাম লিখুন", en: "Enter an area" },
  heroFreeBadge: { bn: "ফ্রি", en: "FREE" },
  headerPostBtn: { bn: "+ পোস্ট দিন", en: "+ Post" },
  trustStripPosts: { bn: "{n}টি টিউশন পোস্ট", en: "{n} tuition posts" },
  trustStripVerified: { bn: "যাচাইকৃত টিউটর প্রোফাইল", en: "Verified tutor profiles" },
  trustStripArea: { bn: "রংপুরের সব এলাকা", en: "Every area of Rangpur" },
  statTotalPosts: { bn: "মোট পোস্ট", en: "Total posts" },
  uniTitleA: { bn: "রংপুরের শীর্ষ", en: "Tutors From" },
  uniTitleB: { bn: "শিক্ষা প্রতিষ্ঠানের টিউটর", en: "Rangpur's Top Institutions" },
  uniSub: {
    bn: "রংপুরের সেরা বিশ্ববিদ্যালয়, মেডিকেল ও কলেজের টিউটরদের খুঁজে নিন। কোনো প্রতিষ্ঠানে চাপ দিলে সেই প্রতিষ্ঠানের টিউটরদের পোস্ট বোর্ডে দেখা যাবে।",
    en: "Find tutors from Rangpur's top universities, medical college and colleges. Tap an institution to see that institution's tutors on the board.",
  },
  howTitle: { bn: "কীভাবে কাজ করে", en: "How It Works" },
  howSub: { bn: "চারটি সহজ ধাপে সঠিক টিউটর পান।", en: "Get the right tutor in four simple steps." },
  step1Title: { bn: "আপনার প্রয়োজন জানান", en: "Tell Us Your Requirements" },
  step1Desc: { bn: "শ্রেণি, বিষয়, পছন্দের টিউটর, এলাকা ও সময় জানিয়ে পোস্ট দিন।", en: "Post your class, subjects, preferred tutor, area and schedule." },
  step2Title: { bn: "যোগ্য টিউটর পান", en: "Receive Qualified Tutors" },
  step2Desc: { bn: "আপনার প্রয়োজনের সঙ্গে মেলে এমন যাচাইকৃত টিউটরদের দেখুন।", en: "See verified tutors who match your requirements." },
  step3Title: { bn: "ডেমো ক্লাস নিন", en: "Take a Demo Class" },
  step3Desc: { bn: "টিউটরের সঙ্গে কথা বলে পড়ানোর ধরন যাচাই করে নিন।", en: "Talk to the tutor and check their teaching style first." },
  step4Title: { bn: "পড়াশোনা শুরু করুন", en: "Start Learning" },
  step4Desc: { bn: "টিউটর বেছে নিয়ে নিয়মিত বাসায় বা অনলাইনে ক্লাস শুরু করুন।", en: "Choose your tutor and begin regular home or online classes." },
  requestTutorBtn: { bn: "টিউটর অনুরোধ করুন", en: "Request a Tutor" },
  whyTitleA: { bn: "কেন", en: "Why Choose" },
  whyTitleB: { bn: "বারাকা টিউটরস?", en: "Baraka Tutors?" },
  whySub: { bn: "যোগ্য টিউটর খুঁজে পাওয়া সহজ, দ্রুত ও নির্ভরযোগ্য করাই আমাদের কাজ।", en: "We make finding a qualified tutor simple, fast and reliable." },
  why1: { bn: "যাচাইকৃত ও বিশ্বস্ত টিউটর", en: "Verified & trusted tutors" },
  why2: { bn: "১ম শ্রেণি থেকে HSC ও ভর্তি পরীক্ষা পর্যন্ত", en: "Tutors for Class 1 to HSC & admission" },
  why3: { bn: "বাংলা ও ইংরেজি মাধ্যম", en: "Bangla & English medium" },
  why4: { bn: "বাসায় ও অনলাইনে পড়ানো যায়", en: "Home & online tutoring available" },
  why5: { bn: "বেরোবি, রংপুর মেডিকেল, কারমাইকেলসহ আরও অনেক প্রতিষ্ঠানের টিউটর", en: "Tutors from BRUR, Rangpur Medical, Carmichael & more" },
  why6: { bn: "দ্রুত টিউটর মিলিয়ে দেওয়া হয়", en: "Fast tutor matching" },
  ctaBadge: { bn: "শুরু করতে প্রস্তুত?", en: "Ready to Get Started?" },
  ctaTitle: { bn: "আজই টিউটর দরকার?", en: "Need a Tutor Today?" },
  ctaSub: { bn: "আমরা দ্রুত সঠিক টিউটর খুঁজে দিতে সাহায্য করব।", en: "We'll help you find the right one quickly." },
  ctaBtn: { bn: "টিউটর খুঁজুন", en: "Find a Tutor" },

  /* about */
  aboutTitle: { bn: "বারাকা টিউটরস সম্পর্কে", en: "About Baraka Tutors" },
  aboutBody1: {
    bn: "বারাকা টিউটরস রংপুরের একটি টিউশন প্ল্যাটফর্ম। গার্ডিয়ানরা এখানে টিউশনের জন্য টিউটর খুঁজে পোস্ট দেন, আর টিউটররা নিজেদের অফার পোস্ট করেন — দুই পক্ষই এক ঠিকানায় একে অপরকে খুঁজে পান।",
    en: "Baraka Tutors is a tuition platform for Rangpur. Guardians post here when they are looking for a tutor, and tutors post their own offers — both sides find each other in one place.",
  },
  aboutBody2: {
    bn: "টিউটরদের তথ্য অ্যাডমিন যাচাই করেন, আর যাচাই হওয়া টিউটরদের পোস্টে যাচাইকৃত ব্যাজ দেখা যায়। বোর্ডে পোস্ট দেখে আবেদন করা যায়, আর প্রয়োজনে সাইটের চ্যাট থেকে অ্যাডমিনের সঙ্গে যোগাযোগ করা যায়।",
    en: "The admin checks tutors' information, and verified tutors carry a verified badge on their posts. You can browse the board, apply to a post, and reach the admin through the on-site chat when you need help.",
  },
  aboutMission: {
    bn: "রংপুরের প্রতিটি পরিবারের জন্য বিশ্বস্ত টিউটর খোঁজা সহজ, নিরাপদ ও সুসংগঠিত করা।",
    en: "To make finding a trusted tutor in Rangpur simple, safe and organised for every family.",
  },
  aboutMissionLabel: { bn: "আমাদের লক্ষ্য", en: "Our mission" },

  /* trust check */
  trustTitle: { bn: "ট্রাস্ট চেক", en: "Trust Check" },
  trustSub: {
    bn: "যাচাইকৃত টিউটরদের নাম বা মোবাইল নম্বর দিয়ে খুঁজে দেখুন। যাচাইকৃত ব্যাজ মানে অ্যাডমিন টিউটরের তথ্য যাচাই করেছেন।",
    en: "Search verified tutors by name or mobile number. A verified badge means the admin has checked the tutor's information.",
  },
  trustHowTitle: { bn: "যাচাই মানে কী", en: "What verification means" },
  trustHow1: {
    bn: "টিউটর তার প্রতিষ্ঠান ও অভিজ্ঞতার তথ্য দেন।",
    en: "The tutor shares their institution and experience details.",
  },
  trustHow2: {
    bn: "অ্যাডমিন তথ্যগুলো যাচাই করে দেখেন।",
    en: "The admin checks the information.",
  },
  trustHow3: {
    bn: "যাচাই হলে পোস্টে যাচাইকৃত ব্যাজ দেখা যায়।",
    en: "Once verified, the post carries a verified badge.",
  },
  trustSearchPh: { bn: "টিউটরের নাম বা মোবাইল নম্বর লিখুন…", en: "Type a tutor's name or mobile number…" },
  trustSearchBtn: { bn: "খুঁজুন", en: "Search" },
  trustResults: { bn: "{n} জন যাচাইকৃত টিউটর পাওয়া গেছে", en: "{n} verified tutor(s) found" },
  trustNoResult: {
    bn: "এই নাম বা নম্বরে কোনো যাচাইকৃত টিউটর পাওয়া যায়নি।",
    en: "No verified tutor was found for this name or number.",
  },
  trustNoneYet: {
    bn: "এখনো কোনো যাচাইকৃত টিউটর নেই।",
    en: "There are no verified tutors yet.",
  },
  trustDisclaimer: {
    bn: "কোনো রেকর্ড না পাওয়া মানেই যে কেউ নিরাপদ — তা নয়। যোগাযোগের আগে বেতন ও সময় ভালোভাবে নিশ্চিত হয়ে নিন, আর সমস্যা হলে পোস্টে রিপোর্ট করুন।",
    en: "Not finding a record does not confirm that someone is safe. Confirm the salary and schedule carefully before making contact, and report a post if something seems wrong.",
  },
  trustAllVerified: { bn: "সব যাচাইকৃত টিউটর", en: "All verified tutors" },

  /* legal */
  legalPrivacy: { bn: "গোপনীয়তা নীতি", en: "Privacy Policy" },
  legalTerms: { bn: "শর্তাবলি", en: "Terms & Conditions" },
  privacyP1: {
    bn: "বারাকা টিউটরসে আপনি যে তথ্য দেন — নাম, মোবাইল নম্বর, পোস্টের বিবরণ — তা শুধু বোর্ডে পোস্ট দেখানো ও যোগাযোগের কাজে ব্যবহার করা হয়। আপনার তথ্য অন্য কারো কাছে বিক্রি করা হয় না।",
    en: "The information you share on Baraka Tutors — your name, mobile number and post details — is used only to show your post on the board and to let others contact you. Your information is never sold to anyone.",
  },
  privacyP2: {
    bn: "চ্যাটে পাঠানো বার্তা শুধু আপনাকে সাহায্য করার কাজে ব্যবহার করা হয়। নিজের পোস্ট মুছতে বা তথ্য বদলাতে চাইলে সাইটের চ্যাট থেকে অ্যাডমিনের সঙ্গে যোগাযোগ করুন।",
    en: "Messages sent in the chat are used only to help you. If you want your post removed or your details changed, contact the admin through the on-site chat.",
  },
  termsP1: {
    bn: "পোস্টে সত্য তথ্য দিতে হবে। ভুল তথ্য, স্প্যাম বা প্রতারণামূলক পোস্ট অ্যাডমিন যেকোনো সময় মুছে দিতে পারেন। বেতন ও সময় নিয়ে দুই পক্ষ নিজেরা চূড়ান্ত সিদ্ধান্ত নেবেন।",
    en: "Posts must contain truthful information. The admin may remove any post with false information, spam or fraud at any time. The two sides decide the salary and schedule between themselves.",
  },
  termsP2: {
    bn: "টিউটর বা গার্ডিয়ানের সঙ্গে লেনদেনের আগে পরিচয় ও শর্ত ভালোভাবে যাচাই করে নিন। প্ল্যাটফর্মের বাইরে হওয়া লেনদেনের দায় প্ল্যাটফর্ম নেবে না।",
    en: "Before any payment, check the other person's identity and terms carefully. The platform is not responsible for transactions made outside it.",
  },

  /* footer */
  footerQuick: { bn: "দ্রুত লিংক", en: "Quick Links" },
  footerContact: { bn: "যোগাযোগ", en: "Contact" },
  footerLegal: { bn: "আইনি", en: "Legal" },
  footerContactLine1: { bn: "বারাকা টিউটরস, রংপুর, বাংলাদেশ", en: "Baraka Tutors, Rangpur, Bangladesh" },
  footerChatLine: {
    bn: "প্রশ্ন থাকলে এই সাইটের চ্যাট বোতাম থেকে বার্তা পাঠান।",
    en: "Questions? Send a message from the chat button on this site.",
  },
  socialFacebookAria: { bn: "ফেসবুক", en: "Facebook" },
  socialInstagramAria: { bn: "ইনস্টাগ্রাম", en: "Instagram" },
  socialWhatsAppAria: { bn: "হোয়াটসঅ্যাপ", en: "WhatsApp" },
  whatsappAria: { bn: "হোয়াটসঅ্যাপে বার্তা পাঠান", en: "Message on WhatsApp" },
  uniFilterActive: { bn: "{name} — এই প্রতিষ্ঠানের টিউটর দেখানো হচ্ছে", en: "Showing tutors from {name}" },

  /* post card */
  chipGuardian: { bn: "গার্ডিয়ান খুঁজছেন", en: "Guardian looking" },
  chipTutor: { bn: "টিউটর অফার", en: "Tutor offer" },
  chipFeatured: { bn: "ফিচার্ড", en: "Featured" },
  chipVerifiedTutor: { bn: "যাচাইকৃত টিউটর", en: "Verified tutor" },
  wantsMaleChip: { bn: "শিক্ষক চাই", en: "Wants a male teacher" },
  wantsFemaleChip: { bn: "শিক্ষিকা চাই", en: "Wants a female teacher" },
  favAddAria: { bn: "প্রিয় তালিকায় রাখুন", en: "Add to favorites" },
  favRemoveAria: { bn: "প্রিয় তালিকা থেকে সরান", en: "Remove from favorites" },
  daysWeek: { bn: "সপ্তাহে {n} দিন", en: "{n} days a week" },
  callBtn: { bn: "কল", en: "Call" },
  callAria: { bn: "{name}-কে কল করুন", en: "Call {name}" },
  detailsBtn: { bn: "বিস্তারিত", en: "Details" },

  /* board */
  statGuardianPosts: { bn: "গার্ডিয়ানের টিউশন পোস্ট", en: "Guardian tuition posts" },
  statTutorOffers: { bn: "টিউটরের অফার", en: "Tutor offers" },
  statTotalApps: { bn: "মোট আবেদন", en: "Total applications" },
  searchAria: { bn: "খুঁজুন", en: "Search" },
  searchPlaceholder: {
    bn: "বিষয়, এলাকা বা টিউটরের নাম লিখে খুঁজুন…",
    en: "Search by subject, area or tutor name…",
  },
  kindAll: { bn: "সব পোস্ট", en: "All posts" },
  kindGuardian: { bn: "গার্ডিয়ান টিউশন চাই", en: "Tuition wanted (Guardian)" },
  kindTutor: { bn: "টিউটর অফার", en: "Tutor offers" },
  postTypeAria: { bn: "পোস্টের ধরন", en: "Post type" },
  filtersBtn: { bn: "ফিল্টার", en: "Filters" },
  fSubject: { bn: "বিষয়", en: "Subject" },
  allSubjects: { bn: "সব বিষয়", en: "All subjects" },
  fClass: { bn: "শ্রেণি", en: "Class" },
  allClasses: { bn: "সব শ্রেণি", en: "All classes" },
  fArea: { bn: "এলাকা (রংপুর)", en: "Area (Rangpur)" },
  areaAria: { bn: "এলাকা", en: "Area" },
  allAreas: { bn: "সব এলাকা", en: "All areas" },
  fMode: { bn: "পড়ানোর ধরন", en: "Teaching mode" },
  anyOpt: { bn: "যেকোনো", en: "Any" },
  modeHomeOpt: { bn: "বাসায় গিয়ে", en: "At home" },
  modeOnlineOpt: { bn: "অনলাইন", en: "Online" },
  modeBothOpt: { bn: "বাসায় + অনলাইন", en: "Home + Online" },
  fMedium: { bn: "মাধ্যম", en: "Medium" },
  fGender: { bn: "শিক্ষক / শিক্ষিকা", en: "Teacher" },
  genderAllOpt: { bn: "সব", en: "All" },
  maleTeacherOpt: { bn: "শিক্ষক", en: "Male teacher" },
  femaleTeacherOpt: { bn: "শিক্ষিকা", en: "Female teacher" },
  anyMedium: { bn: "যেকোনো মাধ্যম", en: "Any medium" },
  mediumBangla: { bn: "বাংলা মাধ্যম", en: "Bangla medium" },
  mediumEnglish: { bn: "ইংরেজি মাধ্যম", en: "English medium" },
  mediumBoth: { bn: "বাংলা + ইংরেজি", en: "Bangla + English" },
  fSort: { bn: "সাজানো", en: "Sort by" },
  sortNewest: { bn: "নতুন আগে", en: "Newest first" },
  sortSalaryHigh: { bn: "বেতন: বেশি থেকে কম", en: "Salary: high to low" },
  sortSalaryLow: { bn: "বেতন: কম থেকে বেশি", en: "Salary: low to high" },
  fMinSalary: { bn: "সর্বনিম্ন বেতন (৳)", en: "Minimum salary (৳)" },
  fMaxSalary: { bn: "সর্বোচ্চ বেতন (৳)", en: "Maximum salary (৳)" },
  eg3000: { bn: "যেমন: 3000", en: "e.g. 3000" },
  eg8000: { bn: "যেমন: 8000", en: "e.g. 8000" },
  clearFilters: { bn: "সব ফিল্টার মুছুন", en: "Clear all filters" },
  saveSearchNameAria: { bn: "সংরক্ষিত খোঁজের নাম", en: "Saved search name" },
  saveSearchPlaceholder: { bn: "এই খোঁজের নাম দিন", en: "Name this search" },
  saveSearchBtn: { bn: "খোঁজ সংরক্ষণ", en: "Save search" },
  errSearchName: { bn: "আগে খোঁজের একটি নাম দিন", en: "Give the search a name first" },
  savedSearches: { bn: "সংরক্ষিত খোঁজ:", en: "Saved searches:" },
  deleteSearchAria: { bn: "{label} মুছুন", en: "Delete {label}" },
  loadingPosts: { bn: "পোস্ট লোড হচ্ছে…", en: "Loading posts…" },
  loadFailTitle: { bn: "পোস্ট লোড করা যায়নি", en: "Could not load posts" },
  loadFailBody: {
    bn: "ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।",
    en: "Check your internet connection and try again.",
  },
  emptyPostsTitle: { bn: "এখনো কোনো পোস্ট নেই", en: "No posts yet" },
  emptyPostsBody: {
    bn: "এই ফিল্টারে কোনো পোস্ট পাওয়া যায়নি। ফিল্টার বদলে দেখুন, অথবা ‘পোস্ট করুন’ ট্যাব থেকে প্রথম পোস্টটি দিন — অনুমোদনের পর তা এখানে দেখা যাবে।",
    en: "No posts match these filters. Try changing the filters, or add the first post from the Post tab — it will appear here once approved.",
  },
  postsFound: { bn: "{n}টি পোস্ট পাওয়া গেছে", en: "{n} posts found" },
  genericFail: { bn: "হয়নি, আবার চেষ্টা করুন", en: "Something went wrong — please try again" },
  saveFail: { bn: "সংরক্ষণ হয়নি", en: "Could not save" },

  /* post detail */
  closeAria: { bn: "বন্ধ করুন", en: "Close" },
  rowArea: { bn: "এলাকা", en: "Area" },
  rowSalary: { bn: "বেতন", en: "Salary" },
  rowMode: { bn: "পড়ানোর ধরন", en: "Teaching mode" },
  rowMedium: { bn: "মাধ্যম", en: "Medium" },
  rowPerWeek: { bn: "সপ্তাহে", en: "Per week" },
  perWeekValue: { bn: "{n} দিন", en: "{n} days" },
  rowStudent: { bn: "শিক্ষার্থী", en: "Student" },
  rowPrefTutor: { bn: "পছন্দের টিউটর", en: "Preferred tutor" },
  rowTutorGender: { bn: "টিউটরের লিঙ্গ", en: "Tutor's gender" },
  rowInstitution: { bn: "প্রতিষ্ঠান", en: "Institution" },
  rowExperience: { bn: "অভিজ্ঞতা", en: "Experience" },
  rowTime: { bn: "সময়", en: "Time" },
  rowPostDate: { bn: "পোস্টের তারিখ", en: "Posted on" },
  rowApplications: { bn: "আবেদন এসেছে", en: "Applications" },
  applicationsValue: { bn: "{n}টি", en: "{n}" },
  detailsHeading: { bn: "বিস্তারিত", en: "Details" },
  callNow: { bn: "কল করুন: {phone}", en: "Call: {phone}" },
  /* Middleman: the public board never shows a full phone or a direct
     call button. The number is masked; contact opens only after the
     application is accepted. */
  maskedContactNote: {
    bn: "নিরাপত্তার জন্য মোবাইল নম্বর আংশিক লুকানো আছে — আবেদন গৃহীত হলে পুরো নম্বর দেখা যাবে।",
    en: "The mobile number is partly hidden for safety — you'll see the full number once your application is accepted.",
  },
  applyToSeeContactBtn: { bn: "যোগাযোগ দেখতে আবেদন করুন", en: "Apply to see contact" },
  contactRevealedLabel: { bn: "যোগাযোগের নম্বর:", en: "Contact number:" },
  guardianAppsTitle: { bn: "আবেদন দেখুন", en: "View applications" },
  guardianAppsBody: {
    bn: "আপনি যে মোবাইল নম্বর দিয়ে এই পোস্টটি দিয়েছেন, সেটি লিখুন — তাহলে এই পোস্টের আবেদনগুলো দেখতে পাবেন।",
    en: "Enter the mobile number you used for this post to see its applications.",
  },
  guardianAppsBtn: { bn: "আবেদন দেখুন", en: "Show applications" },
  guardianAppsWrongPhone: {
    bn: "মোবাইল নম্বরটি এই পোস্টের সঙ্গে মিলছে না — আবার চেষ্টা করুন",
    en: "That mobile number doesn't match this post — please try again",
  },
  guardianAppsEmpty: { bn: "এখনো কোনো আবেদন আসেনি", en: "No applications yet" },
  guardianAppsFail: { bn: "আবেদন দেখা যায়নি", en: "Could not load the applications" },
  favInBtn: { bn: "প্রিয়তে আছে", en: "In favorites" },
  favAddBtn: { bn: "প্রিয় করুন", en: "Add to favorites" },
  applyHeadingGuardian: { bn: "এই টিউশনিতে আবেদন করুন", en: "Apply for this tuition" },
  applyHeadingTutor: { bn: "এই টিউটরের সঙ্গে যোগাযোগ করুন", en: "Contact this tutor" },
  applyDoneMsg: {
    bn: "আপনার আবেদন পৌঁছেছে। পোস্টদাতা শীঘ্রই যোগাযোগ করবেন।",
    en: "Your application has been sent. The poster will contact you soon.",
  },
  yourName: { bn: "আপনার নাম", en: "Your name" },
  namePhAsTutor: { bn: "টিউটর হিসেবে আপনার নাম", en: "Your name, as a tutor" },
  namePhAsGuardian: { bn: "গার্ডিয়ান হিসেবে আপনার নাম", en: "Your name, as a guardian" },
  mobileNumber: { bn: "মোবাইল নম্বর", en: "Mobile number" },
  messageOptional: { bn: "বার্তা (ঐচ্ছিক)", en: "Message (optional)" },
  msgPhForGuardianPost: {
    bn: "আপনার অভিজ্ঞতা ও পড়ানোর সময় সম্পর্কে সংক্ষেপে লিখুন…",
    en: "Briefly describe your experience and the times you can teach…",
  },
  msgPhForTutorPost: {
    bn: "শিক্ষার্থী ও পড়ানোর সময় সম্পর্কে সংক্ষেপে লিখুন…",
    en: "Briefly describe the student and the study times…",
  },
  errEnterName: { bn: "আপনার নাম লিখুন", en: "Please enter your name" },
  errEnterPhone: { bn: "মোবাইল নম্বর দিন", en: "Please enter your mobile number" },
  applyFail: { bn: "আবেদন পাঠানো যায়নি", en: "Could not send the application" },
  sending: { bn: "পাঠানো হচ্ছে…", en: "Sending…" },
  sendApplication: { bn: "আবেদন পাঠান", en: "Send application" },
  reportDoneMsg: {
    bn: "রিপোর্ট পাওয়া গেছে — অ্যাডমিন যাচাই করে ব্যবস্থা নেবেন।",
    en: "Report received — the admin will review it and take action.",
  },
  reportReasonField: { bn: "রিপোর্টের কারণ", en: "Reason for the report" },
  yourNameOptional: { bn: "আপনার নাম (ঐচ্ছিক)", en: "Your name (optional)" },
  detailsOptional: { bn: "বিস্তারিত (ঐচ্ছিক)", en: "Details (optional)" },
  sendReport: { bn: "রিপোর্ট পাঠান", en: "Send report" },
  cancelBtn: { bn: "বাতিল", en: "Cancel" },
  reportLink: {
    bn: "এই পোস্টে সমস্যা থাকলে রিপোর্ট করুন",
    en: "Report a problem with this post",
  },
  reportFail: { bn: "রিপোর্ট পাঠানো যায়নি", en: "Could not send the report" },

  /* post form */
  postDoneTitle: { bn: "পোস্ট জমা হয়েছে!", en: "Post submitted!" },
  postDoneApproved: {
    bn: "আপনার পোস্টটি এখন বোর্ডে সবার জন্য দেখা যাচ্ছে।",
    en: "Your post is now live on the board for everyone to see.",
  },
  postDonePending: {
    bn: "আপনার পোস্টটি অ্যাডমিনের অনুমোদনের অপেক্ষায় আছে। অনুমোদন হলেই বোর্ডে দেখা যাবে — সাধারণত খুব দ্রুতই হয়ে যায়।",
    en: "Your post is waiting for admin approval. Once approved it will appear on the board — usually very quickly.",
  },
  goToBoard: { bn: "বোর্ডে যান", en: "Go to the board" },
  newPostTitle: { bn: "নতুন পোস্ট দিন", en: "Create a new post" },
  requiredNote: { bn: "* চিহ্নিতগুলো আবশ্যক", en: "* marked fields are required" },
  secIdentity: { bn: "পরিচয়", en: "Your details" },
  secSubjects: { bn: "পড়ার বিষয়", en: "Subjects & class" },
  secArea: { bn: "এলাকা", en: "Area" },
  secTimeSalary: { bn: "সময় ও বেতন", en: "Schedule & salary" },
  secGenderPref: { bn: "শিক্ষক / শিক্ষিকা পছন্দ", en: "Teacher preference" },
  secDetails: { bn: "বিস্তারিত", en: "Details" },
  previewTitle: { bn: "প্রিভিউ — পোস্টটি এমন দেখাবে", en: "Preview — this is how your post will look" },
  previewEmpty: {
    bn: "নাম, শিরোনাম বা বিষয় লিখলেই এখানে প্রিভিউ দেখা যাবে।",
    en: "Type a name, title or subject to see the preview here.",
  },
  noteAutoApprove: {
    bn: "পোস্ট দিলেই তা সরাসরি বোর্ডে প্রকাশিত হবে।",
    en: "Posts are published directly on the board.",
  },
  notePendingApproval: {
    bn: "পোস্ট দেওয়ার পর অ্যাডমিন অনুমোদন করলেই বোর্ডে দেখা যাবে।",
    en: "After you post, it will appear on the board once the admin approves it.",
  },
  iAmGuardian: { bn: "আমি গার্ডিয়ান — টিউটর খুঁজছি", en: "I'm a guardian — looking for a tutor" },
  iAmTutor: { bn: "আমি টিউটর — টিউশনি খুঁজছি", en: "I'm a tutor — looking for tuition" },
  yourNameStar: { bn: "আপনার নাম *", en: "Your name *" },
  nameExample: { bn: "যেমন: মোঃ রফিকুল ইসলাম", en: "e.g. Md. Rafiqul Islam" },
  mobileStar: { bn: "মোবাইল নম্বর *", en: "Mobile number *" },
  mobileHint: {
    bn: "আগ্রহীরা এই নম্বরে কল করে যোগাযোগ করবেন",
    en: "Interested people will call this number to contact you",
  },
  titleStar: { bn: "শিরোনাম *", en: "Title *" },
  titlePhGuardian: {
    bn: "যেমন: ১০ম শ্রেণির গণিতের জন্য অভিজ্ঞ টিউটর চাই",
    en: "e.g. Experienced maths tutor needed for Class 10",
  },
  titlePhTutor: {
    bn: "যেমন: গণিত ও পদার্থবিজ্ঞানে অভিজ্ঞ টিউটর — HSC পর্যন্ত পড়াই",
    en: "e.g. Experienced maths and physics tutor — teaches up to HSC",
  },
  subjectsStar: { bn: "বিষয় *", en: "Subjects *" },
  chooseSubjectsAria: { bn: "বিষয় বেছে নিন", en: "Choose subjects" },
  classesStar: { bn: "শ্রেণি *", en: "Classes *" },
  chooseClassesAria: { bn: "শ্রেণি বেছে নিন", en: "Choose classes" },
  areaStar: { bn: "এলাকা *", en: "Area *" },
  chooseArea: { bn: "এলাকা বেছে নিন", en: "Choose an area" },
  addressNoteLabel: { bn: "ঠিকানার বিবরণ (ঐচ্ছিক)", en: "Address note (optional)" },
  addressNotePh: { bn: "যেমন: লালবাগ মোড়ের কাছে", en: "e.g. Near Lalbag Mor" },
  budgetMinGuardian: { bn: "বাজেট — সর্বনিম্ন (৳/মাস)", en: "Budget — minimum (৳/month)" },
  budgetMinTutor: { bn: "প্রত্যাশিত বেতন — সর্বনিম্ন (৳/মাস)", en: "Expected salary — minimum (৳/month)" },
  budgetMaxGuardian: { bn: "বাজেট — সর্বোচ্চ (৳/মাস)", en: "Budget — maximum (৳/month)" },
  budgetMaxTutor: { bn: "প্রত্যাশিত বেতন — সর্বোচ্চ (৳/মাস)", en: "Expected salary — maximum (৳/month)" },
  salaryNegotiable: { bn: "বেতন আলোচনা সাপেক্ষে", en: "Salary negotiable" },
  daysPerWeekLabel: { bn: "সপ্তাহে কত দিন", en: "Days per week" },
  notSpecified: { bn: "উল্লেখ নেই", en: "Not specified" },
  dayOption: { bn: "{n} দিন", en: "{n} days" },
  studentGenderLabel: { bn: "শিক্ষার্থীর লিঙ্গ", en: "Student's gender" },
  prefTutorLabel: { bn: "পছন্দের টিউটর", en: "Preferred tutor" },
  maleTutorOpt: { bn: "ছেলে টিউটর", en: "Male tutor" },
  femaleTutorOpt: { bn: "মেয়ে টিউটর", en: "Female tutor" },
  maleOpt: { bn: "ছেলে", en: "Male" },
  femaleOpt: { bn: "মেয়ে", en: "Female" },
  yourGenderLabel: { bn: "আপনার লিঙ্গ", en: "Your gender" },
  institutionLabel: { bn: "প্রতিষ্ঠান (বিশ্ববিদ্যালয়/কলেজ)", en: "Institution (university/college)" },
  institutionPh: { bn: "যেমন: বেগম রোকেয়া বিশ্ববিদ্যালয়", en: "e.g. Begum Rokeya University" },
  experienceLabel: { bn: "অভিজ্ঞতা", en: "Experience" },
  experiencePh: { bn: "যেমন: ৩ বছর ধরে HSC গণিত পড়াই", en: "e.g. Teaching HSC maths for 3 years" },
  availabilityLabel: { bn: "কোন সময়ে পড়াতে পারবেন", en: "When can you teach?" },
  availabilityPh: { bn: "যেমন: বিকেল ৪টা – রাত ৯টা", en: "e.g. 4 PM – 9 PM" },
  descriptionLabel: { bn: "বিস্তারিত বিবরণ", en: "Detailed description" },
  descPhGuardian: {
    bn: "শিক্ষার্থীর অবস্থা, পড়ানোর সময়, বিশেষ কোনো শর্ত থাকলে লিখুন…",
    en: "Write about the student's level, study times and any special requirements…",
  },
  descPhTutor: {
    bn: "আপনার পড়ানোর পদ্ধতি, ফলাফল, বিশেষ দক্ষতা সম্পর্কে লিখুন…",
    en: "Write about your teaching method, results and special skills…",
  },
  errTitleShort: { bn: "শিরোনাম অন্তত ৫ অক্ষরের লিখুন", en: "The title must be at least 5 characters" },
  errPickSubject: { bn: "অন্তত একটি বিষয় বেছে নিন", en: "Choose at least one subject" },
  errPickClass: { bn: "অন্তত একটি শ্রেণি বেছে নিন", en: "Choose at least one class" },
  errPickArea: { bn: "এলাকা বেছে নিন", en: "Choose an area" },
  errSalaryRange: {
    bn: "সর্বনিম্ন বেতন সর্বোচ্চ বেতনের বেশি হতে পারে না",
    en: "Minimum salary cannot be higher than maximum salary",
  },
  postFail: { bn: "পোস্ট করা যায়নি", en: "Could not submit the post" },
  submitting: { bn: "জমা হচ্ছে…", en: "Submitting…" },
  submitPostBtn: { bn: "পোস্ট জমা দিন", en: "Submit post" },

  /* favorites */
  loadingShort: { bn: "লোড হচ্ছে…", en: "Loading…" },
  favEmptyTitle: { bn: "প্রিয় তালিকা খালি", en: "Your favorites list is empty" },
  favEmptyBody: {
    bn: "বোর্ডের যেকোনো পোস্টের হার্ট বোতাম চাপ দিলে তা এখানে সংরক্ষিত থাকবে — পরে সহজে খুঁজে পেতে।",
    en: "Tap the heart button on any post on the board and it will be saved here, so you can find it easily later.",
  },

  /* admin */
  adminLoginTitle: { bn: "অ্যাডমিন প্যানেল", en: "Admin Panel" },
  adminLoginBody: {
    bn: "এই অংশটি শুধু অ্যাডমিনের জন্য। পোস্ট অনুমোদন, টিউটর যাচাই, আবেদন ও রিপোর্ট — সবকিছু এখান থেকে পরিচালনা করা যায়।",
    en: "This section is for the admin only. Post approvals, tutor verification, applications and reports — everything is managed from here.",
  },
  passcodeLabel: { bn: "অ্যাডমিন পাসকোড", en: "Admin passcode" },
  passcodePh: { bn: "পাসকোড লিখুন", en: "Enter the passcode" },
  errPasscodeEmpty: { bn: "পাসকোড লিখুন", en: "Enter the passcode" },
  errPasscodeWrong: { bn: "ভুল পাসকোড — আবার চেষ্টা করুন", en: "Wrong passcode — please try again" },
  errVerifyFail: { bn: "যাচাই করা যায়নি — আবার চেষ্টা করুন", en: "Could not verify — please try again" },
  verifying: { bn: "যাচাই হচ্ছে…", en: "Verifying…" },
  loginBtn: { bn: "প্রবেশ করুন", en: "Log in" },
  adminPanelTitle: { bn: "অ্যাডমিন প্যানেল", en: "Admin Panel" },
  logoutBtn: { bn: "লগ আউট", en: "Log out" },
  statPending: { bn: "অনুমোদনের অপেক্ষায়", en: "Awaiting approval" },
  statPublished: { bn: "প্রকাশিত পোস্ট", en: "Published posts" },
  statGuardian: { bn: "গার্ডিয়ান পোস্ট", en: "Guardian posts" },
  statTutor: { bn: "টিউটর অফার", en: "Tutor offers" },
  statNewApps: { bn: "নতুন আবেদন", en: "New applications" },
  statAcceptedApps: { bn: "গৃহীত আবেদন", en: "Accepted applications" },
  statCommissionDue: { bn: "কমিশন বাকি (৳)", en: "Commission due (৳)" },
  statCommissionCollected: { bn: "কমিশন আদায় (৳)", en: "Commission collected (৳)" },
  statOpenReports: { bn: "খোলা রিপোর্ট", en: "Open reports" },
  statRejectedClosed: { bn: "বাতিল / বন্ধ পোস্ট", en: "Rejected / closed posts" },
  statsLoading: { bn: "পরিসংখ্যান লোড হচ্ছে…", en: "Loading statistics…" },
  tabPosts: { bn: "পোস্টসমূহ", en: "Posts" },
  tabApplications: { bn: "আবেদন", en: "Applications" },
  tabCommissions: { bn: "কমিশন", en: "Commissions" },
  tabReports: { bn: "রিপোর্ট", en: "Reports" },
  tabSettings: { bn: "সেটিংস", en: "Settings" },
  adminSectionsAria: { bn: "অ্যাডমিন বিভাগ", en: "Admin sections" },
  adminAttentionTitle: { bn: "মনোযোগ দরকার", en: "Needs your attention" },
  adminAllClear: {
    bn: "সব ঠিকঠাক আছে — কোনো পোস্ট, আবেদন, রিপোর্ট বা চ্যাট অপেক্ষমাণ নেই।",
    en: "All clear — no posts, applications, reports or chats are waiting.",
  },
  statChatsNeedAdmin: { bn: "অ্যাডমিনের জন্য চ্যাট", en: "Chats needing admin" },
  adminPostsCount: { bn: "{n}টি পোস্ট", en: "{n} posts" },
  adminAppsCount: { bn: "{n}টি আবেদন", en: "{n} applications" },
  adminReportsCount: { bn: "{n}টি রিপোর্ট", en: "{n} reports" },
  adminChatsCount: { bn: "{n}টি কথোপকথন", en: "{n} conversations" },
  adminTutorsCount: { bn: "{n}টি অ্যাকাউন্ট", en: "{n} accounts" },
  adminRefreshBtn: { bn: "রিফ্রেশ", en: "Refresh" },
  adminRefreshing: { bn: "রিফ্রেশ হচ্ছে…", en: "Refreshing…" },
  adminSessionExpired: {
    bn: "সেশনটি আর কাজ করছে না — আবার লগইন করে চেষ্টা করুন।",
    en: "This session is no longer working — please log in again.",
  },
  adminReloginBtn: { bn: "আবার লগইন করুন", en: "Log in again" },

  /* Facebook group posting (/poster) */
  tabPoster: { bn: "গ্রুপ পোস্টিং", en: "Group Posting" },

  /* Chatbot training (admin panel) */
  tabTraining: { bn: "AI প্রশিক্ষণ", en: "AI Training" },
  trainingTitle: { bn: "চ্যাটবটকে শেখান", en: "Teach the Chatbot" },
  trainingHint: { bn: "এখানে প্রশ্ন আর তার উত্তর লিখে রাখুন — ভিজিটর ওই ধরনের প্রশ্ন করলে বট আপনার লেখা উত্তরটাই দেবে। বট কিছু না জানলে নিজে বানাবে না, অ্যাডমিনকে জানাবে।", en: "Write a question and its answer here — when a visitor asks something like it, the bot will reply with your answer. If the bot doesn't know something, it won't invent it; it will flag the admin." },
  trainingDefaultNote: { bn: "এখন ডিফল্ট উত্তরগুলো চলছে — আপনি বদলে সংরক্ষণ করলে আপনার লেখা উত্তরগুলোই চলবে।", en: "The default answers are active now — once you save your own, those will be used instead." },
  trainingCustomNote: { bn: "আপনার লেখা উত্তরগুলো চলছে।", en: "Your saved answers are active." },
  trainingQLabel: { bn: "প্রশ্ন", en: "Question" },
  trainingALabel: { bn: "উত্তর", en: "Answer" },
  trainingQPh: { bn: "যেমন: টিউশনের ফি কত?", en: "E.g. How much is the tuition fee?" },
  trainingAPh: { bn: "বট যেভাবে উত্তর দেবে, সেভাবে লিখুন…", en: "Write the answer the way the bot should reply…" },
  trainingAddBtn: { bn: "নতুন প্রশ্ন–উত্তর যোগ করুন", en: "Add a question–answer pair" },
  trainingDeleteBtn: { bn: "মুছুন", en: "Delete" },
  trainingSaveBtn: { bn: "প্রশিক্ষণ সংরক্ষণ করুন", en: "Save training" },
  trainingSavedMsg: { bn: "সংরক্ষিত হয়েছে — বট এখন থেকে এগুলো ব্যবহার করবে", en: "Saved — the bot will use these from now on" },
  trainingResetBtn: { bn: "ডিফল্ট উত্তরে ফিরে যান", en: "Reset to default answers" },
  trainingResetConfirmBtn: { bn: "নিশ্চিত — ডিফল্টে ফিরে যান", en: "Confirm — reset to defaults" },
  trainingEmpty: { bn: "এখনো কোনো প্রশ্ন–উত্তর নেই — নিচে যোগ করুন।", en: "No question–answer pairs yet — add one below." },
  posterTitle: { bn: "ফেসবুক গ্রুপ পোস্টিং", en: "Facebook Group Posting" },
  posterTitleSub: { bn: "Baraka Tutors · পোস্টার", en: "Baraka Tutors · Poster" },
  posterLoginTitle: { bn: "পোস্টার লগইন", en: "Poster Login" },
  posterSignupTitle: { bn: "পোস্টার অ্যাকাউন্ট তৈরি করুন", en: "Create a Poster Account" },
  posterNameLabel: { bn: "আপনার নাম", en: "Your name" },
  posterPhoneLabel: { bn: "মোবাইল নম্বর", en: "Mobile number" },
  posterPasswordLabel: { bn: "পাসওয়ার্ড", en: "Password" },
  posterLoginBtn: { bn: "লগইন", en: "Login" },
  posterSignupBtn: { bn: "অ্যাকাউন্ট তৈরি করুন", en: "Create Account" },
  posterToSignup: { bn: "অ্যাকাউন্ট নেই? তৈরি করুন", en: "No account? Create one" },
  posterToLogin: { bn: "অ্যাকাউন্ট আছে? লগইন করুন", en: "Have an account? Log in" },
  posterSignupHint: { bn: "অ্যাকাউন্ট তৈরি হলে লগইন করতে পারবেন, তবে অ্যাডমিন অনুমোদন না দেওয়া পর্যন্ত কোনো টাস্ক দেখতে পারবেন না।", en: "After creating your account you can log in, but you will see no task until the admin approves you." },
  posterWaitingTitle: { bn: "অ্যাডমিনের অনুমোদনের অপেক্ষায়", en: "Waiting for Admin Approval" },
  posterWaitingBody: { bn: "আপনার অ্যাকাউন্ট তৈরি হয়েছে। অ্যাডমিন অনুমোদন দিলেই গ্রুপ লিস্ট আর পোস্টের লেখা দেখতে পারবেন।", en: "Your account is created. Once the admin approves it, you will see the group list and the post text." },
  posterRejectedTitle: { bn: "অ্যাকাউন্টটি বাতিল করা হয়েছে", en: "Account Rejected" },
  posterRejectedBody: { bn: "আপনার অ্যাকাউন্টটি অ্যাডমিন বাতিল করেছেন। অ্যাডমিনের সঙ্গে যোগাযোগ করুন।", en: "The admin has rejected your account. Please contact the admin." },
  posterCheckStatusBtn: { bn: "অবস্থা আবার দেখুন", en: "Check status again" },
  posterProgress: { bn: "{done} / {total}টি শেষ", en: "{done} / {total} done" },
  posterHowTitle: { bn: "কীভাবে করবেন", en: "How to do it" },
  posterHowBody: { bn: "প্রতিটা গ্রুপের পাশের “কপি ও খুলুন” বাটনে এক চাপ দিলে পোস্টের লেখাটা কপি হবে আর গ্রুপের ফেসবুক পেজ খুলবে। সেখানে লেখাটা পেস্ট করে পোস্ট করুন, তারপর “পোস্ট হয়েছে” চাপুন। বাটনটা সবসময় থাকবে — যেকোনো গ্রুপে যতবার খুশি পোস্ট করতে পারবেন।", en: "Tap “Copy & Open” next to any group to copy the post text and open the group's Facebook page. Paste the text there and post it, then tap “Posted”. The button is always there — post in any group as many times as you like." },
  posterPostTextLabel: { bn: "পোস্টের লেখা", en: "Post text" },
  posterCopyTextBtn: { bn: "লেখা কপি করুন", en: "Copy text" },
  posterCopiedMsg: { bn: "লেখা কপি হয়েছে — গ্রুপে পেস্ট করুন", en: "Text copied — paste it in the group" },
  posterCopyFailMsg: { bn: "কপি হয়নি — লেখাটা হাতে কপি করুন", en: "Copy failed — please copy the text manually" },
  posterCopyOpenBtn: { bn: "কপি ও খুলুন", en: "Copy & Open" },
  posterCopiedBtn: { bn: "কপি হয়েছে", en: "Copied" },
  posterDoneBtn: { bn: "পোস্ট হয়েছে", en: "Posted" },
  posterNoGroupsTitle: { bn: "এখনো কোনো গ্রুপ যোগ করা হয়নি", en: "No groups added yet" },
  posterNoGroupsBody: { bn: "অ্যাডমিন গ্রুপের লিস্ট যোগ করলে এখানে দেখা যাবে।", en: "Groups will appear here once the admin adds the list." },
  posterNoTextBody: { bn: "পোস্টের লেখা এখনো দেওয়া হয়নি।", en: "No post text has been added yet." },
  posterLogoutBtn: { bn: "লগআউট", en: "Logout" },
  posterGroupDoneChip: { bn: "শেষ", en: "Done" },
  posterGroupPendingChip: { bn: "বাকি", en: "Remaining" },
  posterAdminTitle: { bn: "গ্রুপ পোস্টিং", en: "Group Posting" },
  posterAdminTextLabel: { bn: "পোস্টের লেখা", en: "Post text" },
  posterAdminTextHint: { bn: "পোস্টার Open বাটন চাপলে এই লেখাটাই কপি হবে।", en: "This is the text the poster copies with the Open button." },
  posterAdminTextPh: { bn: "গ্রুপে যা পোস্ট করবে, সেটা এখানে লিখুন…", en: "Write the text to post in the groups…" },
  posterSaveTextBtn: { bn: "লেখা সংরক্ষণ করুন", en: "Save text" },
  posterAdminGroupsTitle: { bn: "গ্রুপের লিস্ট", en: "Group list" },
  posterAddGroupTitle: { bn: "গ্রুপ যোগ করুন", en: "Add a group" },
  posterGroupNameLabel: { bn: "গ্রুপের নাম", en: "Group name" },
  posterGroupUrlLabel: { bn: "ফেসবুক গ্রুপের লিংক", en: "Facebook group link" },
  posterAddGroupBtn: { bn: "গ্রুপ যোগ করুন", en: "Add group" },
  posterResetBtn: { bn: "আবার শুরু করুন (সব অসম্পূর্ণ করুন)", en: "Reset progress (mark all undone)" },
  posterResetConfirmBtn: { bn: "নিশ্চিত — সব অসম্পূর্ণ করুন", en: "Confirm — mark all undone" },
  posterAccountsTitle: { bn: "পোস্টার অ্যাকাউন্ট", en: "Poster accounts" },
  posterAccountsEmpty: { bn: "এখনো কোনো পোস্টার অ্যাকাউন্ট তৈরি হয়নি।", en: "No poster accounts yet." },
  posterStatusPending: { bn: "অপেক্ষায়", en: "Pending" },
  posterStatusApproved: { bn: "অ্যাপ্রুভড", en: "Approved" },
  posterStatusRejected: { bn: "বাতিল", en: "Rejected" },
  posterApproveBtn: { bn: "অ্যাপ্রুভ", en: "Approve" },
  posterRejectBtn: { bn: "বাতিল", en: "Reject" },
  posterSavedMsg: { bn: "সংরক্ষিত হয়েছে", en: "Saved" },
  posterLinkLabel: { bn: "পোস্টার পেজের লিংক", en: "Poster page link" },
  posterLinkHint: { bn: "এই লিংকটি শুধু পোস্টারকে দিন — মেইন সাইটে এর কোনো লিংক নেই।", en: "Share this link only with the poster — there is no link to it on the main site." },
  filterStatusAria: { bn: "স্ট্যাটাস অনুযায়ী ছাঁকুন", en: "Filter by status" },
  allStatuses: { bn: "সব স্ট্যাটাস", en: "All statuses" },
  statusPending: { bn: "অপেক্ষমাণ", en: "Pending" },
  statusApproved: { bn: "প্রকাশিত", en: "Published" },
  statusRejected: { bn: "বাতিল", en: "Rejected" },
  statusClosed: { bn: "বন্ধ", en: "Closed" },
  filterKindAria: { bn: "ধরন অনুযায়ী ছাঁকুন", en: "Filter by type" },
  allKinds: { bn: "সব ধরন", en: "All types" },
  guardianWord: { bn: "গার্ডিয়ান", en: "Guardian" },
  tutorWord: { bn: "টিউটর", en: "Tutor" },
  adminNoPostsTitle: { bn: "কোনো পোস্ট নেই", en: "No posts" },
  adminNoPostsBody: { bn: "এই ফিল্টারে কোনো পোস্ট পাওয়া যায়নি।", en: "No posts match this filter." },
  chipVerifiedShort: { bn: "যাচাইকৃত", en: "Verified" },
  applicationsCount: { bn: "আবেদন: {n}", en: "Applications: {n}" },
  approveBtn: { bn: "অনুমোদন", en: "Approve" },
  rejectBtn: { bn: "বাতিল", en: "Reject" },
  approveAllPendingBtn: { bn: "সব অপেক্ষমাণ অনুমোদন করুন ({n})", en: "Approve all pending ({n})" },
  approveAllConfirmBtn: { bn: "নিশ্চিত — সবগুলো অনুমোদন করুন", en: "Confirm — approve them all" },
  approveAllDone: { bn: "{n}টি পোস্ট অনুমোদন করা হয়েছে", en: "{n} posts approved" },
  closeBtn: { bn: "বন্ধ করুন", en: "Close" },
  rePendingBtn: { bn: "পুনরায় অপেক্ষমাণ করুন", en: "Move back to pending" },
  featuredRemoveBtn: { bn: "ফিচার্ড সরান", en: "Remove featured" },
  featuredAddBtn: { bn: "ফিচার্ড করুন", en: "Make featured" },
  verifyRemoveBtn: { bn: "যাচাই বাতিল", en: "Remove verification" },
  verifyTutorBtn: { bn: "টিউটর যাচাই করুন", en: "Verify tutor" },
  editBtn: { bn: "সম্পাদনা", en: "Edit" },
  confirmDeleteBtn: { bn: "নিশ্চিত মুছুন", en: "Confirm delete" },
  keepBtn: { bn: "থাক", en: "Keep it" },
  deleteBtn: { bn: "মুছুন", en: "Delete" },
  failedShort: { bn: "হয়নি", en: "Failed" },
  couldNotDelete: { bn: "মোছা যায়নি", en: "Could not delete" },
  noAppsTitle: { bn: "কোনো আবেদন নেই", en: "No applications" },
  noAppsBody: {
    bn: "বোর্ডের পোস্টে আবেদন এলেই তা এখানে দেখা যাবে।",
    en: "Applications to posts on the board will appear here.",
  },
  appStatusNew: { bn: "নতুন", en: "New" },
  appStatusContacted: { bn: "যোগাযোগ হয়েছে", en: "Contacted" },
  appStatusAccepted: { bn: "গৃহীত", en: "Accepted" },
  appStatusRejected: { bn: "প্রত্যাখ্যাত", en: "Rejected" },
  tutorApplicationChip: { bn: "টিউটরের আবেদন", en: "Tutor's application" },
  guardianContactChip: { bn: "গার্ডিয়ানের যোগাযোগ", en: "Guardian's contact" },
  postColon: { bn: "পোস্ট:", en: "Post:" },
  markContactedBtn: { bn: "যোগাযোগ হয়েছে", en: "Mark as contacted" },
  markAcceptedBtn: { bn: "গৃহীত করুন", en: "Accept" },
  markRejectedBtn: { bn: "প্রত্যাখ্যান", en: "Reject" },
  markNewBtn: { bn: "নতুন করুন", en: "Mark as new" },
  /* Application decision row (approve / decline are the two decisions;
     accepting starts the commission record on that application). */
  appApproveBtn: { bn: "অনুমোদন করুন", en: "Approve" },
  appDeclineBtn: { bn: "বাতিল করুন", en: "Decline" },
  /* The admin mediates between the two sides: he talks to the guardian
     and the tutor in chat, and only when both agree does he approve —
     approval is what reveals each side's full number to the other. */
  postAuthorColon: { bn: "পোস্টদাতা:", en: "Posted by:" },
  appMediateHint: {
    bn: "দুই পক্ষের সঙ্গে চ্যাটে কথা বলে মিল হলে “অনুমোদন করুন” চাপুন — অনুমোদনের পরই টিউটর গার্ডিয়ানের পুরো নম্বর দেখতে পাবেন, গার্ডিয়ানও টিউটরের নম্বর দেখতে পাবেন।",
    en: "Talk to both sides in chat first. When they agree, tap Approve — only after approval can the tutor see the guardian's full number, and the guardian the tutor's.",
  },
  appAcceptedRevealNote: {
    bn: "গৃহীত হয়েছে — এখন দুই পক্ষই একে অপরের পুরো নম্বর দেখতে পাচ্ছেন।",
    en: "Accepted — both sides can now see each other's full number.",
  },
  appGoToChatBtn: { bn: "চ্যাটে কথা বলুন", en: "Talk in chat" },
  appFilterAria: { bn: "স্ট্যাটাস অনুযায়ী আবেদন ছাঁকুন", en: "Filter applications by status" },
  appFilterAll: { bn: "সব", en: "All" },
  noAppsFilterTitle: { bn: "এই স্ট্যাটাসে কোনো আবেদন নেই", en: "No applications with this status" },
  noAppsFilterBody: {
    bn: "অন্য স্ট্যাটাস বেছে দেখুন — সব আবেদন উপরের ফিল্টারেই আছে।",
    en: "Try another status — every application is under the filter above.",
  },
  /* Commissions live in their own admin section now, apart from the
     applications — the applications section only links over to it. */
  commissionGoBtn: { bn: "কমিশন দেখুন", en: "View commissions" },
  adminCommissionsCount: { bn: "{n}টি কমিশন", en: "{n} commissions" },
  commissionSectionNote: {
    bn: "গৃহীত আবেদনের কমিশন এখন আবেদনের ভেতরে নয়, আলাদা এই অংশে থাকে — বাকি থাকলেও এখানে, আদায় হয়ে গেলেও এখানেই হিসাব মিলবে।",
    en: "An accepted application's commission no longer sits inside the application — it lives in this separate section, whether it is still due or already collected.",
  },
  commissionFilterAria: { bn: "কমিশনের অবস্থা দিয়ে ছাঁকুন", en: "Filter commissions by status" },
  commissionNoneTitle: { bn: "এখনো কোনো কমিশন নেই", en: "No commissions yet" },
  commissionNoneBody: {
    bn: "আবেদন গৃহীত হলেই তার কমিশন এখানে আসবে — বাকি, পরিশোধিত আর মওকুফ সব এখান থেকেই সামলানো যাবে।",
    en: "As soon as an application is accepted, its commission appears here — due, paid and waived are all handled from this section.",
  },
  commissionFilterEmptyTitle: { bn: "এই অবস্থায় কোনো কমিশন নেই", en: "No commissions with this status" },
  commissionFilterEmptyBody: {
    bn: "অন্য অবস্থা বেছে দেখুন — সব কমিশন উপরের ফিল্টারেই আছে।",
    en: "Try another status — every commission is under the filter above.",
  },
  commissionSummaryAccepted: { bn: "গৃহীত আবেদন: {n}", en: "Accepted: {n}" },
  commissionSummaryDue: { bn: "কমিশন বাকি: ৳{n}", en: "Commission due: ৳{n}" },
  commissionSummaryCollected: { bn: "আদায় হয়েছে: ৳{n}", en: "Collected: ৳{n}" },
  commissionChipDue: { bn: "কমিশন বাকি", en: "Commission due" },
  commissionChipPaid: { bn: "কমিশন পরিশোধিত", en: "Commission paid" },
  commissionChipWaived: { bn: "কমিশন মওকুফ", en: "Commission waived" },
  commissionChipUnset: { bn: "কমিশনের পরিমাণ বসানো হয়নি", en: "Commission amount not set" },
  deleteWordBtn: { bn: "মুছুন", en: "Delete" },
  /* Commission (admin only, tracking only — no rate is set; the amount
     starts empty and the admin fills it in when an application is
     accepted). */
  commissionLabel: { bn: "কমিশন", en: "Commission" },
  commissionAmountPh: { bn: "টাকার পরিমাণ (৳)", en: "Amount in BDT (৳)" },
  commissionNotSet: { bn: "পরিমাণ বসানো হয়নি", en: "Amount not set" },
  commissionPending: { bn: "বাকি", en: "Pending" },
  commissionPaid: { bn: "পরিশোধিত", en: "Paid" },
  commissionWaived: { bn: "মওকুফ", en: "Waived" },
  commissionSaved: { bn: "কমিশন সংরক্ষিত হয়েছে", en: "Commission saved" },
  commissionSaveFail: { bn: "কমিশন সংরক্ষণ হয়নি", en: "Could not save the commission" },
  noReportsTitle: { bn: "কোনো রিপোর্ট নেই", en: "No reports" },
  noReportsBody: {
    bn: "ব্যবহারকারীরা পোস্টে রিপোর্ট করলে তা এখানে আসবে।",
    en: "When users report a post, it will appear here.",
  },
  reportStatusOpen: { bn: "খোলা", en: "Open" },
  reportStatusResolved: { bn: "সমাধান হয়েছে", en: "Resolved" },
  reportStatusDismissed: { bn: "উপেক্ষিত", en: "Dismissed" },
  reporterColon: { bn: "রিপোর্টকারী:", en: "Reporter:" },
  resolveBtn: { bn: "সমাধান হয়েছে", en: "Mark resolved" },
  dismissBtn: { bn: "উপেক্ষা করুন", en: "Dismiss" },
  reopenBtn: { bn: "আবার খুলুন", en: "Reopen" },
  deleteReportBtn: { bn: "রিপোর্ট মুছুন", en: "Delete report" },
  reportDeletePostBtn: { bn: "পোস্টটি মুছুন", en: "Delete this post" },
  /* Admin search boxes (posts / applications / tutor accounts). */
  adminSearchPostsPh: { bn: "শিরোনাম, নাম বা ফোন দিয়ে খুঁজুন", en: "Search by title, name or phone" },
  adminSearchAppsPh: { bn: "নাম, ফোন বা পোস্ট দিয়ে খুঁজুন", en: "Search by name, phone or post" },
  adminSearchTutorsPh: { bn: "নাম, ফোন বা বিশ্ববিদ্যালয় দিয়ে খুঁজুন", en: "Search by name, phone or university" },
  adminSearchAria: { bn: "খুঁজুন", en: "Search" },
  adminNoMatchTitle: { bn: "কিছু মেলেনি", en: "Nothing matches" },
  adminNoMatchBody: {
    bn: "অন্য শব্দ দিয়ে খুঁজে দেখুন, অথবা খোঁজার ঘর খালি করে দিন।",
    en: "Try different words, or clear the search box.",
  },
  adminNoTutorsMatch: { bn: "খোঁজের সঙ্গে মিলে এমন কোনো টিউটর অ্যাকাউন্ট নেই।", en: "No tutor account matches your search." },
  chatDeleteBtn: { bn: "কথোপকথন মুছুন", en: "Delete conversation" },
  chatDeletedNote: { bn: "কথোপকথনটি মোছা হয়েছে", en: "Conversation deleted" },

  /* admin edit post */
  editPostTitle: { bn: "পোস্ট সম্পাদনা", en: "Edit post" },
  editPostAria: { bn: "পোস্ট সম্পাদনা", en: "Edit post" },
  fTitle: { bn: "শিরোনাম", en: "Title" },
  fName: { bn: "নাম", en: "Name" },
  fMobile: { bn: "মোবাইল", en: "Mobile" },
  fDescription: { bn: "বিবরণ", en: "Description" },
  errTitleAdmin: { bn: "শিরোনাম অন্তত ৫ অক্ষরের হতে হবে", en: "The title must be at least 5 characters" },
  errNameAdmin: { bn: "নাম লিখুন", en: "Enter a name" },
  errPhoneAdmin: { bn: "ফোন নম্বর দিন", en: "Enter a phone number" },
  saving: { bn: "সংরক্ষণ হচ্ছে…", en: "Saving…" },
  saveBtn: { bn: "সংরক্ষণ করুন", en: "Save" },

  /* admin settings */
  noticeLabel: { bn: "নোটিস ব্যানার", en: "Notice banner" },
  noticeHint: {
    bn: "বোর্ডের একদম উপরে দেখানো হবে। খালি রাখলে ব্যানার দেখাবে না।",
    en: "Shown at the very top of the board. Leave it empty to hide the banner.",
  },
  noticePh: { bn: "যেমন: ঈদের ছুটিতে অফিস বন্ধ থাকবে…", en: "e.g. The office will be closed during the Eid holidays…" },
  autoApproveLabel: { bn: "নতুন পোস্ট সরাসরি প্রকাশ (অটো-অনুমোদন)", en: "Publish new posts directly (auto-approve)" },
  autoApproveHint: {
    bn: "চালু থাকলে নতুন পোস্ট অ্যাডমিনের অনুমোদন ছাড়াই বোর্ডে দেখা যাবে।",
    en: "When on, new posts appear on the board without admin approval.",
  },
  newPasscodeLabel: { bn: "নতুন অ্যাডমিন পাসকোড", en: "New admin passcode" },
  newPasscodeHint: { bn: "বদলাতে না চাইলে খালি রাখুন।", en: "Leave empty if you don't want to change it." },
  errPasscodeShort: {
    bn: "নতুন পাসকোড অন্তত ৪ অক্ষরের হতে হবে",
    en: "The new passcode must be at least 4 characters",
  },
  settingsSavedMsg: { bn: "সেটিংস সংরক্ষিত হয়েছে", en: "Settings saved" },
  saveSettingsBtn: { bn: "সেটিংস সংরক্ষণ করুন", en: "Save settings" },
  passcodeEnvHint: {
    bn: "পাসকোডটি ADMIN_PASSCODE env variable দিয়ে সেট করা আছে — বদলাতে হলে Vercel-এর Environment Variables থেকে বদলান।",
    en: "The passcode is set through the ADMIN_PASSCODE environment variable — change it from Vercel's Environment Variables.",
  },
  chatAiLabel: { bn: "AI চ্যাট সহকারী", en: "AI chat assistant" },
  chatAiHint: {
    bn: "বন্ধ থাকলে ভিজিটরের বার্তায় AI উত্তর দেবে না — সব বার্তা অ্যাডমিন ইনবক্সে অপেক্ষা করবে।",
    en: "When off, the AI won't answer visitors — every message will wait in the admin inbox.",
  },
  deployTitle: { bn: "লাইভ ওয়েবসাইট", en: "Live website" },
  deployBody: {
    bn: "Vercel প্রজেক্টের নাম barakatutors — লাইভ ঠিকানা barakatutors.vercel.app। ডাটাবেস hosted (Turso), অ্যাডমিন পাসকোড ADMIN_PASSCODE env variable-এ থাকে, কোডে নয়।",
    en: "The Vercel project name is barakatutors — live at barakatutors.vercel.app. The database is hosted (Turso) and the admin passcode lives in the ADMIN_PASSCODE env variable, not in code.",
  },
  liveSiteLink: { bn: "barakatutors.vercel.app খুলুন", en: "Open barakatutors.vercel.app" },

  /* live chat widget */
  chatOpenAria: { bn: "চ্যাট খুলুন", en: "Open chat" },
  chatTitle: { bn: "বারাকা সহকারী", en: "Baraka Assistant" },
  chatSubtitleAi: { bn: "AI সহকারী উত্তর দিচ্ছে", en: "The AI assistant is replying" },
  chatSubtitleAdmin: { bn: "অ্যাডমিন এই চ্যাটটি দেখছেন", en: "The admin is handling this chat" },
  chatSubtitleOff: {
    bn: "বার্তা পাঠান — অ্যাডমিন রিপ্লাই করবেন",
    en: "Send a message — the admin will reply",
  },
  chatNamePh: { bn: "আপনার নাম (ঐচ্ছিক)", en: "Your name (optional)" },
  chatStartBtn: { bn: "চ্যাট শুরু করুন", en: "Start chat" },
  chatInputPh: { bn: "বার্তা লিখুন…", en: "Write a message…" },
  chatSendAria: { bn: "বার্তা পাঠান", en: "Send message" },
  chatSenderAi: { bn: "সহকারী", en: "Assistant" },
  chatSenderAdmin: { bn: "অ্যাডমিন", en: "Admin" },
  chatSenderYou: { bn: "আপনি", en: "You" },
  chatWaitingAdmin: {
    bn: "অ্যাডমিনের রিপ্লাইয়ের অপেক্ষায়…",
    en: "Waiting for the admin to reply…",
  },
  chatEscalated: {
    bn: "এই চ্যাটটি অ্যাডমিনের কাছে পাঠানো হয়েছে",
    en: "This chat has been passed to the admin",
  },
  chatStartFail: { bn: "চ্যাট শুরু করা যায়নি — আবার চেষ্টা করুন", en: "Could not start the chat — please try again" },
  chatSendFail: { bn: "বার্তা পাঠানো যায়নি", en: "Could not send the message" },

  /* admin chat inbox */
  tabChats: { bn: "চ্যাট", en: "Chats" },
  noChatsTitle: { bn: "কোনো চ্যাট নেই", en: "No chats yet" },
  noChatsBody: {
    bn: "ভিজিটররা সাইটের চ্যাট বাটন থেকে বার্তা পাঠালেই তা এখানে দেখা যাবে।",
    en: "When visitors send a message from the site's chat button, it will appear here.",
  },
  chatModeAi: { bn: "AI উত্তর দিচ্ছে", en: "AI is replying" },
  chatModeAdmin: { bn: "অ্যাডমিন নিয়েছেন", en: "Admin has taken over" },
  chatNeedsAdmin: { bn: "অ্যাডমিনের জন্য", en: "Needs admin" },
  chatVisitorAnon: { bn: "নামহীন ভিজিটর", en: "Unnamed visitor" },
  takeoverBtn: { bn: "নিজে নিন (AI থামবে)", en: "Take over (AI pauses)" },
  handBackBtn: { bn: "AI-কে ফিরিয়ে দিন", en: "Hand back to AI" },
  chatReplyPh: { bn: "অ্যাডমিন হিসেবে রিপ্লাই লিখুন…", en: "Write a reply as admin…" },
  chatReplyBtn: { bn: "রিপ্লাই পাঠান", en: "Send reply" },
  chatBackBtn: { bn: "সব চ্যাট", en: "All chats" },
  chatAiToggleLabel: { bn: "AI উত্তর", en: "AI replies" },

  /* tutor accounts */
  navDashboard: { bn: "ড্যাশবোর্ড", en: "Dashboard" },
  tutorSignupTitle: { bn: "টিউটর অ্যাকাউন্ট তৈরি করুন", en: "Create a Tutor Account" },
  tutorSignupSub: {
    bn: "অ্যাকাউন্ট খুলে আপনার প্রোফাইল সাজান — গার্ডিয়ানরা আপনাকে খুঁজে পাবেন, আর আপনি টিউশনিতে আবেদন করতে পারবেন।",
    en: "Open an account and set up your profile — guardians will find you, and you can apply for tuitions.",
  },
  tutorLoginTitle: { bn: "টিউটর লগইন", en: "Tutor Login" },
  tutorLoginSub: {
    bn: "আপনার মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন।",
    en: "Log in with your mobile number and password.",
  },
  fPassword: { bn: "পাসওয়ার্ড", en: "Password" },
  passwordHint: { bn: "কমপক্ষে ৬ অক্ষরের হতে হবে", en: "Must be at least 6 characters" },
  universityLabel: { bn: "বিশ্ববিদ্যালয় *", en: "University *" },
  universityPh: { bn: "যেমন: বেগম রোকেয়া বিশ্ববিদ্যালয়", en: "e.g. Begum Rokeya University" },
  departmentLabel: { bn: "বিভাগ *", en: "Department *" },
  departmentPh: { bn: "যেমন: গণিত", en: "e.g. Mathematics" },
  feesLabel: { bn: "আপনার ফি (ঐচ্ছিক)", en: "Your fees (optional)" },
  feesPh: { bn: "যেমন: প্রতি মাসে ৫০০০ টাকা", en: "e.g. 5000 taka per month" },
  photoUrlLabel: { bn: "ছবির লিংক (ঐচ্ছিক)", en: "Photo link (optional)" },
  photoUrlHint: {
    bn: "আপনার ছবির URL দিতে পারেন, অথবা লগইনের পর ড্যাশবোর্ডের “ছবি ও ডকুমেন্ট” অংশ থেকে সরাসরি ছবির ফাইল আপলোড করতে পারবেন।",
    en: "Paste a photo URL, or upload a photo file directly from the “Photo & documents” section of your dashboard after logging in.",
  },
  /* tutor documents (dashboard uploads + admin verification view) */
  docsTitle: { bn: "ছবি ও ডকুমেন্ট", en: "Photo & documents" },
  docsIntro: {
    bn: "যাচাইয়ের জন্য আপনার ছবি, NID ও সার্টিফিকেট এখানে আপলোড করুন।",
    en: "Upload your photo, NID and certificates here for verification.",
  },
  docPhotoLabel: { bn: "আপনার ছবি", en: "Your photo" },
  docPhotoNote: {
    bn: "এই ছবিটি আপনার প্রোফাইল ও পোস্টে প্রকাশ্যে দেখা যাবে।",
    en: "This photo is shown publicly on your profile and posts.",
  },
  docNidLabel: { bn: "জাতীয় পরিচয়পত্র (NID) এর ছবি", en: "National ID (NID) photo" },
  docPrivateNote: {
    bn: "সম্পূর্ণ গোপন — শুধু আপনি ও অ্যাডমিন দেখতে পাবেন; প্রকাশ্যে কখনো দেখানো হবে না।",
    en: "Fully private — only you and the admin can see this; it is never shown publicly.",
  },
  docCertLabel: { bn: "সার্টিফিকেট", en: "Certificates" },
  docCertNamePh: { bn: "সার্টিফিকেটের নাম (যেমন: HSC সার্টিফিকেট)", en: "Certificate name (e.g. HSC certificate)" },
  chooseFileBtn: { bn: "ফাইল বেছে নিন", en: "Choose file" },
  replaceFileBtn: { bn: "বদলে নতুন ফাইল দিন", en: "Replace with a new file" },
  uploadBtn: { bn: "আপলোড করুন", en: "Upload" },
  uploadingBtn: { bn: "আপলোড হচ্ছে…", en: "Uploading…" },
  addCertBtn: { bn: "সার্টিফিকেট যোগ করুন", en: "Add certificate" },
  docDeleteBtn: { bn: "মুছুন", en: "Delete" },
  docDeletingBtn: { bn: "মোছা হচ্ছে…", en: "Deleting…" },
  docNoneYet: { bn: "এখনো আপলোড করা হয়নি", en: "Not uploaded yet" },
  docViewLink: { bn: "দেখুন", en: "View" },
  docUploadedMsg: { bn: "আপলোড হয়েছে", en: "Uploaded" },
  docFileTooBig: {
    bn: "ফাইলটি বড় — সর্বোচ্চ ৪ মেগাবাইটের ফাইল দিন।",
    en: "The file is too large — please choose a file up to 4 MB.",
  },
  docImageOnly: {
    bn: "JPG, PNG বা WebP ছবি দিন।",
    en: "Please choose a JPG, PNG or WebP image.",
  },
  docCertTypes: {
    bn: "ছবি (JPG/PNG/WebP) বা PDF ফাইল দিন।",
    en: "Please choose an image (JPG/PNG/WebP) or a PDF file.",
  },
  docUploadFailed: { bn: "আপলোড হয়নি — আবার চেষ্টা করুন।", en: "Upload failed — please try again." },
  adminTutorsTab: { bn: "টিউটর অ্যাকাউন্ট", en: "Tutor accounts" },
  adminNoTutors: { bn: "এখনো কোনো টিউটর অ্যাকাউন্ট নেই।", en: "No tutor accounts yet." },
  adminDocsSummary: {
    bn: "ছবি {photo}টি · NID {nid}টি · সার্টিফিকেট {cert}টি",
    en: "Photo {photo} · NID {nid} · Certificates {cert}",
  },
  adminDocsViewBtn: { bn: "ডকুমেন্ট দেখুন", en: "View documents" },
  adminDocsHideBtn: { bn: "ডকুমেন্ট লুকান", en: "Hide documents" },
  adminVerifyAccountBtn: { bn: "অ্যাকাউন্ট যাচাই করুন", en: "Verify account" },
  adminUnverifyAccountBtn: { bn: "যাচাই তুলে নিন", en: "Remove verification" },
  adminDeleteTutorBtn: { bn: "অ্যাকাউন্ট মুছুন", en: "Delete account" },
  adminDeleteTutorConfirm: { bn: "নিশ্চিত মুছুন — অ্যাকাউন্ট ফিরবে না", en: "Confirm delete — this cannot be undone" },
  adminDeleteTutorNote: {
    bn: "অ্যাকাউন্ট মুছলে টিউটরের লগইন ও আপলোড করা সব ডকুমেন্টও মুছে যাবে; তার প্রকাশিত পোস্টগুলো থাকবে — চাইলে পোস্ট বিভাগ থেকে সরাতে পারবেন।",
    en: "Deleting the account also removes the tutor's login and all uploaded documents; their published posts stay — remove them from the Posts section if needed.",
  },
  adminTutorDeleted: { bn: "টিউটর অ্যাকাউন্ট মোছা হয়েছে", en: "Tutor account deleted" },
  adminDocsPrivateNote: {
    bn: "NID ও সার্টিফিকেট গোপন ডকুমেন্ট — শুধু অ্যাডমিন ও সংশ্লিষ্ট টিউটর দেখতে পারেন।",
    en: "NID and certificates are private documents — visible only to the admin and the owning tutor.",
  },
  areasLabel: { bn: "এলাকা *", en: "Areas *" },
  chooseAreasAria: { bn: "এলাকা বেছে নিন", en: "Choose areas" },
  genderOtherOpt: { bn: "অন্যান্য", en: "Other" },
  signupBtn: { bn: "অ্যাকাউন্ট তৈরি করুন", en: "Create account" },
  creatingAccount: { bn: "অ্যাকাউন্ট তৈরি হচ্ছে…", en: "Creating account…" },
  alreadyHaveAccount: { bn: "ইতিমধ্যে অ্যাকাউন্ট আছে?", en: "Already have an account?" },
  noAccountYet: { bn: "অ্যাকাউন্ট নেই?", en: "Don't have an account yet?" },
  goToLoginBtn: { bn: "লগইন করুন", en: "Log in" },
  goToSignupBtn: { bn: "অ্যাকাউন্ট তৈরি করুন", en: "Create an account" },
  loggingIn: { bn: "লগইন হচ্ছে…", en: "Logging in…" },
  tutorDashboardTitle: { bn: "আমার ড্যাশবোর্ড", en: "My Dashboard" },
  verifiedTutorBadge: { bn: "যাচাইকৃত টিউটর", en: "Verified tutor" },
  verificationPending: { bn: "যাচাইয়ের অপেক্ষায়", en: "Verification pending" },
  verificationPendingNote: {
    bn: "অ্যাডমিন আপনার তথ্য যাচাই করলে যাচাইকৃত ব্যাজ দেখা যাবে।",
    en: "Once the admin checks your information, you'll get a verified badge.",
  },
  tabProfile: { bn: "প্রোফাইল", en: "Profile" },
  tabMyOffers: { bn: "আমার অফার", en: "My offers" },
  tabMyApps: { bn: "আমার আবেদন", en: "My applications" },
  dashStatSent: { bn: "পাঠানো আবেদন", en: "Applications sent" },
  dashStatReceived: { bn: "আসা আবেদন", en: "Applications received" },
  dashStatDocs: { bn: "ডকুমেন্ট আপলোড হয়েছে", en: "Documents uploaded" },
  editProfileBtn: { bn: "প্রোফাইল সম্পাদনা", en: "Edit profile" },
  profileSavedMsg: { bn: "প্রোফাইল সংরক্ষিত হয়েছে", en: "Profile saved" },
  myOffersTitle: { bn: "আমার অফার", en: "My offers" },
  myOffersEmptyTitle: { bn: "এখনো কোনো অফার নেই", en: "No offers yet" },
  myOffersEmptyBody: {
    bn: "আপনার মোবাইল নম্বরে পোস্ট করা টিউটর অফারগুলো এখানে দেখা যাবে। নতুন অফার পোস্ট করুন।",
    en: "Tutor offers posted with your mobile number will appear here. Post a new offer.",
  },
  newOfferBtn: { bn: "নতুন অফার পোস্ট করুন", en: "Post a new offer" },
  myAppsTitle: { bn: "আমার আবেদন", en: "My applications" },
  appsSentTitle: { bn: "আমি যেসব টিউশনিতে আবেদন করেছি", en: "Applications I sent" },
  appsReceivedTitle: { bn: "আমার পোস্টে যেসব আবেদন এসেছে", en: "Applications received on my posts" },
  noSentAppsTitle: { bn: "কোনো আবেদন পাঠাননি", en: "No applications sent" },
  noSentAppsBody: {
    bn: "বোর্ডের গার্ডিয়ান পোস্টে আবেদন করলেই তা এখানে দেখা যাবে।",
    en: "When you apply to a guardian post on the board, it will appear here.",
  },
  noReceivedAppsTitle: { bn: "এখনো কোনো আবেদন আসেনি", en: "No applications received yet" },
  noReceivedAppsBody: {
    bn: "আপনার টিউটর অফারে কেউ আবেদন করলেই তা এখানে দেখা যাবে।",
    en: "When someone applies to your tutor offer, it will appear here.",
  },
  maskedPhoneNote: {
    bn: "আবেদনকারীর মোবাইল নম্বর আংশিক লুকানো আছে — আবেদন গৃহীত করলেই পুরো নম্বর দেখা যাবে।",
    en: "Applicant phone numbers are partly hidden — accept an application to see the full number.",
  },
  applicantColon: { bn: "আবেদনকারী:", en: "Applicant:" },
  feesRowLabel: { bn: "ফি", en: "Fees" },

  /* SEO pages (FAQ / areas / fee guide — keyword research P0+P1) */
  faqTitle: { bn: "সাধারণ প্রশ্নোত্তর", en: "Frequently Asked Questions" },
  faqSub: {
    bn: "রংপুরে হোম টিউটর খোঁজা নিয়ে সবচেয়ে বেশি জিজ্ঞেস করা প্রশ্নের উত্তর।",
    en: "Answers to the questions people ask most about finding a home tutor in Rangpur.",
  },
  boardH1Find: { bn: "টিউটর খুঁজুন — রংপুরে হোম টিউটর", en: "Find a Tutor — Home Tutors in Rangpur" },
  boardH1Jobs: { bn: "টিউশন জব রংপুর", en: "Tuition Jobs in Rangpur" },
  boardH1Offers: { bn: "টিউটর অফার — রংপুর", en: "Tutor Offers — Rangpur" },
  areasTitle: { bn: "এলাকা অনুযায়ী টিউটর খুঁজুন", en: "Find Tutors by Area" },
  areasSub: {
    bn: "রংপুরের প্রতিটি এলাকার হোম টিউটর — এলাকা বেছে নিলে সেই এলাকার পোস্ট, আনুমানিক ফি ও প্রশ্নোত্তর দেখা যাবে।",
    en: "Home tutors for every area of Rangpur — pick an area to see its posts, approximate fees and FAQs.",
  },
  areaPostsTitle: { bn: "{area} এলাকার টিউশন পোস্ট", en: "Tuition posts in {area}" },
  areaNoPosts: {
    bn: "এই এলাকায় এখনো কোনো পোস্ট নেই — প্রথম পোস্টটি আপনিই দিন, টিউটররা নিজে আবেদন করবেন।",
    en: "No posts in this area yet — post your requirement first and tutors will apply to you.",
  },
  areaIntro: {
    bn: "{area} এলাকায় বাসায় গিয়ে পড়ানোর হোম টিউটর খুঁজুন — SSC, HSC, গণিত, ইংরেজি, পদার্থবিজ্ঞানসহ সব বিষয়ে। নিচে এই এলাকার বর্তমান পোস্ট, আনুমানিক ফি-তালিকা ও সাধারণ প্রশ্নের উত্তর দেওয়া আছে।",
    en: "Find home tutors in {area}, Rangpur — for SSC, HSC, Math, English, Physics and every subject. Below are this area's current posts, an approximate fee table and answers to common questions.",
  },
  feesH1: { bn: "রংপুরে হোম টিউটরের বেতন কত?", en: "How Much Does a Home Tutor Cost in Rangpur?" },
  feesIntro: {
    bn: "রংপুরে হোম টিউটরের মাসিক বেতন আনুমানিক ৳২,৫০০ থেকে ৳৮,০০০ — Baraka Tutors-এর বর্তমান পোস্টগুলোতে এই রেঞ্জেই বেতন দেওয়া আছে। শ্রেণি ও বিষয় অনুযায়ী বেতন আলাদা হয়; নিচের টেবিলটি প্ল্যাটফর্মের লাইভ পোস্ট থেকে তৈরি।",
    en: "A home tutor in Rangpur costs approximately ৳2,500 to ৳8,000 per month — the salary range on Baraka Tutors' current posts. Fees differ by class and subject; the table below is built from live posts on the platform.",
  },
  feesTableTitle: { bn: "শ্রেণি অনুযায়ী আনুমানিক মাসিক ফি", en: "Approximate monthly fees by class" },
  feesColClass: { bn: "শ্রেণি", en: "Class" },
  feesColFee: { bn: "আনুমানিক ফি (প্রতি মাসে)", en: "Approximate fee (per month)" },
  feesColPosts: { bn: "পোস্ট সংখ্যা", en: "Posts" },
  feesNoData: { bn: "এখনো পোস্ট নেই", en: "No posts yet" },
  feesNote: {
    bn: "সব সংখ্যা আনুমানিক — Baraka Tutors-এর লাইভ পোস্টে দেওয়া বেতন থেকে হিসাব করা। অনেক পোস্টে বেতন আলোচনা সাপেক্ষে থাকে, তাই চূড়ান্ত বেতন টিউটরের সঙ্গে কথা বলে ঠিক করুন।",
    en: "All figures are approximate, calculated from the salaries on live Baraka Tutors posts. Many posts list the salary as negotiable, so confirm the final fee with the tutor.",
  },
  feesFactorsTitle: { bn: "বেতন কীসের ওপর নির্ভর করে", en: "What the fee depends on" },
  feesFactors: {
    bn: "শিক্ষার্থীর শ্রেণি (প্রাথমিক, SSC, HSC), বিষয়ের সংখ্যা ও ধরন (গণিত, পদার্থবিজ্ঞান, রসায়নে চাহিদা বেশি), সপ্তাহে কত দিন পড়াবেন, হোম টিউটর নাকি অনলাইন, আর টিউটরের অভিজ্ঞতা ও প্রতিষ্ঠান — এই বিষয়গুলোই বেতন ঠিক করে।",
    en: "The student's class (primary, SSC, HSC), the number and type of subjects (Math, Physics and Chemistry are in high demand), how many days a week the tutor teaches, home vs online, and the tutor's experience and institution — these decide the fee.",
  },
  feeGroupPrimary: { bn: "প্রাথমিক (১ম–৫ম শ্রেণি)", en: "Primary (Class 1–5)" },
  feeGroupJunior: { bn: "৬ষ্ঠ–৮ম শ্রেণি", en: "Class 6–8" },
  feeGroupSsc: { bn: "SSC (৯ম–১০ম শ্রেণি)", en: "SSC (Class 9–10)" },
  feeGroupHsc: { bn: "HSC (একাদশ–দ্বাদশ)", en: "HSC (Class 11–12)" },
  feeGroupAdmission: { bn: "ভর্তি প্রস্তুতি", en: "Admission preparation" },
  feeGroupAll: { bn: "সব পোস্ট (সামগ্রিক রেঞ্জ)", en: "All posts (overall range)" },
  subjectLinksTitle: { bn: "বিষয় অনুযায়ী টিউটর খুঁজুন", en: "Find tutors by subject" },
  footerAreas: { bn: "এলাকা অনুযায়ী টিউটর", en: "Tutors by area" },
  feesLinkLabel: { bn: "টিউশন ফি গাইড", en: "Tuition fee guide" },
} as const;

export type StringKey = keyof typeof S;

export function translate(
  lang: Lang,
  key: StringKey,
  vars?: Record<string, string | number>,
): string {
  let text: string = S[key][lang];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
}

const Ctx = createContext<LangCtx>({
  lang: "bn",
  setLang: () => undefined,
  t: (key, vars) => translate("bn", key, vars),
});

const STORAGE_KEY = "baraka-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "bn";
    } catch {
      return "bn";
    }
  });

  useEffect(() => {
    /* html lang follows the mode (SEO spec P0 #5). document.title is NOT
       set here any more: the app's SEO manager (client/src/seo.ts) owns
       the title per view + language, and its effect would race this one. */
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable — language just won't persist */
    }
  };

  const value: LangCtx = {
    lang,
    setLang,
    t: (key, vars) => translate(lang, key, vars),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  return useContext(Ctx);
}
