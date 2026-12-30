import { siteConfig } from '@/config/site';

/**
 * Generates a prefilled mailto: link using the configured email address.
 */
export function buildMailtoHref(subject = 'New project enquiry — K1RA', body = ''): string {
  const defaultBody =
    body ||
    `Hi K1RA,\n\nI'm interested in:\n- Service (AI video ads / UGC / both):\n- Platform(s):\n- Number of videos:\n- Ideal deadline:\n\nA quick note about my brand:\n`;
  const params = new URLSearchParams({
    subject,
    body: defaultBody,
  });
  return `mailto:${siteConfig.contact.email}?${params.toString()}`;
}

/**
 * Resolves a media path against siteConfig.mediaBaseUrl when a relative key is provided.
 */
export function resolveMediaUrl(url: string | undefined): string {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('/')) {
    return url;
  }
  const base = siteConfig.mediaBaseUrl.replace(/\/$/, '');
  return base ? `${base}/${url.replace(/^\//, '')}` : url;
}
