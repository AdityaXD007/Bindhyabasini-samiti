export type AdminLang = "en" | "ne";

export interface AdminNotice {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  category: "notice" | "news";
  body_ne: string;
  body_en: string;
  published_date: string;
  published_date_bs: string;
  is_pinned: boolean;
  is_published: boolean;
  attachments: Array<{ id: number; label_ne: string; label_en: string; filename: string; size_kb: number }>;
}

export interface AdminEvent {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
  start_date: string;
  start_date_bs: string;
  end_date: string;
  end_date_bs: string;
  venue_ne: string;
  venue_en: string;
  is_featured: boolean;
  is_navadurga: boolean;
  is_published: boolean;
  is_upcoming: boolean;
}

export interface AdminActivity {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  category: "social" | "religious" | "development" | "other";
  summary_ne: string;
  summary_en: string;
  body_ne: string;
  body_en: string;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
}

export interface AdminAlbum {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
  date: string;
  date_bs: string;
  event_title?: string;
  is_published: boolean;
  photos: Array<{ id: number; caption_ne: string; caption_en: string; color: string }>;
}

export interface AdminCommitteeMember {
  id: number;
  name_ne: string;
  name_en: string;
  position_ne: string;
  position_en: string;
  tenure_start_bs: string;
  tenure_end_bs: string;
  bio_ne: string;
  bio_en: string;
  display_order: number;
  is_current: boolean;
  is_published: boolean;
}

export interface AdminDeity {
  id: number;
  name_ne: string;
  name_en: string;
  description_ne: string;
  description_en: string;
  order: number;
  is_published: boolean;
}

export interface AdminTransparencyDoc {
  id: number;
  doc_type: "annual" | "financial";
  fiscal_year: string;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
  filename: string;
  size_kb: number;
  published_date_bs: string;
  is_published: boolean;
}

export interface AdminDonationSummary {
  id: number;
  fiscal_year: string;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
  total_amount: string;
  filename: string;
  is_published: boolean;
}

export interface AdminContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
  is_read: boolean;
  staff_note: string;
}

export interface AdminObjective {
  id: number;
  text_ne: string;
  text_en: string;
  order: number;
}

export interface AdminMilestone {
  id: number;
  year_bs: number;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
}

export const INITIAL_NOTICES: AdminNotice[] = [
  {
    id: 1,
    slug: "annual-general-assembly-2083",
    title_ne: "वार्षिक साधारण सभा २०८३ सम्बन्धी सूचना",
    title_en: "Notice Regarding Annual General Assembly 2083",
    category: "notice",
    body_ne: "समितिका सम्पूर्ण आजीवन तथा साधारण सदस्यज्यूहरूलाई आगामी पुस १८ गते बिहान ११:०० बजे मन्दिर परिसरमा उपस्थित हुन अनुरोध छ।",
    body_en: "All lifetime and general members of the committee are requested to attend the Annual General Assembly on Poush 18 at 11:00 AM in the temple premises.",
    published_date: "2026-12-18",
    published_date_bs: "2083-09-03",
    is_pinned: true,
    is_published: true,
    attachments: [
      { id: 101, label_ne: "साधारण सभा कार्यसूची", label_en: "Assembly Agenda PDF", filename: "agenda-2083.pdf", size_kb: 420 },
    ],
  },
  {
    id: 2,
    slug: "navadurga-mahotsav-volunteer-call",
    title_ne: "नवदुर्गा महोत्सव स्वयंसेवक आह्वान",
    title_en: "Call for Volunteers: Navadurga Mahotsav",
    category: "notice",
    body_ne: "दशैंको अवसरमा आयोजना हुने नवदुर्गा महोत्सवको व्यवस्थापनका लागि इच्छुक स्वयंसेवकहरूले समिति कार्यालयमा नाम दर्ता गराउनुहोला।",
    body_en: "Interested volunteers for crowd management and hospitality during Navadurga Mahotsav are requested to register at the committee office.",
    published_date: "2026-12-10",
    published_date_bs: "2083-08-25",
    is_pinned: false,
    is_published: true,
    attachments: [],
  },
  {
    id: 3,
    slug: "senior-citizen-health-camp-report",
    title_ne: "ज्येष्ठ नागरिक निःशुल्क स्वास्थ्य शिविर सम्पन्न",
    title_en: "Free Senior Citizen Health Camp Concluded",
    category: "news",
    body_ne: "विन्ध्यवासिनी ज्येष्ठ नागरिक मिलन केन्द्रमा आयोजित स्वास्थ्य शिविरबाट २५० भन्दा बढी स्थानीय लाभान्वित भएका छन्।",
    body_en: "Over 250 local senior citizens benefited from the free health camp organized at Bindhyabasini Senior Citizen Center.",
    published_date: "2026-12-02",
    published_date_bs: "2083-08-17",
    is_pinned: false,
    is_published: true,
    attachments: [],
  },
  {
    id: 4,
    slug: "temple-stairway-renovation-tender",
    title_ne: "मन्दिर प्रवेश सिँढी मर्मत सम्बन्धी बोलपत्र (मस्यौदा)",
    title_en: "Tender Notice for Temple Stairway Renovation (Draft)",
    category: "notice",
    body_ne: "पूर्वी प्रवेशद्वारको ढुङ्गाको सिँढी मर्मत कार्यका लागि दरभाउ पत्र आह्वान।",
    body_en: "Sealed quotation call for stone stairway maintenance at the eastern entrance.",
    published_date: "2026-12-21",
    published_date_bs: "2083-09-06",
    is_pinned: false,
    is_published: false,
    attachments: [
      { id: 102, label_ne: "दरभाउ फारम", label_en: "Quotation Form", filename: "tender-stairway.pdf", size_kb: 890 },
    ],
  },
];

