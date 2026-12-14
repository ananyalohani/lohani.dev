import Image from 'next/image';
import Link from 'next/link';
import { Entry, Section } from '@/components/Entry';
import { earlier, education, profile, work } from '@/data/profile';

export default function Home() {
  return (
    <>
      <header className='flex items-center gap-5'>
        <Image
          src='/images/ananya.jpg'
          alt='Ananya Lohani'
          width={80}
          height={80}
          priority
          className='h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20'
        />
        <div>
          <h1 className='font-serif text-3xl tracking-tight sm:text-4xl'>Ananya Lohani</h1>
          <p className='text-muted'>
            <a href='https://www.tudelft.nl/en/education/programmes/masters/dsait/msc-data-science-and-artificial-intelligence-technology' target='_blank' rel='noopener' className='link'>MSc AI</a>{' '}
            student at{' '}
            <a href='https://www.tudelft.nl/en/' target='_blank' rel='noopener' className='link'>TU Delft</a>
          </p>
        </div>
      </header>

      <div className='mt-10 space-y-4 leading-relaxed'>
        <p className='text-lg'>
          I&rsquo;ve worked on <strong className='font-semibold'>machine translation and speech for low-resource languages</strong>,
          and I&rsquo;m interested in research on <strong className='font-semibold'>inclusive speech</strong>.
        </p>
        <p className='text-muted'>
          Before my master&rsquo;s, I spent three years as a full-time software engineer across frontend, backend and DevOps, and then
          moved into AI engineering at Karya. I have a terrible habit of not being able to sit still, so during my bachelor&rsquo;s
          I also worked part-time for several startups.
        </p>
      </div>
      <div className='mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm'>
        <a href={`mailto:${profile.email}`} className='rounded-full bg-ink px-4 py-1.5 text-paper hover:opacity-85'>
          Get in touch
        </a>
        {profile.cv && (
          <a href={profile.cv} className='link'>CV</a>
        )}
        {profile.links.map((l) => (
          <a key={l.href} href={l.href} target='_blank' rel='noopener' className='link'>
            {l.label}
          </a>
        ))}
      </div>

      <Section title='Work'>
        {work.map((w) => (
          <Entry key={w.role + w.years} date={w.years} title={w.org} meta={w.role}>
            <ul className='space-y-1.5'>
              {w.points.map((p) => (
                <li key={p} className='relative pl-4 before:absolute before:left-0 before:text-muted before:content-["–"]'>
                  {p}
                </li>
              ))}
            </ul>
          </Entry>
        ))}
      </Section>

      <Section title='Earlier' dense>
        {earlier.map((e) => (
          <Entry key={e.org + e.role} date={e.years} title={e.org} meta={e.role} />
        ))}
      </Section>

      <Section title='Education'>
        {education.map((e) => (
          <Entry key={e.school} date={e.years} title={e.school} meta={e.degree}>
            {e.note.length > 0 &&
              e.note.map((part, i) =>
                typeof part === 'string' ? (
                  part
                ) : (
                  <a key={i} href={part.href} target='_blank' rel='noopener' className='link'>
                    {part.text}
                  </a>
                ),
              )}
          </Entry>
        ))}
      </Section>

      <p className='mt-16 text-sm text-muted'>
        More: <Link href='/projects' className='link'>side projects</Link> and{' '}
        <Link href='/blog' className='link'>writing</Link>.
      </p>
    </>
  );
}
