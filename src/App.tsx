import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import ScrollToTop from './components/ScrollToTop';
import GlobalBackground from './components/GlobalBackground';
import SEO from './components/SEO';
import Loader from './components/Loader';

// Lazy load pages for code splitting with better chunk names
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const RiderApp = lazy(() => import('./pages/RiderApp'));
const DriverApp = lazy(() => import('./pages/DriverApp'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const Chatbot = lazy(() => import('./components/Chatbot'));

function App() {
  return (
    <Router>
      <SEO />
      <GlobalBackground />
      <ScrollToTop />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rider-app" element={<RiderApp />} />
          <Route path="/driver-app" element={<DriverApp />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
        </Routes>
        <Chatbot />
      </Suspense>
    </Router>
  );
}

export default App;
