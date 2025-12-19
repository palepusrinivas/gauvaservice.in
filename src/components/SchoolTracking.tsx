import { Bell, MapPin, Clock, CheckCircle, ArrowRight } from 'lucide-react';

export default function SchoolTracking() {
  return (
    <section id="tracking" className="py-12 xs:py-16 sm:py-20 bg-gradient-to-br from-brand-start/12 via-white to-brand-end/12">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 md:gap-12 items-center">
          <div className="space-y-5 xs:space-y-6 sm:space-y-8 animate-slide-in-left">
            <div className="inline-block">
              <span className="bg-gradient-to-r from-brand-start to-brand-end text-white px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs xs:text-sm font-semibold shadow-lg">
                ⭐ Most Popular Feature
              </span>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              School Bus <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Live Tracking</span>
            </h2>

            <p className="text-base xs:text-lg sm:text-xl text-gray-600 leading-relaxed">
              Know exactly where your child's school bus is — with live tracking, ETA updates, and comprehensive safety notifications that give you peace of mind.
            </p>

            <div className="space-y-3 xs:space-y-4">
              <div className="flex items-start gap-3 xs:gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-brand-start/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-start transition-colors">
                  <MapPin className="text-brand-start group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm xs:text-base">Real-Time Location</h3>
                  <p className="text-gray-600 text-xs xs:text-sm sm:text-base">See bus location updated every 5 seconds on an interactive map</p>
                </div>
              </div>

              <div className="flex items-start gap-3 xs:gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-brand-end/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-end transition-colors">
                  <Bell className="text-brand-end group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm xs:text-base">Smart Notifications</h3>
                  <p className="text-gray-600 text-xs xs:text-sm sm:text-base">Alerts when bus leaves school, arrives at stop, or deviates from route</p>
                </div>
              </div>

              <div className="flex items-start gap-3 xs:gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-brand-start/12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-start transition-colors">
                  <Clock className="text-brand-start group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm xs:text-base">Accurate ETA</h3>
                  <p className="text-gray-600 text-xs xs:text-sm sm:text-base">Know exactly when the bus will arrive at your child's stop</p>
                </div>
              </div>

              <div className="flex items-start gap-3 xs:gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="w-10 h-10 xs:w-12 xs:h-12 bg-brand-end/12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-end transition-colors">
                  <CheckCircle className="text-brand-end group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm xs:text-base">Boarding Confirmation</h3>
                  <p className="text-gray-600 text-xs xs:text-sm sm:text-base">Instant notification when your child boards or exits the bus</p>
                </div>
              </div>
            </div>

            <button className="group bg-gradient-to-r from-brand-start to-brand-end text-white px-6 xs:px-8 py-3 xs:py-4 rounded-full font-semibold text-sm xs:text-base sm:text-lg hover:shadow-2xl active:scale-95 hover:scale-105 transition-all duration-300 flex items-center justify-center touch-manipulation min-h-[44px] w-full sm:w-auto">
              Contact for School Integration
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform flex-shrink-0" size={18} />
            </button>
          </div>

          <div className="relative animate-slide-in-right mt-6 xs:mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-start to-brand-end rounded-2xl xs:rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative overflow-hidden rounded-2xl xs:rounded-3xl border border-white/60 shadow-2xl bg-white transition-transform duration-300 hover:-translate-y-2 hover:shadow-3xl">
              <div className="grid grid-cols-2 gap-2 p-2">
                <div className="relative group overflow-hidden rounded-xl">
                  <img
                    src="/assest/gauva%20bus%20tracking.png"
                    alt="GAUVA Bus Tracking"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="relative group overflow-hidden rounded-xl">
                  <img
                    src="/assest/bus%20tracking.png"
                    alt="Bus Tracking"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="relative group overflow-hidden rounded-xl col-span-2">
                  <img
                    src="/assest/gauva%20bus.png"
                    alt="GAUVA Bus"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
