import Link from 'next/link';
import { profile } from '@/data/profile';

const items = [
  { href: '/#research', label: 'Research' },
  { href: '/#experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Writing' },
];

export default function Nav() {
  return (
    <header className='mx-auto flex w-full max-w-2xl flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-6 pt-10 pb-6'>
      <Link href='/' className='font-serif text-lg tracking-tight whitespace-nowrap'>
        Ananya Lohani
      </Link>
      <nav className='flex gap-4 text-sm text-muted sm:gap-5'>
        {items.map((i) => (
          <Link key={i.href} href={i.href} className='hover:text-ink'>
            {i.label}
          </Link>
        ))}
        {profile.cv && (
          <a href={profile.cv} className='hover:text-ink'>
            CV
          </a>
        )}
      </nav>
    </header>
  );
}
