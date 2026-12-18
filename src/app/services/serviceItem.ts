import { slugify, type Service } from "../lib/api";
import { stripHtmlAndDecode } from "../lib/htmlEntities";

export interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  description?: string | null;
  excerpt?: string | null;
  price?: string | null;
  imageUrl?: string | null;
}

const FALLBACK_TREATMENT_IMG =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800";

const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3000";

function resolveImageUrl(url?: string | null, fallback: string = FALLBACK_TREATMENT_IMG): string {
  if (!url || !url.trim()) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  const cleanBase = CMS_URL.replace(/\/$/, "");
  const cleanPath = url.startsWith("/") ? url : `/${url}`;
  return `${cleanBase}${cleanPath}`;
}

// Parses preview snippet from Editor.js JSON or plain text
export function parsePreviewText(desc?: string | null): string {
  if (!desc) return "Comprehensive clinical care tailored to your health and wellness.";
  try {
    const parsed = JSON.parse(desc);
    if (Array.isArray(parsed?.blocks)) {
      const texts: string[] = [];
      for (const b of parsed.blocks) {
        if (typeof b.data?.text === "string" && b.data.text.trim()) {
          texts.push(stripHtmlAndDecode(b.data.text));
        }
      }
      if (texts.length > 0) return texts.join(" ");
    }
  } catch {
    // Already plain text or HTML
  }
  return stripHtmlAndDecode(desc);
}

/** CMS record to card data. Shared by the server render and the client refetch. */
export function toServiceItem(item: Service): ServiceItem {
  return {
    id: item.id,
    name: item.title || item.name || "Specialized Procedure",
    slug: item.slug || slugify(item.title || item.name || item.id),
    category: item.category?.trim() || "Specialized Care",
    excerpt: item.excerpt?.trim() || null,
    description: item.excerpt?.trim() || parsePreviewText(item.description),
    price: item.price || null,
    imageUrl: resolveImageUrl(item.imageUrl),
  };
}
