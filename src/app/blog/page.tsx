import { listBlogPosts } from '../lib/cmsContent';
import { pageMetadata } from '../lib/seo';
import BlogListView from './BlogListView';

export const revalidate = 60;

export const metadata = pageMetadata({
  title: 'Health Blog',
  description:
    'Medical advice, pediatric guidance and preventive wellness articles from the providers at Texas Primary & Pediatric Care in Irving and Celina, TX.',
  path: '/blog',
});

export default async function Page() {
  return <BlogListView initialPosts={await listBlogPosts()} />;
}
