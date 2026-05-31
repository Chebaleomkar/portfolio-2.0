import { ImageResponse } from 'next/og'
import { connectDB } from '@/lib/mongodb'
import Blog from '@/models/Blog'

export const runtime = 'nodejs'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export const alt = 'Omkar Chebale - Blog'

// Dynamic OG image generated per blog post for rich social previews
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params

    let title = 'Omkar Chebale Blog'
    let tags: string[] = []

    try {
        await connectDB()
        const post = await Blog.findOne({ slug, published: true })
            .select('title tags')
            .lean()

        if (post) {
            title = post.title
            tags = Array.isArray(post.tags) ? post.tags.slice(0, 3) : []
        }
    } catch {
        // Fall back to generic branded card on any error
    }

    // Truncate long titles gracefully so they fit within the card
    const displayTitle = title.length > 110 ? `${title.slice(0, 107)}...` : title

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    backgroundColor: '#0a0a0a',
                    padding: '72px',
                    position: 'relative',
                }}
            >
                {/* Emerald accent bar */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '10px',
                        background: 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                    }}
                />

                {/* Top: brand label */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div
                        style={{
                            fontSize: 28,
                            fontWeight: 700,
                            color: '#10b981',
                            letterSpacing: '-0.5px',
                        }}
                    >
                        omkarchebale.vercel.app
                    </div>
                </div>

                {/* Middle: title */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div
                        style={{
                            fontSize: displayTitle.length > 60 ? 60 : 72,
                            fontWeight: 800,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            letterSpacing: '-1.5px',
                        }}
                    >
                        {displayTitle}
                    </div>
                </div>

                {/* Tags row */}
                {tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                        {tags.map((tag) => (
                            <div
                                key={tag}
                                style={{
                                    display: 'flex',
                                    fontSize: 26,
                                    fontWeight: 500,
                                    color: '#d1d5db',
                                    backgroundColor: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '9999px',
                                    padding: '10px 26px',
                                }}
                            >
                                {tag}
                            </div>
                        ))}
                    </div>
                )}

                {/* Footer */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                    }}
                >
                    <div
                        style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '9999px',
                            background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 28,
                            fontWeight: 800,
                            color: '#0a0a0a',
                        }}
                    >
                        OC
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ fontSize: 30, fontWeight: 700, color: '#ffffff' }}>
                            Omkar Chebale
                        </div>
                        <div style={{ fontSize: 24, fontWeight: 500, color: '#9ca3af' }}>
                            AI/ML Engineer
                        </div>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
