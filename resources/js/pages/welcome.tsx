import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white flex flex-col">
      {/* Header */}
      <header className="p-6 border-b border-zinc-700">
        <nav className="flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">WowPedia</h1>
          <div className="flex gap-6">
            <Link href={route('register')} className="hover:text-blue-400 transition-colors">
              Registro
            </Link>
            <Link href="/login" className="hover:text-green-400 transition-colors">
              Login
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex flex-1 items-center justify-center text-center px-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-extrabold mb-4">
            Bienvenido a <span className="text-blue-400">Wowpedia</span>
          </h2>
          <p className="text-zinc-300 mb-8">
            Una plataforma construida con Laravel + Inertia + React.  
            Disfruta de un diseño elegante y transiciones suaves.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href={route('register')}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Crear cuenta
            </Link>
            <Link
              href="/login"
              className="bg-zinc-700 hover:bg-zinc-600 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-zinc-500 text-sm border-t border-zinc-700">
        © {new Date().getFullYear()} WowPedia. Todos los derechos reservados.
      </footer>
    </div>
  );
}