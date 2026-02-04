import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, Video, LogOut, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session || session.user.role !== 'ADMIN') {
        redirect('/')
    }

    return (
        <div className="min-h-screen bg-black flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 bg-zinc-950 p-6 flex flex-col">
                <div className="mb-8 flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-primary" />
                    <span className="text-xl font-bold text-white">LEGADO Admin</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <Link href="/admin">
                        <Button variant="ghost" className="w-full justify-start text-zinc-400 hover:text-white hover:bg-white/5">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Dashboard
                        </Button>
                    </Link>
                    <Link href="/admin/videos">
                        <Button variant="ghost" className="w-full justify-start text-zinc-400 hover:text-white hover:bg-white/5">
                            <Video className="mr-2 h-4 w-4" />
                            Videos
                        </Button>
                    </Link>
                    <Link href="/admin/users">
                        <Button variant="ghost" className="w-full justify-start text-zinc-400 hover:text-white hover:bg-white/5">
                            <Users className="mr-2 h-4 w-4" />
                            Afiliados
                        </Button>
                    </Link>
                </nav>

                <div className="pt-6 border-t border-white/10">
                    <div className="flex items-center gap-3 px-2 mb-4">
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                            A
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{session.user.name}</p>
                            <p className="text-xs text-zinc-500 truncate">{session.user.email}</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 bg-black p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    )
}
