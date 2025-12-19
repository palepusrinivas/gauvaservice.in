// @ts-nocheck
import { Mail, Phone, ArrowLeft, Shield, Lock, Users, CheckCircle2, Database, MapPin, CreditCard, BarChart3, Key, MailCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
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

  const sections = [
    {
      number: 1,
      title: 'Information We Collect',
      icon: Database,
      gradient: 'from-blue-500 to-cyan-500',
      description: 'We collect only the information necessary to provide safe, reliable, and efficient mobility services.',
      subsections: [
        {
          title: 'Personal Information',
          icon: Users,
          items: ['Full Name', 'Mobile Number', 'Email Address (if provided)'],
        },
        {
          title: 'Location Information',
          icon: MapPin,
          items: ['Real-time GPS location (for ride booking, navigation, live tracking, and safety)'],
        },
        {
          title: 'Ride & Usage Information',
          icon: BarChart3,
          items: ['Pickup and drop locations', 'Ride history', 'Time, distance, and trip details'],
        },
        {
          title: 'Payment Information',
          icon: CreditCard,
          items: ['Payment method used (cash / UPI / wallet)'],
          note: '⚠️ We do NOT store debit or credit card details.',
        },
        {
          title: 'Device & App Data',
          icon: Zap,
          items: ['Device type, operating system', 'App usage data (for performance and improvements)'],
        },
      ],
    },
    {
      number: 2,
      title: 'Why We Collect Your Data',
      icon: Zap,
      gradient: 'from-purple-500 to-pink-500',
      description: 'Your information is used only for legitimate purposes, including:',
      items: [
        'Booking and managing rides',
        'Matching you with nearby drivers',
        'Providing live ride tracking and safety features',
        'Processing payments and trip confirmations',
        'Sending ride alerts, OTPs, and notifications',
        'Customer support and dispute resolution',
        'Preventing fraud, misuse, or illegal activity',
        'Improving app performance and user experience',
      ],
    },
    {
      number: 3,
      title: 'How We Protect Your Data',
      icon: Shield,
      gradient: 'from-green-500 to-emerald-500',
      description: 'We take data security seriously and follow industry-standard safeguards:',
      items: [
        'Secure servers with encryption',
        'SSL protection for data transfer',
        'Restricted access to authorized staff only',
        'Regular system monitoring and updates',
      ],
      highlight: 'While we follow strict security practices, no digital system can be 100% secure.',
    },
    {
      number: 4,
      title: 'Data Sharing & Disclosure',
      icon: Users,
      gradient: 'from-orange-500 to-red-500',
      description: 'We do not sell, rent, or misuse your personal data.',
      subDescription: 'Your data may be shared only when necessary, such as:',
      items: [
        'With Drivers: Name, pickup location, and drop location (only for your ride)',
        'With Service Providers: Payment gateways, maps, and notification services (limited & encrypted data)',
        'With Authorities: If required by law, court order, or government request',
      ],
    },
    {
      number: 5,
      title: 'Your Rights',
      icon: Key,
      gradient: 'from-indigo-500 to-purple-500',
      description: 'You have full control over your data. You can:',
      items: [
        'Access your personal information',
        'Update or correct your details',
        'Request deletion of your account',
        'Opt out of promotional notifications',
      ],
      note: 'You can manage most settings within the app or contact our support team.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-start/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-end/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-start/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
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
                  <Lock size={32} className="text-white" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
                  Privacy Policy
                </h1>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg animate-slide-in-left">
                Your Privacy, Our <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Commitment</span>
              </h2>
              
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed animate-slide-in-right">
                At GAUVA MOBILITY SERVICES, your privacy is extremely important to us. This Privacy Policy explains how we collect, use, store, protect, and share your personal information when you use our mobile application, website, and services (collectively, the "Platform").
              </p>
              
              <div className="mt-8 inline-block bg-white/10 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/20 animate-fade-in">
                <p className="text-lg text-white font-semibold mb-2">
                  By using GAUVA, you agree to the terms of this Privacy Policy.
                </p>
                <p className="text-base text-white/90">
                  Last Updated: December 2025
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isVisible = visibleSections.has(index);
            
            return (
              <section
                key={index}
                ref={(el) => (sectionRefs.current[index] = el)}
                className={`relative transition-all duration-1000 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="group relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl`}></div>
                  
                  <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                    <div className="flex items-start gap-6 mb-6">
                      <div className={`relative flex-shrink-0`}>
                        <div className={`w-20 h-20 bg-gradient-to-br ${section.gradient} rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                          <Icon size={40} className="text-white" />
                        </div>
                        <div className={`absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br ${section.gradient} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg animate-bounce`}>
                          {section.number}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-3xl font-bold text-gray-900 mb-3">
                          {section.title}
                        </h3>
                        <p className="text-lg text-gray-600 leading-relaxed">
                          {section.description}
                        </p>
                        {section.subDescription && (
                          <p className="text-lg text-gray-600 leading-relaxed mt-2">
                            {section.subDescription}
                          </p>
                        )}
                      </div>
                    </div>

                    {section.subsections && (
                      <div className="grid md:grid-cols-2 gap-6 mt-8">
                        {section.subsections.map((subsection, subIndex) => {
                          const SubIcon = subsection.icon;
                          return (
                            <div
                              key={subIndex}
                              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:border-brand-start/50 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                            >
                              <div className="flex items-center gap-3 mb-4">
                                <div className={`w-12 h-12 bg-gradient-to-br ${section.gradient} rounded-xl flex items-center justify-center`}>
                                  <SubIcon size={24} className="text-white" />
                                </div>
                                <h4 className="text-xl font-semibold text-gray-900">
                                  {subsection.title}
                                </h4>
                              </div>
                              <ul className="space-y-2 ml-2">
                                {subsection.items.map((item, itemIndex) => (
                                  <li
                                    key={itemIndex}
                                    className="flex items-start gap-2 text-gray-700"
                                  >
                                    <CheckCircle2 size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                              {subsection.note && (
                                <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                                  <p className="text-sm text-yellow-800 italic">
                                    {subsection.note}
                                  </p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {section.items && !section.subsections && (
                      <div className="mt-6 space-y-3">
                        {section.items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="flex items-start gap-3 p-4 bg-gradient-to-r from-gray-50 to-transparent rounded-xl hover:from-brand-start/5 hover:to-transparent transition-all duration-300 group/item"
                          >
                            <CheckCircle2
                              size={20}
                              className="text-purple-500 mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform"
                            />
                            <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.highlight && (
                      <div className="mt-6 p-5 bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-2xl border-l-4 border-brand-start relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                          {section.number === 3 && (
                            <img src="/assest/gauva%20safety.png" alt="" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <p className="text-gray-800 font-semibold text-lg relative z-10">
                          {section.highlight}
                        </p>
                      </div>
                    )}

                    {section.note && (
                      <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                        <p className="text-gray-700">
                          {section.note}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}

          {/* Contact Section */}
          <section
            ref={(el) => (sectionRefs.current[sections.length] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(sections.length)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-3xl p-10 sm:p-12 border-2 border-brand-start/30 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 opacity-5">
                <img
                  src="/assest/gauva%20team.png"
                  alt="GAUVA Team"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-start to-brand-end rounded-2xl flex items-center justify-center shadow-lg">
                    <MailCheck size={32} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">Contact Information</h3>
                </div>
                
                <p className="text-lg text-gray-700 mb-8">
                  For privacy concerns, data requests, or support, please contact us:
                </p>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center">
                        <Mail size={24} className="text-white" />
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900">Email</h4>
                    </div>
                    <ul className="space-y-3">
                      <li>
                        <a href="mailto:info@gauvaservices.in" className="text-brand-start hover:text-brand-end transition-colors flex items-center gap-2 group">
                          <span className="group-hover:underline">info@gauvaservices.in</span>
                        </a>
                      </li>
                      <li>
                        <a href="mailto:support@gauvaservices.in" className="text-brand-start hover:text-brand-end transition-colors flex items-center gap-2 group">
                          <span className="group-hover:underline">support@gauvaservices.in</span>
                        </a>
                      </li>
                      <li>
                        <a href="mailto:driversupport@gauvaservices.in" className="text-brand-start hover:text-brand-end transition-colors flex items-center gap-2 group">
                          <span className="group-hover:underline">driversupport@gauvaservices.in</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center">
                        <Phone size={24} className="text-white" />
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900">Phone</h4>
                    </div>
                    <a href="tel:+917095591373" className="text-2xl font-bold text-brand-start hover:text-brand-end transition-colors inline-flex items-center gap-2 group">
                      <span className="group-hover:underline">+91 7095591373</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Message */}
          <div className="text-center py-12 animate-fade-in">
            <div className="bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-3xl p-10 border border-brand-start/20">
              <p className="text-3xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">
                GAUVA MOBILITY SERVICES
              </p>
              <p className="text-xl text-gray-600 mb-2">
                Your Ride. Your Privacy. Our Responsibility.
              </p>
            </div>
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
      </div>

      <Footer />
    </div>
  );
}

