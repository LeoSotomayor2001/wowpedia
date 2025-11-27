import { Link } from '@inertiajs/react';
import {route} from 'ziggy-js';

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-black text-white flex flex-col">
      {/* Header */}
      <header className="p-6 border-b border-zinc-700">
        <nav className="flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide text-yellow-400">WoW Wiki</h1>
          <div className="flex gap-6">
            <Link href={route('register')} className="hover:text-yellow-300 transition-colors">
              Registro
            </Link>
            <Link href="/login" className="hover:text-blue-300 transition-colors">
              Login
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex flex-1 items-center justify-center text-center px-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-extrabold mb-4 text-yellow-400">
            Bienvenido a la Wiki de Azeroth
          </h2>
          <p className="text-zinc-300 mb-8">
            Explora el vasto mundo de <span className="text-blue-400">World of Warcraft</span>:  
            razas, clases, historias épicas y secretos de cada expansión.  
            Una plataforma construida con <span className="text-green-400">Laravel</span>, <span className="text-indigo-400">Inertia</span> y <span className="text-pink-400">React</span>,  
            diseñada para que tu viaje sea tan elegante como inmersivo.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href={route('register')}
              className="bg-yellow-600 hover:bg-yellow-700 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Crear cuenta
            </Link>
            <Link
              href={route('login')}
              className="bg-zinc-700 hover:bg-zinc-600 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-zinc-500 text-sm border-t border-zinc-700">
        © {new Date().getFullYear()} WoW Wiki. For the Horde ⚔️ For the Alliance 🛡️
      </footer>
    </div>
  );
}