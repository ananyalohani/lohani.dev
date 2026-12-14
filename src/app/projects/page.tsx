import Image from 'next/image';
import type { Metadata } from 'next';
import { academicProjects, projects } from '@/data/profile';
import BackLink from '@/components/BackLink';

export const metadata: Metadata = { title: 'Side projects' };

export default function Projects() {
  return (
    <>
      <BackLink />
      <h1 className='mt-6 font-serif text-4xl tracking-tight'>Side projects</h1>
      <p className='mt-3 text-muted'>Course projects and things I built while learning, mostly during my undergrad at IIIT Delhi.</p>

      <h2 className='mt-12 mb-5 text-xs font-semibold tracking-[0.18em] text-muted uppercase'>Academic</h2>
      <ul className='space-y-7'>
        {academicProjects.map((p) => (
          <li key={p.title}>
            <h3 className='font-serif text-xl leading-snug'>{p.title}</h3>
            <p className='text-sm text-muted'>
              {p.context} · {p.year}
            </p>
            <p className='mt-2'>{p.summary}</p>
            <p className='mt-2 flex gap-4 text-sm'>
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target='_blank' rel='noopener' className='link'>
                  {l.label}
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>

      <h2 className='mt-14 mb-5 text-xs font-semibold tracking-[0.18em] text-muted uppercase'>Built for fun</h2>
      <ul className='grid gap-8 sm:grid-cols-2'>
        {projects.map((p) => (
          <li key={p.title}>
            <a href={p.href} target='_blank' rel='noopener' className='group block'>
              <div className='overflow-hidden rounded-lg border border-rule'>
                <Image
                  src={p.image}
                  alt={p.title}
                  width={640}
                  height={360}
                  className='aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
                />
              </div>
              <h2 className='mt-3 font-serif text-xl group-hover:text-accent'>{p.title}</h2>
              <p className='mt-1 text-sm'>{p.description}</p>
              <p className='mt-2 font-mono text-xs text-muted'>{p.tags.join(' · ')}</p>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
