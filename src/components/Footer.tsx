import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, Download, Smartphone, Users, Shield, ArrowRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement> | React.TouchEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    const scrollToSection = (hash: string) => {
      requestAnimationFrame(() => {
        const element = document.querySelector(hash);
        if (element) {
          const offset = 80; // Account for fixed navbar (reduced for mobile)
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;

          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: 'smooth'
          });
          // Update URL hash
          window.history.pushState(null, '', hash);
        } else {
          // Retry if element not found (might be lazy loaded)
          setTimeout(() => {
            const retryElement = document.querySelector(hash);
            if (retryElement) {
              const offset = 80;
              const elementPosition = retryElement.getBoundingClientRect().top;
              const offsetPosition = elementPosition + window.pageYOffset - offset;
              window.scrollTo({
                top: Math.max(0, offsetPosition),
                behavior: 'smooth'
              });
              window.history.pushState(null, '', hash);
            }
          }, 200);
        }
      });
    };
    
    if (location.pathname !== '/') {
      // If not on home page, navigate to home with hash
      navigate('/' + hash);
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        scrollToSection(hash);
      }, 400);
    } else {
      // If already on home page, just scroll
      scrollToSection(hash);
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(57,111,151,0.3) 0, transparent 50%), radial-gradient(circle at 80% 80%, rgba(145,48,174,0.3) 0, transparent 50%)`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 py-10 xs:py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 xs:gap-8 sm:gap-8 lg:gap-12 mb-6 xs:mb-8 sm:mb-12">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center shadow-lg">
                <img
                  src="/assest/gauva%20logo.webp"
                  alt="Gauva Logo"
                  className="h-6 w-6 sm:h-8 sm:w-8 object-contain"
                />
              </div>
              <span className="text-xl sm:text-2xl font-bold text-white">Gauva</span>
            </div>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-md">
              Making travel safer and smarter for rural India. Track buses, book rides, and stay connected with GAUVA—your trusted mobility partner.
            </p>
            
            {/* Download App Buttons */}
            <div className="space-y-3">
              <a
                href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-start to-brand-end text-white px-5 xs:px-6 py-3 xs:py-3.5 sm:py-3 rounded-full font-semibold text-sm xs:text-base sm:text-base hover:shadow-lg hover:scale-105 transition-all duration-300 group w-full sm:w-auto justify-center min-h-[44px] touch-manipulation"
              >
                <Download size={16} className="xs:w-[18px] xs:h-[18px] sm:w-[18px] sm:h-[18px]" />
                <span>Download App</span>
                <ArrowRight size={14} className="xs:w-4 xs:h-4 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Social Media */}
            <div className="flex gap-3 pt-2">
              <a 
                href="#" 
                className="w-11 h-11 xs:w-12 xs:h-12 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-brand-start hover:scale-110 transition-all duration-300 border border-gray-700 hover:border-brand-start touch-manipulation min-h-[44px] min-w-[44px]"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://www.instagram.com/reel/DPEGU1tCTli/?utm_source=ig_web_button_share_sheet&igsh=MzRlODBiNWFlZA==" 
                target="_blank" 
                rel="noreferrer" 
                className="w-11 h-11 xs:w-12 xs:h-12 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-brand-start hover:scale-110 transition-all duration-300 border border-gray-700 hover:border-brand-start touch-manipulation min-h-[44px] min-w-[44px]"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="#" 
                className="w-11 h-11 xs:w-12 xs:h-12 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-brand-start hover:scale-110 transition-all duration-300 border border-gray-700 hover:border-brand-start touch-manipulation min-h-[44px] min-w-[44px]"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="#" 
                className="w-11 h-11 xs:w-12 xs:h-12 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-brand-start hover:scale-110 transition-all duration-300 border border-gray-700 hover:border-brand-start touch-manipulation min-h-[44px] min-w-[44px]"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Users size={20} className="text-brand-start" />
              Company
            </h3>
            <ul className="space-y-2 xs:space-y-3">
              <li>
                <Link to="/about" className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px]">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleAnchorClick(e, '#services')} className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px] cursor-pointer">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Services</span>
                </a>
              </li>
              <li>
                <a href="#features" onClick={(e) => handleAnchorClick(e, '#features')} className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px] cursor-pointer">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Features</span>
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px]">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Apps & Services */}
          <div className="relative">
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Smartphone size={20} className="text-brand-start" />
              Apps & Services
            </h3>
            <ul className="space-y-2 xs:space-y-3">
              <li>
                <Link to="/rider-app" className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px]">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Rider</span>
                </Link>
              </li>
              <li>
                <Link to="/driver-app" className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px]">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Driver</span>
                </Link>
              </li>
              <li>
                <a href="#tracking" onClick={(e) => handleAnchorClick(e, '#tracking')} className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px] cursor-pointer">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>School Bus Tracking</span>
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleAnchorClick(e, '#services')} className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px] cursor-pointer">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>All Services</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Shield size={20} className="text-brand-start" />
              Support & Legal
            </h3>
            <ul className="space-y-2 xs:space-y-3">
              <li>
                <Link to="/contact" className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px]">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Help Center</span>
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px]">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px]">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Terms & Conditions</span>
                </Link>
              </li>
              <li>
                <a href="#features" onClick={(e) => handleAnchorClick(e, '#features')} className="hover:text-brand-start active:text-brand-start transition-colors duration-300 flex items-center gap-2 group py-2 touch-manipulation min-h-[44px] cursor-pointer">
                  <span className="w-1.5 h-1.5 bg-brand-start rounded-full opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0"></span>
                  <span>Safety</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail size={18} className="text-white" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Email</h4>
              <a href="mailto:support@gauva.com" className="text-gray-400 hover:text-brand-start transition-colors text-sm">
                support@gauva.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone size={18} className="text-white" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Phone</h4>
              <a href="tel:+917095591373" className="text-gray-400 hover:text-brand-start transition-colors text-sm">
                +91 7095591373
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-white" />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">Address</h4>
              <p className="text-gray-400 text-sm">
                RTC Complex, Amalapuram<br />
                Andhra Pradesh, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <p className="text-gray-400 text-sm text-center sm:text-left">
                © 2024 <span className="text-brand-start font-semibold">GAUVA</span>. All rights reserved.
              </p>
              <span className="hidden sm:inline text-gray-600">•</span>
              <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
                Built with ❤️ for rural India
            </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
              <Link to="/privacy-policy" className="text-gray-400 hover:text-brand-start transition-colors duration-300">
                Privacy
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/terms" className="text-gray-400 hover:text-brand-start transition-colors duration-300">
                Terms
              </Link>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-brand-start transition-colors duration-300">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
