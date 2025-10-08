import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();
  const isActive = (path) => router.pathname === path;

  return (
    <nav className="bg-yellow-300 text-white p-2 flex justify-between items-center">
      <Link href="/" className="text-2xl font-semibold text-purple-700">Seu Banco</Link>
    </nav>
  );
}
