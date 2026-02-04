import { db } from "@/lib/db"
import { Video, Users, Eye, Radio, CreditCard, ShieldAlert } from "lucide-react"
import Link from 'next/link'

async function StatCard({ title, value, icon: Icon, description, color = "text-primary" }: any) {
    return (
        <div className="p-6 bg-zinc-900 border-2 border-zinc-800 hover:border-zinc-700 transition-colors">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold font-mono uppercase text-zinc-500">{title}</h3>
                <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <div className="text-3xl font-black text-white mb-2 font-mono">{value}</div>
            <p className="text-xs text-zinc-500 font-mono uppercase">{description}</p>
        </div>
    )
}

async function QuickAction({ title, icon: Icon, href, color }: any) {
    return (
        <Link href={href} className="group p-6 bg-black border-2 border-zinc-800 hover:border-white transition-all flex flex-col items-center justify-center gap-4 text-center cursor-pointer">
            <div className={`p-4 rounded-full bg-zinc-900 group-hover:bg-zinc-800 transition-colors ${color}`}>
                <Icon className="h-8 w-8" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-white uppercase font-mono group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-xs text-zinc-500 mt-1 max-w-[150px] mx-auto hidden md:block">Acceso directo</p>
            </div>
        </Link>
    )
}

export default async function AdminDashboard() {
    const videoCount = await db.video.count()
    const userCount = await db.user.count()
    const moneyCount = await db.transaction.aggregate({ _sum: { amount: true }, where: { type: 'PURCHASE' } }) // In cents or Ammo? Assuming Ammo for now

    // Mock views calculation for now
    const totalViews = "45.2K"

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-4xl font-black text-white tracking-tighter uppercase font-mono">Centro de Mando</h1>
                <p className="text-zinc-500 mt-2 font-mono uppercase border-l-2 border-primary pl-4">Panel de Control General de Legado</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <QuickAction
                    title="Sala de Control (Stream)"
                    icon={Radio}
                    href="/admin/stream"
                    color="text-red-500"
                />
                <QuickAction
                    title="Gestión de Videos"
                    icon={Video}
                    href="/admin/videos"
                    color="text-blue-500"
                />
                <QuickAction
                    title="Usuarios y Rangos"
                    icon={Users}
                    href="/admin/users"
                    color="text-green-500"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Videos en Silo"
                    value={videoCount}
                    icon={Video}
                    description="Contenido Total"
                />
                <StatCard
                    title="Ejército"
                    value={userCount}
                    icon={Users}
                    description="Soldados Registrados"
                />
                <StatCard
                    title="Impacto Visual"
                    value={totalViews}
                    icon={Eye}
                    description="Vistas Totales (Est.)"
                />
                <StatCard
                    title="Tesorería"
                    value={`${moneyCount._sum.amount || 0} MUN`}
                    icon={CreditCard}
                    description="Munición Circulante"
                    color="text-yellow-500"
                />
            </div>
        </div>
    )
}