export const INITIAL_EVENTS: AdminEvent[] = [
  {
    id: 1,
    slug: "maghe-sankranti-vishesh-puja-2083",
    title_ne: "माघे संक्रान्ति विशेष पूजा तथा प्रसाद वितरण",
    title_en: "Maghe Sankranti Special Puja & Prasad Distribution",
    description_ne: "बिहान ५ बजेदेखि विशेष रुद्राभिषेक तथा भक्तजनका लागि प्रसाद वितरण कार्यक्रम।",
    description_en: "Special morning Rudrabhishek from 5:00 AM followed by Prasad distribution for devotees.",
    start_date: "2027-01-15",
    start_date_bs: "2083-10-01",
    end_date: "",
    end_date_bs: "",
    venue_ne: "श्री विन्ध्यवासिनी मन्दिर परिसर, पोखरा-२",
    venue_en: "Shree Bindhyabasini Temple Premises, Pokhara-2",
    is_featured: true,
    is_navadurga: false,
    is_published: true,
    is_upcoming: true,
  },
  {
    id: 2,
    slug: "navadurga-mahotsav-2083",
    title_ne: "श्री विन्ध्यवासिनी नवदुर्गा महोत्सव २०८३",
    title_en: "Shree Bindhyabasini Navadurga Mahotsav 2083",
    description_ne: "बडादशैंको घटस्थापनादेखि नवमीसम्म नौ दिनसम्म सञ्चालन हुने विशेष सांस्कृतिक तथा धार्मिक महोत्सव।",
    description_en: "Nine-day religious and cultural festival held from Ghatasthapana to Mahanavami during Dashain.",
    start_date: "2026-10-12",
    start_date_bs: "2083-06-26",
    end_date: "2026-10-20",
    end_date_bs: "2083-07-04",
    venue_ne: "विन्ध्यवासिनी धार्मिक क्षेत्र, मिरुवा",
    venue_en: "Bindhyabasini Religious Area, Miruwa",
    is_featured: true,
    is_navadurga: true,
    is_published: true,
    is_upcoming: false,
  },
  {
    id: 3,
    slug: "chaitra-dashain-mahotsav-2083",
    title_ne: "चैते दशैं विशेष मेला तथा भजन कीर्तन",
    title_en: "Chaite Dashain Fair & Devotional Bhajan",
    description_ne: "चैत्र शुक्ल अष्टमीको अवसरमा साँझ विशेष आरती तथा लोक भजन कार्यक्रम।",
    description_en: "Special evening Aarti and traditional devotional Bhajan program on Chaitra Shukla Ashtami.",
    start_date: "2027-04-14",
    start_date_bs: "2084-01-01",
    end_date: "2027-04-15",
    end_date_bs: "2084-01-02",
    venue_ne: "मन्दिर प्राङ्गण",
    venue_en: "Temple Courtyard",
    is_featured: true,
    is_navadurga: false,
    is_published: true,
    is_upcoming: true,
  },
];

