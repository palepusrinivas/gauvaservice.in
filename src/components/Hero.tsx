import { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import ParticleBackground from './ParticleBackground';

const slides = [
  {
    title: 'Your Trusted Ride for Every Village',
    subtitle:
      'Seamless mobility for rural roads, daily travel, and essential journeys—fast, affordable, and always reliable.',
    cta: 'Book Your Ride →',
  },
  {
    title: 'Safe Rides Backed by Smart Technology',
    subtitle:
      'Live tracking, verified drivers, emergency support, and secure routes—every ride designed for your safety.',
    cta: 'Ride Safe with Gauva →',
  },
  {
    title: 'Track Your Child’s School Bus in Real Time',
    subtitle:
      'Instant pickup/drop alerts, GPS tracking, and peace of mind for parents and schools—reliable like never before.',
    cta: 'Explore School Bus Tracking →',
  },
  {
    title: 'Bike, Auto, Cab, Parcel & More—Everything in One App',
    subtitle:
      'From quick bike rides to parcel delivery and premium cabs, Gauva makes mobility easy for every need, every day.',
    cta: 'See All Services →',
  },
];

const heroVideos = [
  { src: '/assest/happy%20gauva.mp4', alt: 'Gauva captain handing helmet to rider' },
  { src: '/assest/Gauva%20safe%20ride.mp4', alt: 'Safe ride experience with Gauva' },
  { src: '/assest/gauva%20happy%20customers.mp4', alt: 'Live school bus tracking and happy customers in Gauva app' },
  { src: '/assest/gauva%20growth%20and%20team.mp4', alt: 'Gauva services and growth' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  // Handle video playback when current changes
  useEffect(() => {
    // Pause all videos
    videoRefs.current.forEach((video) => {
      if (video) {
        video.pause();
      }
    });
    
    // Play current video
    const currentVideo = videoRefs.current[current];
    if (currentVideo) {
      currentVideo.currentTime = 0;
      currentVideo.play().catch(() => {
        // Handle autoplay restrictions
      });
    }
  }, [current]);

  const goNext = () => setCurrent((p) => (p + 1) % slides.length);
  const goPrev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);

  const active = slides[current];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-brand-start to-brand-end text-white"
    >
      <ParticleBackground />
      <div className="absolute inset-0 opacity-25">
        <div className="absolute inset-0 animate-gradient" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.22) 0, transparent 28%), radial-gradient(circle at 80% 10%, rgba(255,255,255,0.18) 0, transparent 24%), radial-gradient(circle at 60% 70%, rgba(255,255,255,0.18) 0, transparent 30%)`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-6 xs:gap-8 sm:gap-12 items-center pt-12 xs:pt-16 sm:pt-20 md:pt-24 pb-10 xs:pb-12 sm:pb-16 md:pb-24">
          <ScrollReveal direction="left" delay={100}>
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 glass text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold animate-pulse-glow">
              🚀 Gauva • Future-ready rural mobility
            </div>

              <div className="space-y-3 xs:space-y-4 sm:space-y-4 transition-all duration-500">
                <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-blur-in drop-shadow-2xl">
                {active.title}
              </h1>
                <p className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl text-white font-semibold leading-relaxed animate-fade-in drop-shadow-lg [text-shadow:0_2px_8px_rgba(0,0,0,0.3)]">
                {active.subtitle}
              </p>
            </div>

              <div className="flex flex-col xs:flex-row gap-3 xs:gap-4 items-stretch xs:items-center">
                <button className="group bg-white text-brand-start px-6 xs:px-8 py-3.5 xs:py-4 rounded-full font-semibold text-sm xs:text-base sm:text-lg shadow-2xl hover:shadow-3xl active:scale-95 hover:scale-105 transition-all duration-300 flex items-center justify-center hover-glow-intense relative overflow-hidden w-full xs:w-auto touch-manipulation min-h-[44px]">
                  <span className="absolute inset-0 animate-shimmer"></span>
                  <span className="relative z-10 flex items-center">
                {active.cta}
                    <ArrowRight className="ml-2 text-brand-end group-hover:translate-x-1 transition-transform" size={18} />
                  </span>
              </button>
                <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={goPrev}
                    className="flex items-center justify-center w-12 h-12 rounded-full border border-white/40 text-white hover:bg-white/15 transition-all duration-300 hover:scale-110 p-0"
                aria-label="Previous slide"
              >
                    <ChevronLeft size={20} className="flex-shrink-0" />
              </button>
              <button
                onClick={goNext}
                    className="flex items-center justify-center w-12 h-12 rounded-full border border-white/40 text-white hover:bg-white/15 transition-all duration-300 hover:scale-110 p-0"
                aria-label="Next slide"
              >
                    <ChevronRight size={20} className="flex-shrink-0" />
              </button>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 md:gap-8 pt-2">
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">50K+</div>
                <div className="text-xs sm:text-sm text-white/80">Active Users</div>
              </div>
              <div className="hidden sm:block w-px h-6 sm:h-8 md:h-12 bg-white/30"></div>
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">200+</div>
                <div className="text-xs sm:text-sm text-white/80">Villages Covered</div>
              </div>
              <div className="hidden sm:block w-px h-6 sm:h-8 md:h-12 bg-white/30"></div>
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">4.8★</div>
                <div className="text-xs sm:text-sm text-white/80">User Rating</div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-12 bg-white'
                      : 'w-4 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={200}>
                <div className="relative mt-4 xs:mt-6 sm:mt-8 md:mt-0">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-start to-brand-end rounded-2xl md:rounded-3xl blur-3xl opacity-30 animate-pulse-glow"></div>
              <div className="relative glass border border-white/15 rounded-2xl md:rounded-3xl p-2 xs:p-3 shadow-2xl transition-transform duration-300 hover:-translate-y-2 hover:shadow-3xl hover-rotate animate-float">
                <div className="overflow-hidden rounded-xl md:rounded-2xl border border-white/25 shadow-xl relative h-[200px] xs:h-[240px] sm:h-[320px] md:h-[420px] lg:h-[460px]">
                  {/* Video Carousel */}
                  {heroVideos.map((video, idx) => (
                    <video
                      key={video.src}
                      ref={(el) => {
                        videoRefs.current[idx] = el;
                      }}
                      src={video.src}
                      autoPlay={idx === current}
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                        idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                      onLoadedData={(e) => {
                        const videoEl = e.target as HTMLVideoElement;
                        if (idx === current) {
                          videoEl.currentTime = 0;
                          videoEl.play().catch(() => {
                            // Handle autoplay restrictions silently
                          });
                        }
                      }}
                      onCanPlay={(e) => {
                        const videoEl = e.target as HTMLVideoElement;
                        if (idx === current && videoEl.paused) {
                          videoEl.play().catch(() => {
                            // Handle autoplay restrictions silently
                          });
                        }
                      }}
                    />
                  ))}
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-start/20 via-transparent to-transparent z-20 pointer-events-none"></div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
