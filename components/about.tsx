export default function About() {
  const highlights = [
    {
      title: 'Legendary',
      subtitle: 'Roles That Define Keanu',
      description:
        'From The Matrix to John Wick, Keanu Reeves has delivered unforgettable performances that cemented his status as a global icon.',
    },
    {
      title: 'Humility',
      subtitle: 'Beyond Hollywood\'s Bright Lights',
      description:
        'Despite immense fame, Keanu Reeves is admired for his grounded, humble lifestyle and genuine kindness toward fans, colleagues, and strangers alike.',
    },
    {
      title: 'Generosity',
      subtitle: 'That Inspires The World',
      description:
        'Keanu quietly supports charitable causes, shares earnings with crew, and uplifts others, proving true success lies in kindness and humanity.',
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            About Keanu Reeves
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Humble Hollywood legend, beloved actor, generous soul, admired worldwide, timeless inspiration.
          </p>
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {highlights.map((highlight, index) => (
            <div key={index} className="space-y-3">
              <h3 className="text-2xl font-bold text-accent">{highlight.title}</h3>
              <h4 className="text-lg font-semibold text-primary">{highlight.subtitle}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bio section with image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-2 bg-card rounded-2xl p-8 md:p-12 border border-border">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Keanu Reeves is a rare figure in Hollywood, admired not only for his iconic roles but also for his humility and kindness. Known for films like The Matrix and John Wick, he has built a career defined by versatility and dedication. Beyond acting, Keanu is celebrated for his generosity, often supporting crew members and charitable causes quietly. Despite fame, he maintains a grounded, down-to-earth personality, earning him lasting respect and admiration from fans around the globe.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Born</p>
              <p className="text-lg font-semibold text-primary">September 2, 1964 (60 years)</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Upcoming Movie</p>
              <p className="text-lg font-semibold text-primary">Good Fortune</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Music Group</p>
              <p className="text-lg font-semibold text-primary">Dogstar</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Parents</p>
              <p className="text-lg font-semibold text-primary">Patricia Taylor, Samuel Reeves Jr.</p>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 space-y-4">
            <p className="text-muted-foreground">
              <span className="font-semibold text-primary">Resilience:</span> Keanu's life reflects strength; despite personal tragedies and challenges, he continues inspiring others with authenticity and unwavering perseverance.
            </p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-primary">Acting Philosophy:</span> His unique approach blends discipline and emotion, creating memorable roles that resonate deeply with audiences across generations worldwide.
            </p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-primary">Humanitarian Impact:</span> Beyond the screen, Keanu extends compassion internationally, supporting hospitals, research, and community programs while promoting equality and collective growth.
            </p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-primary">Life Philosophy:</span> He influences millions by living authentically, embracing simplicity, and sharing wisdom that encourages kindness, patience, and inner peace.
            </p>
          </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-accent/50 h-fit glitter">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260321_050457-fymZDy12SyLDI857yv4YDoYTDiAgMB.jpg"
              alt="Keanu Reeves profile"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
