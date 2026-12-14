import Image from 'next/image';
import Link from 'next/link';
import Section from '@/components/Section';
import { education, experience, internships, profile, research } from '@/data/profile';
import { formatDate, getPosts } from '@/lib/posts';

export default function Home() {
  const posts = getPosts().slice(0, 2);

  return (
    <>
      <section className='mt-8 flex flex-col-reverse gap-8 sm:flex-row sm:items-center'>
        <div className='flex-1'>
          <h1 className='font-serif text-4xl tracking-tight sm:text-5xl'>Ananya Lohani</h1>
          <p className='mt-4 text-lg text-muted'>{profile.tagline}</p>
          <p className='mt-4'>
            I&rsquo;m looking for a <strong className='font-semibold'>Master&rsquo;s thesis internship in AI research</strong>.
            Before Delft, I spent three years building and evaluating systems at{' '}
            <a className='link' href='https://www.karya.in' target='_blank' rel='noopener'>Karya</a> and{' '}
            Microsoft, most recently fine-tuning translation and speech models for Indian languages that
            mainstream tools don&rsquo;t support.
          </p>
          <div className='mt-6 flex flex-wrap gap-3 text-sm'>
            <a href={`mailto:${profile.email}`} className='rounded-full bg-ink px-4 py-1.5 text-paper hover:opacity-85'>
              Get in touch
            </a>
            {profile.cv && (
              <a href={profile.cv} className='rounded-full border border-rule px-4 py-1.5 hover:border-ink'>CV</a>
            )}
            {profile.links.map((l) => (
              <a key={l.href} href={l.href} target='_blank' rel='noopener' className='rounded-full border border-rule px-4 py-1.5 hover:border-ink'>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <Image
          src='/images/ananya.jpg'
          alt='Ananya Lohani'
          width={176}
          height={176}
          priority
          className='h-36 w-36 rounded-full object-cover grayscale-[15%] sm:h-44 sm:w-44'
        />
      </section>

      <Section title='Interests'>
        <ul className='flex flex-wrap gap-2'>
          {profile.interests.map((i) => (
            <li key={i} className='rounded-md bg-accent-soft px-3 py-1 text-sm text-accent'>{i}</li>
          ))}
        </ul>
      </Section>

      <Section id='experience' title='Experience'>
        <ol className='space-y-9'>
          {experience.map((e) => (
            <li key={e.role + e.period}>
              <div className='flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline'>
                <h3 className='font-serif text-xl leading-snug'>
                  {e.org} <span className='text-muted'>· {e.role}</span>
                </h3>
                <span className='shrink-0 text-sm text-muted'>{e.period}</span>
              </div>
              <ul className='mt-2 list-disc space-y-1.5 pl-5 marker:text-rule'>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id='internships' title='Internships'>
        <ol className='space-y-9'>
          {internships.map((e) => (
            <li key={e.role + e.period}>
              <div className='flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline'>
                <h3 className='font-serif text-xl leading-snug'>
                  {e.org} <span className='text-muted'>· {e.role}</span>
                </h3>
                <span className='shrink-0 text-sm text-muted'>{e.period}</span>
              </div>
              <ul className='mt-2 list-disc space-y-1.5 pl-5 marker:text-rule'>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section title='Education'>
        <ul className='space-y-4'>
          {education.map((e) => (
            <li key={e.school} className='flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline'>
              <div>
                <h3 className='font-serif text-xl'>{e.school}</h3>
                <p>{e.degree}</p>
                {e.note && <p className='text-sm text-muted'>{e.note}</p>}
              </div>
              <span className='shrink-0 text-sm text-muted'>{e.period}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id='selected-projects' title='Selected projects'>
        <ol className='space-y-7'>
          {research.map((r) => (
            <li key={r.title} className='grid gap-1 sm:grid-cols-[4rem_1fr] sm:gap-4'>
              <span className='font-mono text-sm text-muted sm:pt-0.5'>{r.year}</span>
              <div>
                <h3 className='font-serif text-xl leading-snug'>{r.title}</h3>
                <p className='text-sm text-muted'>{r.context}</p>
                <p className='mt-2'>{r.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title='Writing'>
        <ul className='space-y-4'>
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className='group block'>
                <span className='font-serif text-lg group-hover:text-accent'>{p.title}</span>
                <span className='block text-sm text-muted'>{formatDate(p.publishedAt)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className='mt-6 text-sm'>
          <Link href='/projects' className='link'>Side projects</Link> from my undergrad years ·{' '}
          <Link href='/blog' className='link'>All writing</Link>
        </p>
      </Section>
    </>
  );
}
