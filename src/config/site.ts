/**
 * K1RA — Single source of truth for brand details & placeholders.
 * Update pricing, domain, or mediaBaseUrl when ready.
 */
export const siteConfig = {
  brandName: 'K1RA',
  tagline: 'AI Video Ads & UGC That Stop the Scroll',
  description:
    'K1RA is a solo AI creative studio focused strictly on AI video ads and UGC video for brands. Built for TikTok, Instagram Reels, YouTube Shorts, and Meta ads.',
  siteUrl: 'https://k1ra-portfolio.pages.dev', // Replace with custom domain later
  location: '[YOUR_CITY / TIMEZONE]',

  // Contact & Social
  contact: {
    email: 'abdulmud2001@gmail.com',
    xHandle: '@K1RAdotcom',
    xUrl: 'https://x.com/K1RAdotcom',
    replyTime: 'Usually within 24 hours',
  },

  // Services Pricing Placeholders (USD)
  pricing: {
    currency: 'USD',
    aiVideoAdsFrom: 'Starting from $—',
    ugcVideoFrom: 'Starting from $—',
  },

  // Media Host Base URL (swap between Cloudflare R2, Cloudinary, or local '/media')
  mediaBaseUrl: '',

  // Hero Showreel (set real URLs once your montage is cut)
  heroReel: {
    title: 'K1RA Showreel Montage',
    posterUrl: '',
    videoUrlWebm: '',
    videoUrlMp4: '',
    duration: '0:09',
  },

  // Privacy-friendly analytics (optional — leave blank to disable)
  analytics: {
    umamiWebsiteId: '',
    umamiSrc: '', // e.g. 'https://cloud.umami.is/script.js'
  },

  // Cloudflare Turnstile site key (public — leave blank in local dev)
  turnstileSiteKey: '',

  // Navigation Links
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;
