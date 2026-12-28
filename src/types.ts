export type Language = 'en' | 'mr' | 'hi';

export interface LocalizedText {
  en: string;
  mr: string;
  hi: string;
}

export interface ClinicConfig {
  /**
   * Leave null in prototype mode. Replace with real values when onboarding a clinic.
   * Actions (Call, WhatsApp, Email, Directions, Map) automatically activate when set.
   */
  clinicName: string | null;
  tagline: LocalizedText | null;
  registrationId: string | null;
  address: string | null;
  cityState: string | null;
  phone: string | null;
  whatsappNumber: string | null;
  email: string | null;
  workingHours: string | null;
  workingDays: string | null;
  appointmentNote: string | null;
  mapEmbedUrl: string | null;
  directionsUrl: string | null;
  grievanceOfficer: string | null;
  grievanceMethod: string | null;
  grievanceResponseProcess: string | null;
  lastUpdated: string | null;
}

export interface DoctorEntry {
  id: string;
  name: string | null;
  qualification: string | null;
  specialisation: string | null;
  registrationNumber: string | null;
  consultationHours: string | null;
  languagesSpoken: string | null;
}

export type ServiceCategoryKey = 'consultation' | 'diagnostic' | 'procedural' | 'facility';

export interface ServiceEntry {
  id: string;
  category: ServiceCategoryKey;
  name: string | null;
  description: LocalizedText | null;
  fee: string | null;
  notes: LocalizedText | null;
}

export interface PricingEntry {
  id: string;
  category: ServiceCategoryKey;
  serviceName: string | null;
  description: LocalizedText | null;
  amount: string | null;
  lastUpdated: string | null;
}

export interface RegulatoryDocumentEntry {
  id: string;
  pageLabel: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  /**
   * Place supplied scan/image files under `public/documents/` and set the path here
   * (e.g., `/documents/bill-page-1.png`). Leave null to show the empty placeholder frame.
   */
  imageUrl: string | null;
  /**
   * Place the official supplied PDF under `public/documents/` and set the path here.
   */
  pdfUrl: string | null;
}
