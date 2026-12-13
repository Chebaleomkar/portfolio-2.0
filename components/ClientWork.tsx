"use client"

import { memo } from "react"
import { ScrollReveal } from "./ScrollReveal"

const clientWork = [
  {
    client: "Prisha Motors, Latur",
    project: "Vehicle quotation system",
    body: "Takes a vehicle configuration and sends the quotation to the customer on WhatsApp.",
    year: "2024",
  },
  {
    client: "Restaurant, Latur",
    project: "Site with daily menu management",
    body: "A site with an admin panel, so the daily menu can be updated without calling anyone.",
    year: "2025",
  },
  {
    client: "Coaching class",
    project: "Question bank system",
    body: "Stores questions with images, formulas and chemical reactions, and tracks how each student did on past exams.",
    year: "2025",
  },
]

export const ClientWork = memo(() => {
  return (
    <section className="py-24 bg-[#0a0a0a] relative" aria-labelledby="clients-heading">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative">
        <ScrollReveal>
          <header className="mb-16">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">Latur</p>
            <h2 id="clients-heading" className="text-3xl md:text-4xl font-bold text-white">
              Client work
            </h2>
          </header>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {clientWork.map((item, index) => (
            <ScrollReveal key={item.project} delay={index * 0.08}>
              <div className="h-full p-6 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="flex items-start justify-between mb-4">
                  <p className="text-sm font-medium text-gray-300">{item.client}</p>
                  <span className="text-[10px] text-gray-600 font-mono bg-white/5 px-2 py-1 rounded">
                    {item.year}
                  </span>
                </div>
                <h3 className="text-white text-sm font-semibold mb-2">{item.project}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
})

ClientWork.displayName = "ClientWork"
