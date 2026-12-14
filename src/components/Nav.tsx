'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/projects', label: 'Side projects' },
  { href: '/blog', label: 'Writing' },
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className='mx-auto flex w-full max-w-2xl items-baseline justify-between gap-6 px-6 pt-10'>
      {isHome ? (
        <span />
      ) : (
        <Link href='/' className='font-serif text-lg tracking-tight whitespace-nowrap'>
          Ananya Lohani
        </Link>
      )}
      <nav className='flex gap-5 text-sm text-muted'>
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            className={pathname.startsWith(i.href) ? 'text-ink' : 'hover:text-ink'}
          >
            {i.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
