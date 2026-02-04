import { db } from '@/lib/db'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { Shield, Coins, Gift, TrendingUp, History, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { ProfileEditForm } from '@/components/feature/profile-edit-form'

export const dynamic = 'force-dynamic'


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

function TransactionRow({ tx }: { tx: any }) {
    const isPositive = tx.amount > 0
    return (
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 last:border-0 hover:bg-zinc-900/50 transition-colors">
            <div className="flex items-center gap-4">
                <div className={`h-8 w-8 flex items-center justify-center rounded-full ${isPositive ? 'bg-green-900/30 text-green-500' : 'bg-red-900/30 text-red-500'}`}>
                    {isPositive ? <TrendingUp className="h-4 w-4" /> : <Gift className="h-4 w-4" />}
                </div>
                <div>
                    <h4 className="text-white font-mono font-bold text-sm uppercase">{tx.type}</h4>
                    <p className="text-xs text-zinc-500 font-mono">{format(new Date(tx.createdAt), "d MMM yyyy, HH:mm", { locale: es })}</p>
                </div>
            </div>
            <div className={`font-mono font-bold ${isPositive ? 'text-green-500' : 'text-zinc-400'}`}>
                {isPositive ? '+' : ''}{tx.amount} MUN
            </div>
        </div>
    )
}

export default async function ProfilePage() {
    const session = await auth()

    if (!session?.user?.email) {
        redirect('/login')
    }

    const user = await db.user.findUnique({
        where: { email: session.user.email },
        include: {
            wallet: true,
            transactions: {
                orderBy: { createdAt: 'desc' },
                take: 5
            }
        }
    }) as any

    if (!user) redirect('/login')

    const rank = user.rank || 'NOVATO'
    const balance = user.wallet?.balance || 0
    const referralCode = user.referralCode || 'GENERAR'

    return (
        <div className="min-h-screen bg-black pt-24 pb-12 px-4 md:px-12">
            <div className="max-w-5xl mx-auto space-y-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-800 pb-8">
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase font-mono tracking-tighter mb-2">Expediente del Soldado</h1>
                        <div className="flex items-center gap-2 text-zinc-500 font-mono">
                            <User className="h-4 w-4" />
                            <span>ID: {user.id}</span>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <Link href="/ranks">
                            <Button variant="outline" className="border-2 font-mono uppercase font-bold hover:bg-zinc-900">
                                Mejorar Rango
                            </Button>
                        </Link>
                        <Link href="/recharge">
                            <Button className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold font-mono uppercase rounded-none border-2 border-yellow-500">
                                Recargar Munición
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Main Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard
                        title="Rango Actual"
                        value={rank}
                        icon={Shield}
                        description="Nivel de Acceso"
                        color="text-red-500"
                    />
                    <StatCard
                        title="Munición Disponible"
                        value={balance}
                        icon={Coins}
                        description="Saldo para Operaciones"
                        color="text-yellow-500"
                    />
                    <StatCard
                        title="Código de Reclutamiento"
                        value={referralCode}
                        icon={Hash}
                        description="Comparte y Gana"
                        color="text-blue-500"
                    />
                </div>

                {/* History Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Activity */}
                    <div className="lg:col-span-2 border-2 border-zinc-800 bg-zinc-950/50">
                        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
                            <h3 className="font-bold text-white uppercase font-mono flex items-center gap-2">
                                <History className="h-4 w-4" /> Historial de Operaciones
                            </h3>
                        </div>
                        <div className="divide-y divide-zinc-800">
                            {user.transactions && user.transactions.length > 0 ? (
                                user.transactions.map((tx: any) => (
                                    <TransactionRow key={tx.id} tx={tx} />
                                ))
                            ) : (
                                <div className="p-8 text-center text-zinc-500 font-mono uppercase text-sm">
                                    Sin actividad registrada.
                                </div>
                            )}
                        </div>
                        {user.transactions.length > 0 && (
                            <div className="p-4 bg-zinc-900/50 text-center">
                                <Button variant="ghost" className="text-zinc-400 hover:text-white font-mono text-xs uppercase">
                                    Ver Todo el Historial
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Side Info */}
                    <div className="space-y-6">
                        <div className="bg-zinc-900 p-6 border-l-4 border-primary">
                            <h4 className="font-bold text-white uppercase font-mono mb-2">Estado de la Misión</h4>
                            <p className="text-zinc-400 text-sm leading-relaxed font-mono">
                                Tu contribución es vital para la resistencia. Mantén tu rango actualizado y asegúrate de tener suficiente munición para apoyar a los creadores en el frente.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Configuration Section */}
                <div className="border-t border-zinc-800 pt-12">
                    <h2 className="text-2xl font-black text-white uppercase font-mono mb-6 flex items-center gap-3">
                        <User className="h-6 w-6 text-primary" /> Configuración de Identidad
                    </h2>
                    <div className="bg-zinc-950/50 border border-zinc-800 p-8">
                        <ProfileEditForm user={user} />
                    </div>
                </div>

                {/* Upgrade Section */}
                <div className="border-t border-zinc-800 pt-12" id="upgrade">
                    <h2 className="text-2xl font-black text-white uppercase font-mono mb-6 flex items-center gap-3">
                        <Shield className="h-6 w-6 text-primary" /> Ascenso de Rango
                    </h2>
                    <p className="text-zinc-400 font-mono mb-8 max-w-2xl">
                        Mejora tu nivel de autorización para acceder a contenido clasificado, descuentos en suministros y reconocimiento especial en la comunidad.
                    </p>

                    <UpgradeGrid currentRank={rank} />
                </div>
            </div>
        </div>
    )
}

async function UpgradeGrid({ currentRank }: { currentRank: string }) {
    const { getSubscriptionPlans } = await import('@/actions/billing')
    const { SubscriptionCard } = await import('@/components/feature/subscription-card')
    const plans = await getSubscriptionPlans()

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
                <div key={plan.id} className={plan.name === currentRank ? 'opacity-50 pointer-events-none grayscale' : ''}>
                    <SubscriptionCard plan={plan} />
                    {plan.name === currentRank && (
                        <div className="mt-2 text-center text-xs font-bold text-green-500 font-mono uppercase">
                            Rango Actual
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}

function Hash(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <line x1="4" x2="20" y1="9" y2="9" />
            <line x1="4" x2="20" y1="15" y2="15" />
            <line x1="10" x2="8" y1="3" y2="21" />
            <line x1="16" x2="14" y1="3" y2="21" />
        </svg>
    )
}
