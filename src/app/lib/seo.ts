import type { Metadata } from 'next';
import { stripHtmlAndDecode } from './htmlEntities';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tppcare.com';
export const SITE_NAME = 'Texas Primary & Pediatric Care';

const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

/** Shortens text to a word boundary so descriptions don't cut mid-word. */
export function truncateText(text: string, limit = 155): string {
  if (text.length <= limit) return text;
  const slice = text.slice(0, limit - 1);
  const lastSpace = slice.lastIndexOf(' ');
  return `${slice.slice(0, lastSpace > limit * 0.6 ? lastSpace : undefined).trimEnd()}…`;
}

/** Plain text of an Editor.js document, or of an HTML/plain string. */
export function plainText(raw?: string | null): string {
  if (!raw) return '';
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.blocks)) {
      return parsed.blocks
        .filter((b: { type?: string }) => b.type === 'paragraph')
        .map((b: { data?: { text?: string } }) => stripHtmlAndDecode(b.data?.text))
        .filter(Boolean)
        .join(' ');
    }
  } catch {
    // Not Editor.js JSON.
  }
  return stripHtmlAndDecode(raw);
}

/** JSON for an inline <script>; escaping `<` stops content closing the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

interface PageMetadataInput {
  title: string;
  /** Use the title as written, without the " | Texas Primary…" suffix. */
  absoluteTitle?: boolean;
  description: string;
  /** Path of this page, e.g. "/services". Becomes its canonical URL. */
  path: string;
  /** Overrides the canonical when the content really lives elsewhere. */
  canonical?: string | null;
  image?: string | null;
}

/**
 * Metadata every page needs to be its own search result.
 *
 * Canonical lives here and not in the root layout: child pages inherit layout
 * metadata, so a canonical there marks the whole site as a copy of one page.
 * Open Graph is spelled out in full because Next replaces it rather than
 * merging it with the layout's.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  canonical,
  image,
}: PageMetadataInput): Metadata {
  const url = canonical || path;
  const images = image ? [{ url: image, alt: title }] : [DEFAULT_OG_IMAGE];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      url,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  };
}
