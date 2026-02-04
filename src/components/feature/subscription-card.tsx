'use client'

import { Button } from '@/components/ui/button'
import { Check, Loader2 } from 'lucide-react'
import { createCheckoutSession } from '@/actions/billing'
import { useState } from 'react'

interface Plan {
    id: string
    name: string
    price: number
    features: string[]
    priceId: string
}

export function SubscriptionCard({ plan }: { plan: Plan }) {
    const [loading, setLoading] = useState(false)

    async function handleSubscribe() {
        setLoading(true)
        try {
            await createCheckoutSession(plan.priceId, 'subscription')
        } catch (error) {
            console.error(error)
            setLoading(false)
        }
    }

    return (
        <div className="group border-2 border-zinc-800 hover:border-primary bg-zinc-950 p-8 flex flex-col items-center text-center transition-all hover:scale-105 active:scale-95 duration-300">
            <h2 className="text-3xl font-bold text-white uppercase font-mono mb-2">
                {plan.name}
            </h2>
            <div className="text-5xl font-black text-white font-mono mb-6">
                ${plan.price}<span className="text-lg text-zinc-500">/MES</span>
            </div>

            <ul className="space-y-4 mb-8 flex-1 w-full text-left">
                {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-white font-mono uppercase text-sm">
                        <div className="h-5 w-5 bg-primary/20 flex items-center justify-center border border-primary">
                            <Check className="h-3 w-3 text-primary" />
                        </div>
                        {feature}
                    </li>
                ))}
            </ul>

            <Button
                onClick={handleSubscribe}
                disabled={loading}
                className="w-full rounded-none border-2 border-white bg-transparent text-white hover:bg-white hover:text-black font-bold uppercase font-mono py-6 text-lg tracking-wider"
            >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'UNIRSE AHORA'}
            </Button>
        </div>
    )
}
