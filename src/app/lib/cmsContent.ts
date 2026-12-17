import { slugify, type BlogPost, type Doctor, type Service } from './api';

const CMS_URL = (process.env.NEXT_PUBLIC_CMS_URL || 'http://localhost:3000').replace(/\/$/, '');
const SITE_SLUG = process.env.NEXT_PUBLIC_SITE_SLUG || 'tpp';

/**
 * Loaders for server-rendered pages and the sitemap.
 *
 * Unlike the helpers in api.ts, these separate "does not exist" (null) from
 * "the CMS failed" (throws). Treating an outage as missing would answer 404
 * for real pages and get them dropped from search; throwing lets Next keep
 * serving the last good copy.
 */
async function fetchCms<T>(path: string): Promise<T | null> {
  const res = await fetch(`${CMS_URL}/api/${SITE_SLUG}/${path}`, { next: { revalidate: 60 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`CMS responded ${res.status} for ${path}`);
  return (await res.json()) as T;
}

async function fetchCmsList<T>(path: string): Promise<T[]> {
  const payload = await fetchCms<T[] | { data?: T[] }>(path);
  const list = Array.isArray(payload) ? payload : payload?.data;
  if (!Array.isArray(list)) throw new Error(`CMS returned no list for ${path}`);
  return list;
}

function safeDecode(param: string): string {
  try {
    return decodeURIComponent(param);
  } catch {
    return param;
  }
}

/** Matches by slug first, then by ID or name so older links keep working. */
function findByParam<T extends { id: string; slug?: string | null }>(
  list: T[],
  param: string,
  nameOf: (item: T) => string
): T | null {
  const wanted = safeDecode(param).toLowerCase().trim();
  const wantedSlug = slugify(wanted);
  if (!wantedSlug) return null;
  return (
    list.find((item) => item.slug?.toLowerCase() === wanted) ??
    list.find(
      (item) =>
        item.slug?.toLowerCase() === wantedSlug ||
        String(item.id).toLowerCase() === wanted ||
        slugify(nameOf(item)) === wantedSlug
    ) ??
    null
  );
}

async function activeServices(): Promise<Service[]> {
  const list = await fetchCmsList<Service>('treatments');
  return list.filter((s) => s.isActive !== false);
}

async function activeDoctors(): Promise<Doctor[]> {
  const list = await fetchCmsList<Doctor>('doctors');
  return list.filter((d) => d.isActive !== false);
}

/**
 * At build time there is no earlier copy to fall back on, and a CMS outage
 * must not fail the deploy, so lists start empty. Once live, the error goes
 * through and Next keeps the last good page instead of caching an empty one.
 */
async function emptyIfBuilding<T>(load: Promise<T[]>): Promise<T[]> {
  try {
    return await load;
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.error('CMS unavailable during build:', error);
    return [];
  }
}

export const listServices = () => emptyIfBuilding(activeServices());

export const listDoctors = () => emptyIfBuilding(activeDoctors());

/** `size` defaults to the CMS page size of 10; it accepts up to 100. */
export const listBlogPosts = (size?: number) =>
  emptyIfBuilding(
    fetchCmsList<BlogPost>(`blog-posts${size ? `?size=${size}` : ''}`).then((posts) =>
      posts.filter((p) => !p.status || p.status === 'published')
    )
  );

export async function findService(param: string): Promise<Service | null> {
  return findByParam(await activeServices(), param, (s) => s.title || s.name || '');
}

export async function findDoctor(param: string): Promise<Doctor | null> {
  return findByParam(await activeDoctors(), param, (d) => d.name || '');
}

export async function findBlogPost(param: string): Promise<BlogPost | null> {
  const slug = safeDecode(param).trim();
  const post = await fetchCms<BlogPost>(`blog-posts/${encodeURIComponent(slug)}`);
  if (!post || (post.status && post.status !== 'published')) return null;
  return post;
}
