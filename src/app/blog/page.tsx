import type { Metadata } from 'next';
import { Entry, PageTitle, Section } from '@/components/Entry';
import { formatMonth, getPosts } from '@/lib/posts';

export const metadata: Metadata = { title: 'Writing' };

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <PageTitle title='Writing' intro='No AI was used to write these posts.' />
      <Section>
        {posts.map((p) => (
          <Entry key={p.slug} date={formatMonth(p.publishedAt)} title={p.title} href={`/blog/${p.slug}`}>
            <span className='text-muted'>{p.description}</span>
          </Entry>
        ))}
      </Section>
    </>
  );
}
