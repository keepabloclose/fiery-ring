import Link from 'next/link'
import { Search, Bell, User as UserIcon, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { auth, signIn, signOut } from '@/auth'

export async function Navbar() {
    const session = await auth()

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-white/10 bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-6">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="h-8 w-8 bg-primary border-2 border-white group-hover:bg-red-700 transition-colors" />
                    <span className="text-xl font-bold tracking-tight text-white font-mono uppercase group-hover:text-primary transition-colors">LEGADO</span>
                </Link>
                <div className="hidden md:flex gap-4">
                    <Link href="/" className="text-sm font-bold uppercase tracking-wider text-white hover:text-primary transition-colors font-mono">Inicio</Link>
                    <Link href="/shorts" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors font-mono">Shorts</Link>
                    <Link href="/news" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors font-mono">InfoWar</Link>
                    <Link href="/shop" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors font-mono">Suministros</Link>
                    <Link href="/ranks" className="text-sm font-bold uppercase tracking-wider text-primary hover:text-red-400 transition-colors font-mono border border-primary px-2 py-1">ALISTARSE</Link>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative hidden sm:block">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-white" />
                    <input
                        type="search"
                        placeholder="BUSCAR..."
                        className="h-9 w-64 border-2 border-white bg-black px-9 py-1 text-sm text-white shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-mono"
                    />
                </div>

                {session ? (
                    <>
                        <Button variant="ghost" size="icon" className="text-white hover:text-primary hover:bg-zinc-900 rounded-none">
                            <Bell className="h-5 w-5" />
                        </Button>
                        <form action={async () => {
                            "use server"
                            await signOut()
                        }}>
                            <Button variant="ghost" size="icon" className="text-white hover:text-primary hover:bg-zinc-900 rounded-none" type="submit">
                                <LogOut className="h-5 w-5" />
                            </Button>
                        </form>
                        <Link href="/profile" className="flex items-center gap-2 border-2 border-white px-2 py-1 bg-zinc-900 hover:bg-zinc-800 transition-colors cursor-pointer">
                            <span className="text-xs font-bold text-white font-mono uppercase">{session.user?.name}</span>
                            <div className="h-6 w-6 bg-primary flex items-center justify-center text-[10px] font-bold text-white border border-white">
                                {session.user?.name?.charAt(0).toUpperCase()}
                            </div>
                        </Link>
                        <Link href="/recharge" className="hidden sm:inline-flex h-8 items-center justify-center border-2 border-yellow-500 text-yellow-500 px-3 text-xs font-bold uppercase hover:bg-yellow-500 hover:text-black transition-colors font-mono">
                            + MUNICIÓN
                        </Link>
                        {session.user?.role === 'ADMIN' && (
                            <Link href="/admin">
                                <Button variant="destructive" size="sm" className="font-bold border-2 border-white rounded-none">
                                    ADMIN
                                </Button>
                            </Link>
                        )}
                    </>
                ) : (
                    <form action={async () => {
                        "use server" // Esto es un Server Action inline
                        await signIn() // Llama al flujo de signIn de Auth.js
                    }}>
                        <Button variant="default" size="sm" type="submit">
                            Iniciar Sesión
                        </Button>
                    </form>
                )}
            </div>
        </nav>
    )
}
