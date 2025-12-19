// @ts-nocheck
import { Download, Car, Users, Headphones } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';

const stats = [
  {
    number: 1000000,
    suffix: '+',
    label: 'App Downloads',
    description: 'Trusted by a growing community of riders & drivers',
    icon: Download,
    gradient: 'from-blue-500 to-cyan-500',
    duration: 2000,
  },
  {
    number: 1000000,
    suffix: '+',
    label: 'Completed Rides',
    description: 'Safe, smooth, and on-time local travel',
    icon: Car,
    gradient: 'from-green-500 to-emerald-500',
    duration: 2000,
  },
  {
    number: 1000000,
    suffix: '+',
    label: 'Happy Customers',
    description: 'Daily commuters, students, families & professionals',
    icon: Users,
    gradient: 'from-purple-500 to-pink-500',
    duration: 2000,
  },
  {
    number: 24,
    suffix: '/7',
    label: 'Customer Support',
    description: "We're always here to help you ride worry-free",
    icon: Headphones,
    gradient: 'from-orange-500 to-red-500',
    duration: 1500,
    isTime: true,
  },
];

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return Math.floor(num).toString();
}

export default function StatsByNumbers() {
  const [counters, setCounters] = useState<number[]>([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    if (!currentRef || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            stats.forEach((stat, index) => {
              const startTime = Date.now();
              const startValue = 0;
              const endValue = stat.number;
              const duration = stat.duration;

              const animate = () => {
                const now = Date.now();
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function for smooth animation
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                const currentValue = startValue + (endValue - startValue) * easeOutQuart;

                setCounters((prev) => {
                  const newCounters = [...prev];
                  newCounters[index] = currentValue;
                  return newCounters;
                });

                if (progress < 1) {
                  requestAnimationFrame(animate);
                }
              };

              requestAnimationFrame(animate);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(currentRef);

    return () => {
      observer.unobserve(currentRef);
    };
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-10 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 xs:mb-8 sm:mb-12 md:mb-16 animate-fade-in">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            GAUVA by the <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Numbers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const displayValue = stat.isTime 
              ? Math.floor(counters[index])
              : formatNumber(counters[index]);
            
            return (
              <ScrollReveal key={index} delay={index * 150} direction="up">
              <div
                className="glass bg-white/90 rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:scale-105 active:scale-95 hover-glow-intense group hover-lift relative overflow-hidden touch-manipulation"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 animate-shimmer"></div>
                </div>
                <div className={`w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br ${stat.gradient} rounded-lg xs:rounded-xl flex items-center justify-center mb-3 xs:mb-4 sm:mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                  <Icon size={20} className="xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <div className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent mb-1.5 xs:mb-2 sm:mb-3 min-h-[2rem] xs:min-h-[2.5rem] sm:min-h-[3rem] md:min-h-[3.5rem] lg:min-h-[4rem] flex items-center">
                  {hasAnimated ? (
                    <span>
                      {displayValue}
                      {stat.suffix}
                    </span>
                  ) : (
                    <span>0{stat.suffix}</span>
                  )}
                </div>
                <h3 className="text-sm xs:text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 xs:mb-1.5 sm:mb-2 relative z-10">{stat.label}</h3>
                <p className="text-xs xs:text-sm sm:text-sm md:text-base text-gray-600 leading-relaxed relative z-10">{stat.description}</p>
              </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

