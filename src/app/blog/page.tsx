import Link from 'next/link';
import type { Metadata } from 'next';
import { formatDate, getPosts } from '@/lib/posts';
import BackLink from '@/components/BackLink';

export const metadata: Metadata = { title: 'Writing' };

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <BackLink />
      <h1 className='mt-6 font-serif text-4xl tracking-tight'>Writing</h1>
      <ul className='mt-10 space-y-8'>
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className='group block'>
              <span className='text-sm text-muted'>{formatDate(p.publishedAt)}</span>
              <h2 className='font-serif text-2xl leading-snug group-hover:text-accent'>{p.title}</h2>
              <p className='mt-1 text-muted'>{p.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
