'use client'

import { Button } from '@/components/ui/button'
import { Loader2, Package } from 'lucide-react'
import { createCheckoutSession } from '@/actions/billing'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface AmmoPackage {
    id: string
    name: string
    amount: number
    price: number
    priceId: string
}

export function AmmoCard({ pkg }: { pkg: AmmoPackage }) {
    const [loading, setLoading] = useState(false)

    async function handleBuy() {
        setLoading(true)
        try {
            await createCheckoutSession(pkg.priceId, 'payment')
        } catch (error) {
            console.error(error)
            setLoading(false)
        }
    }

    return (
        <div className="group border-2 border-zinc-800 hover:border-yellow-500 bg-zinc-950 p-8 flex flex-col items-center text-center transition-all hover:scale-105 active:scale-95 duration-300">
            <div className="h-24 w-24 bg-zinc-900 rounded-full flex items-center justify-center border-2 border-zinc-700 mb-6 group-hover:bg-yellow-500/20 group-hover:border-yellow-500 transition-colors">
                <Package className="h-12 w-12 text-white group-hover:text-yellow-500" />
            </div>

            <h2 className="text-2xl font-bold text-white uppercase font-mono mb-2">
                {pkg.name}
            </h2>
            <div className="text-4xl font-black text-yellow-500 font-mono mb-6">
                {pkg.amount} <span className="text-sm text-white">MUNICIÓN</span>
            </div>

            <div className="text-xl font-bold text-white mb-8">
                ${pkg.price}
            </div>

            <Button
                onClick={handleBuy}
                disabled={loading}
                className={cn(
                    "w-full rounded-none border-2 border-white bg-transparent text-white hover:bg-white hover:text-black font-bold uppercase font-mono py-6 text-lg tracking-wider",
                    "group-hover:border-yellow-500 group-hover:text-yellow-500 group-hover:hover:bg-yellow-500 group-hover:hover:text-black"
                )}
            >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'RECARGAR'}
            </Button>
        </div>
    )
}
