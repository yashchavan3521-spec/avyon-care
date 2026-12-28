import type { RegulatoryDocumentEntry } from '../types';

/**
 * REGULATORY REFERENCE — DOCUMENT PREVIEW SLOTS
 * ----------------------------------------------------------------------------
 * No fabricated screenshots or recreated legal text are included.
 * Supply real page previews and the original PDF under `public/documents/`
 * and populate `imageUrl` and `pdfUrl` below.
 */
export const regulatoryDocuments: RegulatoryDocumentEntry[] = [
  {
    id: 'doc-1',
    pageLabel: {
      en: 'Document Slot 01',
      mr: 'दस्तऐवज जागा ०१',
      hi: 'दस्तावेज़ स्थान 01',
    },
    title: {
      en: '[Supplied Page Title — e.g. Display of Rates]',
      mr: '[प्रदान केलेल्या पृष्ठाचे शीर्षक — उदा. दर फलक प्रदर्शन]',
      hi: '[प्रदान किए गए पृष्ठ का शीर्षक — उदा. दर सूची प्रदर्शन]',
    },
    caption: {
      en: 'Placeholder for an official page image from the Maharashtra Clinical Establishments Registration and Regulation Bill, 2026.',
      mr: 'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स रजिस्ट्रेशन अँड रेग्युलेशन बिल, २०२६ मधील अधिकृत पृष्ठ प्रतिमेसाठी राखीव जागा.',
      hi: 'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स रजिस्ट्रेशन एंड रेगुलेशन बिल, 2026 के आधिकारिक पृष्ठ की छवि के लिए आरक्षित स्थान।',
    },
    imageUrl: null,
    pdfUrl: null,
  },
  {
    id: 'doc-2',
    pageLabel: {
      en: 'Document Slot 02',
      mr: 'दस्तऐवज जागा ०२',
      hi: 'दस्तावेज़ स्थान 02',
    },
    title: {
      en: '[Supplied Page Title — e.g. Patient Information]',
      mr: '[प्रदान केलेल्या पृष्ठाचे शीर्षक — उदा. रुग्ण माहिती]',
      hi: '[प्रदान किए गए पृष्ठ का शीर्षक — उदा. रोगी जानकारी]',
    },
    caption: {
      en: 'Placeholder for an official page image illustrating accessible clinic records and information provisions.',
      mr: 'सुलभ क्लिनिक नोंदी आणि माहिती तरतुदी दर्शविणाऱ्या अधिकृत पृष्ठ प्रतिमेसाठी राखीव जागा.',
      hi: 'सुलभ क्लिनिक रिकॉर्ड और सूचना प्रावधानों को दर्शाने वाले आधिकारिक पृष्ठ की छवि के लिए आरक्षित स्थान।',
    },
    imageUrl: null,
    pdfUrl: null,
  },
  {
    id: 'doc-3',
    pageLabel: {
      en: 'Document Slot 03',
      mr: 'दस्तऐवज जागा ०३',
      hi: 'दस्तावेज़ स्थान 03',
    },
    title: {
      en: '[Supplied Page Title — e.g. Registration Details]',
      mr: '[प्रदान केलेल्या पृष्ठाचे शीर्षक — उदा. नोंदणी तपशील]',
      hi: '[प्रदान किए गए पृष्ठ का शीर्षक — उदा. पंजीकरण विवरण]',
    },
    caption: {
      en: 'Placeholder for an official page image relating to registration display and grievance references.',
      mr: 'नोंदणी प्रदर्शन आणि तक्रार निवारण संदर्भांशी संबंधित अधिकृत पृष्ठ प्रतिमेसाठी राखीव जागा.',
      hi: 'पंजीकरण प्रदर्शन और शिकायत निवारण संदर्भ से संबंधित आधिकारिक पृष्ठ की छवि के लिए आरक्षित स्थान।',
    },
    imageUrl: null,
    pdfUrl: null,
  },
];
