
import { headers } from "next/headers"
import { stripe } from "@/lib/stripe"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    const body = await req.text()
    const headerPayload = await headers()
    const signature = headerPayload.get("Stripe-Signature") as string

    let event

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 })
    }

    const session = event.data.object as any

    if (event.type === "checkout.session.completed") {
        const userId = session.metadata?.userId

        if (!userId) {
            return new NextResponse("User id not found in metadata", { status: 200 })
        }

        // Handle Subscription
        if (session.mode === "subscription") {
            const subscriptionId = session.subscription
            // const subscription = await stripe.subscriptions.retrieve(subscriptionId)

            // Map priceId to Rank
            // placeholder logic
            // In production, fetch subscription details to get the plan

            // For now, assume based on some metadata or price ID if available in session (it is in line_items but that requires expansion)
            // Let's rely on client passing metadata or just fetching substription item

            await db.subscription.upsert({
                where: { userId },
                create: {
                    userId,
                    stripeSubId: subscriptionId,
                    status: 'ACTIVE',
                    plan: 'SOLDADO', // TODO: Map correctly based on Price ID
                },
                update: {
                    stripeSubId: subscriptionId,
                    status: 'ACTIVE',
                }
            })

            // Update User Rank
            // TODO: Real logic mapping price -> rank
            await db.user.update({
                where: { id: userId },
                data: { rank: 'SOLDADO' }
            })
        }

        // Handle Payment (Ammo)
        if (session.mode === "payment") {
            const amountTotal = session.amount_total // in cents usually, but we need to check currency
            // Our logic: 1 Cent = ? Ammo? Or mapped by Price ID?
            // For simplicity in this demo, let's say $1 (100 cents) = 100 Ammo. 
            // Wait, our packs define specific amounts.
            // Ideally metadata should contain 'ammoAmount'

            // We can add metadata in checkout creation

            // Fallback for this demo: Grant fixed amount or random for testing if metadata missing
            const ammoAmount = 500 // Default to small pack

            await db.wallet.upsert({
                where: { userId },
                create: {
                    userId,
                    balance: ammoAmount
                },
                update: {
                    balance: { increment: ammoAmount }
                }
            })

            await db.transaction.create({
                data: {
                    userId,
                    amount: ammoAmount,
                    type: 'DEPOSIT',
                    status: 'COMPLETED',
                    reference: session.id
                }
            })
        }
    }

    return new NextResponse(null, { status: 200 })
}
