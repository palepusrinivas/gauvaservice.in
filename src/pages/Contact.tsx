// @ts-nocheck
import { ArrowLeft, Mail, Phone, MapPin, MessageCircle, Send, Download, Headphones, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function Contact() {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Send us an email anytime',
      contacts: [
        { label: 'General Inquiries', value: 'info@gauvaservices.in', href: 'mailto:info@gauvaservices.in' },
        { label: 'Support', value: 'support@gauvaservices.in', href: 'mailto:support@gauvaservices.in' },
        { label: 'Driver Support', value: 'driversupport@gauvaservices.in', href: 'mailto:driversupport@gauvaservices.in' },
      ],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: 'Call Us',
      description: '24/7 customer support',
      contacts: [
        { label: 'Phone', value: '+91 7095591373', href: 'tel:+917095591373' },
      ],
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      description: 'Our office location',
      contacts: [
        { 
          label: 'Address', 
          value: 'RTC Complex, Opposite Amalapuram\nDr. B. R. Ambedkar District\nAndhra Pradesh – 533201, India',
          href: null,
        },
      ],
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  const supportFeatures = [
    '24/7 Customer Support',
    'Quick Response Time',
    'Multiple Contact Channels',
    'Expert Assistance',
  ];

  return (
    <>
      <SEO
        title="Contact GAUVA - Get Support & Help | Amalapuram"
        description="Contact GAUVA Mobility Services for support, inquiries, or feedback. Reach us via phone, email, or visit our office in Amalapuram. 24/7 customer support available."
        keywords="GAUVA contact, GAUVA support, GAUVA customer service, Amalapuram GAUVA office, GAUVA help, ride booking support"
        image="/assest/gauva%20app.png"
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
            
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 text-center relative">
              <div className="animate-fade-in">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-all duration-300 mb-6 sm:mb-8 group text-sm sm:text-base"
                >
                  <ArrowLeft size={18} className="sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Home</span>
                </Link>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:space-x-3 mb-4 sm:mb-6 animate-rise">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl border border-white/30">
                    <MessageCircle size={24} className="sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
                    Contact Us
                  </h1>
                </div>
                
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg animate-slide-in-left px-4">
                  We're Here to <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Help</span>
                </h2>
                
                <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed animate-slide-in-right px-4">
                  Have questions about rides, school tracking, or becoming a driver? We're here 24/7 to assist you.
                </p>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
            {/* Contact Methods */}
            <section
              ref={(el) => (sectionRefs.current[0] = el)}
              className={`relative transition-all duration-1000 ${
                visibleSections.has(0)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="text-center mb-12">
                <h3 className="text-4xl font-bold text-gray-900 mb-4">
                  Get in <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Touch</span>
                </h3>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Choose your preferred way to reach us
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <div
                      key={index}
                      className="group relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover-glow overflow-hidden"
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity">
                        <img 
                          src="/assest/gauva%20team.png" 
                          alt="GAUVA Team" 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div className="relative z-10">
                        <div className={`w-16 h-16 bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                          <Icon size={32} className="text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 mb-2">{method.title}</h4>
                        <p className="text-gray-600 mb-6">{method.description}</p>
                        <div className="space-y-3">
                          {method.contacts.map((contact, idx) => (
                            <div key={idx}>
                              <p className="text-sm font-semibold text-gray-500 mb-1">{contact.label}</p>
                              {contact.href ? (
                                <a
                                  href={contact.href}
                                  className="text-brand-start hover:text-brand-end transition-colors font-medium break-all"
                                >
                                  {contact.value}
                                </a>
                              ) : (
                                <p className="text-gray-700 whitespace-pre-line">{contact.value}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Contact Form Section */}
            <section
              ref={(el) => (sectionRefs.current[1] = el)}
              className={`relative transition-all duration-1000 ${
                visibleSections.has(1)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-start to-brand-end opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-3xl"></div>
                <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] hover-glow overflow-hidden">
                  <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
                    <img src="/assest/gauva%20app.png" alt="GAUVA App" className="w-full h-full object-cover" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-brand-start to-brand-end rounded-2xl flex items-center justify-center shadow-lg">
                        <Send size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-gray-900">Send us a Message</h3>
                        <p className="text-gray-600">We typically respond within minutes</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-gray-200 px-4 py-3.5 xs:py-4 focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 transition-all text-base touch-manipulation min-h-[44px]"
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 xs:gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 xs:py-4 focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 transition-all text-base touch-manipulation min-h-[44px]"
                            placeholder="you@example.com"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 xs:py-4 focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 transition-all text-base touch-manipulation min-h-[44px]"
                            placeholder="+91 7095591373"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-gray-200 px-4 py-3.5 xs:py-4 focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 h-32 xs:h-36 resize-none transition-all text-base touch-manipulation"
                          placeholder="Tell us what you need help with..."
                          required
                        />
                      </div>
                      <div className="flex flex-col xs:flex-row gap-3 xs:gap-4">
                        <button
                          type="submit"
                          className="flex-1 bg-gradient-to-r from-brand-start to-brand-end text-white py-3.5 xs:py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover-glow flex items-center justify-center gap-2 min-h-[44px] touch-manipulation"
                        >
                          <Send size={20} />
                          Send Message
                        </button>
                        <a
                          href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 inline-flex justify-center items-center gap-2 bg-white text-brand-start border-2 border-brand-start py-3.5 xs:py-4 rounded-xl font-semibold shadow hover:shadow-md transition-all duration-300 hover:scale-105 hover-glow min-h-[44px] touch-manipulation"
                        >
                          <Download size={20} />
                          Download App
                        </a>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>

            {/* Support Features */}
            <section
              ref={(el) => (sectionRefs.current[2] = el)}
              className={`relative transition-all duration-1000 ${
                visibleSections.has(2)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="relative bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-3xl p-10 border-2 border-brand-start/30 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 opacity-5">
                  <img src="/assest/happy%20gauva.png" alt="Happy GAUVA Customers" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mb-6 shadow-lg">
                      <Headphones size={40} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      Why Choose Our <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Support</span>?
                    </h3>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {supportFeatures.map((feature, index) => (
                      <div
                        key={index}
                        className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105 text-center"
                      >
                        <CheckCircle2 size={32} className="text-brand-start mx-auto mb-3" />
                        <h4 className="font-semibold text-gray-900">{feature}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
