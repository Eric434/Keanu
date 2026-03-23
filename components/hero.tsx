export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HD55H0DboAENveS-eQUT5ttpgdzD0N2f3AFNqCQzXX4zjO.jpg"
          alt="Keanu Reeves"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Tesla-style T logo */}
        <div className="flex justify-center mb-8">
          <svg viewBox="0 0 100 120" className="h-16 w-auto fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 120 L0 0 Q25 15 50 15 Q75 15 100 0 Z" />
          </svg>
        </div>

        <p className="text-white/50 tracking-[0.5em] text-xs uppercase mb-4">Official</p>
        <h1 className="text-6xl md:text-8xl font-thin text-white tracking-tight mb-4">
          KEANU
        </h1>
        <h2 className="text-2xl md:text-3xl font-thin text-white/60 tracking-[0.3em] uppercase mb-8">
          Reeves
        </h2>
        <p className="text-white/60 text-lg font-light max-w-xl mx-auto mb-12 leading-relaxed">
          Experience the legend live. Exclusive events, signings, and immersive experiences with the world's most beloved icon.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#events"
            className="px-10 py-3 bg-white text-black font-medium hover:bg-white/90 transition-colors tracking-widest uppercase text-sm"
          >
            View Events
          </a>
          <a
            href="#about"
            className="px-10 py-3 border border-white/50 text-white font-medium hover:bg-white/10 transition-colors tracking-widest uppercase text-sm"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-white/0 to-white/40" />
        <p className="text-white/30 text-xs tracking-widest uppercase">Scroll</p>
      </div>
    </section>
  )
}
