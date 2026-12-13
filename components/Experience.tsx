"use client"

import { memo } from "react"
import { ScrollReveal } from "./ScrollReveal"

const roles = [
  {
    company: "Celeco Labs",
    role: "Intelligence Architect (Forward Deployed Engineer)",
    date: "Oct 2026 to Nov 2026",
    note: "One-month probation",
    points: [
      "Built an AI document pipeline for a law firm: 1,228 files deduplicated to 1,010 unique documents, across 18 clients and 52 matters.",
      "Reached 98 percent agreement against a blind human review.",
      "Migrated the application runtime to AWS and owned the CI/CD.",
    ],
  },
  {
    company: "AI Planet",
    role: "AI Engineer",
    date: "Apr 2026 to Sep 2026",
    points: [
      "Worked on the harness of a coding-agent platform. 14 of 18 runs were dying on malformed tool-call JSON.",
      "Fixed it with schema validation and retries. Prompt tweaks were not the problem.",
      "Built a memory and context layer with MCP integrations.",
    ],
  },
  {
    company: "RecursiveZero",
    role: "Software Engineer Intern",
    date: "Jan 2024 to Jul 2025",
    points: [
      "Wrote automated tests for a multi-tenant B2B platform.",
      "Worked on API and query performance.",
    ],
  },
]

export const Experience = memo(() => {
  return (
    <section className="py-24 bg-[#0a0a0a] relative" aria-labelledby="experience-heading">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative">
        <ScrollReveal>
          <header className="mb-16">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">Work</p>
            <h2 id="experience-heading" className="text-3xl md:text-4xl font-bold text-white">
              Where I worked
            </h2>
          </header>
        </ScrollReveal>

        <div className="space-y-4">
          {roles.map((role, index) => (
            <ScrollReveal key={role.company} delay={index * 0.08}>
              <article className="p-6 md:p-8 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{role.company}</h3>
                    <p className="text-sm text-gray-400 mt-1">{role.role}</p>
                  </div>
                  <p className="font-mono text-xs text-gray-500">
                    {role.date}
                    {role.note ? `, ${role.note.toLowerCase()}` : ""}
                  </p>
                </div>

                <ul className="space-y-2">
                  {role.points.map((point) => (
                    <li key={point} className="text-sm text-gray-500 leading-relaxed flex gap-3">
                      <span className="text-emerald-500/60 mt-1.5 flex-shrink-0">–</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
})

Experience.displayName = "Experience"
