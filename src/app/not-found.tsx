import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='mt-16'>
      <h1 className='text-2xl font-semibold tracking-tight'>Page not found</h1>
      <p className='mt-4'>
        <Link href='/' className='link'>Back home</Link>
      </p>
    </div>
  );
}
