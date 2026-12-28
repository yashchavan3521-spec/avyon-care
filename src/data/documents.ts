import type { RegulatoryDocumentEntry } from '../types';

const DOCS_BASE = `${import.meta.env.BASE_URL}documents`;
const BILL_PDF_URL = `${DOCS_BASE}/maharashtra-clinical-establishments-bill-2026.pdf`;

/**
 * REGULATORY REFERENCE — OFFICIAL EXCERPTS
 * ----------------------------------------------------------------------------
 * Contains verbatim cropped screenshots from L. A. Bill No. LI of 2026
 * (Maharashtra Clinical Establishments (Registration and Regulation) Act, 2026),
 * as passed by the Legislative Assembly (16 Dec 2026) and Legislative Council
 * (17 Dec 2026), together with the original supplied PDF.
 */
export const regulatoryDocuments: RegulatoryDocumentEntry[] = [
  {
    id: 'section-11',
    pageLabel: {
      en: 'Section 11 · Pages 8–9',
      mr: 'कलम ११ · पृष्ठे ८–९',
      hi: 'धारा 11 · पृष्ठ 8–9',
    },
    title: {
      en: 'Display of rates and necessary information',
      mr: 'दर आणि आवश्यक माहितीचे प्रदर्शन',
      hi: 'दरों और आवश्यक जानकारी का प्रदर्शन',
    },
    caption: {
      en: 'Verbatim excerpt from L. A. Bill No. LI of 2026 covering conspicuous display of registration certificate, rate list (in Marathi, Hindi, English, and on website), practitioner details, itemised billing, and written consent for additional charges.',
      mr: 'नोंदणी प्रमाणपत्र, दर पत्रक (मराठी, हिंदी, इंग्रजी आणि संकेतस्थळावर), डॉक्टरांचा तपशील, तपशीलवार बिल आणि अतिरिक्त शुल्कासाठी लेखी संमती याबाबत एल. ए. बिल क्र. LI/२०२६ मधील मूळ उतारा.',
      hi: 'पंजीकरण प्रमाणपत्र, दर सूची (मराठी, हिंदी, अंग्रेज़ी व वेबसाइट पर), चिकित्सक विवरण, मदवार बिल और अतिरिक्त शुल्क के लिए लिखित सहमति से संबंधित एल. ए. बिल सं. LI/2026 का मूल उद्धरण।',
    },
    imageUrl: `${DOCS_BASE}/section-11.png`,
    pdfUrl: `${BILL_PDF_URL}#page=8`,
  },
  {
    id: 'section-13',
    pageLabel: {
      en: 'Section 13 · Pages 9–10',
      mr: 'कलम १३ · पृष्ठे ९–१०',
      hi: 'धारा 13 · पृष्ठ 9–10',
    },
    title: {
      en: 'Charter of patients’ rights',
      mr: 'रुग्णांच्या हक्कांची सनद',
      hi: 'रोगियों के अधिकारों का चार्टर',
    },
    caption: {
      en: 'Verbatim excerpt from L. A. Bill No. LI of 2026 setting out clauses (a) to (k) of patients’ rights, prescribed enforcement, and mandatory display in Marathi, Hindi, and English languages.',
      mr: 'रुग्ण हक्कांची कलमे (a) ते (k), अंमलबजावणीची पद्धत आणि मराठी, हिंदी व इंग्रजी भाषांत अनिवार्य प्रदर्शनाबाबत एल. ए. बिल क्र. LI/२०२६ मधील मूळ उतारा.',
      hi: 'रोगी अधिकारों के खंड (a) से (k), प्रवर्तन की विधि तथा मराठी, हिंदी व अंग्रेज़ी में अनिवार्य प्रदर्शन से संबंधित एल. ए. बिल सं. LI/2026 का मूल उद्धरण।',
    },
    imageUrl: `${DOCS_BASE}/section-13.png`,
    pdfUrl: `${BILL_PDF_URL}#page=9`,
  },
];
