'use client'

import { useEffect, useState } from 'react'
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
  image_url: string
  category: string
  status: string
  capacity: number
  tickets_sold: number
}

interface RegisterForm {
  full_name: string
  email: string
  ticket_type: 'general' | 'vip'
  quantity: number
}

export default function EventsSection() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [form, setForm] = useState<RegisterForm>({
    full_name: '',
    email: '',
    ticket_type: 'general',
    quantity: 1,
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/events')
      .then((r) => r.json())
      .then((data) => {
        setEvents(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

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

  const totalPrice = () => {
    if (!selectedEvent) return 0
    const price = form.ticket_type === 'vip' ? selectedEvent.vip_price : selectedEvent.ticket_price
    return (price * form.quantity).toFixed(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedEvent) return
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event_id: selectedEvent.id,
          ...form,
          total_amount: parseFloat(totalPrice()),
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(true)
        setTimeout(() => {
          setSelectedEvent(null)
          setSuccess(false)
          setForm({ full_name: '', email: '', ticket_type: 'general', quantity: 1 })
        }, 3000)
      } else {
        setError(data.error || 'Registration failed. Please try again.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const spotsLeft = (event: Event) => event.capacity - event.tickets_sold

  return (
    <section id="events" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-white/40 tracking-[0.4em] text-xs uppercase mb-3">Upcoming</p>
          <h2 className="text-5xl md:text-6xl font-thin text-white tracking-tight mb-4">Events</h2>
          <div className="w-16 h-px bg-white/20 mx-auto" />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border border-white/20 border-t-white/80 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event) => {
              const date = formatDate(event.event_date)
              const sold = spotsLeft(event)
              const soldPct = Math.round((event.tickets_sold / event.capacity) * 100)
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
                          {soldPct}% filled
                        </span>
                      </div>

                      {/* Sold progress bar */}
                      <div className="mt-4 w-full max-w-xs h-px bg-white/10 relative">
                        <div
                          className="absolute top-0 left-0 h-full bg-white/50 transition-all"
                          style={{ width: `${soldPct}%` }}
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
                        onClick={() => { setSelectedEvent(event); setSuccess(false); setError('') }}
                        className="px-6 py-2.5 bg-white text-black text-sm font-medium tracking-widest uppercase hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
                      >
                        <Ticket className="w-4 h-4" />
                        Get Tickets
                      </button>
                      {event.luma_event_url && (
                        <a
                          href={event.luma_event_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-2.5 border border-white/20 text-white/60 text-sm tracking-widest uppercase hover:border-white/40 hover:text-white/80 transition-colors flex items-center justify-center gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View on Luma
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Registration Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setSelectedEvent(null) }}>
          <div className="bg-[#0a0a0a] border border-white/10 max-w-lg w-full p-8">
            {success ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 border-2 border-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-thin text-white mb-2">You're In</h3>
                <p className="text-white/50 text-sm">Confirmation sent to {form.email}</p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <p className="text-white/40 tracking-widest text-xs uppercase mb-1">{selectedEvent.category}</p>
                  <h3 className="text-2xl font-thin text-white">{selectedEvent.title}</h3>
                  <p className="text-white/40 text-sm mt-1">
                    {formatDate(selectedEvent.event_date).full} · {selectedEvent.venue}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white/50 text-xs tracking-widest uppercase mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-white/30 transition-colors"
                      placeholder="John Wick"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs tracking-widest uppercase mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-white/30 transition-colors"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs tracking-widest uppercase mb-1.5">Ticket Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, ticket_type: 'general' })}
                        className={`p-3 border text-sm transition-colors ${form.ticket_type === 'general' ? 'border-white bg-white/10 text-white' : 'border-white/10 text-white/50 hover:border-white/30'}`}
                      >
                        <div className="font-medium">General</div>
                        <div className="text-xs mt-0.5 opacity-70">${selectedEvent.ticket_price}</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, ticket_type: 'vip' })}
                        className={`p-3 border text-sm transition-colors ${form.ticket_type === 'vip' ? 'border-white bg-white/10 text-white' : 'border-white/10 text-white/50 hover:border-white/30'}`}
                      >
                        <div className="font-medium">VIP</div>
                        <div className="text-xs mt-0.5 opacity-70">${selectedEvent.vip_price}</div>
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs tracking-widest uppercase mb-1.5">Quantity</label>
                    <select
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: parseInt(e.target.value) })}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-white/30 transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n} className="bg-black">{n} ticket{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>

                  {error && <p className="text-red-400 text-sm">{error}</p>}

                  <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-white/30 text-xs tracking-widest uppercase">Total</p>
                      <p className="text-white text-xl font-thin">${totalPrice()}</p>
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-8 py-2.5 bg-white text-black text-sm font-medium tracking-widest uppercase hover:bg-white/90 transition-colors disabled:opacity-50"
                    >
                      {submitting ? 'Processing...' : 'Reserve'}
                    </button>
                  </div>
                </form>

                {/* Luma link inside modal */}
                {selectedEvent.luma_event_url && (
                  <div className="mt-4 pt-4 border-t border-white/10 text-center">
                    <p className="text-white/30 text-xs mb-2">Also available on</p>
                    <a
                      href={selectedEvent.luma_event_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-white/50 text-xs hover:text-white/80 transition-colors tracking-widest uppercase"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Luma Events
                    </a>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
