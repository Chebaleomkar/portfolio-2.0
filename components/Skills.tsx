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
      className="py-24 bg-[#0a0a0a] relative"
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
          {skills.map((category, index) => (
            <ScrollReveal key={category.title} delay={index * 0.1}>
              <SkillCategory category={category as SkillCategoryType} />
            </ScrollReveal>
          ))}

          {/* Self-updating: derived from the topics I'm currently blogging about */}
          {liveTopics.length > 0 && (
            <ScrollReveal delay={skills.length * 0.1}>
              <LiveTopics tags={liveTopics} />
            </ScrollReveal>
          )}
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
    <div className="pt-4 border-t border-white/5">
      <div className="flex items-center gap-2 mb-4">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <h3 className="text-sm uppercase tracking-widest text-emerald-400/80">
          Currently exploring
        </h3>
      </div>
      <p className="text-sm text-gray-500 mb-4 max-w-xl">
        Auto-derived from what I&apos;m actively writing about — this updates itself as new posts go live.
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag.name}
            className="px-4 py-2 text-sm text-emerald-300/90 border border-emerald-500/20 rounded-full
                       bg-emerald-500/5
                       hover:border-emerald-500/50 hover:text-white hover:bg-emerald-500/10
                       hover:shadow-[0_0_15px_rgba(16,185,129,0.15)]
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
