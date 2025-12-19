// @ts-nocheck
import { ArrowLeft, Smartphone, Bike, Car, Package, MapPin, Shield, DollarSign, CreditCard, Zap, Headphones, Download, Star, CheckCircle2, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function RiderApp() {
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

  const rideOptions = [
    {
      icon: Bike,
      title: 'Bike',
      description: 'Fast & affordable short-distance travel',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Car,
      title: 'Auto / Big Auto',
      description: 'Comfortable local rides',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Car,
      title: 'Car / Big Car',
      description: 'Family & group travel',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Package,
      title: 'Parcel & Delivery',
      description: 'Send items safely (if enabled)',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const trackingFeatures = [
    'Live GPS tracking of your ride',
    'Driver details & vehicle information',
    'Accurate pickup & drop locations',
    'Share your trip with family or friends',
  ];

  const safetyFeatures = [
    'Verified local drivers',
    'Ride-sharing details with trusted contacts',
    'Easy in-app support access',
    'Clear trip history & receipts',
  ];

  const paymentMethods = [
    { name: 'Cash', icon: DollarSign },
    { name: 'UPI', icon: CreditCard },
    { name: 'Wallet / Digital Payments', icon: Smartphone },
  ];

  const bookingSteps = [
    'Open GAUVA Rider',
    'Enter pickup & destination',
    'Choose your ride type',
    'Confirm & ride',
  ];

  const supportFeatures = [
    'Ride-related support',
    'Payment issues',
    'Lost item assistance',
    'Feedback & suggestions',
  ];

  const stats = [
    { number: '1M+', label: 'Downloads', icon: Download },
    { number: '1M+', label: 'Completed Rides', icon: Car },
    { number: '1M+', label: 'Happy Customers', icon: Users },
  ];

  return (
    <>
      <SEO
        title="GAUVA Rider - Book Rides Instantly | Bike, Auto, Cab & More"
        description="Download GAUVA Rider - Book bike, auto, cab rides instantly. Real-time GPS tracking, safety features, transparent pricing. Available in Amalapuram and nearby towns. Get 50-100% cashback on rides."
        keywords="GAUVA rider, ride booking, bike taxi, auto booking, cab booking, GPS tracking, Amalapuram rides, rural ride booking"
        image="/assest/gauva%20ride%20book.png"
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
          
          <div className="max-w-6xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 py-12 xs:py-16 sm:py-20 text-center relative">
            <div className="animate-fade-in">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-all duration-300 mb-6 xs:mb-8 group text-sm xs:text-base touch-manipulation min-h-[44px]"
              >
                <ArrowLeft size={18} className="xs:w-5 xs:h-5 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
              </Link>
              
              <div className="flex flex-col xs:flex-row items-center justify-center gap-3 xs:space-x-3 mb-4 xs:mb-6 animate-rise">
                <div className="w-14 h-14 xs:w-16 xs:h-16 bg-white/20 backdrop-blur-md rounded-xl xs:rounded-2xl flex items-center justify-center shadow-2xl border border-white/30">
                  <Smartphone size={28} className="xs:w-8 xs:h-8 text-white" />
                </div>
                <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
                  GAUVA Rider
                </h1>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg animate-slide-in-left">
                Your Everyday Travel, Made <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Simple</span>
              </h2>
              
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed animate-slide-in-right">
                Travel smarter with GAUVA Rider — built for small towns, daily commuters, families, and students.
                Book rides instantly, track your trip live, and enjoy safe, affordable mobility right from your phone.
              </p>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {/* Why Choose Section */}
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
                  Why Choose <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA Rider</span>?
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                  GAUVA is not just another ride app. It's a local-first mobility solution designed to make your everyday travel easy, safe, and reliable.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto mt-4">
                  Whether you're going to work, college, market, hospital, or visiting friends — GAUVA gets you there, stress-free.
                </p>
              </div>
            </div>
          </section>

          {/* Multiple Ride Options */}
          <section
            ref={(el) => (sectionRefs.current[1] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(1)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                🚖 Multiple Ride Options for <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Every Need</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Choose the perfect ride based on your journey and budget:
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 xs:gap-6">
              {rideOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 hover-glow"
                  >
                    <div className={`w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${option.gradient} rounded-lg xs:rounded-xl flex items-center justify-center mb-3 xs:mb-4 shadow-lg`}>
                      <Icon size={24} className="xs:w-7 xs:h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h4 className="text-lg xs:text-xl font-semibold text-gray-900 mb-1.5 xs:mb-2">{option.title}</h4>
                    <p className="text-sm xs:text-base text-gray-600">{option.description}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 p-6 bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-2xl border-l-4 border-brand-start text-center">
              <p className="text-gray-800 font-semibold text-lg">
                All rides are locally available, ensuring faster pickups and better service.
              </p>
            </div>
          </section>

          {/* Real-Time Tracking */}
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xs:gap-8 items-center">
                  <div>
                    <div className="w-16 h-16 xs:w-18 xs:h-18 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl xs:rounded-2xl flex items-center justify-center mb-4 xs:mb-5 sm:mb-6 shadow-lg">
                      <MapPin size={32} className="xs:w-9 xs:h-9 sm:w-10 sm:h-10 text-white" />
                    </div>
                    <h3 className="text-2xl xs:text-3xl font-bold text-gray-900 mb-3 xs:mb-4">
                      📍 Real-Time Ride <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Tracking</span>
                    </h3>
                    <p className="text-base xs:text-lg text-gray-700 leading-relaxed mb-4 xs:mb-6">
                      Stay informed at every step of your journey:
                    </p>
                    <div className="space-y-3">
                      {trackingFeatures.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-transparent rounded-xl hover:from-blue-100 transition-all duration-300"
                        >
                          <CheckCircle2 size={20} className="text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border-l-4 border-blue-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        Know exactly where you are — and who you're riding with.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-2xl"></div>
                    <div className="relative grid grid-cols-2 gap-4">
                      <img
                        src="/assest/gauva%20bus%20tracking.png"
                        alt="Real-Time Tracking"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                      <img
                        src="/assest/Rider%20app%201.png"
                        alt="GAUVA Rider"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Safety Section */}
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
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl blur-2xl"></div>
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover-lift mb-4">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-start/30 to-brand-end/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                      <div className="relative glass bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                        <video
                          src="/assest/Gauva%20safe%20ride.mp4"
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
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none rounded-xl"></div>
                      </div>
                    </div>
                    <div className="relative grid grid-cols-2 gap-4">
                      <img
                        src="/assest/gauva%20ride%20book.png"
                        alt="Ride Booking"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                      <img
                        src="/assest/happy%20gauva.png"
                        alt="Happy Customers"
                        className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <Shield size={40} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      🛡️ Safety You Can <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Trust</span>
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      Your safety is our top priority.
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
                        GAUVA is built with safety-first technology to give you complete peace of mind.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pricing Section */}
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
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <DollarSign size={40} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      💰 Affordable & Transparent <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Pricing</span>
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      No surprises. No hidden charges.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-purple-500 mb-2" />
                        <p className="text-gray-700">See estimated fare before booking</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-purple-500 mb-2" />
                        <p className="text-gray-700">Fair, town-friendly pricing</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-purple-500 mb-2" />
                        <p className="text-gray-700">Budget rides for daily travel</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-xl">
                        <CheckCircle2 size={20} className="text-purple-500 mb-2" />
                        <p className="text-gray-700">Local drivers = lower costs</p>
                      </div>
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border-l-4 border-purple-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        GAUVA makes everyday travel affordable for everyone.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Payment Methods */}
          <section
            ref={(el) => (sectionRefs.current[5] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(5)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                💳 Easy & Flexible <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Payments</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Pay your way with multiple options:
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {paymentMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 hover-glow text-center"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Icon size={32} className="text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900">{method.name}</h4>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 text-center">
              <p className="text-lg text-gray-700">
                Quick, secure, and hassle-free transactions every time.
              </p>
            </div>
          </section>

          {/* Fast Booking */}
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
                    <Zap size={40} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      ⚡ Fast Booking <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Experience</span>
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      Book a ride in just a few taps:
                    </p>
                    <div className="space-y-4">
                      {bookingSteps.map((step, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-50 to-transparent rounded-xl hover:from-orange-100 transition-all duration-300"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <span className="text-gray-700 text-lg">{step}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl border-l-4 border-orange-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        No waiting. No confusion. Just smooth travel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Support */}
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
                    <Headphones size={40} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      📞 24/7 Customer <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Support</span>
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      Need help? We're always here.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {supportFeatures.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-gradient-to-r from-indigo-50 to-transparent rounded-xl hover:from-indigo-100 transition-all duration-300"
                        >
                          <CheckCircle2 size={20} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border-l-4 border-indigo-500">
                      <p className="text-gray-800 font-semibold text-lg">
                        Our support team is available 24/7 to assist you.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Designed for Small Towns */}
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
                  📲 Designed for Small Towns & <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Local Travel</span>
                </h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                  GAUVA understands local roads, local drivers, and local needs.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center">
                  <Clock size={32} className="text-brand-start mx-auto mb-3" />
                  <p className="text-gray-800 font-semibold">Works smoothly on low internet</p>
                </div>
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center">
                  <Users size={32} className="text-brand-start mx-auto mb-3" />
                  <p className="text-gray-800 font-semibold">Easy interface for all age groups</p>
                </div>
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center">
                  <MapPin size={32} className="text-brand-start mx-auto mb-3" />
                  <p className="text-gray-800 font-semibold">Optimized for short-distance travel</p>
                </div>
                <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center">
                  <Smartphone size={32} className="text-brand-start mx-auto mb-3" />
                  <p className="text-gray-800 font-semibold">Built for towns, not just big cities</p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-xl font-bold text-gray-900">
                  This is mobility made for you.
                </p>
              </div>
            </div>
          </section>

          {/* Trusted by Thousands */}
          <section
            ref={(el) => (sectionRefs.current[9] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(9)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mb-6 shadow-lg">
                <Star size={40} className="text-white" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                🌟 Trusted by <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Thousands</span>
              </h3>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 hover-glow text-center"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Icon size={32} className="text-white" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent mb-2">
                      {stat.number}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">{stat.label}</h4>
                  </div>
                );
              })}
            </div>
            <div className="text-center p-6 bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-2xl">
              <p className="text-lg text-gray-800 font-semibold">
                GAUVA is growing because people trust us — every single day.
              </p>
            </div>
          </section>

          {/* Download Section */}
          <section
            ref={(el) => (sectionRefs.current[10] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(10)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-gradient-to-br from-brand-start via-brand-end to-brand-start rounded-3xl p-12 shadow-2xl text-center text-white overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <img
                  src="/assest/gauva%20app.png"
                  alt="GAUVA App"
                  className="w-full h-full object-cover opacity-20"
                />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-full mb-6 shadow-lg">
                  <Download size={40} className="text-white" />
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-4">
                  Download GAUVA Rider <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Today</span>
                </h3>
                <p className="text-xl text-white/90 max-w-2xl mx-auto mb-2">
                  Your Town. Your Ride. Your App.
                </p>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                  Book rides instantly, travel safely, and enjoy stress-free local mobility.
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
                    <span>Download on App Store</span>
                  </a>
                </div>
                <div className="mt-12 pt-8 border-t border-white/20">
                  <p className="text-2xl font-bold mb-2">GAUVA – Drive Local. Ride Smart.</p>
                  <p className="text-lg text-white/90">Safe • Fast • Affordable</p>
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

