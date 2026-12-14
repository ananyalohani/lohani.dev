import Link from 'next/link';

export default function BackLink({ href = '/', label = 'Ananya Lohani' }: { href?: string; label?: string }) {
  return (
    <Link href={href} className='text-sm text-muted hover:text-ink'>
      ← {label}
    </Link>
  );
}
