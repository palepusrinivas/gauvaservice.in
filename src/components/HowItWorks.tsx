import { Smartphone, UserPlus, Navigation } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const steps = [
  {
    number: '01',
    icon: Smartphone,
    title: 'Download the App',
    description: 'Available on both Android and iOS. Quick setup in under 2 minutes.',
    color: 'from-brand-start to-brand-end',
  },
  {
    number: '02',
    icon: UserPlus,
    title: 'Add Child or Book a Ride',
    description: 'Setup your child profile for bus tracking or choose a ride instantly for personal travel.',
    color: 'from-brand-start to-brand-end/85',
  },
  {
    number: '03',
    icon: Navigation,
    title: 'Track, Ride & Stay Updated',
    description: 'Live GPS tracking and smart safety alerts keep you informed every step of the way.',
    color: 'from-brand-start/80 to-brand-end',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            How It <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-3 xs:px-4">
            Get started with Gauva in three simple steps. No complexity, just safety and convenience.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-brand-start/25 via-brand-start/10 to-brand-end/25 -translate-y-1/2 -z-10"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 xs:gap-6 md:gap-8 lg:gap-12 items-stretch relative">
            {steps.map((step, index) => (
              <ScrollReveal key={index} delay={index * 200} direction="up">
              <div
                className="relative group hover:-translate-y-3 hover:scale-[1.02] transition-transform duration-500 hover-lift h-full flex"
              >
                <div className="glass bg-white/90 rounded-xl xs:rounded-2xl p-5 xs:p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:border-brand-start/30 border border-gray-100 hover-rotate relative overflow-visible flex flex-col w-full h-full">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 animate-shimmer"></div>
                  </div>
                  <div className="flex items-center justify-center mb-4 xs:mb-5 sm:mb-6 flex-shrink-0">
                    <div className="relative">
                      <div className={`w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 bg-gradient-to-br ${step.color} rounded-xl xs:rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                        <step.icon className="text-white" size={28} />
                      </div>
                      <div className="absolute -top-2 -right-2 xs:-top-3 xs:-right-3 w-10 h-10 xs:w-12 xs:h-12 bg-white rounded-full shadow-lg flex items-center justify-center border-2 xs:border-4 border-gray-50">
                        <span className="text-sm xs:text-lg font-bold bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">
                          {step.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4 text-center group-hover:text-brand-end transition-colors flex-shrink-0">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 text-center leading-relaxed text-sm xs:text-base sm:text-lg flex-grow">
                    {step.description}
                  </p>
                </div>
                
                {/* Arrow positioned after each card except the last */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center pointer-events-none">
                    <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md border border-gray-100">
                      <div className="w-6 h-6 border-t-4 border-r-4 border-brand-start transform rotate-45"></div>
                    </div>
                  </div>
                )}
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
