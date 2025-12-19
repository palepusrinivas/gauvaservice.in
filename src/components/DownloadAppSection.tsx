// @ts-nocheck
import { Smartphone, Download, ArrowRight } from 'lucide-react';

export default function DownloadAppSection() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-brand-start/10 via-brand-end/10 to-brand-start/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl border-2 border-brand-start/20">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mb-4 sm:mb-6 shadow-lg">
              <Download size={32} className="sm:w-10 sm:h-10 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              Download the <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">GAUVA App</span> Now
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed mb-2 px-4">
              Your Town. Your Ride. Your App.
            </p>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              Book rides instantly, track trips live, and travel stress-free.
            </p>
          </div>

          {/* Video Showcase */}
          <div className="mb-8 relative rounded-2xl overflow-hidden shadow-xl group hover-lift max-w-3xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-start/20 to-brand-end/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative glass bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20 overflow-hidden">
              <video
                src="/assest/happy%20gauva.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-auto rounded-xl object-cover transform group-hover:scale-105 transition-transform duration-500"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none rounded-xl"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Smartphone size={24} className="sm:w-8 sm:h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Rider</h3>
                  <p className="text-sm sm:text-base text-gray-600">For Riders</p>
                </div>
              </div>
              <a
                href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-gradient-to-r from-brand-start to-brand-end text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-center hover:shadow-xl active:scale-95 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 touch-manipulation min-h-[44px]"
              >
                <Download size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
                <span>Download Rider</span>
                <ArrowRight size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
              </a>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-brand-start to-brand-end rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Smartphone size={24} className="sm:w-8 sm:h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Driver</h3>
                  <p className="text-sm sm:text-base text-gray-600">For Drivers</p>
                </div>
              </div>
              <a
                href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-white border-2 border-brand-start text-brand-start px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-center hover:bg-brand-start hover:text-white active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 touch-manipulation min-h-[44px]"
              >
                <Download size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
                <span>Download Driver</span>
                <ArrowRight size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

