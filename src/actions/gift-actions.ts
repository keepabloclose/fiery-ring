'use server'

import { auth } from "@/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function sendGift(giftId: string, videoId: string) {
    const session = await auth()
    if (!session?.user) throw new Error("Unauthorized")

    const user = await db.user.findUnique({
        where: { email: session.user.email! },
        include: { wallet: true }
    })

    if (!user || !user.wallet) throw new Error("Wallet not found")

    const gift = await db.gift.findUnique({
        where: { id: giftId }
    })

    if (!gift) throw new Error("Gift not found")

    if (user.wallet.balance < gift.cost) {
        throw new Error("Insufficient Ammo")
    }

    // Process Transaction (Atomic ideally)
    await db.$transaction([
        // Deduct Balance
        db.wallet.update({
            where: { userId: user.id },
            data: { balance: { decrement: gift.cost } }
        }),
        // Create Transaction Record
        db.transaction.create({
            data: {
                userId: user.id,
                amount: -gift.cost,
                type: 'GIFT',
                status: 'COMPLETED',
                reference: `${gift.name} to video ${videoId}`
            }
        }),
        // Post Comment as Alert (Simulating Chat Alert)
        db.comment.create({
            data: {
                text: `🎁 HA ENVIADO: ${gift.name} ${gift.icon || ''}`,
                userId: user.id,
                videoId: videoId
            }
        })
    ])

    revalidatePath(`/watch/${videoId}`)
    return { success: true, newBalance: user.wallet.balance - gift.cost }
}

export async function getGifts() {
    return await db.gift.findMany()
}
