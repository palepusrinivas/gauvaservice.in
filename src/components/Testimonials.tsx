import { Star, Quote } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent',
    image: '👩',
    rating: 5,
    feedback: 'The best app for school bus tracking. I feel so relaxed now knowing exactly where my son is. The notifications are instant and accurate!',
    location: 'Rampur Village',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Daily Commuter',
    image: '👨',
    rating: 5,
    feedback: 'Very smooth and transparent ride booking experience. Much better than waiting at the roadside. Pricing is fair and drivers are professional.',
    location: 'Khandwa District',
  },
  {
    name: 'Mrs. Meena Verma',
    role: 'School Administrator',
    image: '👩‍🏫',
    rating: 5,
    feedback: 'The dashboard helps us manage routes efficiently. Parents are happy, and we can monitor all buses in real-time. Excellent service!',
    location: 'Metro Valley School',
  },
];

export default function Testimonials() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-gradient-to-br from-brand-start/10 via-white to-brand-end/10">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            Loved by <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Parents & Commuters</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-3 xs:px-4">
            Join thousands of satisfied users who trust Gauva for their daily travel needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 xs:gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 150} direction="up">
            <div
              className="group glass bg-white/90 rounded-xl xs:rounded-2xl p-5 xs:p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02] border border-gray-100 relative overflow-hidden hover-lift hover-rotate flex flex-col h-full min-h-[280px] xs:min-h-[320px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-start to-brand-end opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

              <Quote className="text-brand-start/40 mb-3 xs:mb-4" size={32} />

              <div className="flex items-center gap-1 mb-3 xs:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-yellow-400 text-yellow-400" size={18} />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-4 xs:mb-6 text-sm xs:text-base sm:text-lg flex-grow">
                "{testimonial.feedback}"
              </p>

              <div className="flex items-center gap-3 xs:gap-4 pt-4 xs:pt-6 border-t border-gray-100 mt-auto">
                <div className="w-12 h-12 xs:w-14 xs:h-14 bg-gradient-to-br from-brand-start to-brand-end rounded-full flex items-center justify-center text-2xl xs:text-3xl shadow-md flex-shrink-0">
                  {testimonial.image}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm xs:text-base sm:text-lg">{testimonial.name}</h4>
                  <p className="text-xs xs:text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs xs:text-xs sm:text-sm text-brand-end font-semibold">{testimonial.location}</p>
                </div>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={300}>
          <div className="mt-16 glass bg-white/90 rounded-2xl p-8 shadow-lg border border-gray-100 relative overflow-hidden hover-lift">
            {/* Video Background */}
            <div className="absolute inset-0 opacity-10">
              <video
                src="/assest/gauva%20happy%20customers.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-start/20 to-brand-end/20"></div>
            </div>
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
              <img src="/assest/thanks%20to%20gauva.png" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
            </div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 xs:gap-6">
                <div className="text-center md:text-left">
                  <h3 className="text-xl xs:text-2xl font-bold text-gray-900 mb-1.5 xs:mb-2">Join 50,000+ Happy Users</h3>
                  <p className="text-sm xs:text-base text-gray-600">Experience safer and smarter travel today</p>
                </div>
                <div className="flex items-center gap-4 xs:gap-6 sm:gap-8">
                  <div className="text-center">
                    <div className="text-2xl xs:text-3xl font-bold text-brand-end">4.8★</div>
                    <div className="text-xs xs:text-sm text-gray-600">App Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl xs:text-3xl font-bold text-brand-end">98%</div>
                    <div className="text-xs xs:text-sm text-gray-600">Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl xs:text-3xl font-bold text-brand-end">24/7</div>
                    <div className="text-xs xs:text-sm text-gray-600">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
