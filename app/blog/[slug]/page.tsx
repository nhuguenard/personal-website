import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPost, posts } from '@/lib/posts';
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
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.date,
    },
    twitter: { title: post.title, description: post.description },
  };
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
