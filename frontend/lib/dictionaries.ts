import type { Locale } from "./i18n";

export interface Dictionary {
  siteNameFallback: string;
  addressFallback: string;
  skipToContent: string;
  languageSwitchLabel: string;
  menuOpen: string;
  menuClose: string;
  sampleBanner: string;
  nav: {
    home: string;
    about: string;
    committee: string;
    activities: string;
    events: string;
    notices: string;
    gallery: string;
    transparency: string;
    temple: string;
    contact: string;
  };
  home: {
    readMoreAbout: string;
    latestNotices: string;
    allNotices: string;
    upcomingEvents: string;
    allEvents: string;
    featuredActivities: string;
    allActivities: string;
    navadurgaHighlight: string;
    pinned: string;
    viewDetails: string;
    quickLinks: string;
    noNotices: string;
    noEvents: string;
    noActivities: string;
    galleryPreview: string;
    allGallery: string;
    noGallery: string;
    contactStripTitle: string;
    contactStripCta: string;
    establishedBadge: string;
  };
  about: {
    title: string;
    subtitle: string;
    formedLabel: string;
    historyHeading: string;
    objectivesHeading: string;
    milestonesHeading: string;
    emptyHistory: string;
    emptyObjectives: string;
  };
  committee: {
    title: string;
    subtitle: string;
    currentTab: string;
    allTab: string;
    pastTab: string;
    tenureLabel: string;
    present: string;
    empty: string;
  };
  activities: {
    title: string;
    subtitle: string;
    allCategories: string;
    categories: Record<string, string>;
    backToList: string;
    empty: string;
  };
  events: {
    title: string;
    subtitle: string;
    upcoming: string;
    past: string;
    navadurga: string;
    all: string;
    navadurgaBadge: string;
    venueLabel: string;
    dateLabel: string;
    backToList: string;
    empty: string;
  };
  notices: {
    title: string;
    subtitle: string;
    all: string;
    notice: string;
    news: string;
    pinned: string;
    searchPlaceholder: string;
    searchButton: string;
    attachments: string;
    downloadPdf: string;
    backToList: string;
    empty: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    photosCount: string;
    backToList: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    empty: string;
    emptyPhotos: string;
  };
  transparency: {
    title: string;
    subtitle: string;
    reportsHeading: string;
    donationsHeading: string;
    allTypes: string;
    annual: string;
    financial: string;
    fiscalYear: string;
    allYears: string;
    totalDonations: string;
    downloadPdf: string;
    emptyReports: string;
    emptyDonations: string;
  };
  temple: {
    title: string;
    subtitle: string;
    historyHeading: string;
    deitiesHeading: string;
    visitingHeading: string;
    darshanHours: string;
    etiquetteHeading: string;
    emptyDeities: string;
  };
  contact: {
    title: string;
    subtitle: string;
    detailsHeading: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    officeHoursLabel: string;
    toBeAdded: string;
    mapHeading: string;
    mapPlaceholder: string;
    formHeading: string;
    nameLabel: string;
    emailInputLabel: string;
    phoneInputLabel: string;
    subjectLabel: string;
    messageLabel: string;
    contactMethodHint: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    rateLimitError: string;
    networkError: string;
    genericError: string;
    validationName: string;
    validationContact: string;
    validationMessage: string;
  };
  common: {
    previous: string;
    next: string;
    pageOf: string;
    offlineTitle: string;
    offlineBody: string;
    notFoundTitle: string;
    notFoundBody: string;
    goHome: string;
    errorTitle: string;
    errorBody: string;
    tryAgain: string;
    loading: string;
    bsSuffix: string;
  };
  footer: {
    organisationLinks: string;
    publicInfo: string;
    contactTitle: string;
    rightsNote: string;
  };
  photoCredit: string;
}

