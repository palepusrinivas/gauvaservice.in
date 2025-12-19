import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-10 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-b from-brand-start/10 via-white to-brand-end/10">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 xs:mb-10 sm:mb-12 animate-fade-in">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            Contact <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Gauva</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-3 xs:px-4">
            Have questions about rides, school tracking, or becoming a captain? We're here 24/7.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 items-start">
          <div className="bg-white/80 backdrop-blur border border-white/60 rounded-xl xs:rounded-2xl shadow-xl p-5 xs:p-6 sm:p-8 animate-rise">
            <div className="space-y-4 xs:space-y-5 sm:space-y-6">
              <div className="flex items-start gap-3 xs:gap-4">
                <div className="w-10 h-10 xs:w-12 xs:h-12 rounded-lg xs:rounded-xl bg-gradient-to-br from-brand-start to-brand-end text-white flex items-center justify-center shadow flex-shrink-0">
                  <Mail size={18} className="xs:w-5 xs:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900 mb-0.5 xs:mb-1">Email</h3>
                  <a href="mailto:support@gauva.com" className="text-sm xs:text-base text-brand-start font-medium hover:underline break-all">
                    support@gauva.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 xs:gap-4">
                <div className="w-10 h-10 xs:w-12 xs:h-12 rounded-lg xs:rounded-xl bg-gradient-to-br from-brand-start to-brand-end text-white flex items-center justify-center shadow flex-shrink-0">
                  <Phone size={18} className="xs:w-5 xs:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900 mb-0.5 xs:mb-1">Phone</h3>
                  <a href="tel:+917095591373" className="text-sm xs:text-base text-brand-start font-medium hover:underline touch-manipulation">
                    +91 7095591373
                  </a>
                  <p className="text-xs xs:text-sm text-gray-600 mt-0.5">24/7 support line</p>
                </div>
              </div>

              <div className="flex items-start gap-3 xs:gap-4">
                <div className="w-10 h-10 xs:w-12 xs:h-12 rounded-lg xs:rounded-xl bg-gradient-to-br from-brand-start to-brand-end text-white flex items-center justify-center shadow flex-shrink-0">
                  <MapPin size={18} className="xs:w-5 xs:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900 mb-0.5 xs:mb-1">Office</h3>
                  <p className="text-sm xs:text-base text-gray-700">Rural Tech Hub, Bangalore, Karnataka, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur border border-white/60 rounded-xl xs:rounded-2xl shadow-xl p-5 xs:p-6 sm:p-8 animate-rise">
            <div className="flex items-center gap-3 mb-4 xs:mb-5 sm:mb-6">
              <div className="w-10 h-10 xs:w-12 xs:h-12 rounded-lg xs:rounded-xl bg-gradient-to-br from-brand-start to-brand-end text-white flex items-center justify-center shadow flex-shrink-0">
                <MessageCircle size={18} className="xs:w-5 xs:h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900">Send us a message</h3>
                <p className="text-xs xs:text-sm text-gray-600">We typically respond within minutes.</p>
              </div>
            </div>
            <form className="space-y-3 xs:space-y-4">
              <div>
                <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  className="w-full rounded-lg xs:rounded-xl border border-gray-200 px-3 xs:px-4 py-2.5 xs:py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 touch-manipulation"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3 xs:gap-4">
                <div>
                  <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    className="w-full rounded-lg xs:rounded-xl border border-gray-200 px-3 xs:px-4 py-2.5 xs:py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 touch-manipulation"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    className="w-full rounded-lg xs:rounded-xl border border-gray-200 px-3 xs:px-4 py-2.5 xs:py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 touch-manipulation"
                    placeholder="+91 7095591373"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  className="w-full rounded-lg xs:rounded-xl border border-gray-200 px-3 xs:px-4 py-2.5 xs:py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent bg-white/90 h-24 xs:h-28 resize-none touch-manipulation"
                  placeholder="Tell us what you need help with..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-brand-start to-brand-end text-white py-2.5 xs:py-3 rounded-lg xs:rounded-xl font-semibold text-sm xs:text-base shadow-lg hover:shadow-xl active:scale-95 transition-transform duration-200 hover:-translate-y-0.5 hover-glow touch-manipulation min-h-[44px]"
              >
                Send Message
              </button>
              <a
                href="https://play.google.com/store/apps/details?id=com.gauva.userapp&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex justify-center items-center bg-white text-brand-start border border-brand-start/40 py-2.5 xs:py-3 rounded-lg xs:rounded-xl font-semibold text-sm xs:text-base shadow hover:shadow-md active:scale-95 transition duration-200 hover-glow touch-manipulation min-h-[44px]"
              >
                Download Gauva App
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

