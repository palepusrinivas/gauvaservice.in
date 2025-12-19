import {
  Bike,
  Car,
  Package,
  Bus,
  Route,
  ShieldCheck,
  Clock3,
  CalendarClock,
  Navigation,
  Users,
  Tag,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const services = [
  {
    title: 'Bike',
    tagline: 'Fast, affordable rides for short distances.',
    detail:
      'Perfect for rural roads and narrow streets. Low fares, fast arrivals, verified riders.',
    icon: Bike,
    image: '/assest/gauva%20bike%20ride%20to%20office.png',
    offer: '50-100% Cashback',
    offerCode: 'BIKE100',
  },
  {
    title: 'Auto',
    tagline: 'Comfortable auto rides, anytime you need them.',
    detail:
      'Transparent pricing and smooth rides for village routes and town centers.',
    icon: Navigation,
    image: '/assest/gauva%20Auto.png',
    offer: '50-80% Cashback',
    offerCode: 'AUTO80',
  },
  {
    title: 'Auto Share',
    tagline: 'Share your ride, save more.',
    detail:
      'Smarter, eco-friendly rides with co-passengers headed the same way.',
    icon: Users,
    image: '/assest/gauva%20share%20auto.png',
  },
  {
    title: 'Parcel',
    tagline: 'Fast and secure parcel delivery.',
    detail:
      'Send or receive items with real-time tracking. Ideal for documents, groceries, and essentials.',
    icon: Package,
    image: '/assest/gauva%20parcel%20delivery.png',
    offer: '70-100% Cashback',
    offerCode: 'PARCEL100',
  },
  {
    title: 'Cab Economy',
    tagline: 'Affordable cab rides for everyday travel.',
    detail:
      'Well-maintained vehicles, trained drivers, and budget-friendly pricing for daily commutes.',
    icon: Car,
    image: '/assest/gauva%20cab.png',
    offer: '60-90% Cashback',
    offerCode: 'CAB90',
  },
  {
    title: 'Cab Premium',
    tagline: 'Premium comfort, guaranteed.',
    detail:
      'Spacious cars, VIP experience, and top-rated drivers for long trips or occasions.',
    icon: ShieldCheck,
    image: '/assest/gauva%20premium%20cars%20and%20bikes.png',
    offer: '60-90% Cashback',
    offerCode: 'CAB90',
  },
  {
    title: 'School Bus Tracking',
    tagline: 'Real-time tracking for parents & schools.',
    detail:
      'Live GPS, pickup/drop alerts, attendance confirmation, and route safety insights.',
    icon: Bus,
    image: '/assest/gauva%20bus.png',
  },
  {
    title: 'Rentals',
    tagline: 'Keep a driver & vehicle for hours or full-day trips.',
    detail:
      'Flexible hourly packages for events, medical visits, or multi-stop itineraries.',
    icon: CalendarClock,
    image: '/assest/gauva%20rental.png',
  },
  {
    title: 'Outstation / Intercity',
    tagline: 'Safe long-distance rides at the best price.',
    detail:
      'Comfortable cabs, reliable drivers, and transparent fares for rural–urban connectivity.',
    icon: Route,
    image: '/assest/gauva%20intercity.png',
    offer: '40-70% Cashback',
    offerCode: 'INTERCITY70',
  },
  {
    title: 'Reserve Ride',
    tagline: 'Book in advance with guaranteed arrival.',
    detail:
      'Plan early-morning trips, school timings, office commutes, or medical appointments.',
    icon: Clock3,
    image: '/assest/gauva%20ride.png',
  },
  {
    title: 'Courier (Same-Day)',
    tagline: 'Fast delivery within hours.',
    detail:
      'Doorstep pickup for parcels, medicine, documents, and groceries with same-day dispatch.',
    icon: Package,
    image: '/assest/gauva%20parcel%20delivery.png',
  },
];

export default function Services() {
  return (
    <section className="py-10 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-b from-brand-start/8 via-white to-brand-end/8" id="services">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 xs:mb-8 sm:mb-12 md:mb-14 animate-fade-in">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            GAUVA <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-3 xs:px-4">
            High-contrast, modern, and future-ready mobility for every need — from quick hops to long hauls.
          </p>
        </div>

        {/* Video Showcase Banner */}
        <ScrollReveal direction="up" delay={50}>
          <div className="mb-12 xs:mb-16 relative rounded-2xl xs:rounded-3xl overflow-hidden shadow-2xl group hover-lift">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-start/20 to-brand-end/20 rounded-2xl xs:rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
            <div className="relative glass bg-white/10 backdrop-blur-sm rounded-2xl xs:rounded-3xl p-1 xs:p-2 border border-white/20 overflow-hidden">
              <video
                src="/assest/gauva%20happy%20customers.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-auto rounded-xl xs:rounded-2xl object-cover transform group-hover:scale-[1.01] transition-transform duration-500"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none rounded-xl xs:rounded-2xl"></div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 xs:gap-6 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 100} direction="up">
            <div
              className="group relative overflow-hidden rounded-2xl xs:rounded-3xl shadow-2xl transition-all duration-700 hover:scale-[1.03] hover:shadow-3xl cursor-pointer h-[320px] xs:h-[380px] sm:h-[450px] md:h-[500px] touch-manipulation"
            >
              {/* Background Image */}
              {service.image && (
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                    fetchPriority={index < 6 ? 'high' : 'low'}
                  />
                </div>
              )}

              {/* Gradient Overlay - Appears on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-start/0 via-brand-start/0 to-brand-end/0 group-hover:from-brand-start/95 group-hover:via-brand-start/90 group-hover:to-brand-end/95 transition-all duration-700"></div>
              
              {/* Secondary Gradient Overlay for Depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-700"></div>

              {/* Content Container */}
              <div className="absolute inset-0 flex flex-col justify-between p-4 xs:p-6 sm:p-8">
                {/* Top Icon - Always Visible */}
                <div className="flex justify-end">
                  <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 rounded-xl xs:rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-xl group-hover:bg-white/30 group-hover:scale-110 transition-all duration-500">
                    <service.icon size={24} className="text-white xs:w-7 xs:h-7 sm:w-8 sm:h-8" />
                  </div>
                </div>

                {/* Bottom Content */}
                <div className="space-y-3 xs:space-y-4">
                  {/* Title - Always Visible */}
                  <div>
                    <h3 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1 xs:mb-2 drop-shadow-2xl group-hover:translate-y-0 translate-y-0 transition-transform duration-500">
                      {service.title}
                    </h3>
                    <p className="text-white/90 text-xs xs:text-sm sm:text-base font-semibold drop-shadow-lg">
                      Mobility · Safety · Speed
                    </p>
                  </div>

                  {/* Description - Hidden by default, appears on hover */}
                  <div className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-700 ease-in-out">
                    <div className="pt-4 space-y-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      <p className="text-white text-base sm:text-lg font-semibold leading-relaxed">
                        {service.tagline}
                      </p>
                      <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                        {service.detail}
                      </p>
                      
                      {/* Offer Badge - Appears on hover if available */}
                      {service.offer && (
                        <div className="pt-4 border-t border-white/20">
                          <div className="flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-2">
                              <Tag size={20} className="text-yellow-300" />
                              <span className="text-white font-bold text-base sm:text-lg">{service.offer}</span>
                            </div>
                            {service.offerCode && (
                              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm sm:text-base font-bold shadow-xl">
                                {service.offerCode}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Shine Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

