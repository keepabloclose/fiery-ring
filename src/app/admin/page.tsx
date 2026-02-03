import { db } from "@/lib/db"
import { Video, Users, Eye } from "lucide-react"

async function StatCard({ title, value, icon: Icon, description }: any) {
    return (
        <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-zinc-400">{title}</h3>
                <Icon className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{value}</div>
            <p className="text-xs text-zinc-500">{description}</p>
        </div>
    )
}

export default async function AdminDashboard() {
    const videoCount = await db.video.count()
    const userCount = await db.user.count()

    // Mock views calculation for now as we don't track views efficiently yet
    const totalViews = "45.2K"

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
                <p className="text-zinc-400 mt-2">Bienvenido al panel de control de Legado.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Videos Totales"
                    value={videoCount}
                    icon={Video}
                    description="Contenido disponible en la plataforma"
                />
                <StatCard
                    title="Usuarios"
                    value={userCount}
                    icon={Users}
                    description="Usuarios registrados"
                />
                <StatCard
                    title="Vistas Totales"
                    value={totalViews}
                    icon={Eye}
                    description="Visualizaciones en los últimos 30 días"
                />
            </div>
        </div>
    )
}
