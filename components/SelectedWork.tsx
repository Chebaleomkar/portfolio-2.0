"use client"

import { memo } from "react"
import { ArrowUpRight } from "lucide-react"
import { ScrollReveal } from "./ScrollReveal"

const work = [
  {
    label: "Inference",
    title: "ZeroPrefill",
    number: "102.6 s to 1.60 s",
    body:
      "Prefix caching for coding-agent sessions. A 16,031-token prompt comes back from a fresh server with its KV cache restored instead of prefilled. 3.02x prefix reuse, 1.00x suffix.",
    href: "https://github.com/Chebaleomkar/ZeroPrefill",
    linkLabel: "github.com/Chebaleomkar/ZeroPrefill",
  },
  {
    label: "Open source",
    title: "LMCache PR #5301",
    number: "Merged October 2026",
    body:
      "A logging change in LMCache's top-level utilities, converted to %-format. Merged into the main repository in October 2026.",
    href: "https://github.com/LMCache/LMCache/pull/5301",
    linkLabel: "github.com/LMCache/LMCache/pull/5301",
  },
  {
    label: "Inference",
    title: "tinyinfer",
    number: "253 tok/s, PyTorch 169",
    body:
      "A small C++/CUDA inference engine I wrote from scratch to learn kernels. GPT-2 decode on a GTX 1650, measured against PyTorch on the same card.",
    href: "https://github.com/Chebaleomkar/tinyinfer",
    linkLabel: "github.com/Chebaleomkar/tinyinfer",
  },
]

export const SelectedWork = memo(() => {
  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden" aria-labelledby="work-heading">
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative">
        <ScrollReveal>
          <header className="mb-16">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">Code</p>
            <h2 id="work-heading" className="text-3xl md:text-4xl font-bold text-white">
              Things I built
            </h2>
          </header>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {work.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.08}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full p-6 rounded-xl border border-white/5 bg-white/[0.02]
                           hover:border-white/10 hover:bg-white/[0.04]
                           transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <p className="text-emerald-500/80 text-xs font-medium">{item.label}</p>
                  <ArrowUpRight
                    size={16}
                    className="text-gray-600 group-hover:text-white transition-colors flex-shrink-0"
                  />
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>

                <p className="font-mono text-sm text-gray-300 mt-2 mb-4">{item.number}</p>

                <p className="text-gray-500 text-sm leading-relaxed flex-1">{item.body}</p>

                <p className="font-mono text-[11px] text-gray-500 group-hover:text-gray-300 transition-colors mt-5 pt-4 border-t border-white/5 truncate">
                  {item.linkLabel}
                </p>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
})

SelectedWork.displayName = "SelectedWork"