const ne: Dictionary = {
  siteNameFallback: "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति",
  addressFallback: "मिरुवा, पोखरा-२",
  skipToContent: "मुख्य सामग्रीमा जानुहोस्",
  languageSwitchLabel: "English",
  menuOpen: "मेनु खोल्नुहोस्",
  menuClose: "मेनु बन्द गर्नुहोस्",
  sampleBanner:
    "सूचना: यस वेबसाइटमा हाल परीक्षणका लागि नमूना (SAMPLE) सामग्री राखिएको छ। वास्तविक विवरण अद्यावधिक गरिँदैछ।",
  nav: {
    home: "गृहपृष्ठ",
    about: "समितिको बारेमा",
    committee: "कार्यसमिति",
    activities: "गतिविधि तथा सेवा",
    events: "कार्यक्रम",
    notices: "सूचना तथा समाचार",
    gallery: "फोटो ग्यालरी",
    transparency: "पारदर्शिता",
    temple: "मन्दिर परिचय",
    contact: "सम्पर्क",
  },
  home: {
    readMoreAbout: "समितिको बारेमा थप पढ्नुहोस्",
    latestNotices: "पछिल्ला सूचना तथा समाचार",
    allNotices: "सबै सूचना हेर्नुहोस्",
    upcomingEvents: "आगामी कार्यक्रमहरू",
    allEvents: "सबै कार्यक्रम हेर्नुहोस्",
    featuredActivities: "प्रमुख गतिविधि तथा सामाजिक सेवाहरू",
    allActivities: "सबै गतिविधि हेर्नुहोस्",
    navadurgaHighlight: "नवदुर्गा महोत्सव (दशैँ)",
    pinned: "महत्वपूर्ण",
    viewDetails: "विवरण हेर्नुहोस्",
    quickLinks: "द्रुत पहुँच",
    noNotices: "हाल कुनै सूचना प्रकाशित छैन।",
    noEvents: "हाल कुनै आगामी कार्यक्रम सूचीकृत छैन।",
    noActivities: "हाल कुनै गतिविधि सूचीकृत छैन।",
    galleryPreview: "फोटो ग्यालरी झलक",
    allGallery: "सबै एल्बम हेर्नुहोस्",
    noGallery: "हाल कुनै फोटो एल्बम उपलब्ध छैन।",
    contactStripTitle: "सम्पर्क तथा कार्यालय स्थान",
    contactStripCta: "सन्देश पठाउनुहोस् / सम्पर्क पृष्ठ",
    establishedBadge: "स्थापना वि.सं. २०४३",
  },
  about: {
    title: "समितिको बारेमा",
    subtitle: "स्थापना वि.सं. २०४३ — मिरुवा, पोखरा-२",
    formedLabel: "स्थापना वर्ष",
    historyHeading: "समितिको इतिहास",
    objectivesHeading: "उद्देश्यहरू",
    milestonesHeading: "प्रमुख कोसेढुङ्गाहरू",
    emptyHistory: "समितिको विस्तृत इतिहास छिट्टै अद्यावधिक गरिनेछ।",
    emptyObjectives: "उद्देश्यहरू छिट्टै थपिनेछन्।",
  },
  committee: {
    title: "कार्यसमिति",
    subtitle: "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समितिका पदाधिकारी तथा सदस्यहरू",
    currentTab: "वर्तमान कार्यसमिति",
    allTab: "सबै सदस्य",
    pastTab: "पूर्व सदस्यहरू",
    tenureLabel: "कार्यकाल",
    present: "हालसम्म",
    empty: "कार्यसमितिका सदस्यहरूको विवरण हाल उपलब्ध छैन।",
  },
  activities: {
    title: "गतिविधि तथा सामाजिक सेवा",
    subtitle: "समितिद्वारा सञ्चालित सामाजिक, धार्मिक तथा क्षेत्र विकासका कार्यहरू",
    allCategories: "सबै",
    categories: {
      social: "सामाजिक सेवा",
      religious: "धार्मिक तथा सांस्कृतिक",
      development: "क्षेत्र विकास",
      other: "अन्य",
    },
    backToList: "सबै गतिविधिमा फर्कनुहोस्",
    empty: "यस वर्गमा कुनै गतिविधि उपलब्ध छैन।",
  },
  events: {
    title: "कार्यक्रमहरू",
    subtitle: "नवदुर्गा महोत्सव (दशैँ) लगायत समितिका धार्मिक तथा सामाजिक कार्यक्रमहरू",
    upcoming: "आगामी",
    past: "सम्पन्न",
    navadurga: "नवदुर्गा महोत्सव",
    all: "सबै",
    navadurgaBadge: "नवदुर्गा महोत्सव",
    venueLabel: "स्थान",
    dateLabel: "मिति",
    backToList: "सबै कार्यक्रममा फर्कनुहोस्",
    empty: "कुनै कार्यक्रम फेला परेन।",
  },
  notices: {
    title: "सूचना तथा समाचार",
    subtitle: "समितिका आधिकारिक सूचना, विज्ञप्ति र समाचारहरू",
    all: "सबै",
    notice: "सूचना",
    news: "समाचार",
    pinned: "महत्वपूर्ण",
    searchPlaceholder: "सूचना खोज्नुहोस्...",
    searchButton: "खोज्नुहोस्",
    attachments: "संलग्न कागजात (PDF)",
    downloadPdf: "PDF डाउनलोड / हेर्नुहोस्",
    backToList: "सबै सूचनामा फर्कनुहोस्",
    empty: "कुनै सूचना वा समाचार फेला परेन।",
  },
  gallery: {
    title: "फोटो ग्यालरी",
    subtitle: "समितिका कार्यक्रम तथा गतिविधिहरूका तस्बिर एल्बम",
    photosCount: "तस्बिरहरू",
    backToList: "सबै एल्बममा फर्कनुहोस्",
    closeLightbox: "बन्द गर्नुहोस्",
    previousPhoto: "अघिल्लो तस्बिर",
    nextPhoto: "अर्को तस्बिर",
    empty: "हाल कुनै फोटो एल्बम उपलब्ध छैन।",
    emptyPhotos: "यस एल्बममा हाल कुनै तस्बिर छैन।",
  },
  transparency: {
    title: "पारदर्शिता तथा प्रतिवेदन",
    subtitle: "वार्षिक प्रतिवेदन, आर्थिक प्रतिवेदन तथा दान सारांशहरू",
    reportsHeading: "वार्षिक तथा आर्थिक प्रतिवेदन",
    donationsHeading: "दान तथा चन्दा सारांश",
    allTypes: "सबै प्रतिवेदन",
    annual: "वार्षिक प्रतिवेदन",
    financial: "आर्थिक प्रतिवेदन",
    fiscalYear: "आर्थिक वर्ष",
    allYears: "सबै वर्ष",
    totalDonations: "जम्मा दान रकम",
    downloadPdf: "PDF प्रतिवेदन हेर्नुहोस्",
    emptyReports: "कुनै प्रतिवेदन उपलब्ध छैन।",
    emptyDonations: "हाल कुनै दान सारांश प्रकाशित छैन।",
  },
  temple: {
    title: "विन्ध्यवासिनी मन्दिर",
    subtitle: "संक्षिप्त इतिहास, प्रमुख देवी–देवता र दर्शन जानकारी",
    historyHeading: "संक्षिप्त इतिहास",
    deitiesHeading: "प्रमुख देवी–देवताहरू",
    visitingHeading: "दर्शन तथा भ्रमण जानकारी",
    darshanHours: "दर्शन समय",
    etiquetteHeading: "भक्तजनहरूका लागि मार्गदर्शन",
    emptyDeities: "देवी–देवताको विवरण छिट्टै थपिनेछ।",
  },
  contact: {
    title: "सम्पर्क",
    subtitle: "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति, मिरुवा, पोखरा-२",
    detailsHeading: "कार्यालय सम्पर्क विवरण",
    addressLabel: "ठेगाना",
    phoneLabel: "फोन",
    emailLabel: "इमेल",
    officeHoursLabel: "कार्यालय समय",
    toBeAdded: "[थपिनेछ]",
    mapHeading: "नक्सामा स्थान",
    mapPlaceholder: "नक्साको लिङ्क व्यवस्थापन पृष्ठबाट थपिएपछि यहाँ देखिनेछ।",
    formHeading: "सन्देश पठाउनुहोस्",
    nameLabel: "तपाईंको नाम *",
    emailInputLabel: "इमेल ठेगाना",
    phoneInputLabel: "फोन नम्बर",
    subjectLabel: "विषय",
    messageLabel: "सन्देश *",
    contactMethodHint: "कृपया इमेल वा फोन नम्बर मध्ये कम्तीमा एक अवश्य लेख्नुहोस्।",
    submitButton: "सन्देश पठाउनुहोस्",
    submitting: "पठाइँदैछ...",
    successTitle: "तपाईंको सन्देश प्राप्त भयो",
    successBody: "सम्पर्क गर्नुभएकोमा धन्यवाद। समितिको कार्यालयले आवश्यक परेमा सम्पर्क गर्नेछ।",
    rateLimitError: "छोटो समयमा धेरै सन्देश पठाइएको छ। कृपया केही समयपछि पुनः प्रयास गर्नुहोस्।",
    networkError: "सर्भरसँग जडान हुन सकेन। कृपया इन्टरनेट जाँच गरी पुनः प्रयास गर्नुहोस्।",
    genericError: "सन्देश पठाउन सकिएन। कृपया विवरण जाँच गर्नुहोस्।",
    validationName: "कृपया कम्तीमा २ अक्षरको नाम लेख्नुहोस्।",
    validationContact: "कृपया इमेल वा फोन नम्बर मध्ये कम्तीमा एक लेख्नुहोस्।",
    validationMessage: "कृपया कम्तीमा १० अक्षरको सन्देश लेख्नुहोस्।",
  },
  common: {
    previous: "अघिल्लो",
    next: "अर्को",
    pageOf: "पृष्ठ",
    offlineTitle: "सामग्री लोड हुन सकेन",
    offlineBody: "अहिले सर्भरसँग सम्पर्क हुन सकेन। कृपया केही बेरपछि पृष्ठ रिफ्रेस गर्नुहोस्।",
    notFoundTitle: "पृष्ठ फेला परेन",
    notFoundBody: "तपाईंले खोज्नुभएको पृष्ठ उपलब्ध छैन वा हटाइएको हुन सक्छ।",
    goHome: "गृहपृष्ठमा जानुहोस्",
    errorTitle: "केही समस्या आयो",
    errorBody: "यो पृष्ठ देखाउन प्राविधिक समस्या आएको छ।",
    tryAgain: "पुनः प्रयास गर्नुहोस्",
    loading: "सामग्री लोड हुँदैछ...",
    bsSuffix: "वि.सं.",
  },
  footer: {
    organisationLinks: "समिति",
    publicInfo: "सार्वजनिक जानकारी",
    contactTitle: "सम्पर्क",
    rightsNote: "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति, मिरुवा, पोखरा-२",
  },
  photoCredit: "तस्बिर",
};

