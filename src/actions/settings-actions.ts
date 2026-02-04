'use server'

import { auth } from "@/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function getSystemSettings() {
    let settings = await db.systemSettings.findUnique({
        where: { id: 'settings' }
    })

    if (!settings) {
        settings = await db.systemSettings.create({
            data: { id: 'settings' }
        })
    }

    return settings
}

export async function updateStreamSettings(isLive: boolean, title?: string, url?: string) {
    const session = await auth()

    // Strict Admin Check
    if (session?.user?.role !== 'ADMIN') {
        throw new Error("Unauthorized: Commander Access Only")
    }

    await db.systemSettings.upsert({
        where: { id: 'settings' },
        update: {
            isLive,
            liveTitle: title,
            liveUrl: url,
        },
        create: {
            id: 'settings',
            isLive,
            liveTitle: title,
            liveUrl: url,
        }
    })

    revalidatePath('/')
    revalidatePath('/admin/stream')
    return { success: true }
}
