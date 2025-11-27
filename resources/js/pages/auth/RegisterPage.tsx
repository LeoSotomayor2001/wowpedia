import AuthLayout from '@/Layouts/AuthLayout';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

export default function Register() {
    return (
        <AuthLayout>
            <form className="space-y-4">
                <input type="text" placeholder="Nombre" className="w-full rounded bg-zinc-700 p-2 text-white" />
                <input type="email" placeholder="Correo" className="w-full rounded bg-zinc-700 p-2 text-white" />
                <input type="password" placeholder="Contraseña" className="w-full rounded bg-zinc-700 p-2 text-white" />
                <input type="password" placeholder="Confirmar contraseña" className="w-full rounded bg-zinc-700 p-2 text-white" />
                <button type="submit" className="w-full rounded bg-green-600 p-2 hover:bg-green-700">
                    Registrarse
                </button>
            </form>
            <p className="mt-4 text-center">
                ¿Ya tienes cuenta?{' '}
                <Link href={route('login')} className="text-blue-400">
                    Inicia sesión
                </Link>
            </p>
        </AuthLayout>
    );
}
