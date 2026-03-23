import { Ticket, Tag, Gift } from 'lucide-react'

export default function TicketsSales() {
  return (
    <section id="tickets" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Exclusive Access
          </h2>
          <p className="text-lg text-muted-foreground">
            Get tickets and exclusive offers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Event Tickets */}
          <div className="bg-background rounded-xl p-8 border border-border hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
              <Ticket className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Event Tickets</h3>
            <p className="text-muted-foreground mb-6">
              Get early access to event announcements and exclusive ticket pre-sales for Keanu Reeves appearances and projects.
            </p>
            <button className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors">
              View Tickets
            </button>
          </div>

          {/* Exclusive Coupons */}
          <div className="bg-background rounded-xl p-8 border border-border hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
              <Tag className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Exclusive Coupons</h3>
            <p className="text-muted-foreground mb-6">
              Unlock special discount codes and promotional offers available only to verified fans and subscribers.
            </p>
            <button className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors">
              Get Coupons
            </button>
          </div>

          {/* VIP Program */}
          <div className="bg-background rounded-xl p-8 border border-border hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
              <Gift className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">VIP Program</h3>
            <p className="text-muted-foreground mb-6">
              Join our VIP program for premium benefits including backstage passes, exclusive merchandise, and more.
            </p>
            <button className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors">
              Join VIP
            </button>
          </div>
        </div>

        {/* Featured Offer */}
        <div className="mt-12 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 md:p-12 border border-border">
          <div className="text-center">
            <p className="text-accent font-bold uppercase tracking-wider mb-2">Limited Time</p>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              20% Off All Merchandise
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Use code <span className="text-accent font-bold">KEANU2025</span> at checkout for exclusive merchandise and collectibles.
            </p>
            <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors inline-block">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
