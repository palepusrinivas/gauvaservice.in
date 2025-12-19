import { MapPin, Shield, Car, BarChart3, Clock, Users } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const features = [
  {
    icon: MapPin,
    title: 'Live GPS Tracking',
    description: 'Track school buses and rides in real time with precise location updates every 5 seconds.',
    color: 'from-brand-start to-brand-end',
  },
  {
    icon: Shield,
    title: 'Safety Alerts',
    description: 'Get instant notifications for boarding, route changes, and emergencies to keep families informed.',
    color: 'from-brand-start to-brand-end/80',
  },
  {
    icon: Car,
    title: 'Smart Ride Booking',
    description: 'Book rides instantly with transparent pricing, similar to Ola, Uber, Rapido but for rural areas.',
    color: 'from-brand-start/80 to-brand-end',
  },
  {
    icon: BarChart3,
    title: 'Admin Dashboard',
    description: 'Manage buses, routes, drivers and reports with a powerful analytics dashboard.',
    color: 'from-brand-start to-brand-end',
  },
  {
    icon: Clock,
    title: 'Real-Time ETA',
    description: 'Accurate arrival time predictions using advanced algorithms and traffic data.',
    color: 'from-brand-start to-brand-end',
  },
  {
    icon: Users,
    title: 'Multi-User Profiles',
    description: 'Add multiple children or family members to track different buses simultaneously.',
    color: 'from-brand-start/80 to-brand-end',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-12 xs:py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            Why Choose <span className="bg-gradient-to-r from-brand-start to-brand-end bg-clip-text text-transparent">Gauva</span>?
          </h2>
          <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-3 xs:px-4">
            Packed with features that make travel safer, smarter, and more convenient for everyone.
          </p>
        </div>

        {/* Why GAUVA is Better Section */}
        <ScrollReveal direction="up" delay={0}>
          <div className="mb-16 relative rounded-3xl overflow-hidden shadow-2xl group hover-lift">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-start/20 to-brand-end/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
            <div className="relative glass bg-white/10 backdrop-blur-sm rounded-3xl p-2 border border-white/20">
              <video
                src="/assest/gauva%20growth%20and%20team.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-auto rounded-2xl object-cover transform group-hover:scale-[1.01] transition-transform duration-500"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none rounded-2xl"></div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-6 md:gap-8">
          {features.map((feature, index) => {
            const featureImages = [
              '/assest/gauva%20bus%20tracking.png',
              '/assest/gauva%20safety.png',
              '/assest/gauva%20ride%20book.png',
              '/assest/gauva%20services%20app.png',
              '/assest/bus%20tracking.png',
              '/assest/gauva%20ride.png',
            ];
            return (
              <ScrollReveal key={index} delay={index * 100} direction="up">
              <div
                className="group relative glass bg-white/90 rounded-xl xs:rounded-2xl p-5 xs:p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02] border border-gray-100 overflow-hidden hover-lift hover-rotate flex flex-col h-full min-h-[240px] xs:min-h-[280px]"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                  <img 
                    src={featureImages[index % featureImages.length]} 
                    alt="" 
                    className="w-full h-full object-cover blur-sm" 
                  />
                </div>

                <div className={`w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${feature.color} rounded-lg xs:rounded-xl flex items-center justify-center mb-4 xs:mb-5 sm:mb-6 group-hover:scale-115 group-hover:rotate-6 transition-transform duration-500 shadow-lg relative z-10`}>
                  <feature.icon className="text-white" size={24} />
                </div>

                <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4 group-hover:text-brand-end transition-colors relative z-10">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-sm xs:text-base sm:text-lg flex-grow relative z-10">
                  {feature.description}
                </p>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-start to-brand-end transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left animate-gradient"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 animate-shimmer"></div>
                </div>
              </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
