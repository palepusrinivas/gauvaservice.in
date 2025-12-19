import { BadgeDollarSign, Clock, ShieldCheck, Smartphone, Bike, Car } from 'lucide-react';

const perks = [
  {
    icon: BadgeDollarSign,
    title: 'Earn More With Every Ride',
    description: 'Industry-leading payouts, daily incentives, surge bonuses, and transparent earnings.',
  },
  {
    icon: Clock,
    title: 'Work When You Want',
    description: 'Full-time, part-time, or weekends only. Your schedule, your rules.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Pressure, Full Support',
    description: '24/7 captain support, in-app assistance, and safety features for smooth trips.',
  },
  {
    icon: Smartphone,
    title: 'Instant Payments',
    description: 'Daily and weekly withdrawal options so cash flow stays in your hands.',
  },
  {
    icon: Bike,
    title: 'Any Vehicle, Your Choice',
    description: 'Bike, scooter, auto, or cab — Gauva welcomes all vehicles.',
  },
  {
    icon: Car,
    title: 'Big Opportunities, Growing Network',
    description: 'Ride with a fast-growing platform trusted by thousands across regions.',
  },
];

export default function Captain() {

  return (
    <section
      id="captain"
      className="py-12 xs:py-16 sm:py-20 bg-gradient-to-b from-brand-start/10 via-white to-brand-end/10"
    >
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="space-y-4 xs:space-y-5 sm:space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-white/70 text-brand-start px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs xs:text-sm font-semibold shadow-sm">
              Become a Gauva Captain
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Become a Gauva Captain
            </h2>
            <p className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900 leading-relaxed">
              Flexible Hours. Higher Earnings. Total Freedom.
            </p>
            <p className="text-sm xs:text-base sm:text-lg text-gray-700 leading-relaxed">
              Drive with Gauva and earn on your terms. Be your own boss, choose when you want to ride, and unlock steady earnings every single day.
            </p>
            <p className="text-sm xs:text-base sm:text-lg text-gray-700 leading-relaxed">
              Whether you prefer full-time riding, part-time trips, or just extra weekend income, Gauva gives you the freedom and flexibility to build a life that fits your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="group bg-gradient-to-r from-brand-start to-brand-end text-white px-5 xs:px-6 py-2.5 xs:py-3 rounded-full font-semibold text-sm xs:text-base shadow-lg hover:shadow-xl active:scale-95 hover:scale-105 transition-all duration-300 hover-glow text-center touch-manipulation min-h-[44px] flex items-center justify-center"
              >
                Download Gauva Captain App
              </a>
              <button className="group border border-brand-start/40 text-brand-start px-5 xs:px-6 py-2.5 xs:py-3 rounded-full font-semibold text-sm xs:text-base hover:bg-brand-start hover:text-white active:scale-95 transition-all duration-300 touch-manipulation min-h-[44px]">
                Become a Gauva Captain
              </button>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur rounded-xl xs:rounded-2xl border border-white/60 shadow-xl p-0 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden order-1 lg:order-2">
            <div className="relative h-48 xs:h-56 sm:h-64 md:h-80 lg:h-96 group">
              <video
                src="/assest/earning%20with%20gauva.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                style={{ objectPosition: 'center center' }}
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-br from-brand-start/30 to-brand-end/25 pointer-events-none" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-brand-start px-4 py-2 rounded-full text-sm font-semibold shadow-lg z-20">
                Trusted by thousands of captains
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {perks.map((perk) => (
                <div
                  key={perk.title}
                  className="p-3 sm:p-4 rounded-xl border border-white/80 bg-gradient-to-br from-brand-start/6 to-brand-end/6 shadow-sm hover:-translate-y-2 hover:shadow-lg transition-transform duration-300 animate-rise"
                >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-gradient-to-br from-brand-start to-brand-end text-white flex items-center justify-center mb-2 sm:mb-3 shadow">
                      <perk.icon size={18} className="sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">{perk.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{perk.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