export const INITIAL_ACTIVITIES: AdminActivity[] = [
  {
    id: 1,
    slug: "senior-citizen-day-center",
    title_ne: "ज्येष्ठ नागरिक मिलन केन्द्र सञ्चालन",
    title_en: "Senior Citizen Day Care Center",
    category: "social",
    summary_ne: "स्थानीय ज्येष्ठ नागरिकहरूका लागि नियमित सत्सङ्ग, स्वास्थ्य जाँच र दिवा खाजाको व्यवस्था।",
    summary_en: "Regular Satsang, health checkups, and daytime refreshments for local senior citizens.",
    body_ne: "समितिद्वारा सञ्चालित ज्येष्ठ नागरिक मिलन केन्द्रमा दैनिक ६० भन्दा बढी वृद्धवृद्धाहरू सहभागी हुनुहुन्छ।",
    body_en: "More than 60 elderly citizens participate daily in the committee-operated Senior Citizen Center.",
    is_featured: true,
    is_published: true,
    display_order: 1,
  },
  {
    id: 2,
    slug: "daily-nitya-puja-and-aarti",
    title_ne: "दैनिक नित्य पूजा तथा सन्ध्या आरती",
    title_en: "Daily Nitya Puja & Evening Aarti",
    category: "religious",
    summary_ne: "बिहान र बेलुका वैदिक विधिअनुसार नियमित पूजा-अर्चना तथा आरती।",
    summary_en: "Morning and evening Vedic rituals and congregational Aarti at the main sanctum.",
    body_ne: "विन्ध्यवासिनी माताको नियमित नित्य पूजा र सन्ध्या आरतीमा दैनिक सयौँ भक्तजन सहभागी हुन्छन्।",
    body_en: "Hundreds of devotees join the daily morning Nitya Puja and evening Sandhya Aarti.",
    is_featured: true,
    is_published: true,
    display_order: 2,
  },
  {
    id: 3,
    slug: "heritage-park-conservation",
    title_ne: "धार्मिक क्षेत्र हरियाली तथा उद्यान संरक्षण",
    title_en: "Religious Area Greenery & Park Conservation",
    category: "development",
    summary_ne: "मन्दिर परिसरको सरसफाइ, वृक्षारोपण र पैदल मार्ग मर्मत कार्य।",
    summary_en: "Sanitation, tree plantation, and stone footpath preservation across the hilltop temple area.",
    body_ne: "पोखरा महानगरपालिका र स्थानीय समुदायको सहकार्यमा हरियाली प्रवर्द्धन।",
    body_en: "Collaborative greenery and heritage conservation with Pokhara Metropolitan City and locals.",
    is_featured: true,
    is_published: true,
    display_order: 3,
  },
  {
    id: 4,
    slug: "vedic-sanskrit-gurukul-support",
    title_ne: "संस्कृत गुरुकुल विद्यार्थी छात्रवृत्ति",
    title_en: "Sanskrit Gurukul Student Scholarship",
    category: "other",
    summary_ne: "वैदिक शिक्षा अध्ययनरत विद्यार्थीहरूलाई वार्षिक पाठ्यसामग्री तथा छात्रवृत्ति सहयोग।",
    summary_en: "Annual study materials and scholarship grants for students pursuing Vedic education.",
    body_ne: "प्रत्येक वर्ष जेहेन्दार विद्यार्थीहरूलाई छात्रवृत्ति प्रदान गरिँदै आएको छ।",
    body_en: "Scholarships are awarded annually to deserving Gurukul students.",
    is_featured: false,
    is_published: true,
    display_order: 4,
  },
];

