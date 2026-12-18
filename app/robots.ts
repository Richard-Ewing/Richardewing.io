import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const commonAllows = ['/', '/ads.txt', '/_next/static/', '/api/og', '/api/og/', '/api/buy/', '/api/csp/', '/llms.txt', '/llms-full.txt'];
    const commonDisallows = [
        '/admin/',
        '/api/',
        '/sandbox/',
        '/experimental/',
        '/sign-in',
        '/sign-in/*',
        '/sign-up',
        '/sign-up/*',
        '/vault/team/',
        '/vault/team/*',
        '/vault/assets/',
        '/vault/assets/*',
        '/vault/join/',
        '/vault/join/*',
        '/workspace/',
        '/workspace/*',
        '/dashboard',
        '/dashboard/*',
        '/tools/dashboard',
        '/tools/dashboard/*',
    ];

    return {
        rules: [
            // Default: Allow all legitimate search engines
            {
                userAgent: '*',
                allow: commonAllows,
                disallow: commonDisallows,
            },

            // === SEARCH ENGINE CRAWLERS ===
            {
                userAgent: [
                    'Googlebot',
                    'GoogleOther',
                    'Bingbot',
                    'Applebot',
                    'YandexBot',
                    'Bravebot',
                    'DuckDuckBot',
                ],
                allow: commonAllows,
                disallow: commonDisallows,
            },

            // === GOOGLE ADSENSE & PUBLISHER VERIFICATION CRAWLERS ===
            {
                userAgent: ['Mediapartners-Google', 'AdsBot-Google', 'AdsBot-Google-Mobile'],
                allow: ['/', '/ads.txt', '/_next/static/'],
                disallow: commonDisallows,
            },

            // === LIVE AI SEARCH, CITATION & ASSISTANT RETRIEVAL BOTS ===
            {
                userAgent: [
                    'OAI-SearchBot',
                    'ChatGPT-User',
                    'Claude-SearchBot',
                    'Claude-User',
                    'PerplexityBot',
                    'Perplexity-User',
                    'Google-Agent',
                    'Amzn-SearchBot',
                    'DuckAssistBot',
                    'ExaSearchBot',
                    'YouBot',
                ],
                allow: commonAllows,
                disallow: commonDisallows,
            },

            // === SOCIAL LINK PREVIEW BOTS ===
            {
                userAgent: [
                    'facebookexternalhit',
                    'LinkedInBot',
                    'Twitterbot',
                    'Slackbot',
                ],
                allow: commonAllows,
                disallow: commonDisallows,
            },

            // === PURE FOUNDATION MODEL TRAINING & UNSOLICITED BULK SCRAPERS (BLOCKED AT CLOUDFLARE EDGE) ===
            {
                userAgent: [
                    'GPTBot',
                    'ClaudeBot',
                    'Anthropic-AI',
                    'anthropic-ai',
                    'Google-Extended',
                    'Applebot-Extended',
                    'Google-CloudVertexBot',
                    'CCBot',
                    'Amazonbot',
                    'meta-externalagent',
                    'meta-webindexer',
                    'Meta-WebIndexer',
                    'FacebookBot',
                    'cohere-ai',
                    'cohere-training-data-crawler',
                    'Bytespider',
                    'TikTokSpider',
                    'PetalBot',
                    'Baiduspider',
                    'GrokBot',
                    'DeepSeekBot',
                    'KimiBot',
                    'MoonshotBot',
                    'Diffbot',
                    'ImagesiftBot',
                    'Omgilibot',
                    'Timpibot',
                    'AI2Bot',
                    'SemrushBot',
                    'AhrefsBot',
                    'MJ12bot',
                    'DotBot',
                ],
                disallow: '/',
            },
        ],
        sitemap: 'https://www.richardewing.io/sitemap.xml',
        host: 'https://www.richardewing.io',
    };
}

