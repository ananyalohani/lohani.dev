export default function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className='mt-16 scroll-mt-8'>
      <h2 className='mb-6 text-xs font-semibold tracking-[0.18em] text-muted uppercase'>
        {title}
      </h2>
      {children}
    </section>
  );
}