export const INITIAL_ALBUMS: AdminAlbum[] = [
  {
    id: 1,
    slug: "navadurga-mahotsav-2083",
    title_ne: "नवदुर्गा महोत्सव २०८३ झलकहरू",
    title_en: "Navadurga Mahotsav 2083 Highlights",
    description_ne: "दशैंको अवसरमा आयोजित विशेष पूजा तथा कलश यात्राका तस्बिरहरू।",
    description_en: "Photographs from the special Dashain Puja and Kalash Yatra.",
    date: "2026-10-18",
    date_bs: "2083-07-02",
    event_title: "Navadurga Mahotsav 2083",
    is_published: true,
    photos: [
      { id: 1, caption_ne: "मुख्य मन्दिर सजावट", caption_en: "Main temple floral decoration", color: "from-crimson to-amber-700" },
      { id: 2, caption_ne: "कलश यात्रा", caption_en: "Morning Kalash Yatra", color: "from-amber-700 to-amber-500" },
      { id: 3, caption_ne: "सन्ध्या महाआरती", caption_en: "Evening Maha Aarti", color: "from-stone-800 to-crimson" },
      { id: 4, caption_ne: "भक्तजनको उपस्थिति", caption_en: "Devotees in the courtyard", color: "from-crimson-dark to-amber-800" },
    ],
  },
  {
    id: 2,
    slug: "temple-architecture-heritage",
    title_ne: "मन्दिर वास्तुकला र परिसर दृश्य",
    title_en: "Temple Architecture & Premises",
    description_ne: "पोखराको ऐतिहासिक विन्ध्यवासिनी मन्दिर तथा अन्नपूर्ण हिमशृङ्खलाको दृश्य।",
    description_en: "Historic Bindhyabasini shrine and panoramic views of the Annapurna range.",
    date: "2026-09-05",
    date_bs: "2083-05-20",
    is_published: true,
    photos: [
      { id: 5, caption_ne: "शिखर शैलीको मुख्य मन्दिर", caption_en: "Shikhara-style main sanctum", color: "from-amber-800 to-stone-700" },
      { id: 6, caption_ne: "बिहानको हिमाली दृश्य", caption_en: "Morning Himalayan backdrop", color: "from-sky-900 to-amber-700" },
      { id: 7, caption_ne: "प्रवेशद्वार र घण्टा", caption_en: "Entrance gate and temple bells", color: "from-crimson to-stone-800" },
    ],
  },
  {
    id: 3,
    slug: "health-camp-mangsir-2083",
    title_ne: "निःशुल्क स्वास्थ्य शिविर २०८३",
    title_en: "Free Health Camp 2083",
    description_ne: "ज्येष्ठ नागरिक स्वास्थ्य परीक्षण कार्यक्रमका तस्बिरहरू।",
    description_en: "Community health checkup camp for senior citizens.",
    date: "2026-12-02",
    date_bs: "2083-08-17",
    is_published: true,
    photos: [
      { id: 8, caption_ne: "स्वास्थ्य परीक्षण", caption_en: "Medical checkup desk", color: "from-emerald-800 to-teal-700" },
      { id: 9, caption_ne: "औषधि वितरण", caption_en: "Free medicine distribution", color: "from-teal-800 to-stone-700" },
    ],
  },
];

