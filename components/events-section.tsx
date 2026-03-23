'use client'

import { useState } from 'react'
import { Calendar, MapPin, Ticket, ExternalLink, Users } from 'lucide-react'

interface Event {
  id: number
  title: string
  description: string
  event_date: string
  location: string
  venue: string
  ticket_price: number
  vip_price: number
  luma_event_url: string
  category: string
  capacity: number
  tickets_sold: number
}

const EVENTS: Event[] = [
  {
    id: 1,
    title: 'John Wick: The Experience Live',
    description: 'An immersive live event featuring Keanu Reeves for Q&A, behind-the-scenes footage, and exclusive screenings from the John Wick universe.',
    event_date: '2026-05-15T19:00:00',
    location: 'Los Angeles, CA',
    venue: 'The Hollywood Bowl',
    ticket_price: 89,
    vip_price: 299,
    luma_event_url: 'https://lu.ma/keanu-jw-experience',
    category: 'Experience',
    capacity: 5000,
    tickets_sold: 3820,
  },
  {
    id: 2,
    title: 'BRZRKR Comic Book Signing',
    description: 'Meet Keanu Reeves in person at an exclusive signing event for his hit comic series BRZRKR. Limited spots available.',
    event_date: '2026-06-08T14:00:00',
    location: 'New York, NY',
    venue: 'Midtown Comics Times Square',
    ticket_price: 45,
    vip_price: 150,
    luma_event_url: 'https://lu.ma/keanu-brzrkr-signing',
    category: 'Signing',
    capacity: 200,
    tickets_sold: 162,
  },
  {
    id: 3,
    title: 'Matrix 25th Anniversary Gala',
    description: 'Celebrate 25 years of The Matrix with Keanu Reeves at this exclusive black-tie gala event, featuring special panel discussions and a rare screening.',
    event_date: '2026-07-20T18:00:00',
    location: 'San Francisco, CA',
    venue: 'City Hall',
    ticket_price: 199,
    vip_price: 599,
    luma_event_url: 'https://lu.ma/keanu-matrix-gala',
    category: 'Gala',
    capacity: 800,
    tickets_sold: 541,
  },
  {
    id: 4,
    title: 'Arch Motorcycle Launch Event',
    description: 'Be among the first to experience the new ARCH Motorcycle model alongside Keanu Reeves at this exclusive launch event.',
    event_date: '2026-08-10T11:00:00',
    location: 'Austin, TX',
    venue: 'Circuit of The Americas',
    ticket_price: 125,
    vip_price: 450,
    luma_event_url: 'https://lu.ma/keanu-arch-launch',
    category: 'Launch',
    capacity: 350,
    tickets_sold: 198,
  },
]

export default function EventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return {
      day: d.toLocaleDateString('en-US', { day: '2-digit' }),
      month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
      year: d.getFullYear(),
      time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      full: d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    }
  }

  const spotsLeft = (event: Event) => event.capacity - event.tickets_sold
  const soldPct = (event: Event) => Math.round((event.tickets_sold / event.capacity) * 100)

  return (
    <section id="events" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-white/40 tracking-[0.4em] text-xs uppercase mb-3">Upcoming</p>
          <h2 className="text-5xl md:text-6xl font-thin text-white tracking-tight mb-4">Events</h2>
          <div className="w-16 h-px bg-white/20 mx-auto" />
        </div>

        <div className="space-y-6">
          {EVENTS.map((event) => {
            const date = formatDate(event.event_date)
            const sold = spotsLeft(event)
            const pct = soldPct(event)

            return (
              <div
                key={event.id}
                className="group border border-white/10 hover:border-white/30 transition-all duration-300 bg-white/[0.02] hover:bg-white/[0.04]"
              >
                <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_auto] gap-0">
                  {/* Date block */}
                  <div className="flex md:flex-col items-center justify-center gap-3 md:gap-1 p-6 md:border-r border-white/10 bg-white/[0.03]">
                    <span className="text-4xl font-thin text-white">{date.day}</span>
                    <span className="text-white/50 text-sm tracking-wider">{date.month}</span>
                    <span className="text-white/30 text-xs">{date.year}</span>
                  </div>

                  {/* Event info */}
                  <div className="p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs tracking-widest uppercase text-white/40 border border-white/20 px-2 py-0.5">
                        {event.category}
                      </span>
                      <span className={`text-xs tracking-widest uppercase ${sold < 50 ? 'text-red-400' : 'text-green-400'}`}>
                        {sold} spots left
                      </span>
                    </div>
                    <h3 className="text-2xl font-light text-white mb-2">{event.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-2xl">{event.description}</p>
                    <div className="flex flex-wrap gap-4 text-white/40 text-sm">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {event.venue}, {event.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {date.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        {pct}% filled
                      </span>
                    </div>
                    <div className="mt-4 w-full max-w-xs h-px bg-white/10 relative">
                      <div
                        className="absolute top-0 left-0 h-full bg-white/50 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {/* Pricing & actions */}
                  <div className="p-6 md:p-8 border-t md:border-t-0 md:border-l border-white/10 flex flex-col justify-center gap-4 min-w-[200px]">
                    <div>
                      <p className="text-white/30 text-xs tracking-widest uppercase mb-1">From</p>
                      <p className="text-white text-2xl font-thin">${event.ticket_price}</p>
                      <p className="text-white/40 text-xs">VIP from ${event.vip_price}</p>
                    </div>
                    <button
                      onClick={() => setSelectedEvent(event)}
                      className="px-6 py-2.5 bg-white text-black text-sm font-medium tracking-widest uppercase hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <Ticket className="w-4 h-4" />
                      Get Tickets
                    </button>
                    <a
                      href={event.luma_event_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 border border-white/20 text-white/60 text-sm tracking-widest uppercase hover:border-white/40 hover:text-white/80 transition-colors flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on Luma
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Ticket options modal — links out to Luma */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedEvent(null) }}
        >
          <div className="bg-[#0a0a0a] border border-white/10 max-w-md w-full p-8">
            <button
              onClick={() => setSelectedEvent(null)}
              className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase mb-6 flex items-center gap-1 transition-colors"
            >
              ← Close
            </button>

            <p className="text-white/40 tracking-widest text-xs uppercase mb-1">{selectedEvent.category}</p>
            <h3 className="text-2xl font-thin text-white mb-1">{selectedEvent.title}</h3>
            <p className="text-white/40 text-sm mb-8">
              {formatDate(selectedEvent.event_date).full} · {selectedEvent.venue}
            </p>

            <div className="space-y-3">
              <a
                href={selectedEvent.luma_event_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-4 bg-white text-black text-sm font-medium tracking-widest uppercase hover:bg-white/90 transition-colors flex items-center justify-between"
              >
                <span>General — ${selectedEvent.ticket_price}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={selectedEvent.luma_event_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-4 border border-white/20 text-white text-sm font-medium tracking-widest uppercase hover:border-white/40 transition-colors flex items-center justify-between"
              >
                <span>VIP — ${selectedEvent.vip_price}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="text-white/20 text-xs text-center mt-6 tracking-wider">
              Tickets fulfilled by Luma
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
