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
          <p className='text-muted'>MSc AI student at TU Delft</p>
        </div>
      </header>

      <p className='mt-10 text-lg leading-relaxed'>
        I work on <strong className='font-semibold'>machine translation and speech for low-resource languages</strong>,
        and I&rsquo;m looking for a{' '}
        <strong className='font-semibold'>Master&rsquo;s thesis internship in AI research</strong>.
      </p>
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
