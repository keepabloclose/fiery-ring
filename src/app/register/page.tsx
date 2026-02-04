'use client'

import { useActionState } from 'react'
import { registerUser } from '@/actions/auth-actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Shield, Lock, UserPlus } from 'lucide-react'

// Initial state for the form action
const initialState = {
    error: '',
}

export default function RegisterPage() {
    const [state, formAction, isPending] = useActionState(registerUser, initialState)

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex flex-col justify-between bg-zinc-900 p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
                <div className="z-10">
                    <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 font-mono">
                        LEGADO
                    </h1>
                    <div className="h-1 w-24 bg-primary"></div>
                </div>

                <div className="z-10 relative">
                    <blockquote className="text-2xl font-bold text-white font-mono uppercase leading-relaxed mb-4">
                        "La resistencia comienza con un código. Únete a las filas."
                    </blockquote>
                    <div className="flex items-center gap-2 text-primary font-mono text-sm uppercase">
                        <Shield className="h-4 w-4" /> Acceso Restringido - Nivel 1
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex items-center justify-center bg-black p-6">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-black text-white uppercase tracking-tight font-mono mb-2">
                            Afiliación al Partido
                        </h2>
                        <p className="text-zinc-500 font-mono text-sm">
                            Introduce tu código de invitación para procesar tu alta.
                        </p>
                    </div>

                    <form action={formAction} className="space-y-6">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase font-mono tracking-wider">
                                    Nombre Código
                                </label>
                                <Input
                                    name="name"
                                    placeholder="Tu Alias"
                                    required
                                    className="bg-zinc-900 border-zinc-800 text-white font-mono rounded-none focus:ring-primary focus:border-primary uppercase"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase font-mono tracking-wider">
                                    Correo Electrónico
                                </label>
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder="soldado@legado.com"
                                    required
                                    className="bg-zinc-900 border-zinc-800 text-white font-mono rounded-none focus:ring-primary focus:border-primary"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase font-mono tracking-wider">
                                    Contraseña
                                </label>
                                <Input
                                    name="password"
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                    className="bg-zinc-900 border-zinc-800 text-white font-mono rounded-none focus:ring-primary focus:border-primary"
                                />
                            </div>

                            <div className="pt-4 border-t border-zinc-900">
                                <label className="text-xs font-black text-primary uppercase font-mono tracking-wider flex items-center gap-2 mb-2">
                                    <Lock className="h-3 w-3" /> Código de Afiliación
                                </label>
                                <Input
                                    name="code"
                                    placeholder="XYZ-0000"
                                    required
                                    className="bg-zinc-950 border-primary text-primary font-bold font-mono rounded-none focus:ring-primary focus:border-primary uppercase text-center tracking-[0.2em]"
                                />
                            </div>
                        </div>

                        {state?.error && (
                            <div className="p-4 bg-red-900/20 border border-red-900/50 text-red-500 text-sm font-mono font-bold uppercase flex items-center gap-2">
                                <UserPlus className="h-4 w-4" /> {state.error}
                            </div>
                        )}

                        <Button
                            disabled={isPending}
                            className="w-full bg-white text-black hover:bg-zinc-200 font-black uppercase font-mono tracking-wider py-6 rounded-none text-lg"
                        >
                            {isPending ? 'Verificando...' : 'Confirmar Afiliación'}
                        </Button>

                        <div className="text-center pt-4">
                            <Link href="/api/auth/signin" className="text-zinc-500 hover:text-white text-xs font-mono uppercase underline decoration-zinc-800 hover:decoration-white underline-offset-4">
                                Ya tengo credenciales
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
