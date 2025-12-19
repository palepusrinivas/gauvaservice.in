// @ts-nocheck
import { ArrowLeft, Car, Clock, Smartphone, Bike, Package, Shield, DollarSign, CreditCard, MapPin, Users, Download, CheckCircle2, TrendingUp, Zap, UserCheck, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function DriverApp() {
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

  const earningFeatures = [
    'Fair and transparent fare structure',
    'No hidden deductions',
    'Low commission or fixed rental model (where applicable)',
    'Daily earning visibility inside the app',
  ];

  const appFeatures = [
    'Accept or reject rides easily',
    'Navigate with live maps',
    'View trip details and earnings instantly',
    'Works smoothly even on low internet',
  ];

  const rideTypes = [
    {
      icon: Bike,
      title: 'Bike rides',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Car,
      title: 'Auto / Big Auto',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Car,
      title: 'Car / Big Car',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Package,
      title: 'Parcel & delivery',
      description: '(if enabled)',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const safetyFeatures = [
    'Verified rider details',
    'In-app support during trips',
    'Emergency assistance options',
    'Clear trip history & payment records',
  ];

  const paymentMethods = [
    { name: 'Cash', icon: DollarSign },
    { name: 'UPI', icon: CreditCard },
    { name: 'Digital Payments', icon: Smartphone },
  ];

  const matchingFeatures = [
    'Get nearby ride requests',
    'Reduced idle time',
    'Better route suggestions',
  ];

  const localFeatures = [
    'Designed for small towns & growing cities',
    'Local customer base',
    'Town-specific pricing and routes',
    'Personal support from local GAUVA teams',
  ];

  const onboardingSteps = [
    'Download GAUVA Driver',
    'Register with basic details',
    'Upload required documents',
    'Get verified and start earning',
  ];

  const trustReasons = [
    { icon: Users, title: 'Respect', gradient: 'from-blue-500 to-cyan-500' },
    { icon: DollarSign, title: 'Fair earnings', gradient: 'from-green-500 to-emerald-500' },
    { icon: Clock, title: 'Flexibility', gradient: 'from-purple-500 to-pink-500' },
    { icon: TrendingUp, title: 'Local growth opportunities', gradient: 'from-orange-500 to-red-500' },
  ];

  return (
    <>
      <SEO
        title="GAUVA Driver - Earn More with Flexible Subscriptions | No Commission"
        description="Join GAUVA as a driver. Earn more with flexible subscriptions - No commission, no peak cuts, full transparency. City rides unlimited plans from ₹12/day. Inter-city earnings-based plans. Download driver app now."
        keywords="GAUVA driver, become a driver, driver subscription, no commission rides, driver earnings, flexible driving, Amalapuram drivers, rural driver"
        image="/assest/earning%20with%20gauva.mp4"
      />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-start/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-end/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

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
          
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative">
            <div className="animate-fade-in">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-all duration-300 mb-8 group"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
              </Link>
              
              <div className="flex items-center justify-center space-x-3 mb-6 animate-rise">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-2xl border border-white/30">
                  <Car size={32} className="text-white" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
                  GAUVA Driver
                </h1>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg animate-slide-in-left">
                Drive Local. Earn Better. <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Grow With Us</span>.
              </h2>
              
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed animate-slide-in-right">
                GAUVA Driver is built to empower local bike, auto, and car drivers with more rides, better earnings, and complete flexibility.
              </p>
              <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed mt-4 animate-slide-in-right">
                Whether you want to drive full-time or part-time, GAUVA gives you the tools to earn on your own terms—right in your town.
              </p>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {/* Why Drive With GAUVA */}
          <section
            ref={(el) => (sectionRefs.current[0] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(0)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
              <div className="text-center mb-8">
                <h3 className="text-4xl font-bold text-gray-900 mb-4">
                  Why Drive With <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA</span>?
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                  GAUVA is not just another ride platform. It's a driver-friendly mobility ecosystem designed to respect your time, effort, and income.
                </p>
              </div>
            </div>
          </section>

          {/* Earn More Section */}
          <section
            ref={(el) => (sectionRefs.current[1] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(1)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <DollarSign size={40} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      💰 Earn More With <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Every Ride</span>
                    </h3>
                    <div className="space-y-3">
                      {earningFeatures.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-transparent rounded-xl hover:from-green-100 transition-all duration-300"
                        >
                          <CheckCircle2 size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border-l-4 border-green-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        You keep more of what you earn.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Earning Image */}
                <div className="relative mt-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl blur-2xl"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover-lift">
                    <img
                      src="/assest/earning%20money%20with%20gauva%202.png"
                      alt="Earning with GAUVA"
                      className="w-full h-auto rounded-2xl object-cover transform group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Flexibility Section */}
          <section
            ref={(el) => (sectionRefs.current[2] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(2)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <Clock size={40} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      ⏰ Complete <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Flexibility</span>
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Go online anytime</span>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Take breaks whenever you want</span>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">No fixed shifts or pressure</span>
                      </div>
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border-l-4 border-blue-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        You decide when and how long you drive.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-2xl"></div>
                    <div className="relative grid grid-cols-2 gap-4">
                      <img
                        src="/assest/gauva%20drivers.png"
                        alt="GAUVA Drivers"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                      <img
                        src="/assest/happy%20gauva.png"
                        alt="Happy Drivers"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Easy-to-Use App */}
          <section
            ref={(el) => (sectionRefs.current[3] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(3)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                📲 Easy-to-Use <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Driver</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                GAUVA Driver is simple, fast, and built for everyone:
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {appFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-5 bg-gradient-to-r from-purple-50 to-transparent rounded-xl hover:from-purple-100 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 size={24} className="text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-2xl"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover-lift">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-start/30 to-brand-end/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div className="relative glass bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                      <video
                        src="/assest/earning%20with%20gauva.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        loading="lazy"
                        className="w-full h-auto rounded-xl object-cover transform group-hover:scale-[1.01] transition-transform duration-500"
                        style={{ maxHeight: '400px' }}
                      >
                        Your browser does not support the video tag.
                      </video>
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none rounded-xl"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border-l-4 border-purple-500">
              <p className="text-gray-800 font-semibold text-lg">
                No complicated screens. No confusion.
              </p>
            </div>
          </section>

          {/* Multiple Earning Opportunities */}
          <section
            ref={(el) => (sectionRefs.current[4] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(4)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                🚖 Multiple Earning <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Opportunities</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Drive the way that suits you:
              </p>
            </div>
            
            {/* Video Showcase */}
            <div className="mb-12 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group hover-lift">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-start/30 to-brand-end/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <div className="relative glass bg-white/10 backdrop-blur-sm rounded-3xl p-2 border border-white/20">
                  <video
                    src="/assest/earning%20with%20gauva.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    loading="lazy"
                    className="w-full h-auto rounded-2xl object-cover transform group-hover:scale-[1.01] transition-transform duration-500"
                    style={{ maxHeight: '600px' }}
                  >
                    Your browser does not support the video tag.
                  </video>
                  {/* Video Overlay with Play Icon */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none rounded-2xl"></div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-lg text-gray-700 font-semibold">
                  See how drivers earn with GAUVA
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rideTypes.map((ride, index) => {
                const Icon = ride.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 hover-glow text-center"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${ride.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <Icon size={32} className="text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">{ride.title}</h4>
                    {ride.description && (
                      <p className="text-sm text-gray-600">{ride.description}</p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-8 text-center p-6 bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-2xl border-l-4 border-brand-start">
              <p className="text-gray-800 font-semibold text-lg">
                More ride types = more earning chances.
              </p>
            </div>
          </section>

          {/* Safety & Support */}
          <section
            ref={(el) => (sectionRefs.current[5] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(5)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl blur-2xl"></div>
                    <div className="relative grid grid-cols-2 gap-4">
                      <img
                        src="/assest/gauva%20drivers.png"
                        alt="GAUVA Drivers"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                      <img
                        src="/assest/gauva%20ride%20book.png"
                        alt="Ride Booking"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <Shield size={40} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      🛡️ Safety & Support for <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Drivers</span>
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      Your safety matters to us:
                    </p>
                    <div className="space-y-3">
                      {safetyFeatures.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-transparent rounded-xl hover:from-green-100 transition-all duration-300"
                        >
                          <CheckCircle2 size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border-l-4 border-green-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        We stand with our drivers at every step.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Fast & Transparent Payments */}
          <section
            ref={(el) => (sectionRefs.current[6] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(6)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <CreditCard size={40} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      💳 Fast & Transparent <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Payments</span>
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      {paymentMethods.map((method, index) => {
                        const Icon = method.icon;
                        return (
                          <div
                            key={index}
                            className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 text-center border border-orange-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                          >
                            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                              <Icon size={32} className="text-white" />
                            </div>
                            <h4 className="font-semibold text-gray-900">{method.name}</h4>
                          </div>
                        );
                      })}
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-gradient-to-r from-orange-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-orange-500 mb-2" />
                        <p className="text-gray-700">Clear fare breakdown for every ride</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-orange-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-orange-500 mb-2" />
                        <p className="text-gray-700">Quick settlement cycles</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-orange-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-orange-500 mb-2" />
                        <p className="text-gray-700">No payment confusion. No delays.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Smart Ride Matching */}
          <section
            ref={(el) => (sectionRefs.current[7] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(7)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <MapPin size={40} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      📍 Smart Ride <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Matching</span>
                    </h3>
                    <div className="space-y-4">
                      {matchingFeatures.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-indigo-50 to-transparent rounded-xl hover:from-indigo-100 transition-all duration-300"
                        >
                          <Zap size={20} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-lg">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border-l-4 border-indigo-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        Spend less time waiting and more time earning.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Built for Local Drivers */}
          <section
            ref={(el) => (sectionRefs.current[8] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(8)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-3xl p-10 shadow-xl border-2 border-brand-start/30">
              <div className="text-center mb-8">
                <h3 className="text-4xl font-bold text-gray-900 mb-4">
                  🤝 Built for <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Local Drivers</span>
                </h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                  GAUVA understands local roads, traffic, and travel needs.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {localFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <CheckCircle2 size={32} className="text-brand-start mx-auto mb-3" />
                    <p className="text-gray-800 font-semibold">{feature}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-xl font-bold text-gray-900">
                  This is a platform built for drivers like you.
                </p>
              </div>
            </div>
          </section>

          {/* How to Become a Driver */}
          <section
            ref={(el) => (sectionRefs.current[9] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(9)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <UserCheck size={40} className="text-white" />
                  </div>
                  <h3 className="text-4xl font-bold text-gray-900 mb-4">
                    How to Become a <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA Driver</span>
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    {onboardingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-5 bg-gradient-to-r from-teal-50 to-transparent rounded-xl hover:from-teal-100 transition-all duration-300"
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <span className="text-gray-700 text-lg">{step}</span>
                      </div>
                    ))}
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-2xl blur-2xl"></div>
                    <img
                      src="/assest/gauva%20career.png"
                      alt="Become a Driver"
                      className="relative rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="mt-8 text-center p-6 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl border-l-4 border-teal-500">
                  <p className="text-gray-800 font-semibold text-lg">
                    Simple, quick, and transparent onboarding.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Trusted by Thousands */}
          <section
            ref={(el) => (sectionRefs.current[10] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(10)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mb-6 shadow-lg">
                <Award size={40} className="text-white" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                Thousands of Drivers Trust <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Drivers choose GAUVA because we offer:
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {trustReasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 hover-glow text-center"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${reason.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <Icon size={32} className="text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900">{reason.title}</h4>
                  </div>
                );
              })}
            </div>
            <div className="text-center p-6 bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-2xl">
              <p className="text-lg text-gray-800 font-semibold">
                Join a growing driver community today.
              </p>
            </div>
          </section>

          {/* Driver Subscriptions Section */}
          <section
            ref={(el) => (sectionRefs.current[11] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(11)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mb-6 shadow-lg">
                <DollarSign size={40} className="text-white" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Earn More with <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA Driver Subscriptions</span>
              </h3>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full font-bold text-lg mb-4 shadow-lg">
                💯 No Commission. No Peak Cuts. Full Transparency.
              </div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                With GAUVA, your earnings are always yours.<br />
                Choose a plan that fits your work style and start earning without stress.
              </p>
            </div>

            {/* City Rides Subscription */}
            <div className="mb-12">
              <div className="bg-gradient-to-br from-orange-500/10 via-red-500/10 to-orange-500/10 rounded-3xl p-8 md:p-12 border-2 border-orange-500/20 shadow-2xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-bold text-xl mb-4 shadow-lg">
                    🔥 City Rides – Super Unlimited Subscription
                  </div>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <span className="text-3xl">🚲 BIKE</span>
                    <span className="text-2xl">|</span>
                    <span className="text-3xl">🛺 AUTO</span>
                  </div>
                  <p className="text-xl font-semibold text-gray-900 mb-2">
                    Unlimited Trips • Zero Commission • No Peak Pricing
                  </p>
                  <p className="text-lg text-gray-700 italic">
                    "Meeru entha trips chesina, adi mee earning. Company ki emi share ivvaledu."
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* Bike Plans */}
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">📌 Bike – Unlimited Plans</h4>
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-l-4 border-blue-500">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900">1 Day</span>
                          <span className="text-2xl font-bold text-blue-600">₹20</span>
                        </div>
                        <p className="text-sm text-gray-600">Best for daily workers</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-l-4 border-blue-500">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900">7 Days</span>
                          <span className="text-2xl font-bold text-blue-600">₹120</span>
                        </div>
                        <p className="text-sm text-gray-600">Only ₹17/day</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-l-4 border-blue-500">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900">15 Days</span>
                          <span className="text-2xl font-bold text-blue-600">₹200</span>
                        </div>
                        <p className="text-sm text-gray-600">Only ₹13/day</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-4 border-2 border-blue-600 text-white">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold">30 Days</span>
                          <span className="text-2xl font-bold">₹360</span>
                        </div>
                        <p className="text-sm">Best value – ₹12/day</p>
                      </div>
                    </div>
                  </div>

                  {/* Auto Plans */}
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">📌 Auto – Unlimited Plans</h4>
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-l-4 border-green-500">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900">1 Day</span>
                          <span className="text-2xl font-bold text-green-600">₹18</span>
                        </div>
                        <p className="text-sm text-gray-600">Budget entry</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-l-4 border-green-500">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900">7 Days</span>
                          <span className="text-2xl font-bold text-green-600">₹100</span>
                        </div>
                        <p className="text-sm text-gray-600">Only ₹14/day</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-l-4 border-green-500">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900">15 Days</span>
                          <span className="text-2xl font-bold text-green-600">₹160</span>
                        </div>
                        <p className="text-sm text-gray-600">Only ₹11/day</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-4 border-2 border-green-600 text-white">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold">30 Days</span>
                          <span className="text-2xl font-bold">₹280</span>
                        </div>
                        <p className="text-sm">Super saver – ₹9/day</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">Why Drivers Love This</h4>
                  <div className="grid md:grid-cols-4 gap-4">
                    {['Fixed low daily cost', 'Unlimited rides', 'No percentage cuts', 'No surprise charges'].map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 border-l-4 border-brand-start">
                  <div className="grid md:grid-cols-3 gap-4 text-center">
                    <div>
                      <CheckCircle2 size={24} className="text-green-500 mx-auto mb-2" />
                      <p className="font-semibold text-gray-900">Work anytime</p>
                    </div>
                    <div>
                      <CheckCircle2 size={24} className="text-green-500 mx-auto mb-2" />
                      <p className="font-semibold text-gray-900">Take as many trips as you want</p>
                    </div>
                    <div>
                      <CheckCircle2 size={24} className="text-green-500 mx-auto mb-2" />
                      <p className="font-semibold text-gray-900">Earn 100% of trip fare</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inter-City Rides Subscription */}
            <div className="mb-12">
              <div className="bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10 rounded-3xl p-8 md:p-12 border-2 border-purple-500/20 shadow-2xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold text-xl mb-4 shadow-lg">
                    🌍 Inter-City Rides – Earnings-Based Subscription
                  </div>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <span className="text-3xl">🛺 Auto</span>
                    <span className="text-2xl">|</span>
                    <span className="text-3xl">🚗 Car</span>
                  </div>
                  <p className="text-lg text-gray-700 mb-2">
                    Model: Fixed earning slabs (❌ No unlimited)
                  </p>
                  <p className="text-lg text-gray-700 italic">
                    "Nenu earn chesina limit lopala fee fix. Extra cuts levu."
                  </p>
                  <p className="text-xl font-semibold text-gray-900 mt-4">
                    Perfect for long trips & high-value rides.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* Auto Inter-City Plans */}
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">🛺 Auto – Inter-City Plans</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                            <th className="px-4 py-3 text-left rounded-tl-xl">Earning Limit</th>
                            <th className="px-4 py-3 text-right rounded-tr-xl">Subscription Fee</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { limit: '₹2,000', fee: '₹160' },
                            { limit: '₹3,000', fee: '₹180' },
                            { limit: '₹5,000', fee: '₹200' },
                            { limit: '₹10,000', fee: '₹350' },
                          ].map((plan, idx) => (
                            <tr key={idx} className="border-b border-gray-200 hover:bg-purple-50 transition-colors">
                              <td className="px-4 py-3 font-semibold text-gray-900">{plan.limit}</td>
                              <td className="px-4 py-3 text-right font-bold text-purple-600">{plan.fee}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Car Inter-City Plans */}
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">🚗 Car – Inter-City Plans</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                            <th className="px-4 py-3 text-left rounded-tl-xl">Earning Limit</th>
                            <th className="px-4 py-3 text-right rounded-tr-xl">Subscription Fee</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { limit: '₹2,000', fee: '₹180' },
                            { limit: '₹3,000', fee: '₹210' },
                            { limit: '₹5,000', fee: '₹300' },
                            { limit: '₹10,000', fee: '₹400' },
                          ].map((plan, idx) => (
                            <tr key={idx} className="border-b border-gray-200 hover:bg-indigo-50 transition-colors">
                              <td className="px-4 py-3 font-semibold text-gray-900">{plan.limit}</td>
                              <td className="px-4 py-3 text-right font-bold text-indigo-600">{plan.fee}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">🔒 How Inter-City Subscription Works</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      'Pay once, earn up to your selected limit',
                      'No percentage surprises',
                      'Clear upgrade option after limit reached',
                      'You always know maximum fee in advance',
                    ].map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 size={20} className="text-purple-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="mb-12">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-gray-200">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  🆚 Why GAUVA Is Better Than Other Apps
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-brand-start to-brand-end text-white">
                        <th className="px-6 py-4 text-left rounded-tl-xl">Other Apps</th>
                        <th className="px-6 py-4 text-left rounded-tr-xl">GAUVA</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { other: '20%–30% commission', gauva: 'Fixed low subscription' },
                        { other: 'Peak pricing cuts', gauva: 'No peak cuts' },
                        { other: 'Earnings confusion', gauva: '100% clarity' },
                        { other: 'Hidden charges', gauva: 'Zero hidden fees' },
                      ].map((row, idx) => (
                        <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-gray-700">{row.other}</td>
                          <td className="px-6 py-4 font-semibold text-brand-start">{row.gauva}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Driver Confidence Guarantee */}
            <div className="mb-12">
              <div className="bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-3xl p-8 md:p-12 border-2 border-brand-start/30 shadow-2xl">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    🧠 Driver Confidence Guarantee
                  </h3>
                  <p className="text-xl text-gray-700 italic mb-6">
                    "GAUVA lo work chesthe calculation easy, earning full safe."
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    'No commission stress',
                    'No peak-time losses',
                    'No earning confusion',
                    'Simple plans, clear profits',
                  ].map((point, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-6 shadow-lg text-center">
                      <CheckCircle2 size={32} className="text-green-500 mx-auto mb-3" />
                      <p className="font-semibold text-gray-900">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center bg-gradient-to-br from-brand-start to-brand-end rounded-3xl p-12 text-white shadow-2xl">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                🎯 Choose Your Plan & Start Earning Today
              </h3>
              <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
                Whether you do city rides every day or inter-city long trips,<br />
                GAUVA has a plan that lets you earn more and worry less.
              </p>
              <a
                href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-brand-start px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Zap size={24} />
                <span>👉 Activate your subscription & start driving now</span>
              </a>
            </div>
          </section>

          {/* Download Section */}
          <section
            ref={(el) => (sectionRefs.current[12] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(12)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-gradient-to-br from-brand-start via-brand-end to-brand-start rounded-3xl p-12 shadow-2xl text-center text-white overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <img
                  src="/assest/gauva%20app.png"
                  alt="GAUVA Driver"
                  className="w-full h-full object-cover opacity-20"
                />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-full mb-6 shadow-lg">
                  <Download size={40} className="text-white" />
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-4">
                  Download GAUVA Driver <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Now</span>
                </h3>
                <p className="text-xl text-white/90 max-w-2xl mx-auto mb-2">
                  Your Vehicle. Your Time. Your Income.
                </p>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                  Start driving, start earning, and grow with a platform that values you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white text-brand-start px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                  >
                    <Download size={24} />
                    <span>Download on Play Store</span>
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 hover:scale-105 transition-all duration-300 flex items-center gap-2"
                  >
                    <Download size={24} />
                    <span>Download Driver</span>
                  </a>
                </div>
                <div className="mt-12 pt-8 border-t border-white/20">
                  <p className="text-2xl font-bold mb-2">GAUVA – Drive Local. Ride Smart.</p>
                  <p className="text-lg text-white/90">Empowering Local Drivers. Powering Local Mobility.</p>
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
    </>
  );
}

