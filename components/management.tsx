import { Building2, User, Scale } from 'lucide-react'

export default function Management() {
  const teamMembers = [
    {
      title: 'Agency',
      name: 'William Morris Endeavor (WME)',
      role: 'Representation',
      icon: Building2,
    },
    {
      title: 'Agent',
      name: 'Meredith Wechter',
      role: 'Previously of Range Media Partners/Sugar23',
      icon: User,
    },
    {
      title: 'Attorney',
      name: 'Scott Sims',
      role: 'Ziffren Brittenham',
      icon: Scale,
    },
  ]

  const formerManager = {
    name: 'Erwin Stoff',
    company: '3 Arts Entertainment',
    tenure: 'Over 30 years',
  }

  return (
    <section id="management" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Professional Team
          </h2>
          <p className="text-lg text-muted-foreground">
            Representation and professional advisors
          </p>
        </div>

        {/* Current Management */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8">Current Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => {
              const IconComponent = member.icon
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 border border-accent/50 hover:border-accent transition-colors glitter"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                        {member.title}
                      </p>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-2">{member.name}</h4>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Former Manager */}
        <div className="bg-muted/30 rounded-xl p-8 border border-accent/50 glitter">
          <h3 className="text-2xl font-bold text-primary mb-6">Legacy</h3>
          <div className="bg-card rounded-lg p-6 border border-accent/30">
            <p className="text-muted-foreground mb-2">Former Manager</p>
            <h4 className="text-2xl font-bold text-primary mb-1">{formerManager.name}</h4>
            <p className="text-muted-foreground mb-3">{formerManager.company}</p>
            <p className="text-accent font-medium">
              Represented for {formerManager.tenure}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
