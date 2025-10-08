import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();
  const isActive = (path) => router.pathname === path;

  return (
    <nav className="bg-yellow-500 text-white p-3 flex justify-between items-center">
      <Link href="/" className="text-2xl font-semibold text-purple-700">Seu Banco</Link>
    </nav>
  );
}
