import type { Metadata } from 'next';
import { Entry, PageTitle, Section } from '@/components/Entry';
import { academicProjects, projects } from '@/data/profile';

export const metadata: Metadata = { title: 'Side projects' };

export default function Projects() {
  return (
    <>
      <PageTitle
        title='Side projects'
        intro='Course projects and things I built while learning, mostly during my undergrad at IIIT Delhi.'
      />

      <Section title='Academic'>
        {academicProjects.map((p) => (
          <Entry key={p.title} date={p.year} title={p.title} meta={p.context}>
            <p>{p.summary}</p>
            <p className='mt-2 text-sm text-muted'>{p.tags.join(' · ')}</p>
            <p className='mt-2 flex gap-4 text-sm'>
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target='_blank' rel='noopener' className='link'>
                  {l.label}
                </a>
              ))}
            </p>
          </Entry>
        ))}
      </Section>

      <Section title='Built for fun'>
        {projects.map((p) => (
          <Entry key={p.title} title={p.title} href={p.href} meta={p.tags.join(' · ')}>
            {p.description}
          </Entry>
        ))}
      </Section>
    </>
  );
}