const en: Dictionary = {
  siteNameFallback: "Bindhyabasini Religious Area Development Committee",
  addressFallback: "Miruwa, Pokhara-2",
  skipToContent: "Skip to main content",
  languageSwitchLabel: "नेपाली",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  sampleBanner:
    "Notice: This website currently contains SAMPLE placeholder content for preview. Official details are being updated.",
  nav: {
    home: "Home",
    about: "About",
    committee: "Committee",
    activities: "Activities",
    events: "Events",
    notices: "Notices & News",
    gallery: "Gallery",
    transparency: "Transparency",
    temple: "Temple",
    contact: "Contact",
  },
  home: {
    readMoreAbout: "Read more about the committee",
    latestNotices: "Latest Notices & News",
    allNotices: "View all notices",
    upcomingEvents: "Upcoming Events",
    allEvents: "View all events",
    featuredActivities: "Activities & Social Services",
    allActivities: "View all activities",
    navadurgaHighlight: "Navadurga Mahotsav (Dashain)",
    pinned: "Pinned",
    viewDetails: "View details",
    quickLinks: "Quick Links",
    noNotices: "No notices have been published yet.",
    noEvents: "No upcoming events are currently listed.",
    noActivities: "No activities are currently listed.",
    galleryPreview: "Photo Gallery Preview",
    allGallery: "View all albums",
    noGallery: "No photo albums are available yet.",
    contactStripTitle: "Contact & Office Location",
    contactStripCta: "Send a Message / Contact Page",
    establishedBadge: "Established 2043 BS",
  },
  about: {
    title: "About the Samiti",
    subtitle: "Established 2043 BS — Miruwa, Pokhara-2",
    formedLabel: "Established",
    historyHeading: "History of the Committee",
    objectivesHeading: "Objectives",
    milestonesHeading: "Key Milestones",
    emptyHistory: "Detailed history will be updated soon.",
    emptyObjectives: "Objectives will be added soon.",
  },
  committee: {
    title: "Executive Committee",
    subtitle: "Office bearers and members of Bindhyabasini Religious Area Development Committee",
    currentTab: "Current Committee",
    allTab: "All Members",
    pastTab: "Past Members",
    tenureLabel: "Tenure",
    present: "Present",
    empty: "No committee members are listed at this time.",
  },
  activities: {
    title: "Activities & Social Services",
    subtitle: "Social welfare, religious, cultural, and area development work carried out by the committee",
    allCategories: "All",
    categories: {
      social: "Social Service",
      religious: "Religious & Cultural",
      development: "Area Development",
      other: "Other",
    },
    backToList: "Back to all activities",
    empty: "No activities found in this category.",
  },
  events: {
    title: "Events",
    subtitle: "Religious and community programmes, including the Navadurga Mahotsav during Dashain",
    upcoming: "Upcoming",
    past: "Past",
    navadurga: "Navadurga Mahotsav",
    all: "All",
    navadurgaBadge: "Navadurga Mahotsav",
    venueLabel: "Venue",
    dateLabel: "Date",
    backToList: "Back to all events",
    empty: "No events found.",
  },
  notices: {
    title: "Notices & News",
    subtitle: "Official notices, announcements, and updates from the committee",
    all: "All",
    notice: "Notices",
    news: "News",
    pinned: "Pinned",
    searchPlaceholder: "Search notices...",
    searchButton: "Search",
    attachments: "Attachments (PDF)",
    downloadPdf: "Open / Download PDF",
    backToList: "Back to all notices",
    empty: "No notices or news found.",
  },
  gallery: {
    title: "Photo Gallery",
    subtitle: "Photo albums from committee programmes and activities",
    photosCount: "photos",
    backToList: "Back to all albums",
    closeLightbox: "Close",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    empty: "No photo albums are available yet.",
    emptyPhotos: "This album has no photos yet.",
  },
  transparency: {
    title: "Transparency & Reports",
    subtitle: "Annual reports, financial statements, and donation summaries",
    reportsHeading: "Annual & Financial Reports",
    donationsHeading: "Donation Summaries",
    allTypes: "All Reports",
    annual: "Annual Reports",
    financial: "Financial Reports",
    fiscalYear: "Fiscal Year",
    allYears: "All Years",
    totalDonations: "Total Donations",
    downloadPdf: "View PDF Report",
    emptyReports: "No reports are available yet.",
    emptyDonations: "No donation summaries are published yet.",
  },
  temple: {
    title: "Bindhyabasini Temple",
    subtitle: "Brief history, deities, and visiting information",
    historyHeading: "Brief History",
    deitiesHeading: "Deities",
    visitingHeading: "Visiting Information",
    darshanHours: "Darshan Hours",
    etiquetteHeading: "Visitor Guidance & Etiquette",
    emptyDeities: "Deity information will be added soon.",
  },
  contact: {
    title: "Contact Us",
    subtitle: "Bindhyabasini Religious Area Development Committee, Miruwa, Pokhara-2",
    detailsHeading: "Office Contact Details",
    addressLabel: "Address",
    phoneLabel: "Phone",
    emailLabel: "Email",
    officeHoursLabel: "Office Hours",
    toBeAdded: "[To be added]",
    mapHeading: "Location Map",
    mapPlaceholder: "The location map will appear here once the map embed URL is added in the admin.",
    formHeading: "Send a Message",
    nameLabel: "Your Name *",
    emailInputLabel: "Email Address",
    phoneInputLabel: "Phone Number",
    subjectLabel: "Subject",
    messageLabel: "Message *",
    contactMethodHint: "Please provide at least an email address or a phone number so we can reply.",
    submitButton: "Send Message",
    submitting: "Sending...",
    successTitle: "Message Received",
    successBody: "Thank you for contacting us. The committee office will review your message.",
    rateLimitError: "Too many messages were sent recently. Please try again later.",
    networkError: "Could not reach the server. Please check your connection and try again.",
    genericError: "Could not send your message. Please check the form fields.",
    validationName: "Please enter your name (at least 2 characters).",
    validationContact: "Please enter either an email address or a phone number.",
    validationMessage: "Please write a message of at least 10 characters.",
  },
  common: {
    previous: "Previous",
    next: "Next",
    pageOf: "Page",
    offlineTitle: "Content Unavailable",
    offlineBody: "We could not load this content from the server right now. Please try refreshing shortly.",
    notFoundTitle: "Page Not Found",
    notFoundBody: "The page you are looking for does not exist or may have been moved.",
    goHome: "Go to Home",
    errorTitle: "Something Went Wrong",
    errorBody: "A technical error occurred while displaying this page.",
    tryAgain: "Try Again",
    loading: "Loading content...",
    bsSuffix: "BS",
  },
  footer: {
    organisationLinks: "Committee",
    publicInfo: "Public Information",
    contactTitle: "Contact",
    rightsNote: "Bindhyabasini Religious Area Development Committee, Miruwa, Pokhara-2",
  },
  photoCredit: "Photo",
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "en" ? en : ne;
}
