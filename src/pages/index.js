import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-orange-400 via-yellow-300 to-orange-400 flex items-center justify-center">

      <div className="text-left">
        <h1 className="text-3xl font-bold text-white mb-6">
          Login
        </h1>
        <p className="text-md text-white mb-8">
          seu-email@gmail.com
        </p>
        <p className="text-md text-white mb-8">
          ************
        </p>

        <div className="space-x-4">
          <Link href="/cards" className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-30 rounded-lg transition-colors">
            Login
          </Link>
          <div className="text-right">
            <p className="text-sm text-white mb-5 mt-5">
              Esqueceu sua senha?
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-white mt-100">
              Novo Usuário? Se inscreva!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
