'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Filmography() {
  const films = [
    { title: 'Ballerina', year: '2025' },
    { title: 'Good Fortune', year: '2025' },
    { title: 'Siberia', year: '2018' },
    { title: 'John Wick', year: '2014' },
    { title: 'The Matrix', year: '1999' },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? films.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === films.length - 1 ? 0 : prev + 1))
  }

  const visibleFilms = [
    films[(currentIndex - 1 + films.length) % films.length],
    films[currentIndex],
    films[(currentIndex + 1) % films.length],
  ]

  return (
    <section id="films" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Filmography
          </h2>
          <p className="text-lg text-muted-foreground">
            Iconic roles that defined a generation
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {visibleFilms.map((film, index) => (
              <div
                key={`${film.title}-${index}`}
                className={`transition-all duration-300 ${
                  index === 1
                    ? 'md:scale-110 md:z-10'
                    : 'md:opacity-70'
                }`}
              >
                <div
                  className={`rounded-xl overflow-hidden border-2 ${
                    index === 1
                      ? 'border-accent bg-accent/5'
                      : 'border-border bg-muted'
                  } p-8 h-64 flex flex-col justify-between`}
                >
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-2">
                      {film.title}
                    </h3>
                  </div>
                  <p className="text-lg font-semibold text-accent">
                    {film.year}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-colors"
              aria-label="Previous film"
            >
              <ChevronLeft className="w-6 h-6 text-primary" />
            </button>

            <div className="flex gap-2">
              {films.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-accent w-8'
                      : 'bg-border'
                  }`}
                  aria-label={`Go to film ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-colors"
              aria-label="Next film"
            >
              <ChevronRight className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
