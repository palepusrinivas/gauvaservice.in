import { Download, ArrowRight, Apple } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import MagneticButton from './MagneticButton';

export default function CTABanner() {
  return (
    <section className="py-10 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-br from-brand-start to-brand-end relative overflow-hidden">
      {/* Discounts Image Background */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="/assest/gauva%20discounts.png"
          alt="GAUVA Discounts"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-start to-brand-end"></div>
      </div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full opacity-5 -ml-32 -mt-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full opacity-5 -mr-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 xs:space-y-5 sm:space-y-6 md:space-y-8">
          <ScrollReveal direction="up" delay={0}>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight px-2 xs:px-3 sm:px-4 drop-shadow-2xl [text-shadow:0_4px_12px_rgba(0,0,0,0.5),0_2px_6px_rgba(0,0,0,0.3)]">
              Experience safer and smarter<br className="hidden sm:block" /> travel with Gauva.
          </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100}>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-white font-semibold max-w-3xl mx-auto px-3 xs:px-4 mb-2 xs:mb-3 sm:mb-4 drop-shadow-lg [text-shadow:0_2px_8px_rgba(0,0,0,0.4)]">
            Download now and get your first ride free. Available for both Android and iOS.
          </p>
            <div className="inline-flex items-center gap-1 xs:gap-1.5 sm:gap-2 bg-yellow-400/20 backdrop-blur-sm border-2 border-yellow-300/50 text-yellow-100 px-3 xs:px-4 sm:px-6 py-1.5 xs:py-2 sm:py-3 rounded-full font-bold text-xs xs:text-xs sm:text-sm md:text-base mb-2 xs:mb-3 sm:mb-4 shadow-lg">
              <span>🎁</span>
              <span className="whitespace-nowrap text-xs xs:text-xs sm:text-sm">Get 50-100% Cashback on Every Ride!</span>
              <span>🎁</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
          <div className="flex flex-col xs:flex-row items-center justify-center gap-3 xs:gap-4 pt-3 xs:pt-4">
              <MagneticButton
              href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
              target="_blank"
              rel="noreferrer"
                className="group bg-white text-brand-start px-5 xs:px-6 sm:px-8 py-2.5 xs:py-3 sm:py-4 rounded-full font-bold text-xs xs:text-sm sm:text-base md:text-lg shadow-2xl hover:shadow-3xl active:scale-95 hover:scale-105 transition-all duration-300 flex items-center hover-glow-intense w-full xs:w-auto justify-center relative overflow-hidden touch-manipulation min-h-[44px]"
                strength={0.2}
              >
                <span className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="relative z-10 flex items-center">
                  <Download className="mr-1.5 xs:mr-2 group-hover:animate-bounce w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" size={20} />
                  <span className="hidden sm:inline">Download for </span>Android
                  <ArrowRight className="ml-1.5 xs:ml-2 group-hover:translate-x-1 transition-transform w-4 h-4 xs:w-5 xs:h-5 sm:w-5 sm:h-5" size={18} />
                </span>
              </MagneticButton>

              <MagneticButton
              href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
              target="_blank"
              rel="noreferrer"
                className="group bg-gradient-to-r from-brand-start to-brand-end text-white px-5 xs:px-6 sm:px-8 py-2.5 xs:py-3 sm:py-4 rounded-full font-bold text-xs xs:text-sm sm:text-base md:text-lg shadow-2xl hover:shadow-3xl active:scale-95 hover:scale-105 transition-all duration-300 flex items-center hover-glow-intense w-full xs:w-auto justify-center relative overflow-hidden animate-gradient touch-manipulation min-h-[44px]"
                strength={0.2}
              >
                <span className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="relative z-10 flex items-center">
                  <Apple className="mr-1.5 xs:mr-2 w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" size={20} />
                  <span className="hidden sm:inline">Download for </span>iOS
                  <ArrowRight className="ml-1.5 xs:ml-2 group-hover:translate-x-1 transition-transform w-4 h-4 xs:w-5 xs:h-5 sm:w-5 sm:h-5" size={18} />
                </span>
              </MagneticButton>
          </div>
          </ScrollReveal>

          <div className="pt-4 xs:pt-5 sm:pt-6 md:pt-8 flex flex-col xs:flex-row items-center justify-center gap-3 xs:gap-4 sm:gap-6 text-white text-xs xs:text-sm sm:text-base">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <span>Free to Download</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <span>No Hidden Charges</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
