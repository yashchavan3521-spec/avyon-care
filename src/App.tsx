import { useCallback, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LanguageProvider } from './i18n/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { HomePage } from './pages/HomePage';
import { PatientRightsPage } from './pages/PatientRightsPage';
import { PricingPage } from './pages/PricingPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicesPage } from './pages/ServicesPage';

function AppRoutes() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const handleDismiss = useCallback(() => {
    setToastMessage(null);
  }, []);

  return (
    <Layout toastMessage={toastMessage} onDismissToast={handleDismiss}>
      <Routes>
        <Route path="/" element={<HomePage onNotify={handleNotify} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/patient-rights" element={<PatientRightsPage onNotify={handleNotify} />} />
        <Route path="/contact" element={<ContactPage onNotify={handleNotify} />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </LanguageProvider>
  );
}

export default App;
