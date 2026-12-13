"use client"

import { memo } from "react"
import { HiChip, HiShieldCheck, HiTerminal } from "react-icons/hi"
import { ScrollReveal } from "./ScrollReveal"

const practice = [
  {
    icon: HiTerminal,
    title: "Agent systems",
    body:
      "I build the harness around the model: tool calls, schema validation, retries, memory, context. On one coding-agent platform 14 of 18 runs were dying on malformed tool-call JSON. Prompt tweaks did nothing. Validation and retries fixed it.",
  },
  {
    icon: HiShieldCheck,
    title: "Evaluation and reliability",
    body:
      "A demo that runs is not a system that works. On a law firm document pipeline I measured 98 percent agreement against a blind human review, over 1,010 unique documents.",
  },
  {
    icon: HiChip,
    title: "Inference",
    body:
      "I write the low-level path. tinyinfer is a C++/CUDA engine I built to learn kernels. ZeroPrefill is a prefix cache that took time to first token from 102.6 seconds to 1.60 seconds.",
  },
]

export const Practice = memo(() => {
  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden" aria-labelledby="practice-heading">
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative">
        <ScrollReveal>
          <header className="mb-16">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">What I do</p>
            <h2 id="practice-heading" className="text-3xl md:text-4xl font-bold text-white">
              Agent systems, evaluation, inference
            </h2>
          </header>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {practice.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.08}>
              <div
                className="group h-full p-6 rounded-xl border border-white/5 bg-white/[0.02]
                           hover:border-white/10 hover:bg-white/[0.04]
                           transition-all duration-300"
              >
                <item.icon
                  size={24}
                  className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
})

Practice.displayName = "Practice"