export const INITIAL_COMMITTEE: AdminCommitteeMember[] = [
  {
    id: 1,
    name_ne: "श्री गणेश बहादुर श्रेष्ठ",
    name_en: "Ganesh Bahadur Shrestha",
    position_ne: "अध्यक्ष",
    position_en: "Chairperson",
    tenure_start_bs: "2080-04-01",
    tenure_end_bs: "",
    bio_ne: "विगत दुई दशकदेखि विन्ध्यवासिनी धार्मिक क्षेत्रको संरक्षण र सामाजिक सेवामा सक्रिय।",
    bio_en: "Active in heritage conservation and community service at Bindhyabasini for over two decades.",
    display_order: 1,
    is_current: true,
    is_published: true,
  },
  {
    id: 2,
    name_ne: "श्री शान्ति देवी पौडेल",
    name_en: "Shanti Devi Paudel",
    position_ne: "उपाध्यक्ष",
    position_en: "Vice Chairperson",
    tenure_start_bs: "2080-04-01",
    tenure_end_bs: "",
    bio_ne: "महिला तथा ज्येष्ठ नागरिक सामाजिक कार्यक्रमहरूको संयोजनकर्ता।",
    bio_en: "Coordinator of women's and senior citizen welfare initiatives.",
    display_order: 2,
    is_current: true,
    is_published: true,
  },
  {
    id: 3,
    name_ne: "श्री तीर्थ राज अधिकारी",
    name_en: "Tirtha Raj Adhikari",
    position_ne: "सचिव",
    position_en: "Secretary",
    tenure_start_bs: "2080-04-01",
    tenure_end_bs: "",
    bio_ne: "समितिको प्रशासनिक, अभिलेख व्यवस्थापन र सार्वजनिक सञ्चार संयोजन।",
    bio_en: "Oversees administration, record-keeping, and public communication for the committee.",
    display_order: 3,
    is_current: true,
    is_published: true,
  },
  {
    id: 4,
    name_ne: "श्री हरि प्रसाद पराजुली",
    name_en: "Hari Prasad Parajuli",
    position_ne: "कोषाध्यक्ष",
    position_en: "Treasurer",
    tenure_start_bs: "2080-04-01",
    tenure_end_bs: "",
    bio_ne: "वित्तीय पारदर्शिता, लेखापरीक्षण र दान-सहयोग कोषको व्यवस्थापन।",
    bio_en: "Manages financial transparency, audits, and donation fund accounting.",
    display_order: 4,
    is_current: true,
    is_published: true,
  },
  {
    id: 5,
    name_ne: "श्री लोकनाथ सुवेदी",
    name_en: "Loknath Subedi",
    position_ne: "निवर्तमान अध्यक्ष",
    position_en: "Immediate Past Chairperson",
    tenure_start_bs: "2076-04-01",
    tenure_end_bs: "2080-03-31",
    bio_ne: "मन्दिर परिसर पुनर्निर्माण र ज्येष्ठ नागरिक भवन निर्माणका अगुवा।",
    bio_en: "Led temple courtyard restoration and construction of the senior citizen center.",
    display_order: 5,
    is_current: false,
    is_published: true,
  },
];

export const INITIAL_DEITIES: AdminDeity[] = [
  {
    id: 1,
    name_ne: "श्री विन्ध्यवासिनी भगवती",
    name_en: "Shree Bindhyabasini Bhagawati",
    description_ne: "मुख्य गर्भगृहमा विराजमान शक्ति स्वरूपा शालिग्राम शिला रूपी भगवती माता।",
    description_en: "The presiding Shakti deity enshrined as a sacred Shaligram in the main sanctum.",
    order: 1,
    is_published: true,
  },
  {
    id: 2,
    name_ne: "श्री राधाकृष्ण मन्दिर",
    name_en: "Shree Radha Krishna Temple",
    description_ne: "मुख्य मन्दिरको पूर्वतर्फ अवस्थित भव्य राधाकृष्ण देवालय।",
    description_en: "Graceful Radha Krishna shrine located to the east of the main sanctum.",
    order: 2,
    is_published: true,
  },
  {
    id: 3,
    name_ne: "श्री शिव महादेव",
    name_en: "Shree Shiva Mahadev",
    description_ne: "प्रदोष र महाशिवरात्रिमा विशेष पूजा हुने पञ्चमुखी शिवलिङ्ग मन्दिर।",
    description_en: "Shiva shrine celebrated during Pradosh and Maha Shivaratri.",
    order: 3,
    is_published: true,
  },
  {
    id: 4,
    name_ne: "श्री हनुमान तथा गणेश",
    name_en: "Shree Hanuman & Ganesh",
    description_ne: "मन्दिर प्रवेश मार्गमा अवस्थित मंगलकारी गणेश र संकटमोचन हनुमान मन्दिर।",
    description_en: "Auspicious Ganesh and Hanuman shrines along the temple approach.",
    order: 4,
    is_published: true,
  },
];

