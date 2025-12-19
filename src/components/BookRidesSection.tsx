// @ts-nocheck
import { Smartphone, MapPin, Clock, Shield } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function BookRidesSection() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-gradient-to-br from-brand-start/10 via-white to-brand-end/10">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 md:gap-12 items-center">
          <ScrollReveal direction="left" delay={0}>
          <div>
            <div className="inline-flex items-center gap-2 bg-brand-start/10 text-brand-start px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs xs:text-sm font-semibold mb-4 xs:mb-5 sm:mb-6">
              <MapPin size={16} className="xs:w-[18px] xs:h-[18px] flex-shrink-0" />
              <span className="whitespace-nowrap xs:whitespace-normal">Now Live in Amalapuram & Nearby Towns</span>
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 xs:mb-5 sm:mb-6 leading-tight">
              Book Bike, Auto & Car Rides <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Instantly</span>
            </h2>
            <p className="text-base xs:text-lg sm:text-xl text-gray-700 leading-relaxed mb-6 xs:mb-8">
              <span className="font-bold text-brand-start">GAUVA MOBILITY SERVICES</span> is your reliable local travel partner.
              Book bike, auto, big auto, car, or big car rides instantly through our easy-to-use app.
            </p>
            <div className="space-y-3 xs:space-y-4 mb-6 xs:mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="xs:w-6 xs:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm xs:text-base">Fast pickups</h4>
                  <p className="text-gray-600 text-xs xs:text-sm">Get a ride in minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield size={20} className="xs:w-6 xs:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm xs:text-base">Trusted drivers</h4>
                  <p className="text-gray-600 text-xs xs:text-sm">Verified and professional</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center flex-shrink-0">
                  <Smartphone size={20} className="xs:w-6 xs:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm xs:text-base">Affordable fares</h4>
                  <p className="text-gray-600 text-xs xs:text-sm">Transparent pricing</p>
                </div>
              </div>
            </div>
            <p className="text-sm xs:text-base sm:text-lg text-gray-700">
              Perfect for daily travel—office, college, market, hospital, or short local trips.
            </p>
          </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={100}>
          <div className="relative mt-6 xs:mt-8 md:mt-0">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-start/20 to-brand-end/20 rounded-2xl xs:rounded-3xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-brand-start to-brand-end rounded-2xl xs:rounded-3xl p-2 xs:p-3 sm:p-4 md:p-8 shadow-2xl overflow-hidden group">
              <video
                src="/assest/gauva%20long%20drive%20(2).mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-auto rounded-2xl shadow-xl transform group-hover:scale-105 transition-transform duration-500"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-start/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

