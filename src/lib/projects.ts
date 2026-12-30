import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

export const DISCLOSURE_LABELS: Record<string, string> = {
  ai_video: 'AI-Generated',
  filmed: 'Filmed',
  ai_avatar: 'AI Avatar',
  ai_voice: 'AI Voice',
  hybrid: 'Hybrid',
};

export const PLATFORM_LABELS: Record<string, string> = {
  tiktok: 'TikTok',
  instagram_reels: 'Instagram Reels',
  youtube_shorts: 'YouTube Shorts',
  meta_ads: 'Meta Ads',
};

export const CATEGORY_LABELS: Record<string, string> = {
  ad: 'AI Video Ad',
  ugc: 'UGC Video',
};

export const TONE_GRADIENTS: Record<string, string> = {
  ember: 'linear-gradient(140deg, #2b1a15 0%, #8e331b 45%, #161413 100%)',
  stone: 'linear-gradient(155deg, #24211d 0%, #5b4a3b 50%, #191816 100%)',
  slate: 'linear-gradient(145deg, #1b1b1c 0%, #3d3935 45%, #8a3a22 100%)',
  copper: 'linear-gradient(160deg, #1a1715 0%, #633422 48%, #26201d 100%)',
};

/**
 * Returns only projects approved for public display, sorted by order ascending.
 */
export async function getPublishedProjects(): Promise<ProjectEntry[]> {
  const all = await getCollection('projects', ({ data }) => data.permissionToShow === true);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/**
 * Returns only verified, permitted testimonials (empty until real ones are supplied).
 */
export async function getPublishedTestimonials() {
  try {
    const all = await getCollection('testimonials', ({ data }) => data.permissionToShow === true);
    return all.sort((a, b) => a.data.order - b.data.order);
  } catch {
    return [];
  }
}
