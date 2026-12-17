import type { Metadata } from 'next';
import { getPublicBlogPosts, type BlogPost } from '../../lib/api';
import { findBlogPost, listBlogPosts } from '../../lib/cmsContent';
import { blogPostMissing } from '../../lib/legacyRedirects';
import { parseExcerpt } from '../../lib/blogUtils';
import { pageMetadata, serializeJsonLd, SITE_NAME, SITE_URL } from '../../lib/seo';
import BlogPostView from './BlogPostView';

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

// Builds known posts up front; new ones render on first visit.
export async function generateStaticParams() {
  const posts = await listBlogPosts(100);
  return posts.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

function describe(post: BlogPost): string {
  return post.metaDescription?.trim() || parseExcerpt(post.excerpt, post.content);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await findBlogPost(slug);
  if (!post) blogPostMissing(slug);

  const metaTitle = post.metaTitle?.trim();
  const author = post.metaAuthor || post.authorName;
  const base = pageMetadata({
    title: metaTitle || post.title,
    // Matches the CMS search preview, which shows the meta title on its own.
    absoluteTitle: Boolean(metaTitle),
    description: describe(post),
    path: `/blog/${post.slug}`,
    canonical: post.canonicalUrl,
    image: post.ogImage || post.coverImage,
  });

  return {
    ...base,
    ...(post.metaKeywords ? { keywords: post.metaKeywords } : {}),
    ...(author ? { authors: [{ name: author }] } : {}),
    ...(post.noindex || post.nofollow
      ? { robots: { index: !post.noindex, follow: !post.nofollow } }
      : {}),
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? undefined,
    },
  };
}

/** Schema written in the CMS replaces the generated one, as the editor expects. */
function articleSchema(post: BlogPost): unknown[] {
  const custom = [...(post.jsonLd ?? [])]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .flatMap((block) => {
      try {
        return [JSON.parse(block.content)];
      } catch {
        return [];
      }
    });
  if (custom.length > 0) return custom;

  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = post.ogImage || post.coverImage;
  const author = post.authorName || post.metaAuthor;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: describe(post),
      mainEntityOfPage: url,
      url,
      ...(image ? { image: [image] } : {}),
      ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
      ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
      author: author
        ? { '@type': 'Person', name: author }
        : { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ];
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await findBlogPost(slug);
  if (!post) blogPostMissing(slug);

  const related = (await getPublicBlogPosts()).filter((p) => p.id !== post.id).slice(0, 3);

  // Only what the article renders; the CMS also sends the body a second time.
  const viewPost: BlogPost = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage,
    authorName: post.authorName,
    authorImage: post.authorImage,
    publishedAt: post.publishedAt,
    createdAt: post.createdAt,
  };

  return (
    <>
      {articleSchema(post).map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
        />
      ))}
      <BlogPostView post={viewPost} relatedPosts={related} />
    </>
  );
}
