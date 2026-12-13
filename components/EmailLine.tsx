"use client"

import { useState } from "react"

export const EMAIL = "omkarchebale0@gmail.com"

/**
 * The email as plain text he can copy, plus a mailto. Used in the hero and in
 * the contact section so the address is never hidden behind a form.
 */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return { copied, copy }
}

export function EmailLine({ className = "" }: { className?: string }) {
  const { copied, copy } = useCopyEmail()

  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <a
        href={`mailto:${EMAIL}`}
        className="font-mono text-sm md:text-[15px] text-gray-300 hover:text-white transition-colors"
      >
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        className="font-mono text-[11px] text-gray-500 hover:text-white border border-white/10 hover:border-white/25 rounded px-2 py-0.5 transition-colors"
        aria-label="Copy email address"
      >
        {copied ? "copied" : "copy"}
      </button>
    </div>
  )
}
