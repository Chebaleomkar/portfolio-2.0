"use client"

import { skills } from "@/utils/data"
import { memo, useEffect, useState } from "react"
import { ScrollReveal } from "./ScrollReveal"

interface SkillCategoryType {
  title: string
  skills: string[]
}

interface LiveTag {
  name: string
  count: number
}

/**
 * Fetches the tags I'm actively writing about, derived from published blog
 * posts via /api/search/suggest. This makes the "currently exploring" cloud
 * self-updating — it reflects whatever I publish next with zero manual edits.
 * Fully fault-tolerant: on any failure it returns [] and the block hides.
 */
function useLiveTopics(limit = 12): LiveTag[] {
  const [tags, setTags] = useState<LiveTag[]>([])

  useEffect(() => {
    const controller = new AbortController()

    fetch("/api/search/suggest", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && Array.isArray(data.tags)) {
          setTags(
            data.tags
              .filter((t: LiveTag) => t?.name)
              .slice(0, limit)
          )
        }
      })
      .catch(() => {
        /* silent — static skill groups remain the source of truth */
      })

    return () => controller.abort()
  }, [limit])

  return tags
}

export const Skills = memo(() => {
  const liveTopics = useLiveTopics()

  return (
    <section
      id="skills"
      className="py-24 bg-[#0a0a0a] relative overflow-hidden"
      aria-labelledby="skills-heading"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative">
        {/* Section header */}
        <ScrollReveal>
          <header className="mb-16">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">What I work with</p>
            <h2
              id="skills-heading"
              className="text-3xl md:text-4xl font-bold text-white"
            >
              Skills
            </h2>
          </header>
        </ScrollReveal>

        {/* Skills grid */}
        <div className="space-y-12">
          {/* Self-updating live highlight — shown first, derived from what I'm currently blogging about */}
          {liveTopics.length > 0 && (
            <ScrollReveal>
              <LiveTopics tags={liveTopics} />
            </ScrollReveal>
          )}

          {skills.map((category, index) => (
            <ScrollReveal key={category.title} delay={(index + 1) * 0.1}>
              <SkillCategory category={category as SkillCategoryType} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
})

const SkillCategory = memo(({ category }: { category: SkillCategoryType }) => {
  return (
    <div className="group">
      <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 text-sm text-gray-300 border border-white/10 rounded-full
                       hover:border-emerald-500/40 hover:text-white hover:bg-emerald-500/5
                       hover:shadow-[0_0_15px_rgba(16,185,129,0.1)]
                       transition-all duration-300 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
})

const LiveTopics = memo(({ tags }: { tags: LiveTag[] }) => {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8">
      <div className="flex items-center gap-2.5 mb-1.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <h3 className="text-sm uppercase tracking-widest text-gray-400">
          Currently exploring
        </h3>
      </div>
      <p className="text-sm text-gray-500 mb-5 max-w-xl">
        What I&apos;m actively writing about — auto-updated as new posts go live.
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag.name}
            className="px-4 py-2 text-sm text-gray-300 border border-white/10 rounded-full
                       bg-white/[0.03]
                       hover:border-white/20 hover:text-white hover:bg-white/[0.06]
                       transition-all duration-300 cursor-default"
          >
            {tag.name}
          </span>
        ))}
      </div>
    </div>
  )
})

Skills.displayName = "Skills"
SkillCategory.displayName = "SkillCategory"
LiveTopics.displayName = "LiveTopics"