export const INITIAL_TRANSPARENCY_DOCS: AdminTransparencyDoc[] = [
  {
    id: 1,
    doc_type: "annual",
    fiscal_year: "2081/82",
    title_ne: "वार्षिक प्रगति प्रतिवेदन आ.व. २०८१/८२",
    title_en: "Annual Progress Report FY 2081/82",
    description_ne: "समितिको धार्मिक, सामाजिक तथा भौतिक पूर्वाधार कार्यहरूको विस्तृत वार्षिक विवरण।",
    description_en: "Comprehensive annual review of religious, social, and infrastructure works.",
    filename: "annual-report-2081-82.pdf",
    size_kb: 2450,
    published_date_bs: "2082-06-15",
    is_published: true,
  },
  {
    id: 2,
    doc_type: "financial",
    fiscal_year: "2081/82",
    title_ne: "लेखापरीक्षण तथा आय-व्यय विवरण आ.व. २०८१/८२",
    title_en: "Audited Financial Statement FY 2081/82",
    description_ne: "दर्तावाल लेखापरीक्षकद्वारा प्रमाणित वार्षिक आय-व्यय तथा वासलात।",
    description_en: "Certified annual income, expenditure, and balance sheet by registered auditor.",
    filename: "audit-report-2081-82.pdf",
    size_kb: 1840,
    published_date_bs: "2082-06-20",
    is_published: true,
  },
  {
    id: 3,
    doc_type: "financial",
    fiscal_year: "2080/81",
    title_ne: "लेखापरीक्षण प्रतिवेदन आ.व. २०८०/८१",
    title_en: "Audited Financial Statement FY 2080/81",
    description_ne: "आर्थिक वर्ष २०८०/८१ को अन्तिम लेखापरीक्षण प्रतिवेदन।",
    description_en: "Final audited financial report for fiscal year 2080/81.",
    filename: "audit-report-2080-81.pdf",
    size_kb: 1620,
    published_date_bs: "2081-06-12",
    is_published: true,
  },
];

export const INITIAL_DONATIONS: AdminDonationSummary[] = [
  {
    id: 1,
    fiscal_year: "2081/82",
    title_ne: "दान तथा भेटघाट कोष सारांश २०८१/८२",
    title_en: "Donation & Offering Summary FY 2081/82",
    description_ne: "मन्दिर भेटी, आजीवन सदस्यता र अक्षयकोषमार्फत प्राप्त कुल सहयोग विवरण।",
    description_en: "Summary of temple offerings, lifetime memberships, and endowment contributions.",
    total_amount: "4850000",
    filename: "donations-2081-82.pdf",
    is_published: true,
  },
  {
    id: 2,
    fiscal_year: "2080/81",
    title_ne: "दान तथा भेटघाट कोष सारांश २०८०/८१",
    title_en: "Donation & Offering Summary FY 2080/81",
    description_ne: "आर्थिक वर्ष २०८०/८१ मा प्राप्त दान सहयोगको एकीकृत सारांश।",
    description_en: "Consolidated donation summary received during FY 2080/81.",
    total_amount: "4125000",
    filename: "donations-2080-81.pdf",
    is_published: true,
  },
];

