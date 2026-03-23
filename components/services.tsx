import { Briefcase, Globe, Zap } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Briefcase,
      title: 'Career Guidance',
      description:
        'Supporting Keanu with strategic planning for enduring success and meaningful opportunities.',
    },
    {
      icon: Globe,
      title: 'Public Relations',
      description:
        'Enhancing Keanu\'s reputation through thoughtful media engagement and brand partnerships.',
    },
    {
      icon: Zap,
      title: 'Event Coordination',
      description:
        'Managing Keanu\'s appearances with professionalism and flawless execution.',
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our management team works closely with Keanu Reeves, providing tailored strategies that elevate his career and expand meaningful opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-background rounded-xl p-8 border border-border hover:border-accent hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
          >
            Learn about our full range of services
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
