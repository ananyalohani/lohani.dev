import Link from 'next/link';
import type { Metadata } from 'next';
import { formatDate, getPosts } from '@/lib/posts';

export const metadata: Metadata = { title: 'Writing' };

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <h1 className='font-serif text-4xl tracking-tight'>Writing</h1>
      <p className='mt-3 text-muted'>No AI was used to write these posts.</p>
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
