import type { Language, ServiceCategoryKey } from '../types';

export interface PatientRightItem {
  number: string;
  title: string;
  summary: string;
}

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationDictionary {
  meta: {
    siteTitle: string;
    languageName: string;
    shortLabel: string;
    skipToContent: string;
  };
  placeholders: {
    clinicName: string;
    clinicAddress: string;
    cityState: string;
    contactNumber: string;
    emailAddress: string;
    workingHours: string;
    workingDays: string;
    appointmentNote: string;
    registrationId: string;
    doctorName: string;
    qualification: string;
    specialisation: string;
    regNumber: string;
    consultationHours: string;
    languagesSpoken: string;
    serviceName: string;
    serviceDescription: string;
    serviceNotes: string;
    amount: string;
    consultationFee: string;
    lastUpdatedDate: string;
    grievanceOfficer: string;
    grievanceMethod: string;
    grievanceResponse: string;
    clinicOverview: string;
    aboutBody: string;
    facilityOverview: string;
    generalInfo: string;
  };
  nav: {
    home: string;
    about: string;
    doctors: string;
    services: string;
    pricing: string;
    patientRights: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
    brandSubline: string;
  };
  home: {
    eyebrow: string;
    heading: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    panelEyebrow: string;
    panelTitle: string;
    panelRowClinic: string;
    panelRowLead: string;
    panelRowRegistration: string;
    panelRowFee: string;
    panelRowLanguage: string;
    panelLanguageValue: string;
    panelFooter: string;
    stripTimings: string;
    stripLocation: string;
    stripContact: string;
    stripAppointments: string;
    introEyebrow: string;
    introHeading: string;
    introBody: string;
    introLink: string;
    directoryEyebrow: string;
    directoryHeading: string;
    cardAboutTitle: string;
    cardAboutDesc: string;
    cardDoctorsTitle: string;
    cardDoctorsDesc: string;
    cardServicesTitle: string;
    cardServicesDesc: string;
    cardPricingTitle: string;
    cardPricingDesc: string;
    closingEyebrow: string;
    closingHeading: string;
    closingBody: string;
    closingPrimary: string;
    closingSecondary: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    overviewTitle: string;
    facilitiesTitle: string;
    hoursTitle: string;
    generalTitle: string;
    daysLabel: string;
    hoursLabel: string;
    appointmentsLabel: string;
    registrationLabel: string;
    addressLabel: string;
    contactLabel: string;
    templateNoteTitle: string;
    templateNoteBody: string;
    facilitySlots: string[];
    faqTitle: string;
    faqs: AccordionItem[];
  };
  doctors: {
    eyebrow: string;
    heading: string;
    lead: string;
    singleNotice: string;
    labelQualification: string;
    labelSpecialisation: string;
    labelRegNumber: string;
    labelHours: string;
    labelLanguages: string;
    directoryFooterNote: string;
    contactCta: string;
    countLabel: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    lead: string;
    allCategories: string;
    categories: Record<ServiceCategoryKey, string>;
    labelFee: string;
    labelNotes: string;
    optionalFeeHint: string;
    pricingLink: string;
    emptyCategoryNote: string;
  };
  pricing: {
    eyebrow: string;
    heading: string;
    lead: string;
    searchPlaceholder: string;
    searchLabel: string;
    allCategories: string;
    categories: Record<ServiceCategoryKey, string>;
    colService: string;
    colDescription: string;
    colCharge: string;
    colUpdated: string;
    lastUpdatedLabel: string;
    currencyPrefix: string;
    resultsSingular: string;
    resultsPlural: string;
    noResultsTitle: string;
    noResultsBody: string;
    clearFilters: string;
    rateNoteLabel: string;
    rateNote: string;
    contactPrompt: string;
  };
  patientRights: {
    eyebrow: string;
    heading: string;
    lead: string;
    noticeTitle: string;
    noticeBody: string;
    rightsSectionTitle: string;
    items: PatientRightItem[];
    grievanceEyebrow: string;
    grievanceTitle: string;
    grievanceLead: string;
    grievanceOfficerLabel: string;
    grievanceMethodLabel: string;
    grievanceResponseLabel: string;
    faqTitle: string;
    faqs: AccordionItem[];
  };
  regulatory: {
    eyebrow: string;
    heading: string;
    lead: string;
    emptySlotHint: string;
    viewDocument: string;
    openOriginalPdf: string;
    disclaimerLabel: string;
    disclaimer: string;
    modalClose: string;
    modalEmptyHeading: string;
    modalEmptyBody: string;
    modalFileHint: string;
    pdfNotAttachedToast: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    lead: string;
    detailsTitle: string;
    labelClinic: string;
    labelAddress: string;
    labelPhone: string;
    labelEmail: string;
    labelHours: string;
    btnCall: string;
    btnWhatsApp: string;
    btnEmail: string;
    btnDirections: string;
    mapTitle: string;
    mapInactiveTitle: string;
    mapInactiveBody: string;
    mapConfigHint: string;
    placeholderActionToast: string;
  };
  privacy: {
    eyebrow: string;
    heading: string;
    lead: string;
    sections: { title: string; body: string }[];
  };
  footer: {
    prototypeNote: string;
    quickLinks: string;
    contactTitle: string;
    patientRightsLink: string;
    privacyLink: string;
    copyrightPrefix: string;
    copyrightSuffix: string;
    credit: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      siteTitle: 'AVYON CARE — Healthcare Information, Made Accessible',
      languageName: 'English',
      shortLabel: 'EN',
      skipToContent: 'Skip to main content',
    },
    placeholders: {
      clinicName: '[Clinic Name]',
      clinicAddress: '[Clinic Address]',
      cityState: '[City, Maharashtra — PIN Code]',
      contactNumber: '[Contact Number]',
      emailAddress: '[Email Address]',
      workingHours: '[Working Hours]',
      workingDays: '[Working Days]',
      appointmentNote: '[Appointment / Walk-in Details]',
      registrationId: '[Registration Number]',
      doctorName: '[Doctor Name]',
      qualification: '[Qualification]',
      specialisation: '[Specialisation]',
      regNumber: '[Medical Registration Number]',
      consultationHours: '[Consultation Hours]',
      languagesSpoken: '[Languages Spoken]',
      serviceName: '[Service Name]',
      serviceDescription: '[Short Description provided by the clinic]',
      serviceNotes: '[Additional information, if applicable]',
      amount: '[Amount]',
      consultationFee: '[Consultation Fee]',
      lastUpdatedDate: '[Last Updated Date]',
      grievanceOfficer: '[Complaint Contact / Designated Person]',
      grievanceMethod: '[Complaint Submission Method]',
      grievanceResponse: '[Expected Response Process]',
      clinicOverview:
        '[Add a concise, factual overview of the clinic here — its purpose, registration status, and the type of patient information visitors can find on this website.]',
      aboutBody:
        '[Replace this placeholder with the clinic’s own verified introduction. Avoid unverified claims; focus on clear, practical details that help patients prepare for a visit.]',
      facilityOverview:
        '[List verified physical facilities available at the premises — for example seating, accessibility, reception desk, or on-site provisions.]',
      generalInfo:
        '[Include practical visit information such as documents patients may bring, follow-up process, accepted payment modes, or parking details.]',
    },
    nav: {
      home: 'Home',
      about: 'About',
      doctors: 'Doctors',
      services: 'Services',
      pricing: 'Pricing',
      patientRights: 'Patient Rights',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      languageLabel: 'Language',
      brandSubline: 'by AVYON',
    },
    home: {
      eyebrow: 'HEALTHCARE INFORMATION, MADE ACCESSIBLE',
      heading: 'Everything you need to know about your healthcare.',
      subheading:
        'Explore clinic information, services, consultation details and patient resources — all in one place.',
      primaryCta: 'Explore Clinic',
      secondaryCta: 'Get Directions',
      panelEyebrow: 'CLINIC INFORMATION RECORD',
      panelTitle: '[Clinic Name]',
      panelRowClinic: 'Establishment',
      panelRowLead: 'Consulting Doctor',
      panelRowRegistration: 'Registration',
      panelRowFee: 'Consultation Charge',
      panelRowLanguage: 'Available In',
      panelLanguageValue: 'English · मराठी · हिन्दी',
      panelFooter: 'Prototype template — editable placeholder fields',
      stripTimings: 'Clinic Timings',
      stripLocation: 'Location',
      stripContact: 'Contact',
      stripAppointments: 'Appointments',
      introEyebrow: 'ABOUT THE ESTABLISHMENT',
      introHeading: 'A calm, structured place for essential clinic information.',
      introBody:
        'This prototype demonstrates how a clinic can present verified details, practitioner credentials, displayed rates, and patient rights clearly across English, Marathi, and Hindi.',
      introLink: 'Read About the Clinic',
      directoryEyebrow: 'EXPLORE SECTIONS',
      directoryHeading: 'Key information at a glance.',
      cardAboutTitle: 'About',
      cardAboutDesc: 'Overview, premises facilities, working hours, and general visit notes.',
      cardDoctorsTitle: 'Doctors',
      cardDoctorsDesc: 'Practitioner directory with qualifications, specialisation, and registration numbers.',
      cardServicesTitle: 'Services',
      cardServicesDesc: 'Organised listing of clinic services, facilities, and optional fee references.',
      cardPricingTitle: 'Pricing',
      cardPricingDesc: 'Searchable, categorised rate card designed for clarity on mobile and desktop.',
      closingEyebrow: 'TRANSPARENCY & PATIENT RESOURCES',
      closingHeading: 'Clear rates and accessible patient rights.',
      closingBody:
        'Review the structured rate card template and the ten-point informational Patient Rights guide prepared for review before publication.',
      closingPrimary: 'View Rate Card',
      closingSecondary: 'Patient Rights',
    },
    about: {
      eyebrow: 'ABOUT THE CLINIC',
      heading: 'Establishment overview & practical details.',
      lead: 'A structured introduction designed to be populated with verified information approved by the clinic.',
      overviewTitle: 'Clinic Overview',
      facilitiesTitle: 'Facilities',
      hoursTitle: 'Working Hours',
      generalTitle: 'General Information',
      daysLabel: 'Working Days',
      hoursLabel: 'Hours',
      appointmentsLabel: 'Appointments',
      registrationLabel: 'Establishment Registration',
      addressLabel: 'Address',
      contactLabel: 'Contact',
      templateNoteTitle: 'Template Guidance',
      templateNoteBody:
        'All entries on this page are editable placeholders. No clinic history, experience claims, or medical statistics have been pre-filled.',
      facilitySlots: [
        '[Facility Entry 01 — e.g. Waiting Area]',
        '[Facility Entry 02 — e.g. Accessibility Information]',
        '[Facility Entry 03 — e.g. Reception / Help Desk]',
        '[Facility Entry 04 — e.g. Other Verified Provision]',
      ],
      faqTitle: 'Editable Visitor Notes',
      faqs: [
        {
          id: 'about-faq-1',
          question: '[Question 01 — e.g. How do I confirm consultation timings?]',
          answer:
            '[Answer placeholder — add the clinic’s confirmed process for checking hours or holidays.]',
        },
        {
          id: 'about-faq-2',
          question: '[Question 02 — e.g. What should I carry for a visit?]',
          answer:
            '[Answer placeholder — list any records, prescriptions, or identification details requested by the clinic.]',
        },
        {
          id: 'about-faq-3',
          question: '[Question 03 — e.g. Which payment modes are accepted?]',
          answer:
            '[Answer placeholder — specify cash, UPI, card, or other approved payment methods.]',
        },
      ],
    },
    doctors: {
      eyebrow: 'DOCTOR DIRECTORY',
      heading: 'Practitioner profiles & registration details.',
      lead: 'Typography-led entries presenting verified credentials clearly, without relying on stock photography.',
      singleNotice:
        'This directory is designed to remain balanced whether the clinic lists one consulting doctor or several practitioners.',
      labelQualification: 'Qualification',
      labelSpecialisation: 'Specialisation',
      labelRegNumber: 'Medical Registration Number',
      labelHours: 'Consultation Hours',
      labelLanguages: 'Languages Spoken',
      directoryFooterNote:
        'Replace each placeholder in src/data/doctors.ts with verified practitioner details approved by the clinic.',
      contactCta: 'Contact for Timing Confirmation',
      countLabel: 'Profile Entries',
    },
    services: {
      eyebrow: 'SERVICES & FACILITIES',
      heading: 'Organised listing of clinic services.',
      lead: 'Editable placeholder entries grouped by category so visitors can scan what the clinic offers before visiting.',
      allCategories: 'All Categories',
      categories: {
        consultation: 'Consultations',
        diagnostic: 'Diagnostics',
        procedural: 'Procedures',
        facility: 'Facilities',
      },
      labelFee: 'Fee Reference',
      labelNotes: 'Additional Information',
      optionalFeeHint: 'Optional — confirm on Rate Card',
      pricingLink: 'Open Full Rate Card',
      emptyCategoryNote: 'No entries are currently configured in this category.',
    },
    pricing: {
      eyebrow: 'TRANSPARENT PRICING / RATE CARD',
      heading: 'Displayed service charges.',
      lead: 'A searchable, categorised rate card built to stay readable on mobile screens without horizontal scrolling.',
      searchPlaceholder: 'Search service name or description…',
      searchLabel: 'Search rate card',
      allCategories: 'All',
      categories: {
        consultation: 'Consultations',
        diagnostic: 'Diagnostics',
        procedural: 'Procedures',
        facility: 'Facilities',
      },
      colService: 'Service Name',
      colDescription: 'Description',
      colCharge: 'Displayed Charge',
      colUpdated: 'Last Updated',
      lastUpdatedLabel: 'Updated',
      currencyPrefix: '₹',
      resultsSingular: 'entry shown',
      resultsPlural: 'entries shown',
      noResultsTitle: 'No matching entries found',
      noResultsBody: 'Try clearing the search query or switching to a different category filter.',
      clearFilters: 'Reset filters',
      rateNoteLabel: 'Important Note',
      rateNote:
        'Displayed rates are provided and approved by the clinic. Please contact the clinic to confirm any additional information.',
      contactPrompt: 'Contact Clinic',
    },
    patientRights: {
      eyebrow: 'PATIENT RIGHTS & INFORMATION',
      heading: 'Respectful, transparent care starts with clear information.',
      lead: 'A plain-language reference template covering ten essential areas of patient information, dignity, billing clarity, and grievance support.',
      noticeTitle: 'Informational Prototype Notice',
      noticeBody:
        'This page is an informational prototype and does not constitute legal advice. It does not reproduce statutory text or claim that publication alone establishes legal compliance. All wording should be reviewed against applicable final laws and rules before publication.',
      rightsSectionTitle: 'Ten Key Patient Rights Topics',
      items: [
        {
          number: '01',
          title: 'Right to information about illness, diagnosis and proposed treatment',
          summary:
            'Patients should receive clear, understandable information about their health condition, the proposed plan of care, and relevant options before proceeding.',
        },
        {
          number: '02',
          title: 'Right to know the estimated cost of treatment',
          summary:
            'Patients should be informed of displayed charges and, where applicable, an estimate of expected costs prior to non-emergency services.',
        },
        {
          number: '03',
          title: 'Right to access medical records and obtain copies',
          summary:
            'Patients may request access to their relevant clinical records, reports, and prescriptions in line with the clinic’s documented process and applicable rules.',
        },
        {
          number: '04',
          title: 'Right to informed consent or refusal, subject to applicable emergency provisions',
          summary:
            'Decisions about proposed care should follow informed discussion, respecting a patient’s consent or refusal subject to applicable emergency provisions.',
        },
        {
          number: '05',
          title: 'Right to seek a second medical opinion',
          summary:
            'Patients are free to request an independent medical opinion and may ask for relevant records to support that consultation.',
        },
        {
          number: '06',
          title: 'Right to privacy, confidentiality and dignity',
          summary:
            'Personal and medical information should be handled carefully, and every patient should be treated with privacy, respect, and dignity.',
        },
        {
          number: '07',
          title: 'Right to non-discriminatory treatment',
          summary:
            'Care should be extended fairly and respectfully without unlawful discrimination.',
        },
        {
          number: '08',
          title: 'Right to receive information about charges and an itemised bill',
          summary:
            'Patients should receive clear information on charges applied along with a breakdown or itemised bill for services rendered.',
        },
        {
          number: '09',
          title: 'Right to receive a discharge summary or discharge card',
          summary:
            'Where inpatient or day-care treatment applies, patients should receive a written discharge summary or card outlining follow-up guidance.',
        },
        {
          number: '10',
          title: 'Right to submit complaints and receive information about the grievance process',
          summary:
            'Patients should know how to raise a concern or complaint and what process the clinic follows to acknowledge and respond.',
        },
      ],
      grievanceEyebrow: 'PATIENT GRIEVANCES',
      grievanceTitle: 'Concern & Grievance Desk',
      grievanceLead:
        'Designate a clear contact person, submission method, and response process before publishing this page.',
      grievanceOfficerLabel: 'Designated Contact',
      grievanceMethodLabel: 'Submission Method',
      grievanceResponseLabel: 'Expected Response Process',
      faqTitle: 'Additional Notes (Editable)',
      faqs: [
        {
          id: 'rights-faq-1',
          question: 'Why are these points kept editable?',
          answer:
            'Each clinic should verify its operational workflows and review the final wording against applicable state and national rules prior to publication.',
        },
        {
          id: 'rights-faq-2',
          question: 'Can this page be provided in regional languages?',
          answer:
            'Yes. This prototype provides structured English, Marathi, and Hindi text inside a central translation file for straightforward editing and review.',
        },
      ],
    },
    regulatory: {
      eyebrow: 'REGULATORY REFERENCE',
      heading: 'Regulatory Reference',
      lead: 'Explore the legislative reference behind the importance of accessible healthcare information and transparent pricing.',
      emptySlotHint: 'Supplied document page pending',
      viewDocument: 'View Document',
      openOriginalPdf: 'Open Original PDF',
      disclaimerLabel: 'Disclaimer',
      disclaimer:
        'Legislative reference for informational purposes. Applicability and commencement should be verified against official notifications and applicable rules.',
      modalClose: 'Close preview',
      modalEmptyHeading: 'No official document file is attached yet',
      modalEmptyBody:
        'To maintain accuracy, this prototype does not fabricate or recreate legislative pages. Place the real supplied scan or page image inside public/documents/ and reference it in src/data/documents.ts.',
      modalFileHint: 'Expected configuration fields: imageUrl & pdfUrl in src/data/documents.ts',
      pdfNotAttachedToast: 'Original PDF has not been attached yet. Add the supplied file in src/data/documents.ts.',
    },
    contact: {
      eyebrow: 'CONTACT & DIRECTIONS',
      heading: 'Reach the clinic directly.',
      lead: 'Essential location, contact, and timing placeholders ready to activate once the clinic’s verified details are entered.',
      detailsTitle: 'Clinic Contact Details',
      labelClinic: 'Establishment',
      labelAddress: 'Address',
      labelPhone: 'Contact Number',
      labelEmail: 'Email Address',
      labelHours: 'Working Hours',
      btnCall: 'Call',
      btnWhatsApp: 'WhatsApp',
      btnEmail: 'Email',
      btnDirections: 'Get Directions',
      mapTitle: 'Location & Map',
      mapInactiveTitle: 'Map embed activates once an address is supplied',
      mapInactiveBody:
        'No coordinates or sample location are pre-filled in this prototype. Add the verified clinic address and mapEmbedUrl inside src/data/clinicConfig.ts to enable the live map.',
      mapConfigHint: 'Configuration key: clinicConfig.mapEmbedUrl',
      placeholderActionToast:
        'Prototype placeholder — this action activates automatically once real clinic details are added in src/data/clinicConfig.ts.',
    },
    privacy: {
      eyebrow: 'PRIVACY POLICY PLACEHOLDER',
      heading: 'Privacy Policy',
      lead: 'A structured placeholder page ready for the clinic’s approved privacy and website information notice.',
      sections: [
        {
          title: '1. Prototype Notice',
          body: 'This website demonstration collects no personal information, patient records, form submissions, or analytics data. Language selection is stored locally inside your browser only.',
        },
        {
          title: '2. Clinic-Specific Policy',
          body: '[Replace this section with the clinic’s approved privacy policy detailing how any contact inquiries or clinical records are handled, retained, and protected.]',
        },
        {
          title: '3. Privacy Contact',
          body: '[Add the designated privacy contact person, email address, and clinic postal address prior to publication.]',
        },
      ],
    },
    footer: {
      prototypeNote:
        'Demonstration prototype showing empty, editable clinic placeholders. No real clinic data is represented.',
      quickLinks: 'Navigation',
      contactTitle: 'Clinic Information',
      patientRightsLink: 'Patient Rights',
      privacyLink: 'Privacy Policy',
      copyrightPrefix: '©',
      copyrightSuffix: 'All rights reserved.',
      credit: 'Digital experience by AVYON',
    },
  },

  mr: {
    meta: {
      siteTitle: 'AVYON CARE — आरोग्यसेवा माहिती, सहज उपलब्ध',
      languageName: 'मराठी',
      shortLabel: 'मराठी',
      skipToContent: 'मुख्य मजकुरावर जा',
    },
    placeholders: {
      clinicName: '[क्लिनिकचे नाव]',
      clinicAddress: '[क्लिनिकचा पत्ता]',
      cityState: '[शहर, महाराष्ट्र — पिन कोड]',
      contactNumber: '[संपर्क क्रमांक]',
      emailAddress: '[ईमेल पत्ता]',
      workingHours: '[कामकाजाच्या वेळा]',
      workingDays: '[कामकाजाचे दिवस]',
      appointmentNote: '[अपॉइंटमेंट / भेट तपशील]',
      registrationId: '[नोंदणी क्रमांक]',
      doctorName: '[डॉक्टरांचे नाव]',
      qualification: '[पात्रता]',
      specialisation: '[विशेषज्ञता]',
      regNumber: '[वैद्यकीय नोंदणी क्रमांक]',
      consultationHours: '[सल्लामसलतीच्या वेळा]',
      languagesSpoken: '[संवादाच्या भाषा]',
      serviceName: '[सेवेचे नाव]',
      serviceDescription: '[क्लिनिकने दिलेले संक्षिप्त वर्णन]',
      serviceNotes: '[अतिरिक्त माहिती, लागू असल्यास]',
      amount: '[रक्कम]',
      consultationFee: '[सल्लामसलत शुल्क]',
      lastUpdatedDate: '[अंतिम अद्ययावत तारीख]',
      grievanceOfficer: '[तक्रार संपर्क / नियुक्त व्यक्ती]',
      grievanceMethod: '[तक्रार नोंदणी पद्धत]',
      grievanceResponse: '[अपेक्षित प्रतिसाद प्रक्रिया]',
      clinicOverview:
        '[येथे क्लिनिकची संक्षिप्त व अचूक माहिती जोडा — उद्देश, नोंदणी तपशील आणि या संकेतस्थळावर रुग्णांना मिळणारी माहिती.]',
      aboutBody:
        '[या राखीव जागेत क्लिनिकने मंजूर केलेली स्वतःची माहिती समाविष्ट करा. अप्रमाणित दावे टाळा; रुग्णांना भेटीपूर्वी उपयुक्त ठरणारी स्पष्ट माहिती द्या.]',
      facilityOverview:
        '[येथे परिसरात उपलब्ध असलेल्या पडताळलेल्या सुविधांची नोंद करा — उदा. बसण्याची व्यवस्था, प्रवेश सुलभता किंवा स्वागत कक्ष.]',
      generalInfo:
        '[भेटीसाठी आवश्यक कागदपत्रे, पाठपुरावा प्रक्रिया, स्वीकारले जाणारे पेमेंट पर्याय किंवा पार्किंग यांसारखी व्यावहारिक माहिती येथे जोडा.]',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'आमच्याबद्दल',
      doctors: 'डॉक्टर',
      services: 'सेवा',
      pricing: 'दर पत्रक',
      patientRights: 'रुग्ण हक्क',
      contact: 'संपर्क',
      menuOpen: 'मेनू उघडा',
      menuClose: 'मेनू बंद करा',
      languageLabel: 'भाषा',
      brandSubline: 'by AVYON',
    },
    home: {
      eyebrow: 'आरोग्यसेवा माहिती, सहज उपलब्ध',
      heading: 'तुमच्या आरोग्यसेवेबद्दल जाणून घेण्यासारखे सर्व काही.',
      subheading:
        'क्लिनिकची माहिती, सेवा, सल्लामसलतीचे तपशील आणि रुग्ण संसाधने — सर्व काही एकाच ठिकाणी.',
      primaryCta: 'क्लिनिक पहा',
      secondaryCta: 'दिशानिर्देश मिळवा',
      panelEyebrow: 'क्लिनिक माहिती नोंद',
      panelTitle: '[क्लिनिकचे नाव]',
      panelRowClinic: 'संस्था',
      panelRowLead: 'सल्लागार डॉक्टर',
      panelRowRegistration: 'नोंदणी',
      panelRowFee: 'सल्लामसलत शुल्क',
      panelRowLanguage: 'उपलब्ध भाषा',
      panelLanguageValue: 'English · मराठी · हिन्दी',
      panelFooter: 'प्रात्यक्षिक नमुना — संपादित करण्यायोग्य राखीव जागा',
      stripTimings: 'क्लिनिकच्या वेळा',
      stripLocation: 'ठिकाण',
      stripContact: 'संपर्क',
      stripAppointments: 'अपॉइंटमेंट',
      introEyebrow: 'संस्थेविषयी',
      introHeading: 'आवश्यक क्लिनिक माहितीसाठी शांत व सुव्यवस्थित मांडणी.',
      introBody:
        'हा नमुना दाखवतो की क्लिनिक स्वतःची पडताळलेली माहिती, डॉक्टरांची पात्रता, दर पत्रक आणि रुग्ण हक्क इंग्रजी, मराठी आणि हिंदीमध्ये स्पष्टपणे कसे सादर करू शकते.',
      introLink: 'क्लिनिकबद्दल अधिक वाचा',
      directoryEyebrow: 'प्रमुख विभाग',
      directoryHeading: 'महत्त्वाची माहिती एका दृष्टीक्षेपात.',
      cardAboutTitle: 'आमच्याबद्दल',
      cardAboutDesc: 'ओळख, उपलब्ध सुविधा, कामकाजाच्या वेळा आणि सामान्य भेट सूचना.',
      cardDoctorsTitle: 'डॉक्टर',
      cardDoctorsDesc: 'डॉक्टरांची पात्रता, विशेषज्ञता आणि वैद्यकीय नोंदणी क्रमांक.',
      cardServicesTitle: 'सेवा',
      cardServicesDesc: 'वर्गीकृत सेवा व सुविधांची यादी आणि ऐच्छिक शुल्क संदर्भ.',
      cardPricingTitle: 'दर पत्रक',
      cardPricingDesc: 'मोबाईल व संगणकावर वाचण्यास सोपी, शोधण्यायोग्य दर सूची.',
      closingEyebrow: 'पारदर्शकता आणि रुग्ण संसाधने',
      closingHeading: 'स्पष्ट दर आणि सहज उपलब्ध रुग्ण हक्क.',
      closingBody:
        'प्रकाशनापूर्वी तपासण्यासाठी तयार केलेले सुव्यवस्थित दर पत्रक आणि दहा मुद्द्यांचे माहितीपूर्ण रुग्ण हक्क मार्गदर्शन पहा.',
      closingPrimary: 'दर पत्रक पहा',
      closingSecondary: 'रुग्ण हक्क',
    },
    about: {
      eyebrow: 'क्लिनिकबद्दल',
      heading: 'संस्थेचा आढावा आणि व्यावहारिक तपशील.',
      lead: 'क्लिनिकने मंजूर केलेल्या अचूक माहितीसह भरण्यासाठी तयार केलेली सुव्यवस्थित रचना.',
      overviewTitle: 'क्लिनिक आढावा',
      facilitiesTitle: 'सुविधा',
      hoursTitle: 'कामकाजाच्या वेळा',
      generalTitle: 'सामान्य माहिती',
      daysLabel: 'कामकाजाचे दिवस',
      hoursLabel: 'वेळा',
      appointmentsLabel: 'अपॉइंटमेंट',
      registrationLabel: 'संस्था नोंदणी',
      addressLabel: 'पत्ता',
      contactLabel: 'संपर्क',
      templateNoteTitle: 'नमुना सूचना',
      templateNoteBody:
        'या पृष्ठावरील सर्व नोंदी संपादित करण्यायोग्य राखीव जागा आहेत. कोणताही इतिहास, अनुभवाचा दावा किंवा वैद्यकीय आकडेवारी पूर्व-भरलेली नाही.',
      facilitySlots: [
        '[सुविधा नोंद ०१ — उदा. प्रतीक्षा कक्ष]',
        '[सुविधा नोंद ०२ — उदा. प्रवेश सुलभता माहिती]',
        '[सुविधा नोंद ०३ — उदा. स्वागत / मदत कक्ष]',
        '[सुविधा नोंद ०४ — उदा. इतर पडताळलेली सुविधा]',
      ],
      faqTitle: 'संपादित करण्यायोग्य भेट सूचना',
      faqs: [
        {
          id: 'about-faq-1',
          question: '[प्रश्न ०१ — उदा. सल्लामसलतीच्या वेळा कशा निश्चित कराव्यात?]',
          answer: '[उत्तराची जागा — वेळा किंवा सुट्ट्या तपासण्याची क्लिनिकची निश्चित प्रक्रिया येथे जोडा.]',
        },
        {
          id: 'about-faq-2',
          question: '[प्रश्न ०२ — उदा. भेटीला येताना काय सोबत आणावे?]',
          answer: '[उत्तराची जागा — आवश्यक अहवाल, प्रिस्क्रिप्शन किंवा ओळखपत्र याबाबत क्लिनिकच्या सूचना जोडा.]',
        },
        {
          id: 'about-faq-3',
          question: '[प्रश्न ०३ — उदा. कोणते पेमेंट पर्याय स्वीकारले जातात?]',
          answer: '[उत्तराची जागा — रोख, यूपीआय, कार्ड किंवा इतर मंजूर पेमेंट पद्धती नमूद करा.]',
        },
      ],
    },
    doctors: {
      eyebrow: 'डॉक्टर सूची',
      heading: 'डॉक्टरांची ओळख व नोंदणी तपशील.',
      lead: 'छायाचित्रांशिवाय केवळ स्पष्ट अक्षररचनेवर आधारित पात्रता व नोंदणी सादरीकरण.',
      singleNotice:
        'क्लिनिकमध्ये एक डॉक्टर असो किंवा एकापेक्षा अधिक, ही मांडणी प्रत्येक स्थितीत संतुलित आणि व्यावसायिक दिसते.',
      labelQualification: 'पात्रता',
      labelSpecialisation: 'विशेषज्ञता',
      labelRegNumber: 'वैद्यकीय नोंदणी क्रमांक',
      labelHours: 'सल्लामसलतीच्या वेळा',
      labelLanguages: 'संवादाच्या भाषा',
      directoryFooterNote:
        'src/data/doctors.ts मधील प्रत्येक राखीव जागा क्लिनिकने पडताळलेल्या डॉक्टरांच्या माहितीने बदला.',
      contactCta: 'वेळांच्या खात्रीसाठी संपर्क साधा',
      countLabel: 'नोंदी',
    },
    services: {
      eyebrow: 'सेवा आणि सुविधा',
      heading: 'क्लिनिक सेवांची सुव्यवस्थित यादी.',
      lead: 'भेटीपूर्वी उपलब्ध सेवा सहज पाहता याव्यात यासाठी वर्गवारीनुसार तयार केलेल्या संपादित नोंदी.',
      allCategories: 'सर्व विभाग',
      categories: {
        consultation: 'सल्लामसलत',
        diagnostic: 'निदान चाचण्या',
        procedural: 'प्रक्रिया',
        facility: 'सुविधा',
      },
      labelFee: 'शुल्क संदर्भ',
      labelNotes: 'अतिरिक्त माहिती',
      optionalFeeHint: 'ऐच्छिक — दर पत्रकात पहा',
      pricingLink: 'संपूर्ण दर पत्रक उघडा',
      emptyCategoryNote: 'या विभागात सध्या कोणतीही नोंद केलेली नाही.',
    },
    pricing: {
      eyebrow: 'पारदर्शक दर पत्रक',
      heading: 'प्रदर्शित सेवा शुल्क.',
      lead: 'मोबाईल स्क्रीनवर आडव्या स्क्रोलशिवाय सहज वाचण्यासाठी तयार केलेली शोधण्यायोग्य व वर्गीकृत दर सूची.',
      searchPlaceholder: 'सेवेचे नाव किंवा वर्णन शोधा…',
      searchLabel: 'दर पत्रक शोधा',
      allCategories: 'सर्व',
      categories: {
        consultation: 'सल्लामसलत',
        diagnostic: 'निदान चाचण्या',
        procedural: 'प्रक्रिया',
        facility: 'सुविधा',
      },
      colService: 'सेवेचे नाव',
      colDescription: 'वर्णन',
      colCharge: 'प्रदर्शित शुल्क',
      colUpdated: 'अंतिम अद्ययावत',
      lastUpdatedLabel: 'अद्ययावत',
      currencyPrefix: '₹',
      resultsSingular: 'नोंद दर्शविली',
      resultsPlural: 'नोंदी दर्शविल्या',
      noResultsTitle: 'जुळणाऱ्या नोंदी आढळल्या नाहीत',
      noResultsBody: 'शोध शब्द काढून पहा किंवा दुसरा विभाग निवडा.',
      clearFilters: 'फिल्टर पूर्ववत करा',
      rateNoteLabel: 'महत्त्वाची सूचना',
      rateNote:
        'प्रदर्शित दर क्लिनिकने प्रदान आणि मंजूर केलेले आहेत. कोणत्याही अतिरिक्त माहितीच्या खात्रीसाठी कृपया क्लिनिकशी संपर्क साधा.',
      contactPrompt: 'क्लिनिकशी संपर्क साधा',
    },
    patientRights: {
      eyebrow: 'रुग्ण हक्क व माहिती',
      heading: 'सन्मानजनक व पारदर्शक सेवेची सुरुवात स्पष्ट माहितीपासून होते.',
      lead: 'रुग्ण माहिती, सन्मान, बिलाची स्पष्टता आणि तक्रार निवारणाशी संबंधित दहा महत्त्वाच्या मुद्द्यांचा सोप्या भाषेतील आराखडा.',
      noticeTitle: 'माहितीपूर्ण प्रात्यक्षिक सूचना',
      noticeBody:
        'हे पृष्ठ केवळ माहितीपूर्ण नमुना आहे आणि हा कायदेशीर सल्ला नाही. यात कोणत्याही कायद्याचा मूळ मजकूर पुनर्मुद्रित केलेला नाही आणि केवळ हे पृष्ठ प्रसिद्ध केल्याने कायदेशीर पूर्तता होते असा दावा केलेला नाही. प्रकाशनापूर्वी सर्व मजकूर लागू अंतिम कायदे व नियमांशी पडताळून घ्यावा.',
      rightsSectionTitle: 'दहा प्रमुख रुग्ण हक्क विषय',
      items: [
        {
          number: '01',
          title: 'आजार, निदान आणि प्रस्तावित उपचारांविषयी माहिती मिळण्याचा हक्क',
          summary:
            'पुढील उपचारांपूर्वी रुग्णाला स्वतःच्या प्रकृतीबद्दल, प्रस्तावित उपचार योजनेबद्दल आणि संबंधित पर्यायांबद्दल स्पष्ट व समजण्यायोग्य माहिती मिळायला हवी.',
        },
        {
          number: '02',
          title: 'उपचारांच्या अंदाजित खर्चाची माहिती मिळण्याचा हक्क',
          summary:
            'अत्यावश्यक नसलेल्या सेवांपूर्वी प्रदर्शित दर आणि लागू असल्यास अपेक्षित खर्चाचा अंदाज रुग्णाला सांगितला गेला पाहिजे.',
        },
        {
          number: '03',
          title: 'वैद्यकीय नोंदी पाहण्याचा व त्यांच्या प्रती मिळविण्याचा हक्क',
          summary:
            'क्लिनिकच्या निर्धारित प्रक्रियेनुसार आणि लागू नियमांच्या अधीन राहून रुग्ण आपल्या संबंधित नोंदी, अहवाल आणि प्रिस्क्रिप्शनच्या प्रती मागू शकतात.',
        },
        {
          number: '04',
          title: 'लागू आपत्कालीन तरतुदींच्या अधीन राहून माहितीपूर्ण संमती किंवा नकार देण्याचा हक्क',
          summary:
            'प्रस्तावित उपचारांवरील निर्णय सविस्तर चर्चेनंतर घ्यावेत आणि लागू आपत्कालीन तरतुदींच्या अधीन राहून रुग्णाच्या संमतीचा किंवा नकाराचा सन्मान व्हावा.',
        },
        {
          number: '05',
          title: 'दुसरा वैद्यकीय सल्ला (Second Opinion) घेण्याचा हक्क',
          summary:
            'रुग्ण स्वतंत्र दुसरे वैद्यकीय मत घेण्यासाठी मुक्त आहेत आणि त्यासाठी आवश्यक असलेल्या संबंधित नोंदी मागवू शकतात.',
        },
        {
          number: '06',
          title: 'गोपनीयता, खाजगीपणा आणि सन्मानाचा हक्क',
          summary:
            'वैयक्तिक व वैद्यकीय माहिती काळजीपूर्वक जपली जावी आणि प्रत्येक रुग्णाशी गोपनीयता, आदर व सन्मानाने वागावे.',
        },
        {
          number: '07',
          title: 'भेदभावरहित उपचारांचा हक्क',
          summary:
            'कोणत्याही बेकायदेशीर भेदभावाशिवाय सर्व रुग्णांना समान आणि आदरपूर्वक सेवा दिली जावी.',
        },
        {
          number: '08',
          title: 'शुल्कांची माहिती आणि तपशीलवार बिल मिळण्याचा हक्क',
          summary:
            'लागू झालेल्या शुल्कांची स्पष्ट माहिती आणि केलेल्या सेवांचे तपशीलवार बिल रुग्णाला मिळायला हवे.',
        },
        {
          number: '09',
          title: 'डिस्चार्ज समरी किंवा डिस्चार्ज कार्ड मिळण्याचा हक्क',
          summary:
            'जेथे भरती किंवा डे-केअर उपचार लागू असतात, तेथे पाठपुरावा मार्गदर्शनासह लेखी डिस्चार्ज समरी किंवा कार्ड दिले जावे.',
        },
        {
          number: '10',
          title: 'तक्रार नोंदवण्याचा आणि तक्रार निवारण प्रक्रियेची माहिती मिळण्याचा हक्क',
          summary:
            'शंका किंवा तक्रार कशी नोंदवायची आणि त्यावर क्लिनिक कोणती प्रक्रिया राबवते याची माहिती रुग्णाला उपलब्ध असावी.',
        },
      ],
      grievanceEyebrow: 'रुग्ण तक्रार निवारण',
      grievanceTitle: 'तक्रार व निवारण कक्ष',
      grievanceLead:
        'हे पृष्ठ प्रसिद्ध करण्यापूर्वी नियुक्त संपर्क व्यक्ती, तक्रार नोंदणी पद्धत आणि अपेक्षित प्रतिसाद प्रक्रिया नमूद करा.',
      grievanceOfficerLabel: 'नियुक्त संपर्क',
      grievanceMethodLabel: 'नोंदणी पद्धत',
      grievanceResponseLabel: 'अपेक्षित प्रतिसाद प्रक्रिया',
      faqTitle: 'अतिरिक्त नोंदी (संपादित करण्यायोग्य)',
      faqs: [
        {
          id: 'rights-faq-1',
          question: 'हे मुद्दे संपादित करण्यायोग्य का ठेवले आहेत?',
          answer:
            'प्रत्येक क्लिनिकने आपली कार्यपद्धती तपासून आणि प्रकाशनापूर्वी लागू राज्य व राष्ट्रीय नियमांशी अंतिम मजकूर पडताळून घ्यावा.',
        },
        {
          id: 'rights-faq-2',
          question: 'हे पृष्ठ प्रादेशिक भाषांमध्ये उपलब्ध आहे का?',
          answer:
            'होय. या नमुन्यात इंग्रजी, मराठी आणि हिंदी मजकूर एका मध्यवर्ती फाईलमध्ये ठेवला आहे जेणेकरून संपादन व पडताळणी सोपी होईल.',
        },
      ],
    },
    regulatory: {
      eyebrow: 'नियामक संदर्भ',
      heading: 'नियामक संदर्भ',
      lead: 'सुलभ आरोग्य माहिती आणि पारदर्शक दर पत्रकाच्या महत्त्वामागील कायदेशीर संदर्भ पहा.',
      emptySlotHint: 'अधिकृत दस्तऐवज पृष्ठ प्रतीक्षेत',
      viewDocument: 'दस्तऐवज पहा',
      openOriginalPdf: 'मूळ PDF उघडा',
      disclaimerLabel: 'अस्वीकरण',
      disclaimer:
        'माहितीच्या उद्देशाने नियामक संदर्भ. लागू होणे आणि अंमलबजावणीची तारीख अधिकृत अधिसूचना व लागू नियमांवरून पडताळून घ्यावी.',
      modalClose: 'पूर्वावलोकन बंद करा',
      modalEmptyHeading: 'सध्या कोणतीही अधिकृत दस्तऐवज फाईल जोडलेली नाही',
      modalEmptyBody:
        'अचूकता राखण्यासाठी हा नमुना बनावट किंवा पुनर्निर्मित कायदेशीर पृष्ठे दाखवत नाही. मूळ प्रदान केलेली प्रतिमा public/documents/ मध्ये ठेवा आणि src/data/documents.ts मध्ये जोडा.',
      modalFileHint: 'अपेक्षित कॉन्फिगरेशन फील्ड: src/data/documents.ts मधील imageUrl आणि pdfUrl',
      pdfNotAttachedToast: 'मूळ PDF अद्याप जोडलेली नाही. कृपया src/data/documents.ts मध्ये फाईलचा पत्ता जोडा.',
    },
    contact: {
      eyebrow: 'संपर्क आणि दिशानिर्देश',
      heading: 'क्लिनिकशी थेट संपर्क साधा.',
      lead: 'क्लिनिकचे पडताळलेले तपशील जोडल्यानंतर आपोआप सक्रिय होणाऱ्या संपर्क, पत्ता व वेळांच्या राखीव जागा.',
      detailsTitle: 'क्लिनिक संपर्क तपशील',
      labelClinic: 'संस्था',
      labelAddress: 'पत्ता',
      labelPhone: 'संपर्क क्रमांक',
      labelEmail: 'ईमेल पत्ता',
      labelHours: 'कामकाजाच्या वेळा',
      btnCall: 'कॉल करा',
      btnWhatsApp: 'व्हॉट्सअॅप',
      btnEmail: 'ईमेल',
      btnDirections: 'दिशानिर्देश',
      mapTitle: 'ठिकाण व नकाशा',
      mapInactiveTitle: 'पत्ता जोडल्यानंतर नकाशा सक्रिय होईल',
      mapInactiveBody:
        'या नमुन्यात कोणताही बनावट पत्ता किंवा अक्षांश-रेखांश नाहीत. थेट नकाशा सुरू करण्यासाठी src/data/clinicConfig.ts मध्ये अचूक पत्ता आणि mapEmbedUrl जोडा.',
      mapConfigHint: 'कॉन्फिगरेशन की: clinicConfig.mapEmbedUrl',
      placeholderActionToast:
        'प्रात्यक्षिक राखीव जागा — src/data/clinicConfig.ts मध्ये वास्तविक माहिती जोडल्यावर ही कृती आपोआप सुरू होईल.',
    },
    privacy: {
      eyebrow: 'गोपनीयता धोरण राखीव जागा',
      heading: 'गोपनीयता धोरण',
      lead: 'क्लिनिकचे मंजूर गोपनीयता व संकेतस्थळ माहिती धोरण जोडण्यासाठी तयार केलेले पृष्ठ.',
      sections: [
        {
          title: '१. नमुना सूचना',
          body: 'हे प्रात्यक्षिक संकेतस्थळ कोणतीही वैयक्तिक माहिती, रुग्ण नोंदी, फॉर्म किंवा विश्लेषण डेटा गोळा करत नाही. भाषा निवड फक्त तुमच्या ब्राउझरमध्ये स्थानिक पातळीवर जतन होते.',
        },
        {
          title: '२. क्लिनिकचे विशिष्ट धोरण',
          body: '[या विभागात क्लिनिकचे मंजूर गोपनीयता धोरण जोडा — संपर्क चौकशी किंवा वैद्यकीय नोंदी कशा हाताळल्या व सुरक्षित ठेवल्या जातात याचा तपशील द्या.]',
        },
        {
          title: '३. गोपनीयता संपर्क',
          body: '[प्रकाशनापूर्वी नियुक्त गोपनीयता संपर्क व्यक्ती, ईमेल पत्ता आणि क्लिनिकचा टपाल पत्ता येथे जोडा.]',
        },
      ],
    },
    footer: {
      prototypeNote:
        'संपादित करण्यायोग्य राखीव जागा दाखवणारा प्रात्यक्षिक नमुना. येथे कोणत्याही वास्तविक क्लिनिकचा तपशील नाही.',
      quickLinks: 'मार्गदर्शन',
      contactTitle: 'क्लिनिक माहिती',
      patientRightsLink: 'रुग्ण हक्क',
      privacyLink: 'गोपनीयता धोरण',
      copyrightPrefix: '©',
      copyrightSuffix: 'सर्व हक्क राखीव.',
      credit: 'Digital experience by AVYON',
    },
  },

  hi: {
    meta: {
      siteTitle: 'AVYON CARE — स्वास्थ्य सेवा जानकारी, सरल और सुलभ',
      languageName: 'हिन्दी',
      shortLabel: 'हिन्दी',
      skipToContent: 'मुख्य सामग्री पर जाएँ',
    },
    placeholders: {
      clinicName: '[क्लिनिक का नाम]',
      clinicAddress: '[क्लिनिक का पता]',
      cityState: '[शहर, महाराष्ट्र — पिन कोड]',
      contactNumber: '[संपर्क नंबर]',
      emailAddress: '[ईमेल पता]',
      workingHours: '[कार्य समय]',
      workingDays: '[कार्य दिवस]',
      appointmentNote: '[अपॉइंटमेंट / आगमन विवरण]',
      registrationId: '[पंजीकरण संख्या]',
      doctorName: '[डॉक्टर का नाम]',
      qualification: '[योग्यता]',
      specialisation: '[विशेषज्ञता]',
      regNumber: '[चिकित्सा पंजीकरण संख्या]',
      consultationHours: '[परामर्श समय]',
      languagesSpoken: '[संवाद की भाषाएँ]',
      serviceName: '[सेवा का नाम]',
      serviceDescription: '[क्लिनिक द्वारा दिया गया संक्षिप्त विवरण]',
      serviceNotes: '[अतिरिक्त जानकारी, यदि लागू हो]',
      amount: '[राशि]',
      consultationFee: '[परामर्श शुल्क]',
      lastUpdatedDate: '[अंतिम अद्यतन तिथि]',
      grievanceOfficer: '[शिकायत संपर्क / नामित व्यक्ति]',
      grievanceMethod: '[शिकायत दर्ज करने की विधि]',
      grievanceResponse: '[अपेक्षित प्रतिक्रिया प्रक्रिया]',
      clinicOverview:
        '[यहाँ क्लिनिक का संक्षिप्त और तथ्यात्मक परिचय जोड़ें — उद्देश्य, पंजीकरण विवरण और इस वेबसाइट पर उपलब्ध रोगी जानकारी।]',
      aboutBody:
        '[इस स्थान को क्लिनिक के अपने सत्यापित परिचय से बदलें। अपुष्ट दावों से बचें और रोगियों के लिए उपयोगी स्पष्ट जानकारी रखें।]',
      facilityOverview:
        '[परिसर में उपलब्ध सत्यापित सुविधाओं को सूचीबद्ध करें — जैसे बैठने की व्यवस्था, सुगम पहुँच या स्वागत डेस्क।]',
      generalInfo:
        '[आवश्यक दस्तावेज़, फॉलो-अप प्रक्रिया, स्वीकार किए जाने वाले भुगतान माध्यम या पार्किंग जैसी व्यावहारिक जानकारी जोड़ें।]',
    },
    nav: {
      home: 'मुखपृष्ठ',
      about: 'परिचय',
      doctors: 'डॉक्टर',
      services: 'सेवाएँ',
      pricing: 'दर सूची',
      patientRights: 'रोगी अधिकार',
      contact: 'संपर्क',
      menuOpen: 'मेनू खोलें',
      menuClose: 'मेनू बंद करें',
      languageLabel: 'भाषा',
      brandSubline: 'by AVYON',
    },
    home: {
      eyebrow: 'स्वास्थ्य सेवा जानकारी, सरल और सुलभ',
      heading: 'आपकी स्वास्थ्य देखभाल के बारे में जानने योग्य हर जानकारी।',
      subheading:
        'क्लिनिक की जानकारी, सेवाएँ, परामर्श विवरण और रोगी संसाधन — सब कुछ एक ही स्थान पर।',
      primaryCta: 'क्लिनिक देखें',
      secondaryCta: 'दिशा-निर्देश प्राप्त करें',
      panelEyebrow: 'क्लिनिक सूचना अभिलेख',
      panelTitle: '[क्लिनिक का नाम]',
      panelRowClinic: 'संस्थान',
      panelRowLead: 'परामर्श चिकित्सक',
      panelRowRegistration: 'पंजीकरण',
      panelRowFee: 'परामर्श शुल्क',
      panelRowLanguage: 'उपलब्ध भाषाएँ',
      panelLanguageValue: 'English · मराठी · हिन्दी',
      panelFooter: 'प्रदर्शन प्रारूप — संपादन योग्य रिक्त स्थान',
      stripTimings: 'क्लिनिक का समय',
      stripLocation: 'स्थान',
      stripContact: 'संपर्क',
      stripAppointments: 'अपॉइंटमेंट',
      introEyebrow: 'संस्थान के बारे में',
      introHeading: 'आवश्यक क्लिनिक जानकारी के लिए शांत और सुव्यवस्थित संरचना।',
      introBody:
        'यह प्रोटोटाइप दर्शाता है कि कोई क्लिनिक अपनी सत्यापित जानकारी, चिकित्सक विवरण, प्रदर्शित दरें और रोगी अधिकार अंग्रेज़ी, मराठी और हिंदी में स्पष्ट रूप से कैसे प्रस्तुत कर सकता है।',
      introLink: 'क्लिनिक के बारे में पढ़ें',
      directoryEyebrow: 'प्रमुख अनुभाग',
      directoryHeading: 'मुख्य जानकारी एक नज़र में।',
      cardAboutTitle: 'परिचय',
      cardAboutDesc: 'अवलोकन, परिसर सुविधाएँ, कार्य समय और सामान्य विज़िट नोट्स।',
      cardDoctorsTitle: 'डॉक्टर',
      cardDoctorsDesc: 'योग्यता, विशेषज्ञता और चिकित्सा पंजीकरण संख्या सहित चिकित्सक सूची।',
      cardServicesTitle: 'सेवाएँ',
      cardServicesDesc: 'श्रेणीबद्ध सेवाओं और सुविधाओं की सूची तथा वैकल्पिक शुल्क संदर्भ।',
      cardPricingTitle: 'दर सूची',
      cardPricingDesc: 'मोबाइल और डेस्कटॉप पर आसानी से पढ़ी जा सकने वाली खोज योग्य दर सूची।',
      closingEyebrow: 'पारदर्शिता और रोगी संसाधन',
      closingHeading: 'स्पष्ट दरें और सुलभ रोगी अधिकार।',
      closingBody:
        'प्रकाशन से पहले समीक्षा के लिए तैयार संरचित दर सूची और दस-सूत्रीय सूचनात्मक रोगी अधिकार मार्गदर्शिका देखें।',
      closingPrimary: 'दर सूची देखें',
      closingSecondary: 'रोगी अधिकार',
    },
    about: {
      eyebrow: 'क्लिनिक परिचय',
      heading: 'संस्थान का अवलोकन और व्यावहारिक विवरण।',
      lead: 'क्लिनिक द्वारा अनुमोदित सत्यापित जानकारी के साथ भरने हेतु तैयार संरचित परिचय।',
      overviewTitle: 'क्लिनिक अवलोकन',
      facilitiesTitle: 'सुविधाएँ',
      hoursTitle: 'कार्य समय',
      generalTitle: 'सामान्य जानकारी',
      daysLabel: 'कार्य दिवस',
      hoursLabel: 'समय',
      appointmentsLabel: 'अपॉइंटमेंट',
      registrationLabel: 'संस्थान पंजीकरण',
      addressLabel: 'पता',
      contactLabel: 'संपर्क',
      templateNoteTitle: 'प्रारूप मार्गदर्शन',
      templateNoteBody:
        'इस पृष्ठ पर सभी प्रविष्टियाँ संपादन योग्य रिक्त स्थान हैं। कोई भी इतिहास, अनुभव का दावा या चिकित्सा आँकड़े पूर्व-भरे नहीं गए हैं।',
      facilitySlots: [
        '[सुविधा प्रविष्टि 01 — उदा. प्रतीक्षा क्षेत्र]',
        '[सुविधा प्रविष्टि 02 — उदा. सुगम पहुँच जानकारी]',
        '[सुविधा प्रविष्टि 03 — उदा. स्वागत / सहायता डेस्क]',
        '[सुविधा प्रविष्टि 04 — उदा. अन्य सत्यापित सुविधा]',
      ],
      faqTitle: 'संपादन योग्य विज़िट नोट्स',
      faqs: [
        {
          id: 'about-faq-1',
          question: '[प्रश्न 01 — उदा. परामर्श का समय कैसे पुष्ट करें?]',
          answer: '[उत्तर स्थान — समय या अवकाश की पुष्टि के लिए क्लिनिक की निर्धारित प्रक्रिया जोड़ें।]',
        },
        {
          id: 'about-faq-2',
          question: '[प्रश्न 02 — उदा. आते समय क्या साथ लाएँ?]',
          answer: '[उत्तर स्थान — आवश्यक रिपोर्ट, प्रिस्क्रिप्शन या पहचान संबंधी निर्देश जोड़ें।]',
        },
        {
          id: 'about-faq-3',
          question: '[प्रश्न 03 — उदा. कौन-से भुगतान माध्यम स्वीकार हैं?]',
          answer: '[उत्तर स्थान — नकद, यूपीआई, कार्ड या अन्य स्वीकृत माध्यम निर्दिष्ट करें।]',
        },
      ],
    },
    doctors: {
      eyebrow: 'चिकित्सक निर्देशिका',
      heading: 'चिकित्सक प्रोफ़ाइल और पंजीकरण विवरण।',
      lead: 'स्टॉक फ़ोटो के बिना, केवल स्पष्ट टाइपोग्राफ़ी द्वारा योग्यता और पंजीकरण का प्रस्तुतीकरण।',
      singleNotice:
        'क्लिनिक में एक चिकित्सक हों या एकाधिक, यह लेआउट प्रत्येक स्थिति में संतुलित और पेशेवर दिखता है।',
      labelQualification: 'योग्यता',
      labelSpecialisation: 'विशेषज्ञता',
      labelRegNumber: 'चिकित्सा पंजीकरण संख्या',
      labelHours: 'परामर्श समय',
      labelLanguages: 'संवाद भाषाएँ',
      directoryFooterNote:
        'src/data/doctors.ts में प्रत्येक स्थान को क्लिनिक द्वारा सत्यापित चिकित्सक विवरण से बदलें।',
      contactCta: 'समय की पुष्टि हेतु संपर्क करें',
      countLabel: 'प्रविष्टियाँ',
    },
    services: {
      eyebrow: 'सेवाएँ और सुविधाएँ',
      heading: 'क्लिनिक सेवाओं की सुव्यवस्थित सूची।',
      lead: 'रोगियों को आने से पहले उपलब्ध सेवाओं की स्पष्ट समझ देने हेतु श्रेणीबद्ध प्रविष्टियाँ।',
      allCategories: 'सभी श्रेणियाँ',
      categories: {
        consultation: 'परामर्श',
        diagnostic: 'निदान जाँच',
        procedural: 'प्रक्रियाएँ',
        facility: 'सुविधाएँ',
      },
      labelFee: 'शुल्क संदर्भ',
      labelNotes: 'अतिरिक्त जानकारी',
      optionalFeeHint: 'वैकल्पिक — दर सूची देखें',
      pricingLink: 'पूर्ण दर सूची खोलें',
      emptyCategoryNote: 'इस श्रेणी में अभी कोई प्रविष्टि कॉन्फ़िगर नहीं है।',
    },
    pricing: {
      eyebrow: 'पारदर्शी दर सूची',
      heading: 'प्रदर्शित सेवा शुल्क।',
      lead: 'मोबाइल स्क्रीन पर क्षैतिज स्क्रोल के बिना आसानी से पढ़ी जाने वाली खोज योग्य व श्रेणीबद्ध दर सूची।',
      searchPlaceholder: 'सेवा का नाम या विवरण खोजें…',
      searchLabel: 'दर सूची खोजें',
      allCategories: 'सभी',
      categories: {
        consultation: 'परामर्श',
        diagnostic: 'निदान जाँच',
        procedural: 'प्रक्रियाएँ',
        facility: 'सुविधाएँ',
      },
      colService: 'सेवा का नाम',
      colDescription: 'विवरण',
      colCharge: 'प्रदर्शित शुल्क',
      colUpdated: 'अंतिम अद्यतन',
      lastUpdatedLabel: 'अद्यतन',
      currencyPrefix: '₹',
      resultsSingular: 'प्रविष्टि दिखाई गई',
      resultsPlural: 'प्रविष्टियाँ दिखाई गईं',
      noResultsTitle: 'कोई मिलान प्रविष्टि नहीं मिली',
      noResultsBody: 'खोज शब्द हटाएँ या कोई अन्य श्रेणी फ़िल्टर चुनें।',
      clearFilters: 'फ़िल्टर रीसेट करें',
      rateNoteLabel: 'महत्वपूर्ण नोट',
      rateNote:
        'प्रदर्शित दरें क्लिनिक द्वारा प्रदान और अनुमोदित हैं। किसी भी अतिरिक्त जानकारी की पुष्टि के लिए कृपया क्लिनिक से संपर्क करें।',
      contactPrompt: 'क्लिनिक से संपर्क करें',
    },
    patientRights: {
      eyebrow: 'रोगी अधिकार एवं जानकारी',
      heading: 'सम्मानजनक और पारदर्शी देखभाल की शुरुआत स्पष्ट जानकारी से होती है।',
      lead: 'रोगी जानकारी, गरिमा, बिल की स्पष्टता और शिकायत निवारण के दस प्रमुख विषयों पर सरल भाषा में संदर्भ प्रारूप।',
      noticeTitle: 'सूचनात्मक प्रोटोटाइप सूचना',
      noticeBody:
        'यह पृष्ठ केवल एक सूचनात्मक प्रोटोटाइप है और कानूनी सलाह नहीं है। यह किसी वैधानिक पाठ की नकल नहीं करता और न ही यह दावा करता है कि अकेले यह पृष्ठ कानूनी अनुपालन सुनिश्चित करता है। प्रकाशन से पहले सभी बिंदुओं की लागू अंतिम कानूनों व नियमों से समीक्षा की जानी चाहिए।',
      rightsSectionTitle: 'दस प्रमुख रोगी अधिकार विषय',
      items: [
        {
          number: '01',
          title: 'बीमारी, निदान और प्रस्तावित उपचार के बारे में जानकारी का अधिकार',
          summary:
            'आगे बढ़ने से पहले रोगियों को अपनी स्वास्थ्य स्थिति, प्रस्तावित उपचार योजना और संबंधित विकल्पों के बारे में स्पष्ट जानकारी मिलनी चाहिए।',
        },
        {
          number: '02',
          title: 'उपचार की अनुमानित लागत जानने का अधिकार',
          summary:
            'गैर-आपातकालीन सेवाओं से पहले प्रदर्शित शुल्क और, जहाँ लागू हो, अपेक्षित खर्च का अनुमान रोगियों को बताया जाना चाहिए।',
        },
        {
          number: '03',
          title: 'चिकित्सा रिकॉर्ड देखने और प्रतियाँ प्राप्त करने का अधिकार',
          summary:
            'क्लिनिक की निर्धारित प्रक्रिया और लागू नियमों के अनुरूप रोगी अपने संबंधित रिकॉर्ड, रिपोर्ट और प्रिस्क्रिप्शन की प्रतियाँ माँग सकते हैं।',
        },
        {
          number: '04',
          title: 'लागू आपातकालीन प्रावधानों के अधीन सूचित सहमति या अस्वीकृति का अधिकार',
          summary:
            'प्रस्तावित देखभाल पर निर्णय स्पष्ट चर्चा के बाद होने चाहिए, जिसमें लागू आपातकालीन प्रावधानों के अधीन रोगी की सहमति या अस्वीकृति का सम्मान हो।',
        },
        {
          number: '05',
          title: 'दूसरी चिकित्सा राय (Second Opinion) लेने का अधिकार',
          summary:
            'रोगी स्वतंत्र दूसरी चिकित्सा राय लेने के लिए स्वतंत्र हैं और उस परामर्श हेतु संबंधित रिकॉर्ड माँग सकते हैं।',
        },
        {
          number: '06',
          title: 'निजता, गोपनीयता और गरिमा का अधिकार',
          summary:
            'व्यक्तिगत और चिकित्सा जानकारी को सावधानी से संभाला जाना चाहिए और प्रत्येक रोगी के साथ निजता, सम्मान और गरिमा का व्यवहार होना चाहिए।',
        },
        {
          number: '07',
          title: 'बिना भेदभाव के उपचार का अधिकार',
          summary:
            'किसी भी गैरकानूनी भेदभाव के बिना सभी रोगियों को निष्पक्ष और सम्मानजनक देखभाल मिलनी चाहिए।',
        },
        {
          number: '08',
          title: 'शुल्कों की जानकारी और मदवार (Itemised) बिल प्राप्त करने का अधिकार',
          summary:
            'रोगियों को लागू शुल्कों की स्पष्ट जानकारी और प्रदान की गई सेवाओं का मदवार बिल प्राप्त होना चाहिए।',
        },
        {
          number: '09',
          title: 'डिस्चार्ज समरी या डिस्चार्ज कार्ड प्राप्त करने का अधिकार',
          summary:
            'जहाँ भर्ती या डे-केअर उपचार लागू हो, रोगियों को फॉलो-अप मार्गदर्शन सहित लिखित डिस्चार्ज समरी या कार्ड दिया जाना चाहिए।',
        },
        {
          number: '10',
          title: 'शिकायत दर्ज करने और निवारण प्रक्रिया की जानकारी पाने का अधिकार',
          summary:
            'रोगियों को यह जानकारी होनी चाहिए कि चिंता या शिकायत कैसे दर्ज की जाए और क्लिनिक उसका समाधान किस प्रक्रिया से करता है।',
        },
      ],
      grievanceEyebrow: 'रोगी शिकायत निवारण',
      grievanceTitle: 'शिकायत एवं निवारण डेस्क',
      grievanceLead:
        'इस पृष्ठ को प्रकाशित करने से पहले नामित संपर्क व्यक्ति, शिकायत दर्ज करने की विधि और प्रतिक्रिया प्रक्रिया निर्धारित करें।',
      grievanceOfficerLabel: 'नामित संपर्क',
      grievanceMethodLabel: 'दर्ज करने की विधि',
      grievanceResponseLabel: 'अपेक्षित प्रतिक्रिया प्रक्रिया',
      faqTitle: 'अतिरिक्त नोट्स (संपादन योग्य)',
      faqs: [
        {
          id: 'rights-faq-1',
          question: 'इन बिंदुओं को संपादन योग्य क्यों रखा गया है?',
          answer:
            'प्रत्येक क्लिनिक को प्रकाशन से पहले अपनी कार्यप्रणाली और लागू राज्य व राष्ट्रीय नियमों के अनुसार अंतिम शब्दावली की समीक्षा करनी चाहिए।',
        },
        {
          id: 'rights-faq-2',
          question: 'क्या यह पृष्ठ क्षेत्रीय भाषाओं में उपलब्ध हो सकता है?',
          answer:
            'हाँ। इस प्रोटोटाइप में अंग्रेज़ी, मराठी और हिंदी पाठ एक केंद्रीय अनुवाद फ़ाइल में रखे गए हैं ताकि संपादन और समीक्षा आसान रहे।',
        },
      ],
    },
    regulatory: {
      eyebrow: 'नियामक संदर्भ',
      heading: 'नियामक संदर्भ',
      lead: 'सुलभ स्वास्थ्य सेवा जानकारी और पारदर्शी दरों के महत्व के पीछे के विधायी संदर्भ को देखें।',
      emptySlotHint: 'आधिकारिक दस्तावेज़ पृष्ठ प्रतीक्षित',
      viewDocument: 'दस्तावेज़ देखें',
      openOriginalPdf: 'मूल PDF खोलें',
      disclaimerLabel: 'अस्वीकरण',
      disclaimer:
        'सूचनात्मक उद्देश्य हेतु विधायी संदर्भ। प्रयोज्यता और प्रारंभ की तिथि आधिकारिक अधिसूचनाओं एवं लागू नियमों से सत्यापित की जानी चाहिए।',
      modalClose: 'पूर्वावलोकन बंद करें',
      modalEmptyHeading: 'अभी कोई आधिकारिक दस्तावेज़ फ़ाइल संलग्न नहीं है',
      modalEmptyBody:
        'सटीकता बनाए रखने के लिए यह प्रोटोटाइप काल्पनिक या पुनर्निर्मित कानूनी पृष्ठ नहीं दिखाता है। वास्तविक स्कैन या पृष्ठ छवि public/documents/ में रखें और src/data/documents.ts में जोड़ें।',
      modalFileHint: 'अपेक्षित कॉन्फ़िगरेशन फ़ील्ड: src/data/documents.ts में imageUrl और pdfUrl',
      pdfNotAttachedToast: 'मूल PDF अभी संलग्न नहीं की गई है। कृपया src/data/documents.ts में फ़ाइल पथ जोड़ें।',
    },
    contact: {
      eyebrow: 'संपर्क और दिशा-निर्देश',
      heading: 'क्लिनिक से सीधे संपर्क करें।',
      lead: 'क्लिनिक का सत्यापित विवरण जुड़ते ही सक्रिय होने वाले स्थान, संपर्क और समय के रिक्त स्थान।',
      detailsTitle: 'क्लिनिक संपर्क विवरण',
      labelClinic: 'संस्थान',
      labelAddress: 'पता',
      labelPhone: 'संपर्क नंबर',
      labelEmail: 'ईमेल पता',
      labelHours: 'कार्य समय',
      btnCall: 'कॉल करें',
      btnWhatsApp: 'व्हाट्सऐप',
      btnEmail: 'ईमेल',
      btnDirections: 'दिशा-निर्देश',
      mapTitle: 'स्थान और मानचित्र',
      mapInactiveTitle: 'पता जोड़ने पर मानचित्र सक्रिय होगा',
      mapInactiveBody:
        'इस प्रोटोटाइप में कोई नमूना स्थान या निर्देशांक नहीं हैं। लाइव मानचित्र सक्षम करने के लिए src/data/clinicConfig.ts में सत्यापित पता और mapEmbedUrl जोड़ें।',
      mapConfigHint: 'कॉन्फ़िगरेशन कुंजी: clinicConfig.mapEmbedUrl',
      placeholderActionToast:
        'प्रोटोटाइप प्लेसहोल्डर — src/data/clinicConfig.ts में वास्तविक विवरण जोड़ते ही यह क्रिया सक्रिय हो जाएगी।',
    },
    privacy: {
      eyebrow: 'गोपनीयता नीति प्लेसहोल्डर',
      heading: 'गोपनीयता नीति',
      lead: 'क्लिनिक की स्वीकृत गोपनीयता और वेबसाइट सूचना नीति के लिए संरचित पृष्ठ।',
      sections: [
        {
          title: '1. प्रोटोटाइप सूचना',
          body: 'यह प्रदर्शन वेबसाइट कोई व्यक्तिगत जानकारी, रोगी रिकॉर्ड, फ़ॉर्म सबमिशन या विश्लेषण डेटा एकत्र नहीं करती है। भाषा चयन केवल आपके ब्राउज़र में स्थानीय रूप से सहेजा जाता है।',
        },
        {
          title: '2. क्लिनिक-विशिष्ट नीति',
          body: '[इस अनुभाग को क्लिनिक की अनुमोदित गोपनीयता नीति से बदलें जिसमें संपर्क पूछताछ या क्लिनिक रिकॉर्ड की सुरक्षा और प्रबंधन का विवरण हो।]',
        },
        {
          title: '3. गोपनीयता संपर्क',
          body: '[प्रकाशन से पहले नामित गोपनीयता संपर्क व्यक्ति, ईमेल पता और क्लिनिक का डाक पता यहाँ जोड़ें।]',
        },
      ],
    },
    footer: {
      prototypeNote:
        'रिक्त और संपादन योग्य क्लिनिक प्लेसहोल्डर दर्शाने वाला प्रदर्शन प्रोटोटाइप। इसमें किसी वास्तविक क्लिनिक का डेटा नहीं है।',
      quickLinks: 'नेविगेशन',
      contactTitle: 'क्लिनिक जानकारी',
      patientRightsLink: 'रोगी अधिकार',
      privacyLink: 'गोपनीयता नीति',
      copyrightPrefix: '©',
      copyrightSuffix: 'सर्वाधिकार सुरक्षित।',
      credit: 'Digital experience by AVYON',
    },
  },
};
