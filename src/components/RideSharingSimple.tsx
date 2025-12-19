// @ts-nocheck
import { CheckCircle2, Smartphone, DollarSign, MapPin, Shield } from 'lucide-react';

const features = [
  'Multiple ride options',
  'Transparent pricing',
  'Live ride tracking',
  'Verified local drivers',
  'Smooth digital payments',
];

export default function RideSharingSimple() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 xs:mb-10 sm:mb-12 animate-fade-in">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 xs:mb-5 sm:mb-6">
            Ride Sharing Made <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Simple</span>
          </h2>
          <p className="text-base xs:text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-6 xs:mb-8 px-3 xs:px-4">
            Book local rides instantly with <span className="font-bold text-brand-start">GAUVA MOBILITY SERVICES</span>—
            a safe, fast, and affordable ride-sharing platform built for your town.
          </p>
        </div>

        {/* Video Showcase */}
        <div className="mb-8 xs:mb-10 sm:mb-12 relative rounded-2xl xs:rounded-3xl overflow-hidden shadow-2xl group hover-lift max-w-4xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-start/20 to-brand-end/20 rounded-2xl xs:rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
          <div className="relative glass bg-white/10 backdrop-blur-sm rounded-2xl xs:rounded-3xl p-1 xs:p-2 border border-white/20 overflow-hidden">
            <video
              src="/assest/Gauva%20safe%20ride.mp4"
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

        <div className="grid md:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 md:gap-12 items-center">
          <div className="space-y-3 xs:space-y-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 xs:gap-4 p-4 xs:p-5 bg-gradient-to-r from-gray-50 to-transparent rounded-xl hover:from-brand-start/5 hover:shadow-lg transition-all duration-300 group"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={20} className="xs:w-6 xs:h-6 text-white" />
                </div>
                <span className="text-sm xs:text-base sm:text-lg text-gray-800 font-medium">{feature}</span>
              </div>
            ))}
            <div className="mt-6 xs:mt-8 p-4 xs:p-6 bg-gradient-to-r from-brand-start/10 to-brand-end/10 rounded-xl xs:rounded-2xl border-l-4 border-brand-start">
              <p className="text-base xs:text-lg text-gray-800 font-semibold">
                Wherever you need to go—GAUVA has the right ride for you.
              </p>
            </div>
          </div>
          <div className="relative mt-6 xs:mt-8 md:mt-0">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-start/10 to-brand-end/10 rounded-2xl xs:rounded-3xl blur-2xl"></div>
            <div className="relative grid grid-cols-2 gap-3 xs:gap-4 sm:gap-6">
              <div className="relative bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 text-white shadow-xl hover:scale-105 active:scale-95 transition-transform duration-300 overflow-hidden group touch-manipulation">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity">
                  <img src="/assest/gauva%20ride.png" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </div>
                <Smartphone size={32} className="xs:w-10 xs:h-10 sm:w-10 sm:h-10 mb-2 xs:mb-3 sm:mb-4 relative z-10" />
                <h3 className="font-bold text-sm xs:text-base sm:text-lg mb-1 xs:mb-2 relative z-10">Easy Booking</h3>
                <p className="text-white/90 text-xs xs:text-sm relative z-10">Book in seconds</p>
              </div>
              <div className="relative bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 text-white shadow-xl hover:scale-105 active:scale-95 transition-transform duration-300 overflow-hidden group touch-manipulation">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity">
                  <img src="/assest/gauva%20ride%20family.png" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </div>
                <DollarSign size={32} className="xs:w-10 xs:h-10 sm:w-10 sm:h-10 mb-2 xs:mb-3 sm:mb-4 relative z-10" />
                <h3 className="font-bold text-sm xs:text-base sm:text-lg mb-1 xs:mb-2 relative z-10">Fair Pricing</h3>
                <p className="text-white/90 text-xs xs:text-sm relative z-10">No hidden charges</p>
              </div>
              <div className="relative bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 text-white shadow-xl hover:scale-105 active:scale-95 transition-transform duration-300 overflow-hidden group touch-manipulation">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity">
                  <img src="/assest/gauva%20bus%20tracking.png" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </div>
                <MapPin size={32} className="xs:w-10 xs:h-10 sm:w-10 sm:h-10 mb-2 xs:mb-3 sm:mb-4 relative z-10" />
                <h3 className="font-bold text-sm xs:text-base sm:text-lg mb-1 xs:mb-2 relative z-10">Live Tracking</h3>
                <p className="text-white/90 text-xs xs:text-sm relative z-10">Real-time updates</p>
              </div>
              <div className="relative bg-gradient-to-br from-orange-500 to-red-500 rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 text-white shadow-xl hover:scale-105 active:scale-95 transition-transform duration-300 overflow-hidden group touch-manipulation">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity">
                  <img src="/assest/gauva%20safety.png" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </div>
                <Shield size={32} className="xs:w-10 xs:h-10 sm:w-10 sm:h-10 mb-2 xs:mb-3 sm:mb-4 relative z-10" />
                <h3 className="font-bold text-sm xs:text-base sm:text-lg mb-1 xs:mb-2 relative z-10">Safe Rides</h3>
                <p className="text-white/90 text-xs xs:text-sm relative z-10">Verified drivers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

