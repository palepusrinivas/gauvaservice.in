// @ts-nocheck
import { ArrowLeft, Shield, Target, MapPin, Wallet, Phone, Mail, Smartphone, Users, Heart, TrendingUp, CheckCircle2, Award, Building2, Navigation, DollarSign, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function About() {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleSections((prev) => new Set(prev).add(index));
              }
            });
          },
          { threshold: 0.1 }
        );
        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const features = [
    { icon: Smartphone, title: 'Instant Auto & Bike Booking', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Shield, title: 'Safe & Verified Drivers', gradient: 'from-green-500 to-emerald-500' },
    { icon: MapPin, title: 'Live Ride Tracking', gradient: 'from-purple-500 to-pink-500' },
    { icon: DollarSign, title: 'Affordable & Transparent Pricing', gradient: 'from-orange-500 to-red-500' },
    { icon: Wallet, title: 'In-App Wallet & Easy Payments', gradient: 'from-indigo-500 to-purple-500' },
    { icon: MessageCircle, title: '24/7 Customer Support', gradient: 'from-teal-500 to-cyan-500' },
  ];

  const driverBenefits = [
    'Providing more ride opportunities',
    'Offering lower commission or rental-based models',
    'Enabling digital payments and ride tracking',
    'Supporting drivers with technology and training',
  ];

  const safetyFeatures = [
    'Strict driver verification',
    'Ride details sharing with family & friends',
    'Live location tracking',
    'Reliable navigation and trip transparency',
  ];

  const expansionCities = [
    { name: 'Rajahmundry', icon: MapPin },
    { name: 'Kakinada', icon: MapPin },
    { name: 'And other nearby towns and districts', icon: Navigation },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      <SEO
        title="About GAUVA - Smart Mobility for Rural India | Our Story & Mission"
        description="Learn about GAUVA Mobility Services - Founded in Amalapuram, bringing digital convenience and reliable local transport to rural communities. Our mission, vision, and commitment to rural mobility."
        keywords="GAUVA about, GAUVA story, rural mobility company, Amalapuram transport, GAUVA mission, GAUVA vision"
        image="/assest/gauva%20growth%20and%20team.mp4"
      />
      <Navbar />
      
      <div className="relative z-10 pt-20 sm:pt-24">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-brand-start via-brand-end to-brand-start">
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
          
          <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 py-6 xs:py-8 sm:py-10 md:py-12 relative">
            <div className="animate-fade-in">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-all duration-300 mb-4 xs:mb-6 sm:mb-6 group text-sm xs:text-base sm:text-base touch-manipulation min-h-[44px]"
              >
                <ArrowLeft size={18} className="xs:w-5 xs:h-5 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
              </Link>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xs:gap-8 md:gap-8 lg:gap-12 items-center">
                {/* Left Side - Text Content */}
                <div className="text-center md:text-left">
                  <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-3 sm:space-x-3 mb-4 sm:mb-6 animate-rise">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl border border-white/30">
                      <span className="text-white font-bold text-xl sm:text-2xl">G</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
                      GAUVA Mobility Services
                    </h1>
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg animate-slide-in-left">
                    Your Trusted Local <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Ride Partner</span>
                  </h2>
                  
                  <p className="text-base sm:text-lg text-white/90 max-w-xl mx-auto md:mx-0 leading-relaxed mb-6 animate-slide-in-right">
                    Welcome to GAUVA Mobility Services, a technology-driven mobility platform built to make everyday travel simple, safe, and affordable—especially in small towns and growing cities.
                  </p>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-6">
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20">
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-1">1M+</div>
                      <div className="text-xs sm:text-sm text-white/80">Downloads</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20">
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-1">1M+</div>
                      <div className="text-xs sm:text-sm text-white/80">Rides</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20">
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-1">4.8★</div>
                      <div className="text-xs sm:text-sm text-white/80">Rating</div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Visual Elements */}
                <div className="relative hidden md:block">
                  <div className="relative grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover:scale-105 transition-transform duration-500">
                        <img
                          src="/assest/gauva%20auto%20family%20ride.png"
                          alt="Auto Ride"
                          className="w-full h-32 sm:h-40 object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                          <span className="text-white text-sm font-semibold">Auto Rides</span>
                        </div>
                      </div>
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover:scale-105 transition-transform duration-500">
                        <img
                          src="/assest/gauva%20bike%20ride%20to%20office.png"
                          alt="Bike Ride"
                          className="w-full h-32 sm:h-40 object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                          <span className="text-white text-sm font-semibold">Bike Rides</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4 pt-8">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover:scale-105 transition-transform duration-500">
                        <img
                          src="/assest/gauva%20cab.png"
                          alt="Cab Service"
                          className="w-full h-32 sm:h-40 object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                          <span className="text-white text-sm font-semibold">Cab Service</span>
                        </div>
                      </div>
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover:scale-105 transition-transform duration-500 bg-gradient-to-br from-brand-start/50 to-brand-end/50 p-6 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl sm:text-4xl font-bold text-white mb-2">24/7</div>
                          <div className="text-white/90 text-sm">Support</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {/* Introduction Section */}
          <section
            ref={(el) => (sectionRefs.current[0] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(0)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-start">
                {/* Left Side - Content */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-2xl shadow-lg flex-shrink-0">
                      <Building2 size={32} className="sm:w-10 sm:h-10 text-white" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Our Story</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                      Founded in <span className="font-semibold text-brand-start">Amalapuram</span>, GAUVA was created with a clear mission:
                      to bring digital convenience and reliable local transport to communities where getting a quick, trusted ride was often difficult.
                    </p>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                      Today, GAUVA connects customers with verified auto-rickshaw and bike drivers through a smart, easy-to-use mobile app—making local travel smoother than ever.
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4 pt-4">
                    <div className="bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-xl p-3 xs:p-4 border border-brand-start/20">
                      <div className="flex items-center gap-2 xs:gap-3 mb-2">
                        <div className="w-9 h-9 xs:w-10 xs:h-10 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin size={18} className="xs:w-5 xs:h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-sm xs:text-base text-gray-900">Local Focus</h4>
                      </div>
                      <p className="text-xs xs:text-sm text-gray-600">Built for small towns and rural communities</p>
                    </div>
                    <div className="bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-xl p-3 xs:p-4 border border-brand-start/20">
                      <div className="flex items-center gap-2 xs:gap-3 mb-2">
                        <div className="w-9 h-9 xs:w-10 xs:h-10 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center flex-shrink-0">
                          <Shield size={18} className="xs:w-5 xs:h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-sm xs:text-base text-gray-900">Verified Drivers</h4>
                      </div>
                      <p className="text-xs xs:text-sm text-gray-600">Safe and trusted ride partners</p>
                    </div>
                    <div className="bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-xl p-3 xs:p-4 border border-brand-start/20">
                      <div className="flex items-center gap-2 xs:gap-3 mb-2">
                        <div className="w-9 h-9 xs:w-10 xs:h-10 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center flex-shrink-0">
                          <Smartphone size={18} className="xs:w-5 xs:h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-sm xs:text-base text-gray-900">Easy Booking</h4>
                      </div>
                      <p className="text-xs xs:text-sm text-gray-600">Simple app-based ride booking</p>
                    </div>
                    <div className="bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-xl p-3 xs:p-4 border border-brand-start/20">
                      <div className="flex items-center gap-2 xs:gap-3 mb-2">
                        <div className="w-9 h-9 xs:w-10 xs:h-10 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center flex-shrink-0">
                          <TrendingUp size={18} className="xs:w-5 xs:h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-sm xs:text-base text-gray-900">Growing Fast</h4>
                      </div>
                      <p className="text-xs xs:text-sm text-gray-600">Expanding to more cities</p>
                    </div>
                  </div>
                </div>

                {/* Right Side - Visual Elements */}
                <div className="relative space-y-4">
                  {/* Main Video */}
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover-lift">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-start/20 to-brand-end/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                    <div className="relative glass bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                      <video
                        src="/assest/gauva%20growth%20and%20team.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        loading="lazy"
                        className="w-full h-48 sm:h-56 md:h-64 rounded-xl object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
                      >
                        Your browser does not support the video tag.
                      </video>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none rounded-xl"></div>
                    </div>
                  </div>

                  {/* Image Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-xl blur-sm group-hover:blur-md transition-all duration-300"></div>
                      <img
                        src="/assest/gauva%20app.png"
                        alt="GAUVA App"
                        className="relative rounded-xl shadow-lg w-full h-32 sm:h-40 object-cover transform hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-xl blur-sm group-hover:blur-md transition-all duration-300"></div>
                      <img
                        src="/assest/amalapuram%20gauva.png"
                        alt="Amalapuram GAUVA"
                        className="relative rounded-xl shadow-lg w-full h-32 sm:h-40 object-cover transform hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Additional Image if available */}
                  <div className="relative rounded-xl overflow-hidden shadow-lg group hover-lift">
                    <img
                      src="/assest/ChatGPT%20Image%20Dec%205,%202025,%2005_36_37%20PM.png"
                      alt="GAUVA Services"
                      className="w-full h-32 sm:h-40 object-cover transform group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mission Section */}
          <section
            ref={(el) => (sectionRefs.current[1] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(1)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="flex items-start gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <Target size={40} className="text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      To make local transportation easy, reliable, and accessible for everyone, while empowering local drivers with fair earning opportunities and digital tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What We Offer Section */}
          <section
            ref={(el) => (sectionRefs.current[2] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(2)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">What We Offer</h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Whether you're heading to college, office, market, hospital, or visiting friends, GAUVA is always ready to take you there—quickly and safely.
              </p>
            </div>
            
            {/* Video Banner */}
            <div className="mb-12 relative rounded-3xl overflow-hidden shadow-2xl group hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-start/90 to-brand-end/90 z-10"></div>
              <div className="relative z-0">
                <video
                  src="/assest/gauva%20growth%20and%20team.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  loading="lazy"
                  className="w-full h-64 object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                />
              </div>
              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <div className="text-center text-white">
                  <h4 className="text-3xl font-bold mb-2">Your Complete Mobility Solution</h4>
                  <p className="text-xl">One app for all your travel needs</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 hover-glow"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon size={32} className="text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  </div>
                );
              })}
            </div>

            {/* Service Images Grid */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                <img
                  src="/assest/gauva%20auto%20family%20ride.png"
                  alt="Auto Rickshaw Service"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <span className="text-white font-semibold text-lg">Auto Rickshaw</span>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                <img
                  src="/assest/gauva%20bike%20ride%20to%20office.png"
                  alt="Bike Service"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <span className="text-white font-semibold text-lg">Bike Rides</span>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                <img
                  src="/assest/gauva%20cab.png"
                  alt="Cab Service"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <span className="text-white font-semibold text-lg">Cab Service</span>
                </div>
              </div>
            </div>
          </section>

          {/* Driver-Friendly Platform Section */}
          <section
            ref={(el) => (sectionRefs.current[3] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(3)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="relative flex-shrink-0 mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <Heart size={40} className="text-white" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Driver-Friendly Platform</h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      Drivers are the heart of GAUVA. We believe in empowering local auto and bike drivers by:
                    </p>
                    <div className="space-y-3">
                      {driverBenefits.map((benefit, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-transparent rounded-xl hover:from-green-100 transition-all duration-300"
                        >
                          <CheckCircle2 size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border-l-4 border-green-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        Our goal is to help drivers earn better, fairly, and with dignity.
                      </p>
                    </div>
                  </div>
                  <div className="relative grid grid-cols-2 gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl blur-2xl"></div>
                      <img
                        src="/assest/gauva%20drivers.png"
                        alt="GAUVA Drivers"
                        className="relative rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl blur-2xl"></div>
                      <img
                        src="/assest/happy%20gauva.png"
                        alt="Happy GAUVA Drivers"
                        className="relative rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Safety & Trust Section */}
          <section
            ref={(el) => (sectionRefs.current[4] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(4)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-2xl"></div>
                    <img
                      src="/assest/safe%20ride.png"
                      alt="Safe Ride"
                      className="relative rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <div className="relative flex-shrink-0 mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <Shield size={40} className="text-white" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Safety & Trust First</h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      Your safety is our priority. GAUVA is built with safety-first features, including:
                    </p>
                    <div className="grid md:grid-cols-1 gap-4">
                      {safetyFeatures.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-xl hover:from-purple-100 transition-all duration-300"
                        >
                          <CheckCircle2 size={20} className="text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border-l-4 border-purple-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        We are committed to creating a stress-free and trustworthy travel experience for every ride.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Vision Section */}
          <section
            ref={(el) => (sectionRefs.current[5] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(5)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="relative flex-shrink-0 mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <TrendingUp size={40} className="text-white" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      We aim to become the most trusted local ride app across small towns in India.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      After a successful start in <span className="font-semibold text-brand-start">Amalapuram</span>, we are planning to expand to:
                    </p>
                    <div className="grid md:grid-cols-1 gap-4 mb-6">
                      {expansionCities.map((city, index) => {
                        const CityIcon = city.icon;
                        return (
                          <div
                            key={index}
                            className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                          >
                            <div className="flex items-center gap-3">
                              <CityIcon size={24} className="text-orange-500" />
                              <span className="text-gray-800 font-medium">{city.name}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="p-5 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl border-l-4 border-orange-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        GAUVA is not just a ride-hailing service—it's a movement to digitally empower local and rural transport.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl blur-2xl"></div>
                    <div className="relative grid grid-cols-2 gap-4">
                      <img
                        src="/assest/gauva%20bus.png"
                        alt="GAUVA Bus"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                      <img
                        src="/assest/gauva%20rental.png"
                        alt="GAUVA Rentals"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Thank You Section */}
          <section
            ref={(el) => (sectionRefs.current[6] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(6)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-3xl p-12 border-2 border-brand-start/30 shadow-2xl text-center overflow-hidden">
              {/* Background Image */}
              <div className="absolute inset-0 opacity-10">
                <img
                  src="/assest/gauva%20career.png"
                  alt="GAUVA Career"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mb-6 shadow-lg">
                  <Award size={40} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Thank You</h3>
                <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto mb-6">
                  Thank you for choosing and trusting GAUVA Mobility Services.
                  We promise to continue delivering safe, reliable, and customer-friendly rides—every single day.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                  <div className="bg-white/80 backdrop-blur-md rounded-xl px-6 py-3 border border-gray-200">
                    <p className="text-xl font-bold text-gray-900">Your Ride. Our Responsibility.</p>
                  </div>
                  <div className="bg-white/80 backdrop-blur-md rounded-xl px-6 py-3 border border-gray-200">
                    <p className="text-xl font-bold bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">
                      GAUVA – Drive Local. Ride Smart.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Connect With Us Section */}
          <section
            ref={(el) => (sectionRefs.current[7] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(7)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-3xl p-10 sm:p-12 border-2 border-brand-start/30 shadow-2xl overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-start to-brand-end rounded-2xl flex items-center justify-center shadow-lg">
                    <Users size={32} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">Connect With Us</h3>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Apps */}
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center">
                        <Smartphone size={24} className="text-white" />
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900">Apps</h4>
                    </div>
                    <ul className="space-y-2">
                      <li className="text-gray-700">Rider</li>
                      <li className="text-gray-700">Driver</li>
                    </ul>
                  </div>

                  {/* Quick Links */}
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center">
                        <Navigation size={24} className="text-white" />
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900">Quick Links</h4>
                    </div>
                    <ul className="space-y-2">
                      <li><Link to="/" className="text-brand-start hover:text-brand-end transition-colors">Home</Link></li>
                      <li><Link to="/about" className="text-brand-start hover:text-brand-end transition-colors">About Us</Link></li>
                      <li><Link to="/#contact" className="text-brand-start hover:text-brand-end transition-colors">Contact Us</Link></li>
                      <li><Link to="/terms" className="text-brand-start hover:text-brand-end transition-colors">Privacy Policy</Link></li>
                      <li><Link to="/terms" className="text-brand-start hover:text-brand-end transition-colors">Terms & Conditions</Link></li>
                    </ul>
                  </div>

                  {/* Contact Info */}
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center">
                        <Mail size={24} className="text-white" />
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900">Email</h4>
                    </div>
                    <ul className="space-y-2">
                      <li>
                        <a href="mailto:info@gauvaservices.in" className="text-brand-start hover:text-brand-end transition-colors text-sm">
                          info@gauvaservices.in
                        </a>
                      </li>
                      <li>
                        <a href="mailto:support@gauvaservices.in" className="text-brand-start hover:text-brand-end transition-colors text-sm">
                          support@gauvaservices.in
                        </a>
                      </li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Phone size={20} className="text-brand-start" />
                        <h4 className="text-lg font-semibold text-gray-900">Phone</h4>
                      </div>
                      <a href="tel:+917095591373" className="text-brand-start hover:text-brand-end transition-colors font-semibold">
                        +91 7095591373
                      </a>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={20} className="text-brand-start" />
                        <h4 className="text-lg font-semibold text-gray-900">Office</h4>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        RTC Complex, Opposite Amalapuram<br />
                        Dr. B. R. Ambedkar District<br />
                        Andhra Pradesh – 533201, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Back to Home Button */}
        <div className="flex justify-center pb-16">
          <Link
            to="/"
            className="group bg-gradient-to-r from-brand-start to-brand-end text-white px-10 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-110 transition-all duration-300 inline-flex items-center gap-3 text-lg"
          >
            <ArrowLeft size={24} className="group-hover:-translate-x-2 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

