// @ts-nocheck
import { Heart, Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function LovedByThousands() {
  return (
    <section className="py-12 xs:py-16 sm:py-20 bg-gradient-to-br from-brand-start via-brand-end to-brand-start text-white relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 opacity-30">
        <video
          src="/assest/gauva%20happy%20customers.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-start via-brand-end to-brand-start"></div>
      </div>
      
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3) 0, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.3) 0, transparent 50%)`,
        }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="up" delay={0}>
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 xs:w-18 xs:h-18 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-md rounded-full mb-4 xs:mb-5 sm:mb-6 shadow-lg">
              <Heart size={32} className="xs:w-9 xs:h-9 sm:w-10 sm:h-10 text-white" />
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 xs:mb-5 sm:mb-6 drop-shadow-lg">
              Loved by <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Thousands</span>
            </h2>
            <div className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold mb-3 xs:mb-4 drop-shadow-lg">2,000+</div>
            <p className="text-base xs:text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed px-3 xs:px-4 drop-shadow-md">
              People Share Their Love for GAUVA
            </p>
            <p className="text-sm xs:text-base sm:text-lg text-white/80 mt-3 xs:mt-4 max-w-2xl mx-auto px-3 xs:px-4">
              From riders to drivers, our community trusts GAUVA for reliable local mobility.
            </p>
            
            <div className="flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-2 mt-5 xs:mt-6 sm:mt-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-yellow-300 fill-yellow-300" />
              ))}
              <span className="ml-1.5 xs:ml-2 sm:ml-4 text-lg xs:text-xl sm:text-2xl font-bold drop-shadow-lg">4.8</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

