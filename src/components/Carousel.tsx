// @ts-nocheck
/** @jsxImportSource react */
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';

const screens = [
  {
    title: 'Home Dashboard',
    description: 'Your gateway to all GAUVA services - book rides, track buses, and manage everything from one place',
    color: 'from-brand-start to-brand-end',
    image: '/assest/app%20screenshot1.jpeg',
  },
  {
    title: 'Live School Bus Tracking',
    description: 'Real-time GPS tracking with instant notifications - know exactly where your child\'s bus is',
    color: 'from-brand-start to-brand-end/90',
    image: '/assest/app%20screenshot2.jpeg',
  },
  {
    title: 'Quick Ride Booking',
    description: 'Book bike, auto, or cab rides instantly with transparent pricing and live driver tracking',
    color: 'from-brand-start/90 to-brand-end',
    image: '/assest/app%20screenshot3.jpeg',
  },
  {
    title: 'Smart Notifications',
    description: 'Stay updated with real-time alerts for bus arrivals, ride confirmations, and safety updates',
    color: 'from-brand-start to-brand-end',
    image: '/assest/app%20screenshot4.jpeg',
  },
  {
    title: 'Service Selection',
    description: 'Choose from bike, auto, cab, parcel delivery, inter-city rides, and more - all in one app',
    color: 'from-brand-start/80 to-brand-end/90',
    image: '/assest/app%20screenshot5.jpeg',
  },
  {
    title: 'Trip Management',
    description: 'View ride history, track active trips, manage payments, and access support - all seamlessly',
    color: 'from-brand-start to-brand-end/95',
    image: '/assest/app%20screenshot6.jpeg',
  },
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % screens.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + screens.length) % screens.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % screens.length);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-10 xs:py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 xs:mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            App <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Screenshots</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-3 xs:px-4">
            Experience the beautiful, intuitive interface designed for everyone.
          </p>
        </div>

        <ScrollReveal direction="up" delay={0}>
        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[280px] xs:h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px] xl:h-[750px] flex items-center justify-center overflow-hidden">
            {screens.map((screen, index) => {
              const offset = index - currentIndex;
              const isActive = index === currentIndex;

              return (
                <div
                  key={index}
                  className="absolute transition-all duration-700 ease-in-out w-full flex justify-center"
                  style={{
                    transform: `translateX(${offset * 100}%) scale(${isActive ? 1 : 0.7})`,
                    opacity: isActive ? 1 : 0.2,
                    zIndex: isActive ? 10 : 0,
                  }}
                >
                  <div className="w-full max-w-[200px] xs:max-w-[240px] sm:max-w-xs md:max-w-sm lg:max-w-md h-[250px] xs:h-[320px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] bg-white rounded-[1.2rem] xs:rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] lg:rounded-[3rem] shadow-2xl p-1.5 xs:p-2 sm:p-3 md:p-4 border-2 xs:border-3 sm:border-4 md:border-6 lg:border-8 border-gray-900 animate-rise">
                    <div className={`w-full h-full bg-gradient-to-br rounded-[2rem] overflow-hidden relative ${screen.color}`}>
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl"></div>
                      {screen.image ? (
                        <img
                          src={screen.image}
                          alt={screen.title}
                          className="w-full h-full object-cover"
                          loading={index === 0 || index === 1 ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={index === 0 ? 'high' : index === 1 ? 'high' : 'low'}
                        />
                      ) : (
                        <div className="p-8 h-full flex flex-col items-center justify-center text-white">
                          <div className="text-center space-y-6">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl mx-auto animate-pulse"></div>
                            <div className="space-y-3">
                              <div className="h-4 bg-white/30 rounded-full w-48 mx-auto"></div>
                              <div className="h-4 bg-white/30 rounded-full w-32 mx-auto"></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mt-8">
                              <div className="h-24 bg-white/20 backdrop-blur-sm rounded-2xl"></div>
                              <div className="h-24 bg-white/20 backdrop-blur-sm rounded-2xl"></div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-1 xs:left-2 sm:left-0 top-1/2 -translate-y-1/2 w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-start hover:text-white active:scale-95 transition-all duration-300 hover:scale-110 hover:-translate-x-1 z-20 touch-manipulation min-h-[36px] min-w-[36px]"
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-1 xs:right-2 sm:right-0 top-1/2 -translate-y-1/2 w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-end hover:text-white active:scale-95 transition-all duration-300 hover:scale-110 hover:translate-x-1 z-20 touch-manipulation min-h-[36px] min-w-[36px]"
            aria-label="Next screenshot"
          >
            <ChevronRight size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
          </button>

          <div className="flex justify-center gap-2 xs:gap-3 mt-6 xs:mt-8 sm:mt-12">
            {screens.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`h-1.5 xs:h-2 rounded-full transition-all duration-300 touch-manipulation min-h-[6px] min-w-[6px] ${
                  index === currentIndex
                    ? 'w-8 xs:w-10 sm:w-12 bg-gradient-to-r from-brand-start to-brand-end'
                    : 'w-1.5 xs:w-2 bg-gray-300 hover:bg-brand-start/60 active:bg-brand-start/80'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-6 xs:mt-8 sm:mt-12">
          <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 mb-2 xs:mb-3">
            {screens[currentIndex].title}
          </h3>
          <p className="text-sm xs:text-base sm:text-lg text-gray-600 px-3 xs:px-4">
            {screens[currentIndex].description}
          </p>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
