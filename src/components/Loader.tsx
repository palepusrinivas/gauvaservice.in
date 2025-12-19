export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-brand-start to-brand-end text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animate-gradient" style={{
        background: 'linear-gradient(45deg, #396f97, #9130ae, #396f97)',
        backgroundSize: '200% 200%',
      }}></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 relative z-10">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-white/25 border-t-white animate-spin-fast shadow-[0_0_25px_rgba(255,255,255,0.25)] animate-pulse-glow" />
          <div className="absolute inset-2 rounded-full glass bg-white/90 flex items-center justify-center shadow-lg">
            <img
              src="/assest/gauva%20logo.webp"
              alt="Gauva logo"
              className="w-12 h-12 object-contain animate-scale-in"
              loading="eager"
            />
          </div>
        </div>
        <div className="text-lg font-semibold tracking-wide animate-fade-in">Loading Gauva experience…</div>
        <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}