export const INITIAL_MESSAGES: AdminContactMessage[] = [
  {
    id: 1,
    name: "प्रकाश गुरुङ",
    email: "prakash.gurung@example.com",
    phone: "+977 9846012345",
    subject: "समूहगत दर्शन तथा पूजा बुकिङ",
    message: "नमस्ते, आगामी शनिबार हाम्रो परिवारका १५ जना सदस्यहरू बिहानको विशेष पूजाका लागि आउँदैछौं। के अग्रिम नाम टिपाउन आवश्यक छ?",
    created_at: "2026-12-21 09:42",
    is_read: false,
    staff_note: "",
  },
  {
    id: 2,
    name: "Dr. Meera Sharma",
    email: "meera.sharma@pokhara.edu.np",
    phone: "+977 9856023456",
    subject: "Heritage Research Archive Access",
    message: "Hello Committee Secretary, I am writing a paper on Pokhara's religious architecture and would love to consult historical photographs of Bindhyabasini Temple from 2043 BS.",
    created_at: "2026-12-20 15:18",
    is_read: false,
    staff_note: "Forward to Secretary Tirtha Raj Adhikari.",
  },
  {
    id: 3,
    name: "रमेश थापा",
    email: "",
    phone: "9846198765",
    subject: "ज्येष्ठ नागरिक केन्द्रमा सहयोग",
    message: "म मेरो बुबाको स्मृतिमा ज्येष्ठ नागरिक मिलन केन्द्रमा एक दिनको खाजा सेवा गर्न चाहन्छु। कृपया सम्पर्क गरिदिनुहोला।",
    created_at: "2026-12-19 11:05",
    is_read: true,
    staff_note: "Called back on Dec 19; scheduled for Poush 12.",
  },
  {
    id: 4,
    name: "Anil Karki",
    email: "anil.karki@gmail.com",
    phone: "9806543210",
    subject: "Volunteer Registration",
    message: "I would like to join the youth volunteer roster for upcoming temple festivals and cleanliness drives.",
    created_at: "2026-12-16 17:30",
    is_read: true,
    staff_note: "Added to volunteer spreadsheet.",
  },
];

export const INITIAL_OBJECTIVES: AdminObjective[] = [
  {
    id: 1,
    text_ne: "श्री विन्ध्यवासिनी मन्दिर तथा धार्मिक क्षेत्रको ऐतिहासिक, सांस्कृतिक र पुरातात्विक संरक्षण गर्ने।",
    text_en: "Preserve the historical, cultural, and archaeological heritage of Shree Bindhyabasini Temple.",
    order: 1,
  },
  {
    id: 2,
    text_ne: "भक्तजन तथा तीर्थयात्रीहरूका लागि सुरक्षित, स्वच्छ र व्यवस्थित दर्शनको वातावरण निर्माण गर्ने।",
    text_en: "Maintain a safe, clean, and well-organized darshan experience for devotees and pilgrims.",
    order: 2,
  },
  {
    id: 3,
    text_ne: "ज्येष्ठ नागरिक सेवा, स्वास्थ्य शिविर र संस्कृत शिक्षा प्रवर्द्धन जस्ता सामाजिक कार्य सञ्चालन गर्ने।",
    text_en: "Operate social welfare initiatives including senior citizen care, health camps, and Sanskrit education.",
    order: 3,
  },
];

export const INITIAL_MILESTONES: AdminMilestone[] = [
  {
    id: 1,
    year_bs: 2043,
    title_ne: "समितिको औपचारिक स्थापना",
    title_en: "Formal Establishment of the Committee",
    description_ne: "स्थानीय समाजसेवीहरूको पहलमा विन्ध्यवासिनी धार्मिक क्षेत्र विकास समितिको विधिवत गठन।",
    description_en: "Official founding of Bindhyabasini Religious Area Development Committee by local community leaders.",
  },
  {
    id: 2,
    year_bs: 2064,
    title_ne: "प्रवेश मार्ग तथा सिँढी विस्तार",
    title_en: "Stairway & Courtyard Expansion",
    description_ne: "भक्तजनको सहज आवागमनका लागि फराकिलो ढुङ्गाको सिँढी र विश्रामस्थल निर्माण।",
    description_en: "Construction of widened stone stairways and resting pavilions for pilgrims.",
  },
  {
    id: 3,
    year_bs: 2075,
    title_ne: "ज्येष्ठ नागरिक मिलन केन्द्र शुभारम्भ",
    title_en: "Launch of Senior Citizen Center",
    description_ne: "दैनिक सत्सङ्ग र स्वास्थ्य सेवा सहित ज्येष्ठ नागरिक भवन सञ्चालन।",
    description_en: "Inauguration of the dedicated Senior Citizen Day Care Center.",
  },
];
