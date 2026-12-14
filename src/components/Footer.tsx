import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className='mx-auto mt-20 w-full max-w-2xl border-t border-rule px-6 py-8 text-sm text-muted'>
      <a href={`mailto:${profile.email}`} className='hover:text-ink'>{profile.email}</a>
    </footer>
  );
}
