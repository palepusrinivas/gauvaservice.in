// @ts-nocheck
import { Clock, TrendingUp, DollarSign, Smartphone, Users, Rocket, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';

const benefits = [
  {
    icon: Clock,
    title: 'Flexible working hours',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'More ride requests',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: DollarSign,
    title: 'Fair earnings & low platform charges',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Smartphone,
    title: 'Easy app-based ride management',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Users,
    title: 'Full support from GAUVA team',
    gradient: 'from-indigo-500 to-purple-500',
  },
];

export default function EarnWithGauva() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-gradient-to-br from-brand-start/10 via-white to-brand-end/10">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mb-6 shadow-lg">
            <Rocket size={40} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Earn with <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-2">
            Drive. Deliver. Earn on Your Terms.
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Looking to earn extra income or build a full-time livelihood?<br />
            Join GAUVA as a Driver or Delivery Partner.
          </p>
        </div>

        {/* Subscription Highlights */}
        <ScrollReveal direction="up" delay={0}>
          <div className="mb-12 bg-gradient-to-br from-orange-500/10 via-red-500/10 to-orange-500/10 rounded-3xl p-8 md:p-10 border-2 border-orange-500/20 shadow-xl">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-bold text-lg mb-4 shadow-lg">
                💯 No Commission. No Peak Cuts. Full Transparency.
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Earn More with <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA Driver Subscriptions</span>
              </h3>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                With GAUVA, your earnings are always yours. Choose a plan that fits your work style.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🔥</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">City Rides – Unlimited</h4>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="text-gray-700">Unlimited trips</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="text-gray-700">Zero commission</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="text-gray-700">No peak pricing</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  <strong>Bike:</strong> From ₹20/day • <strong>Auto:</strong> From ₹18/day
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🌍</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Inter-City Rides</h4>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="text-gray-700">Fixed earning slabs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="text-gray-700">No percentage surprises</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="text-gray-700">Clear upgrade options</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Perfect for long trips & high-value rides
                </p>
              </div>
            </div>

            <div className="text-center">
              <Link
                to="/driver-app"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-start to-brand-end text-white px-6 xs:px-8 py-3 xs:py-4 rounded-full font-bold text-base xs:text-lg hover:shadow-xl active:scale-95 hover:scale-105 transition-all duration-300 group touch-manipulation min-h-[44px]"
              >
                <Zap size={20} className="xs:w-6 xs:h-6 flex-shrink-0" />
                <span>View All Subscription Plans</span>
                <ArrowRight size={18} className="xs:w-5 xs:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <ScrollReveal key={index} delay={index * 100} direction="up">
                <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 text-center flex flex-col h-full min-h-[180px]">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg flex-shrink-0`}>
                    <Icon size={28} className="sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 flex-grow flex items-center justify-center">{benefit.title}</h3>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal direction="up" delay={500}>
          <div className="bg-white rounded-3xl p-10 shadow-2xl border border-gray-200/50 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
              <img src="/assest/earning%20money%20with%20gauva.png" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
            </div>
            <div className="relative z-10">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Become a GAUVA Driver Today</h3>
                <p className="text-lg text-gray-700">Start earning from every ride you complete.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-2xl p-8 border border-brand-start/20 relative overflow-hidden group">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity">
                    <img src="/assest/gauva%20drivers.png" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Be a Delivery Partner / Driver</h4>
                    <p className="text-gray-700 mb-6">
                      Whether you ride a bike, auto, or car—GAUVA helps you turn your vehicle into a steady income source.
                    </p>
                    <div className="flex items-center gap-2 text-brand-start font-semibold">
                      <Rocket size={20} />
                      <span>Start today. Earn daily. Grow with GAUVA.</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <Link
                    to="/driver-app"
                    className="block w-full bg-gradient-to-r from-brand-start to-brand-end text-white px-6 xs:px-8 py-3 xs:py-4 rounded-full font-semibold text-center hover:shadow-xl active:scale-95 hover:scale-105 transition-all duration-300 touch-manipulation min-h-[44px] flex items-center justify-center"
                  >
                    Explore Driver Plans
                  </Link>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full bg-white border-2 border-brand-start text-brand-start px-6 xs:px-8 py-3 xs:py-4 rounded-full font-semibold text-center hover:bg-brand-start hover:text-white active:scale-95 transition-all duration-300 touch-manipulation min-h-[44px] flex items-center justify-center"
                  >
                    Download Driver
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

