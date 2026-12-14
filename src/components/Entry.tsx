import type { ReactNode } from 'react';

export function Section({ title, dense, children }: { title?: string; dense?: boolean; children: ReactNode }) {
  return (
    <section className={title ? 'mt-16' : 'mt-12'}>
      {title && <h2 className='mb-6 text-sm font-medium text-muted'>{title}</h2>}
      <ol className={dense ? 'space-y-4' : 'space-y-8'}>{children}</ol>
    </section>
  );
}

/** One row used everywhere: a date gutter on the left, content on the right. */
export function Entry({
  date,
  title,
  meta,
  href,
  children,
}: {
  date?: string;
  title: ReactNode;
  meta?: ReactNode;
  href?: string;
  children?: ReactNode;
}) {
  const heading = href ? (
    <a href={href} className='hover:text-accent' {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
      {title}
    </a>
  ) : (
    title
  );
  return (
    <li className='grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6'>
      <span className='font-mono text-xs leading-6 text-muted tabular-nums'>{date}</span>
      <div>
        <h3 className='font-medium'>{heading}</h3>
        {meta && <p className='text-sm text-muted'>{meta}</p>}
        {children && <div className='mt-2 text-[15px] leading-relaxed'>{children}</div>}
      </div>
    </li>
  );
}

export function PageTitle({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <header>
      <h1 className='text-2xl font-semibold tracking-tight'>{title}</h1>
      {intro && <p className='mt-2 text-muted'>{intro}</p>}
    </header>
  );
}
