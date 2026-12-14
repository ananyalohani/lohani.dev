import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import { formatDate, getPost, getPosts } from '@/lib/posts';
import BackLink from '@/components/BackLink';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.description,
    openGraph: { images: post.meta.image ? [post.meta.image] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article>
      <BackLink href='/blog' label='Writing' />
      <p className='mt-6 text-sm text-muted'>{formatDate(post.meta.publishedAt)}</p>
      <h1 className='mt-2 font-serif text-4xl leading-tight tracking-tight'>{post.meta.title}</h1>
      <div className='prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-serif prose-headings:font-normal prose-a:text-accent prose-img:rounded-lg prose-code:before:content-none prose-code:after:content-none'>
        <MDXRemote
          source={post.content}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark' }]],
            },
          }}
        />
      </div>
    </article>
  );
}
