import { useEffect, useState, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import SEO from '../components/SEO';

// Lazy load heavy components for better performance
const StatsByNumbers = lazy(() => import('../components/StatsByNumbers'));
const BookRidesSection = lazy(() => import('../components/BookRidesSection'));
const RideSharingSimple = lazy(() => import('../components/RideSharingSimple'));
const Services = lazy(() => import('../components/Services'));
const Captain = lazy(() => import('../components/Captain'));
const Features = lazy(() => import('../components/Features'));
const SchoolTracking = lazy(() => import('../components/SchoolTracking'));
const HowItWorks = lazy(() => import('../components/HowItWorks'));
const Carousel = lazy(() => import('../components/Carousel'));
const Testimonials = lazy(() => import('../components/Testimonials'));
const EarnWithGauva = lazy(() => import('../components/EarnWithGauva'));
const LovedByThousands = lazy(() => import('../components/LovedByThousands'));
const DownloadAppSection = lazy(() => import('../components/DownloadAppSection'));
const Offers = lazy(() => import('../components/Offers'));
const CTABanner = lazy(() => import('../components/CTABanner'));
const Contact = lazy(() => import('../components/Contact'));

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Handle hash navigation when component mounts or hash changes
  useEffect(() => {
    if (location.hash) {
      const scrollToHash = () => {
        const element = document.querySelector(location.hash);
        if (element) {
          const offset = 90; // Account for fixed navbar
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;

          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: 'smooth'
          });
        }
      };

      // Wait for loader and components to render
      const timer = setTimeout(() => {
        scrollToHash();
        // Retry after a short delay in case components are still loading
        setTimeout(scrollToHash, 200);
      }, showLoader ? 1200 : 300);
      
      return () => clearTimeout(timer);
    }
  }, [location.hash, showLoader]);

  return (
    <>
      <SEO
        title="GAUVA - Smart Mobility for Rural India | School Bus Tracking & Ride Booking App"
        description="GAUVA brings smart mobility to rural India. Track school buses in real-time, book bike, auto, and cab rides instantly. Live GPS tracking, safety alerts, transparent pricing. Available in Amalapuram and nearby towns."
        keywords="GAUVA, rural mobility, school bus tracking, ride booking, bike taxi, auto rickshaw, cab booking, GPS tracking, Amalapuram, rural transport, smart mobility India, bus tracking app, ride sharing, parcel delivery, 50-100% cashback offers"
        image="/assest/gauva%20services%20app.png"
      />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 relative">
        {showLoader && <Loader />}
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <Suspense fallback={<div className="h-20" />}>
            <StatsByNumbers />
            <BookRidesSection />
            <RideSharingSimple />
            <Services />
            <Offers />
            <Captain />
            <Features />
            <SchoolTracking />
            <HowItWorks />
            <Carousel />
            <Testimonials />
            <EarnWithGauva />
            <LovedByThousands />
            <DownloadAppSection />
            <CTABanner />
            <Contact />
          </Suspense>
          <Footer />
        </div>
      </div>
    </>
  );
}

