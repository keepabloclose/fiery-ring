
import { auth } from '@/auth'
import { getAmmoPackages } from '@/actions/billing'
import { SubscriptionCard } from '@/components/feature/subscription-card' // Reuse or create new component?
import { Button } from '@/components/ui/button'
import { Zap } from 'lucide-react'
import { createCheckoutSession } from '@/actions/billing'
import { AmmoCard } from '@/components/feature/ammo-card'

export const dynamic = 'force-dynamic'

export default async function RechargePage() {
    const session = await auth()
    const packages = await getAmmoPackages()

    return (
        <div className="min-h-screen bg-black pt-24 px-6 md:px-12 pb-12">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header */}
                <div className="border-b-4 border-white pb-6 text-center">
                    <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter font-mono">
                        POLVORÍN
                    </h1>
                    <p className="text-xl text-primary font-mono mt-2 uppercase tracking-widest">
                        Reabastece tu munición para apoyar a la tropa
                    </p>
                </div>

                {/* Ammo Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {packages.map((pkg) => (
                        <AmmoCard key={pkg.id} pkg={pkg} />
                    ))}
                </div>
            </div>
        </div>
    )
}
