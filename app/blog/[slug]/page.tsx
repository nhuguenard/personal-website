import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPost, posts } from '@/lib/posts';
import { pageMetadata } from '@/lib/metadata';
import PostLayout from './PostLayout';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

// Only slugs from the registry exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    extra: { publishedTime: post.date },
  });
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);
  return (
    <PostLayout post={post}>
      <Post />
    </PostLayout>
  );
}
