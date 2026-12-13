"use client"

import { Bio } from "@/utils/data"
import Link from "next/link"
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"

export const Footer = () => {
  return (
    <footer className="relative bg-[#030303] overflow-hidden">
      {/* Subtle top border glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />

      <div className="relative z-10 container mx-auto px-6 max-w-5xl py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-12">
          {/* Name and email */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white mb-4 block">
              {Bio.name.trim().split(" ")[0]}
              <span className="text-emerald-400">.</span>
            </Link>
            <a
              href="mailto:omkarchebale0@gmail.com"
              className="block font-mono text-sm text-gray-300 hover:text-white transition-colors break-all"
            >
              omkarchebale0@gmail.com
            </a>
          </div>

          {/* Navigation and social links */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-16">
            <nav className="space-y-3">
              <Link href="/blogs" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Blog
              </Link>
              <Link href="/skills" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Skills
              </Link>
              <Link href="/about" className="block text-gray-400 hover:text-white transition-colors text-sm">
                About
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <a href={Bio.github} target="_blank" rel="noopener noreferrer"
                 className="text-gray-500 hover:text-white transition-colors" aria-label="GitHub">
                <FaGithub size={20} />
              </a>
              <a href={Bio.linkedin} target="_blank" rel="noopener noreferrer"
                 className="text-gray-500 hover:text-white transition-colors" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
              <a href={Bio.twitter} target="_blank" rel="noopener noreferrer"
                 className="text-gray-500 hover:text-white transition-colors" aria-label="X">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/5 pt-8">
          <p className="text-center text-sm text-gray-600">
            © {new Date().getFullYear()} {Bio.name.trim()}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
