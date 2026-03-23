'use client'

import Header from '@/components/header'
import Hero from '@/components/hero'
import EventsSection from '@/components/events-section'
import About from '@/components/about'
import Filmography from '@/components/filmography'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <EventsSection />
      <About />
      <Filmography />
      <Contact />
      <Footer />
    </div>
  )
}
