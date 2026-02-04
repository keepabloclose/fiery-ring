
import { db } from '@/lib/db'
import { auth } from '@/auth'
import { getSubscriptionPlans } from '@/actions/billing'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import { SubscriptionCard } from '@/components/feature/subscription-card'

export const dynamic = 'force-dynamic'

export default async function RanksPage() {
    const session = await auth()
    const plans = await getSubscriptionPlans()

    return (
        <div className="min-h-screen bg-black pt-24 px-6 md:px-12 pb-12">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header */}
                <div className="border-b-4 border-white pb-6 text-center">
                    <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter font-mono">
                        ALISTAMIENTO
                    </h1>
                    <p className="text-xl text-primary font-mono mt-2 uppercase tracking-widest">
                        Elige tu papel en la resistencia
                    </p>
                </div>

                {/* Plans Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan) => (
                        <SubscriptionCard key={plan.id} plan={plan} />
                    ))}
                </div>

                <div className="text-center pt-12 border-t border-zinc-900">
                    <p className="text-zinc-500 font-mono text-sm uppercase">
                        * Todos los fondos se destinan directamente a las operaciones de Legado. Sin intermediarios.
                    </p>
                </div>

                <div className="border-2 border-dashed border-zinc-800 p-8 text-center bg-zinc-900/30">
                    <h3 className="text-2xl font-bold text-white uppercase font-mono mb-4">Centro de Reclutamiento</h3>
                    <p className="text-zinc-400 font-mono mb-6 max-w-2xl mx-auto">
                        La resistencia crece gracias a ti. Comparte tu código de reclutamiento y recibe recompensas por cada soldado que se aliste.
                    </p>
                    <ReferralCard />
                </div>
            </div>
        </div>
    )
}

async function ReferralCard() {
    const { getReferralCode } = await import('@/actions/referral')
    const code = await getReferralCode()

    if (!code) return (
        <Button variant="outline" className="border-2 font-mono uppercase">Inicia sesión para reclutar</Button>
    )

    return (
        <div className="inline-flex flex-col items-center gap-2">
            <span className="text-xs text-zinc-500 uppercase font-bold">Tu Código</span>
            <div className="bg-black border-2 border-primary text-primary px-6 py-3 text-3xl font-black font-mono tracking-widest select-all cursor-pointer">
                {code}
            </div>
        </div>
    )
}
