// @ts-nocheck
import { Mail, Phone, ArrowLeft, Shield, Lock, FileText, CheckCircle2, AlertCircle, CreditCard, Smartphone, BarChart3, MailCheck, CheckCircle, Car, Wallet, Receipt, XCircle, UserCheck, CarTaxiFront, Ban, Gavel, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function TermsAndConditions() {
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

  // Privacy Policy sections have been moved to a separate PrivacyPolicy page

  const termsSections = [
    {
      number: 1,
      title: 'Acceptance of Terms',
      icon: CheckCircle,
      gradient: 'from-blue-500 to-indigo-500',
      description: 'By registering, accessing, or using the GAUVA platform, you confirm that you have read, understood, and accepted these Terms.',
      highlight: 'If you do not agree, please refrain from using the application or services.',
    },
    {
      number: 2,
      title: 'Platform Description',
      icon: Car,
      gradient: 'from-purple-500 to-violet-500',
      description: 'GAUVA MOBILITY SERVICES is a technology platform that connects ride-seeking users with independent third-party drivers and vehicle owners.',
      items: [
        'GAUVA does not own, operate, or manage vehicles',
        'GAUVA is not a transport operator',
        'All rides are provided by independent drivers',
      ],
    },
    {
      number: 3,
      title: 'Ride Booking',
      icon: Smartphone,
      gradient: 'from-green-500 to-teal-500',
      description: 'All ride bookings must be made through the official GAUVA application',
      items: [
        'Estimated fare is shown before trip confirmation',
        'Driver allocation depends on availability, proximity, and service type',
        'Ride confirmation does not guarantee immediate driver availability',
      ],
    },
    {
      number: 4,
      title: 'Fare, Pricing & Payments',
      icon: Wallet,
      gradient: 'from-orange-500 to-red-500',
      description: 'Users must complete full payment at the end of each trip.',
      subsections: [
        {
          title: 'Payment Methods',
          icon: CreditCard,
          items: ['Cash', 'UPI', 'Wallet / Digital payments (as supported)'],
        },
        {
          title: 'Fare Components May Include',
          icon: Receipt,
          items: [
            'Driver base fare',
            'Fuel & maintenance adjustments',
            'Platform facilitation fee (technology & support)',
            'Waiting / idle charges (if applicable)',
            'Tolls, entry charges, or city-specific fees',
          ],
        },
        {
          title: 'Dynamic Pricing',
          icon: BarChart3,
          items: ['Fares may vary based on demand, distance, traffic, time, and local conditions.'],
        },
        {
          title: 'No-Commission / Rental Model',
          icon: FileText,
          items: ['In select cities, GAUVA may operate on a fixed rental model, where drivers pay a daily or weekly platform fee instead of per-trip commission.'],
        },
      ],
    },
    {
      number: 5,
      title: 'GST & Taxes',
      icon: Receipt,
      gradient: 'from-cyan-500 to-blue-500',
      description: 'GAUVA will levy GST only on platform facilitation fees, if registered and applicable',
      subDescription: 'Drivers are solely responsible for tax compliance related to:',
      items: [
        'Fare income',
        'Vehicle permits',
        'Insurance',
        'Regulatory charges',
      ],
    },
    {
      number: 6,
      title: 'Cancellations',
      icon: XCircle,
      gradient: 'from-red-500 to-rose-500',
      description: 'Users may cancel rides before driver arrival',
      items: [
        'Repeated, fake, or abusive cancellations may result in warnings or suspension',
        'GAUVA reserves the right to cancel trips for safety, fraud, or operational reasons',
      ],
    },
    {
      number: 7,
      title: 'User Responsibilities',
      icon: UserCheck,
      gradient: 'from-indigo-500 to-purple-500',
      description: 'Users agree to:',
      items: [
        'Use GAUVA only for legitimate ride bookings',
        'Treat drivers and support staff respectfully',
        'Follow traffic laws and safety rules',
        'Wear helmets during bike rides',
        'Avoid misuse, fraud, hacking, or platform abuse',
      ],
    },
    {
      number: 8,
      title: 'Driver Conduct & Responsibility',
      icon: CarTaxiFront,
      gradient: 'from-emerald-500 to-green-500',
      description: 'Drivers registered on GAUVA are fully responsible for:',
      items: [
        'Holding a valid driving license',
        'Using vehicles compliant with local RTO laws',
        'Maintaining valid insurance',
        'Maintaining fitness certificate',
        'Maintaining pollution certificate (PUC)',
        'Maintaining required commercial permits',
      ],
      note: 'GAUVA does not verify individual vehicle legality unless explicitly stated.',
    },
    {
      number: 9,
      title: 'White Plate / Unauthorized Vehicle Disclaimer',
      icon: AlertCircle,
      gradient: 'from-yellow-500 to-orange-500',
      description: 'If a driver uses a private (white-plate) vehicle for commercial rides:',
      items: [
        'Any fines, penalties, or legal actions are the sole responsibility of the driver',
        'GAUVA shall not be held liable for RTO or police action',
      ],
    },
    {
      number: 10,
      title: 'Account Suspension & Termination',
      icon: Ban,
      gradient: 'from-red-600 to-red-700',
      description: 'GAUVA reserves the right to suspend or permanently terminate accounts in cases of:',
      items: [
        'Fake or abusive bookings',
        'Fraud or non-payment',
        'Harassment, threats, or illegal activity',
        'Violation of transport laws',
        'Repeated customer or driver complaints',
      ],
    },
    {
      number: 11,
      title: 'Limitation of Liability',
      icon: Shield,
      gradient: 'from-gray-600 to-gray-700',
      description: 'GAUVA is a facilitator platform only and shall not be liable for:',
      items: [
        'Accidents or road incidents',
        'Delays or cancellations beyond control',
        'Driver conduct or vehicle condition',
        'Regulatory or insurance violations',
      ],
      highlight: 'However, GAUVA will reasonably assist users in complaint resolution where possible.',
    },
    {
      number: 12,
      title: 'Privacy & Data Protection',
      icon: Lock,
      gradient: 'from-blue-600 to-indigo-600',
      description: 'All personal data is handled in accordance with the GAUVA Privacy Policy, which forms an integral part of these Terms.',
    },
    {
      number: 13,
      title: 'User Agreement Acknowledgement',
      icon: CheckCircle2,
      gradient: 'from-green-600 to-emerald-600',
      description: 'By using GAUVA, users acknowledge that:',
      items: [
        'GAUVA does not provide transport services',
        'Drivers are independent third parties',
        'Any ride-related disputes should primarily be resolved with the driver',
        'GAUVA may take action against drivers violating platform rules',
      ],
    },
    {
      number: 14,
      title: 'Termination of Access',
      icon: Ban,
      gradient: 'from-red-600 to-pink-600',
      description: 'GAUVA may restrict, suspend, or remove access to its platform at any time for violation of these Terms or applicable laws.',
    },
    {
      number: 15,
      title: 'Governing Law & Jurisdiction',
      icon: Gavel,
      gradient: 'from-indigo-600 to-purple-600',
      description: 'These Terms shall be governed by the laws of India.',
      highlight: 'All disputes shall be subject to the jurisdiction of courts in Andhra Pradesh, India.',
    },
    {
      number: 16,
      title: 'Driver Declaration',
      icon: FileText,
      gradient: 'from-teal-600 to-cyan-600',
      description: 'By registering, drivers declare that:',
      items: [
        'They operate on GAUVA at their own legal responsibility',
        'They will comply with all transport laws',
        'GAUVA is not liable for violations or penalties',
      ],
    },
    {
      number: 17,
      title: 'Changes to Terms',
      icon: Settings,
      gradient: 'from-orange-600 to-red-600',
      description: 'GAUVA may update these Terms periodically.',
      highlight: 'Continued use of the platform constitutes acceptance of revised Terms.',
    },
  ];

  return (
    <>
      <SEO
        title="Terms & Conditions - GAUVA Mobility Services | User Agreement"
        description="Read GAUVA's Terms and Conditions. Understand the rules, policies, and guidelines for using GAUVA services including ride booking, driver partnerships, and app usage."
        keywords="GAUVA terms and conditions, user agreement, GAUVA T&C, service terms, ride booking terms"
        image="/assest/gauva%20app.png"
      />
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
                  <FileText size={32} className="text-white" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
                  Terms & Conditions
                </h1>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg animate-slide-in-left">
                Terms & <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Conditions</span>
              </h2>
              
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed animate-slide-in-right">
                These Terms & Conditions govern your access to and use of the GAUVA Mobility Services mobile application, website, and related services. By using Gauva, you agree to comply with and be legally bound by these Terms.
              </p>
              
              <div className="mt-8 inline-block bg-white/10 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/20 animate-fade-in">
                <p className="text-lg text-white font-semibold">
                  By registering, accessing, or using the GAUVA platform, you confirm that you have read, understood, and accepted these Terms.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          {termsSections.map((section, index) => {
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
                  {/* Decorative Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl`}></div>
                  
                  {/* Main Card */}
                  <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow">
                    {/* Section Header */}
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

                    {/* Subsections (for section 1) */}
                    {section.subsections && (
                      <div className="grid md:grid-cols-2 gap-6 mt-8">
                        {section.subsections.map((subsection, subIndex) => {
                          const SubIcon = subsection.icon;
                          return (
                            <div
                              key={subIndex}
                              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:border-brand-start/50 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                              style={{
                                animationDelay: `${subIndex * 100}ms`,
                              }}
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
                                    <CheckCircle2 size={18} className={`text-${section.gradient.split('-')[1]}-500 mt-0.5 flex-shrink-0`} />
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

                    {/* Regular Items List */}
                    {section.items && !section.subsections && (
                      <div className="mt-6 space-y-3">
                        {section.items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="flex items-start gap-3 p-4 bg-gradient-to-r from-gray-50 to-transparent rounded-xl hover:from-brand-start/5 hover:to-transparent transition-all duration-300 group/item"
                            style={{
                              animationDelay: `${itemIndex * 50}ms`,
                            }}
                          >
                            <CheckCircle2
                              size={20}
                              className={`text-${section.gradient.split('-')[1]}-500 mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform`}
                            />
                            <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Highlight Text */}
                    {section.highlight && (
                      <div className="mt-6 p-5 bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-2xl border-l-4 border-brand-start relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                          {section.number === 3 && (
                            <img src="/assest/gauva%20safety.png" alt="" className="w-full h-full object-cover" />
                          )}
                          {section.number === 11 && (
                            <img src="/assest/safe%20ride.png" alt="" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <p className="text-gray-800 font-semibold text-lg relative z-10">
                          {section.highlight}
                        </p>
                      </div>
                    )}

                    {/* Note Text */}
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
            ref={(el) => (sectionRefs.current[termsSections.length] = el)}
            className={`relative transition-all duration-1000 ${
              visibleSections.has(termsSections.length)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-3xl p-10 sm:p-12 border-2 border-brand-start/30 shadow-2xl overflow-hidden">
              {/* Background Image */}
              <div className="absolute inset-0 opacity-5">
                <img
                  src="/assest/gauva%20team.png"
                  alt="GAUVA Team"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div 
                  className="absolute top-0 left-0 w-full h-full"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23396F97' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
                  }}
                ></div>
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
                Safe Rides. Trusted Platform. Responsible Mobility.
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
    </>
  );
}
