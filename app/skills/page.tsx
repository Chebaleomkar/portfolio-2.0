"use client"

import { Navbar } from "@/components/navbar"
import { skills } from "@/utils/data"
import Link from "next/link"
import { memo, useEffect, useState } from "react"
import { HiArrowLeft } from "react-icons/hi"

interface SkillCategoryType {
    title: string
    skills: string[]
}

interface LiveTag {
    name: string
    count: number
}

/**
 * Self-updating topic cloud: derived from the tags on my published blog posts
 * via /api/search/suggest. Keeps this page reflecting current focus with zero
 * manual upkeep. Fault-tolerant — on any failure it returns [] and hides.
 */
function useLiveTopics(limit = 16): LiveTag[] {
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

export default function SkillsPage() {
    const liveTopics = useLiveTopics()

    return (
        <main className="min-h-screen bg-[#0a0a0a]">
            {/* Navigation */}
            <Navbar />
            <nav className="pt-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                    >
                        <HiArrowLeft size={16} />
                        Back
                    </Link>
                </div>
            </nav>

            {/* Content */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto">
                    {/* Header */}
                    <header className="mb-16">
                        <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">What I work with</p>
                        <h1 className="text-4xl md:text-5xl font-bold text-white">
                            Skills
                        </h1>
                    </header>

                    {/* Skills grid */}
                    <div className="space-y-12">
                        {/* Self-updating live highlight — shown first, derived from what I'm currently blogging about */}
                        {liveTopics.length > 0 && <LiveTopics tags={liveTopics} />}

                        {skills.map((category) => (
                            <SkillCategory key={category.title} category={category as SkillCategoryType} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}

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
                        className="px-4 py-2 text-sm text-gray-300 border border-white/10 rounded-full hover:border-emerald-500/40 hover:text-white hover:bg-emerald-500/5 hover:shadow-[0_0_15px_rgba(16,185,129,0.1)] transition-all duration-300 cursor-default"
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
                        className="px-4 py-2 text-sm text-gray-300 border border-white/10 rounded-full bg-white/[0.03] hover:border-white/20 hover:text-white hover:bg-white/[0.06] transition-all duration-300 cursor-default"
                    >
                        {tag.name}
                    </span>
                ))}
            </div>
        </div>
    )
})

SkillCategory.displayName = "SkillCategory"
LiveTopics.displayName = "LiveTopics"
