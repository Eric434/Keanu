export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 60 70" className="h-8 w-auto fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 70 L0 8 Q15 18 30 18 Q45 18 60 8 Z" />
              </svg>
              <span className="text-white font-light tracking-[0.3em] text-sm uppercase">Keanu</span>
            </div>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              Official management site for Keanu Reeves. Exclusive events, appearances, and experiences.
            </p>
          </div>

          <div>
            <h4 className="text-white/50 text-xs tracking-widest uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Events', 'About', 'Films', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-white/40 text-sm hover:text-white/70 transition-colors tracking-wider"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/50 text-xs tracking-widest uppercase mb-4">Event Platforms</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://lu.ma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 text-sm hover:text-white/70 transition-colors tracking-wider"
                >
                  Luma Events ↗
                </a>
              </li>
            </ul>
            <p className="text-white/30 text-xs mt-4">
              info@keanureevesvibes.com
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-white/20 text-xs tracking-wider">
            © {new Date().getFullYear()} Keanu Reeves Official. All rights reserved.
          </p>
          <p className="text-white/20 text-xs tracking-wider">
            Events powered by Luma
          </p>
        </div>
      </div>
    </footer>
  )
}
