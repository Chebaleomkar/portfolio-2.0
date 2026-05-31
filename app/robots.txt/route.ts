const BASE_URL = 'https://omkarchebale.vercel.app'

export function GET() {
    const body = `# Standard crawlers
User-Agent: *
Allow: /
Disallow: /api/
Disallow: /_next/

# AI Crawlers — explicitly allowed
# OpenAI
User-Agent: GPTBot
Allow: /

User-Agent: ChatGPT-User
Allow: /

User-Agent: OAI-SearchBot
Allow: /

# Google
User-Agent: Google-Extended
Allow: /

User-Agent: Google-CloudVertexBot
Allow: /

# Anthropic
User-Agent: ClaudeBot
Allow: /

User-Agent: Claude-Web
Allow: /

User-Agent: Claude-User
Allow: /

User-Agent: Claude-SearchBot
Allow: /

User-Agent: anthropic-ai
Allow: /

# Perplexity
User-Agent: PerplexityBot
Allow: /

User-Agent: Perplexity-User
Allow: /

# Apple
User-Agent: Applebot
Allow: /

User-Agent: Applebot-Extended
Allow: /

# Amazon
User-Agent: Amazonbot
Allow: /

# Meta
User-Agent: Meta-ExternalAgent
Allow: /

User-Agent: meta-externalfetcher
Allow: /

# Cohere
User-Agent: cohere-ai
Allow: /

User-Agent: cohere-training-data-crawler
Allow: /

# Common Crawl (feeds many AI training datasets)
User-Agent: CCBot
Allow: /

# DuckDuckGo AI
User-Agent: DuckAssistBot
Allow: /

# Mistral
User-Agent: MistralAI-User
Allow: /

# Sitemaps & Feeds
Sitemap: ${BASE_URL}/sitemap.xml

# LLM-specific discovery (llms.txt standard)
# See https://llmstxt.org for specification
# llms.txt: ${BASE_URL}/llms.txt
# llms-full.txt: ${BASE_URL}/llms-full.txt
`

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600',
        },
    })
}
