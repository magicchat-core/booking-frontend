import PublicHeader from '@/components/PublicHeader';

// Open to everyone, signed in or not.
export default function PublicLayout({ children }) {
  return (
    <>
      <PublicHeader />
      <main className="demos">{children}</main>
    </>
  );
}
