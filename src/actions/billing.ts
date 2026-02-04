'use server'

import { auth } from "@/auth"
import { db } from "@/lib/db"
import { stripe } from "@/lib/stripe"
import { redirect } from "next/navigation"

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export async function createCheckoutSession(priceId: string, mode: 'payment' | 'subscription', metadata: any = {}) {
    const session = await auth()
    if (!session?.user?.email) {
        throw new Error("Unauthorized")
    }

    const user = await db.user.findUnique({
        where: { email: session.user.email }
    })

    if (!user) throw new Error("User not found")

    // Casting to any because TS server hasn't picked up the new schema field yet
    let customerId = (user as any).stripeCustomerId

    // Create Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
        customer: customerId || undefined,
        customer_email: customerId ? undefined : user.email,
        line_items: [
            {
                price: priceId,
                quantity: 1,
            },
        ],
        mode: mode,
        success_url: `${BASE_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${BASE_URL}/billing/cancel`,
        metadata: {
            userId: user.id,
            ammoAmount: mode === 'payment' ? 500 : undefined, // Placeholder logic, should come from arg
            ...metadata
        },
    })

    if (checkoutSession.url) {
        redirect(checkoutSession.url)
    }
}

export async function getAmmoPackages() {
    return [
        { id: 'ammo_small', name: 'Caja de Munición (500)', amount: 500, price: 4.99, priceId: 'price_H5ggYJDqBo' }, // Placeholder IDs
        { id: 'ammo_medium', name: 'Cajón de Suministros (1200)', amount: 1200, price: 9.99, priceId: 'price_H5ggYJDqBp' },
        { id: 'ammo_large', name: 'Arsenal Completo (3000)', amount: 3000, price: 24.99, priceId: 'price_H5ggYJDqBq' },
    ]
}

export async function getSubscriptionPlans() {
    return [
        { id: 'plan_soldado', name: 'SOLDADO', rank: 'SOLDADO', price: 4.99, features: ['Emotes Exclusivos', 'Rango Chat'], priceId: 'price_Sub1' },
        { id: 'plan_veterano', name: 'VETERANO', rank: 'VETERANO', price: 9.99, features: ['Acceso Anticipado', 'Rango Plata'], priceId: 'price_Sub2' },
        { id: 'plan_elite', name: 'ELITE', rank: 'COMANDANTE', price: 19.99, features: ['Moderación', 'Contacto Directo', 'Rango Oro'], priceId: 'price_Sub3' },
    ]
}
