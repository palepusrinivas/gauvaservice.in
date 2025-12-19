// @ts-nocheck
import { Tag, Percent, Gift, Sparkles, ArrowRight, MapPin, Route } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { Link } from 'react-router-dom';

const localServiceOffers = [
  {
    service: 'Bike Rides',
    cashback: '50-100%',
    description: 'Get up to 100% cashback on your first 3 bike rides',
    icon: '🚲',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    service: 'Auto Rides',
    cashback: '50-80%',
    description: 'Enjoy 50-80% cashback on auto rides this week',
    icon: '🛺',
    color: 'from-green-500 to-emerald-500',
  },
  {
    service: 'Cab Rides',
    cashback: '60-90%',
    description: 'Premium cashback offers on cab bookings',
    icon: '🚗',
    color: 'from-purple-500 to-pink-500',
  },
  {
    service: 'Parcel Delivery',
    cashback: '70-100%',
    description: 'First parcel delivery free with 100% cashback',
    icon: '📦',
    color: 'from-orange-500 to-red-500',
  },
  {
    service: 'Rentals',
    cashback: '50-80%',
    description: 'Get cashback on hourly and full-day rental packages',
    icon: '🚗',
    color: 'from-indigo-500 to-purple-500',
  },
];

const interCityOffers = [
  {
    service: 'Inter-City Auto',
    cashback: '40-60%',
    description: 'Special cashback on long-distance auto rides',
    icon: '🛺',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    service: 'Inter-City Car',
    cashback: '50-70%',
    description: 'Premium cashback on inter-city car bookings',
    icon: '🚗',
    color: 'from-teal-500 to-cyan-500',
  },
];

const riderOffers = [
  {
    title: 'New User Bonus',
    cashback: '100%',
    description: 'Get 100% cashback on your first ride',
    code: 'FIRST100',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'Weekend Special',
    cashback: '80%',
    description: 'Enjoy 80% cashback on weekend rides',
    code: 'WEEKEND80',
    color: 'from-pink-500 to-rose-500',
  },
  {
    title: 'Referral Bonus',
    cashback: '50%',
    description: 'Refer friends and get 50% cashback',
    code: 'REFER50',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'Monthly Pass',
    cashback: '60%',
    description: 'Subscribe to monthly pass and save 60%',
    code: 'MONTHLY60',
    color: 'from-green-500 to-emerald-500',
  },
];

