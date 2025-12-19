import { Menu, X, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isLegalDropdownOpen, setIsLegalDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const legalDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const mobileServicesDropdownRef = useRef<HTMLDivElement>(null);
  const mobileLegalDropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isOpen]);

  // Close desktop dropdowns when clicking outside (only when mobile menu is closed)
  useEffect(() => {
    if (isOpen) return;
    
    const handleDesktopClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setIsDropdownOpen(false);
      }
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(target)) {
        setIsServicesDropdownOpen(false);
      }
      if (legalDropdownRef.current && !legalDropdownRef.current.contains(target)) {
        setIsLegalDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleDesktopClickOutside);
    document.addEventListener('touchstart', handleDesktopClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleDesktopClickOutside);
      document.removeEventListener('touchstart', handleDesktopClickOutside);
    };
  }, [isOpen]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement> | React.TouchEvent<HTMLAnchorElement | HTMLButtonElement>, hash: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Close all menus immediately
    setIsOpen(false);
    setIsDropdownOpen(false);
    setIsServicesDropdownOpen(false);
    setIsLegalDropdownOpen(false);
    
    const scrollToSection = (hash: string) => {
      // Use requestAnimationFrame for better performance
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
    <nav className={`fixed w-full bg-white z-[100] border-b border-gray-200 transition-all duration-500 ${
      scrolled ? 'shadow-xl' : 'shadow-md'
    }`}>
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 xs:h-16 sm:h-16 md:h-20">
          <Link to="/" className="flex items-center space-x-1.5 xs:space-x-2 touch-manipulation min-h-[44px] flex-shrink-0">
            <img
              src="/assest/gauva%20logo.webp"
              alt="Gauva Logo"
              className="h-7 w-7 xs:h-8 xs:w-8 sm:h-8 sm:w-8 md:h-10 md:w-10 object-contain flex-shrink-0"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <span className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-900 whitespace-nowrap">Gauva</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                <a 
                  href="#home" 
                  onClick={(e) => handleAnchorClick(e, '#home')}
                  className="text-gray-700 hover:text-brand-start transition-colors duration-300 cursor-pointer py-2 px-1 text-sm lg:text-base font-medium whitespace-nowrap"
                >
                  Home
                </a>
                <a 
                  href="#offers" 
                  onClick={(e) => handleAnchorClick(e, '#offers')}
                  className="text-gray-700 hover:text-brand-start transition-colors duration-300 cursor-pointer py-2 px-1 text-sm lg:text-base font-medium whitespace-nowrap"
                >
                  Offers
                </a>
                <Link
                  to="/about"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="text-gray-700 hover:text-brand-start transition-colors duration-300 py-2 px-1 text-sm lg:text-base font-medium whitespace-nowrap"
                >
                  About Us
                </Link>
            
            {/* Apps & Features Dropdown Menu */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-brand-start transition-colors duration-300 py-2 px-1 text-sm lg:text-base font-medium whitespace-nowrap"
              >
                <span>Apps & Features</span>
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-300 flex-shrink-0 ${isDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-fade-in">
                  <Link
                    to="/rider-app"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:bg-brand-start/10 hover:text-brand-start transition-colors duration-200"
                  >
                    Rider
                  </Link>
                  <Link
                    to="/driver-app"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:bg-brand-start/10 hover:text-brand-start transition-colors duration-200"
                  >
                    Driver
                  </Link>
                  <a 
                    href="#features" 
                    onClick={(e) => {
                      handleAnchorClick(e, '#features');
                      setIsDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:bg-brand-start/10 hover:text-brand-start transition-colors duration-200 cursor-pointer"
                  >
                    Features
                  </a>
                </div>
              )}
            </div>
            
            {/* Services Dropdown Menu */}
            <div className="relative" ref={servicesDropdownRef}>
              <button
                onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-brand-start transition-colors duration-300 py-2 px-1 text-sm lg:text-base font-medium whitespace-nowrap"
              >
                <span>Services</span>
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-300 flex-shrink-0 ${isServicesDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-fade-in">
                  <a 
                    href="#services" 
                    onClick={(e) => {
                      handleAnchorClick(e, '#services');
                      setIsServicesDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:bg-brand-start/10 hover:text-brand-start transition-colors duration-200 cursor-pointer"
                  >
                    Services
                  </a>
                  <a 
                    href="#tracking" 
                    onClick={(e) => {
                      handleAnchorClick(e, '#tracking');
                      setIsServicesDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:bg-brand-start/10 hover:text-brand-start transition-colors duration-200 cursor-pointer"
                  >
                    School Bus Tracking
                  </a>
                </div>
              )}
            </div>
            <Link
              to="/contact"
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="text-gray-700 hover:text-brand-start transition-colors duration-300 py-2 px-1 text-sm lg:text-base font-medium whitespace-nowrap"
            >
              Contact
            </Link>
            {/* Legal Dropdown Menu */}
            <div className="relative" ref={legalDropdownRef}>
              <button
                onClick={() => setIsLegalDropdownOpen(!isLegalDropdownOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-brand-start transition-colors duration-300 py-2 px-1 text-sm lg:text-base font-medium whitespace-nowrap"
              >
                <span>Legal</span>
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-300 flex-shrink-0 ${isLegalDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isLegalDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-fade-in">
                  <Link
                    to="/privacy-policy"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsLegalDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:bg-brand-start/10 hover:text-brand-start transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsLegalDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:bg-brand-start/10 hover:text-brand-start transition-colors duration-200"
                  >
                    Terms & Conditions
                  </Link>
                </div>
              )}
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
              className="bg-gradient-to-r from-brand-start to-brand-end text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-full font-semibold text-sm lg:text-base hover:shadow-lg hover:scale-105 transition-all duration-300 whitespace-nowrap flex items-center justify-center min-h-[40px] flex-shrink-0"
              target="_blank"
              rel="noreferrer"
            >
              Download App
            </a>
          </div>

          <button 
            type="button"
            className="md:hidden flex items-center justify-center text-gray-700 p-2.5 touch-manipulation min-h-[44px] min-w-[44px] relative z-[101] active:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} className="flex-shrink-0" /> : <Menu size={24} className="flex-shrink-0" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden fixed inset-0 z-[99]" style={{ top: '3.5rem' }}>
          {/* Backdrop overlay */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            onTouchEnd={(e) => {
              e.preventDefault();
              setIsOpen(false);
            }}
          />
          {/* Mobile menu */}
          <div 
            ref={mobileMenuRef}
            className="fixed inset-x-0 top-0 bg-white border-t border-gray-200 shadow-2xl max-h-[calc(100vh-3.5rem)] overflow-y-auto overscroll-contain animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            <div className="px-4 pt-4 pb-6 space-y-1 bg-white">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAnchorClick(e, '#home');
              }}
              className="w-full text-left block text-gray-700 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3.5 px-3 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
            >
              Home
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAnchorClick(e, '#offers');
              }}
              className="w-full text-left block text-gray-700 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3.5 px-3 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
            >
              Offers
            </button>
            <Link
              to="/about"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsOpen(false);
                setIsDropdownOpen(false);
                setIsServicesDropdownOpen(false);
                setIsLegalDropdownOpen(false);
                navigate('/about');
              }}
              className="w-full text-left block text-gray-700 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3.5 px-3 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
            >
              About Us
            </Link>
            
            {/* Mobile Apps & Features Dropdown */}
            <div ref={mobileDropdownRef}>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDropdownOpen(!isDropdownOpen);
                }}
                className="flex items-center justify-between w-full text-gray-700 hover:text-brand-start active:text-brand-start transition-colors py-3.5 px-3 touch-manipulation min-h-[44px]"
              >
                <span>Apps & Features</span>
                <ChevronDown 
                  size={18} 
                  className={`transition-transform duration-300 flex-shrink-0 ${isDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isDropdownOpen && (
                <div className="ml-4 mt-2 space-y-1 animate-fade-in">
                  <Link
                    to="/rider-app"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsOpen(false);
                      setIsDropdownOpen(false);
                      setIsServicesDropdownOpen(false);
                      setIsLegalDropdownOpen(false);
                      navigate('/rider-app');
                    }}
                    className="w-full text-left block text-gray-600 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3 px-2 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
                  >
                    Rider
                  </Link>
                  <Link
                    to="/driver-app"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsOpen(false);
                      setIsDropdownOpen(false);
                      setIsServicesDropdownOpen(false);
                      setIsLegalDropdownOpen(false);
                      navigate('/driver-app');
                    }}
                    className="w-full text-left block text-gray-600 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3 px-2 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
                  >
                    Driver
                  </Link>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAnchorClick(e, '#features');
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left block text-gray-600 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3 px-2 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
                  >
                    Features
                  </button>
                </div>
              )}
            </div>
            
            {/* Mobile Services Dropdown */}
            <div ref={mobileServicesDropdownRef}>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsServicesDropdownOpen(!isServicesDropdownOpen);
                }}
                className="flex items-center justify-between w-full text-gray-700 hover:text-brand-start active:text-brand-start transition-colors py-3.5 px-3 touch-manipulation min-h-[44px]"
              >
                <span>Services</span>
                <ChevronDown 
                  size={18} 
                  className={`transition-transform duration-300 flex-shrink-0 ${isServicesDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isServicesDropdownOpen && (
                <div className="ml-4 mt-2 space-y-1 animate-fade-in">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAnchorClick(e, '#services');
                      setIsServicesDropdownOpen(false);
                    }}
                    className="w-full text-left block text-gray-600 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3 px-2 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
                  >
                    Services
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAnchorClick(e, '#tracking');
                      setIsServicesDropdownOpen(false);
                    }}
                    className="w-full text-left block text-gray-600 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3 px-2 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
                  >
                    School Bus Tracking
                  </button>
                </div>
              )}
            </div>
            <Link
              to="/contact"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsOpen(false);
                setIsDropdownOpen(false);
                setIsServicesDropdownOpen(false);
                setIsLegalDropdownOpen(false);
                navigate('/contact');
              }}
              className="w-full text-left block text-gray-700 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3.5 px-3 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
            >
              Contact
            </Link>
            {/* Mobile Legal Dropdown */}
            <div ref={mobileLegalDropdownRef}>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsLegalDropdownOpen(!isLegalDropdownOpen);
                }}
                className="flex items-center justify-between w-full text-gray-700 hover:text-brand-start active:text-brand-start transition-colors py-3.5 px-3 touch-manipulation min-h-[44px]"
              >
                <span>Legal</span>
                <ChevronDown 
                  size={18} 
                  className={`transition-transform duration-300 flex-shrink-0 ${isLegalDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isLegalDropdownOpen && (
                <div className="ml-4 mt-2 space-y-1 animate-fade-in">
                  <Link
                    to="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsOpen(false);
                      setIsDropdownOpen(false);
                      setIsServicesDropdownOpen(false);
                      setIsLegalDropdownOpen(false);
                      navigate('/privacy-policy');
                    }}
                    className="w-full text-left block text-gray-600 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3 px-2 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsOpen(false);
                      setIsDropdownOpen(false);
                      setIsServicesDropdownOpen(false);
                      setIsLegalDropdownOpen(false);
                      navigate('/terms');
                    }}
                    className="w-full text-left block text-gray-600 hover:text-brand-start active:text-brand-start active:bg-gray-50 transition-colors py-3 px-2 touch-manipulation select-none min-h-[44px] flex items-center rounded-lg"
                  >
                    Terms & Conditions
                  </Link>
                </div>
              )}
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              className="w-full bg-gradient-to-r from-brand-start to-brand-end text-white px-6 py-2.5 rounded-full font-semibold text-center touch-manipulation min-h-[44px] flex items-center justify-center active:scale-95 transition-transform"
              target="_blank"
              rel="noreferrer"
            >
              Download App
            </a>
          </div>
        </div>
        </div>
      )}
    </nav>
  );
}
