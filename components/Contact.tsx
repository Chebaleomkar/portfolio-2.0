"use client"

import { Bio } from "@/utils/data"
import { memo } from "react"
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"
import { EMAIL, useCopyEmail } from "./EmailLine"
import { ScrollReveal } from "./ScrollReveal"

const links = [
  { label: "GitHub", href: Bio.github, icon: FaGithub },
  { label: "LinkedIn", href: Bio.linkedin, icon: FaLinkedin },
  { label: "X", href: Bio.twitter, icon: FaTwitter },
]

export const Contact = memo(() => {
  const { copied, copy } = useCopyEmail()

  return (
    <section id="contact" className="py-24 bg-[#030303] relative" aria-labelledby="contact-heading">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative">
        <ScrollReveal>
          <header className="mb-10">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">Contact</p>
            <h2 id="contact-heading" className="text-3xl md:text-4xl font-bold text-white">
              Reach me
            </h2>
          </header>

          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6 md:p-8">
            <p className="text-gray-500 text-sm mb-3">
              Email is the fastest way. I answer from Latur, usually the same day.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="font-mono text-lg md:text-2xl text-white hover:text-emerald-400 transition-colors break-all"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copy}
                className="font-mono text-[11px] text-gray-500 hover:text-white border border-white/10 hover:border-white/25 rounded px-2 py-1 transition-colors"
                aria-label="Copy email address"
              >
                {copied ? "copied" : "copy"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-white/5">
              {links.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-800 bg-gray-900/50 text-sm text-gray-400
                             hover:text-white hover:border-gray-700 hover:bg-gray-800/50 transition-all duration-200"
                >
                  <Icon size={15} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
})

Contact.displayName = "Contact"
