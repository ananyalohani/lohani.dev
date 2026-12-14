import Image from 'next/image';
import Link from 'next/link';
import { earlier, education, profile, work } from '@/data/profile';

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className='mb-5 text-xs font-semibold tracking-[0.18em] text-muted uppercase'>
      {children}
    </h2>
  );
}

function Row({ years, children }: { years: string; children: React.ReactNode }) {
  return (
    <li className='grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-6'>
      <span className='font-mono text-sm text-muted sm:pt-0.5'>{years}</span>
      <div>{children}</div>
    </li>
  );
}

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

      <section className='mt-16'>
        <Heading>Work</Heading>
        <ol className='space-y-8'>
          {work.map((w) => (
            <Row key={w.role + w.years} years={w.years}>
              <h3 className='font-serif text-xl leading-snug'>
                {w.org} <span className='text-muted'>· {w.role}</span>
              </h3>
              <ul className='mt-2 space-y-1.5'>
                {w.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Row>
          ))}
        </ol>
      </section>

      <section className='mt-14'>
        <Heading>Earlier</Heading>
        <ol className='space-y-2'>
          {earlier.map((e) => (
            <Row key={e.org + e.role} years={e.years}>
              {e.org} <span className='text-muted'>· {e.role}</span>
            </Row>
          ))}
        </ol>
      </section>

      <section className='mt-14'>
        <Heading>Education</Heading>
        <ol className='space-y-5'>
          {education.map((e) => (
            <Row key={e.school} years={e.years}>
              <h3 className='font-serif text-xl leading-snug'>
                {e.school} <span className='text-muted'>· {e.degree}</span>
              </h3>
              {e.note && <p className='mt-1'>{e.note}</p>}
            </Row>
          ))}
        </ol>
      </section>

      <p className='mt-14 text-sm text-muted'>
        More: <Link href='/projects' className='link'>side projects</Link> and{' '}
        <Link href='/blog' className='link'>writing</Link>.
      </p>
    </>
  );
}
