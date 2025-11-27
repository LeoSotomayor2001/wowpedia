import AuthLayout from '@/Layouts/AuthLayout';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

export default function login() {
    return (
        <AuthLayout>
            <form className="space-y-4">
                <input type="email" placeholder="Correo" className="w-full rounded bg-zinc-700 p-2 text-white" />
                <input type="password" placeholder="Contraseña" className="w-full rounded bg-zinc-700 p-2 text-white" />
                <button type="submit" className="w-full rounded bg-blue-600 p-2 hover:bg-blue-700">
                    Iniciar sesión
                </button>
            </form>
            <p className="mt-4 text-center">
                ¿No tienes cuenta?{' '}
                <Link href={route('register')} className="text-blue-400">
                    Regístrate
                </Link>
            </p>
        </AuthLayout>
    );
}
