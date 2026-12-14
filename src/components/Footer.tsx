import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className='mx-auto mt-20 w-full max-w-2xl border-t border-rule px-6 py-8 text-sm text-muted'>
      <div className='flex flex-wrap justify-between gap-3'>
        <span>© {new Date().getFullYear()} Ananya Lohani · Delft</span>
        <span className='flex gap-4'>
          <a href={`mailto:${profile.email}`} className='hover:text-ink'>Email</a>
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} className='hover:text-ink' target='_blank' rel='noopener'>
              {l.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