export default function Offers() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 relative overflow-hidden" id="offers">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,193,7,0.3) 0, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,87,34,0.3) 0, transparent 50%)`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <ScrollReveal direction="up" delay={0}>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 xs:px-6 py-2.5 xs:py-3 rounded-full font-bold text-sm xs:text-base sm:text-lg mb-4 xs:mb-6 shadow-lg">
              <Gift size={20} className="xs:w-6 xs:h-6" />
              <span>Exclusive Offers & Cashback</span>
              <Sparkles size={20} className="xs:w-6 xs:h-6" />
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 xs:mb-4 px-2">
              🎁 <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">50-100% Cashback</span> on Every Ride
            </h2>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto px-3 xs:px-4">
              Unlock amazing cashback offers on local services, inter-city rides, and exclusive rider benefits!
            </p>
          </ScrollReveal>
        </div>

        {/* Video Showcase Banner */}
        <ScrollReveal direction="up" delay={50}>
          <div className="mb-12 xs:mb-16 relative rounded-2xl xs:rounded-3xl overflow-hidden shadow-2xl group hover-lift">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-2xl xs:rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
            <div className="relative glass bg-white/10 backdrop-blur-sm rounded-2xl xs:rounded-3xl p-1 xs:p-2 border border-white/20 overflow-hidden">
              <video
                src="/assest/earning%20with%20gauva.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-auto rounded-xl xs:rounded-2xl object-cover transform group-hover:scale-[1.01] transition-transform duration-500"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none rounded-xl xs:rounded-2xl"></div>
            </div>
          </div>
        </ScrollReveal>

        {/* Local Services Offers */}
        <div className="mb-16">
          <ScrollReveal direction="up" delay={100}>
            <div className="flex items-center gap-2 xs:gap-3 mb-6 xs:mb-8">
              <MapPin size={24} className="xs:w-7 xs:h-7 text-brand-start" />
              <h3 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900">Local Services Offers</h3>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 xs:gap-6">
            {localServiceOffers.map((offer, index) => (
              <ScrollReveal key={index} delay={index * 100} direction="up">
                <div className="group relative bg-white rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 shadow-xl border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden flex flex-col h-full min-h-[200px] xs:min-h-[220px]">
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${offer.color} rounded-full -mr-12 -mt-12 opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-3 xs:mb-4">
                      <div className="text-2xl xs:text-3xl sm:text-4xl">{offer.icon}</div>
                      <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-2.5 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 rounded-full font-bold text-xs xs:text-xs sm:text-sm shadow-lg">
                        {offer.cashback}
                      </div>
                    </div>
                    <h4 className="text-base xs:text-lg sm:text-xl font-bold text-gray-900 mb-1.5 xs:mb-2">{offer.service}</h4>
                    <p className="text-gray-600 text-xs xs:text-sm sm:text-base mb-3 xs:mb-4 flex-grow leading-relaxed">{offer.description}</p>
                    <div className="flex items-center gap-1.5 xs:gap-2 text-brand-start font-semibold text-xs xs:text-xs sm:text-sm mt-auto">
                      <Tag size={12} className="xs:w-3.5 xs:h-3.5 flex-shrink-0" />
                      <span className="break-words">Use Code: {offer.service === 'Rentals' ? 'RENTAL80' : offer.service.toUpperCase().replace(' ', '')}100</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Inter-City Offers */}
        <div className="mb-16">
          <ScrollReveal direction="up" delay={200}>
            <div className="flex items-center gap-2 xs:gap-3 mb-6 xs:mb-8">
              <Route size={24} className="xs:w-7 xs:h-7 text-brand-end" />
              <h3 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900">Inter-City Service Offers</h3>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xs:gap-6 md:gap-8">
            {interCityOffers.map((offer, index) => (
              <ScrollReveal key={index} delay={index * 150} direction="up">
                <div className="group relative bg-white rounded-xl xs:rounded-2xl p-5 xs:p-6 sm:p-8 shadow-xl border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden flex flex-col h-full min-h-[240px] xs:min-h-[280px]">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${offer.color} rounded-full -mr-16 -mt-16 opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-5 sm:mb-6">
                      <div className="text-4xl sm:text-5xl">{offer.icon}</div>
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold text-base sm:text-lg shadow-lg">
                        {offer.cashback} Cashback
                      </div>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{offer.service}</h4>
                    <p className="text-gray-700 text-base sm:text-lg mb-4 flex-grow">{offer.description}</p>
                    <div className="flex items-center gap-2 text-brand-end font-semibold text-sm sm:text-base mt-auto">
                      <Tag size={18} className="flex-shrink-0" />
                      <span>Code: INTER{offer.service.includes('Auto') ? 'AUTO' : 'CAR'}50</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Rider Offers */}
        <div>
          <ScrollReveal direction="up" delay={300}>
            <div className="flex items-center gap-3 mb-8">
              <Gift size={28} className="text-brand-start" />
              <h3 className="text-3xl font-bold text-gray-900">Exclusive Rider Offers</h3>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {riderOffers.map((offer, index) => (
              <ScrollReveal key={index} delay={index * 100} direction="up">
                <div className="group relative bg-white rounded-2xl p-5 sm:p-6 shadow-xl border-2 border-yellow-200 hover:border-yellow-400 transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden flex flex-col h-full min-h-[260px]">
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${offer.color} rounded-full -mr-12 -mt-12 opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <Percent size={28} className={`text-gradient-to-r ${offer.color} bg-clip-text text-transparent sm:w-8 sm:h-8`} />
                      <div className={`bg-gradient-to-r ${offer.color} text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-xs sm:text-sm shadow-lg`}>
                        {offer.cashback}
                      </div>
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{offer.title}</h4>
                    <p className="text-gray-600 text-sm sm:text-base mb-4 flex-grow">{offer.description}</p>
                    <div className="bg-gray-100 rounded-lg p-3 text-center mt-auto">
                      <p className="text-xs text-gray-500 mb-1">Coupon Code</p>
                      <p className="font-bold text-gray-900 text-base sm:text-lg">{offer.code}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal direction="up" delay={400}>
          <div className="mt-12 text-center bg-gradient-to-r from-brand-start to-brand-end rounded-3xl p-10 text-white shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              🎉 Don't Miss Out on These Amazing Offers!
            </h3>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-6">
              Download the GAUVA app now and start saving with exclusive cashback offers on every ride.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-brand-start px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <Gift size={24} />
                <span>Claim Your Offers Now</span>
                <ArrowRight size={20} />
              </a>
              <Link
                to="/#services"
                className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <span>View All Services</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

