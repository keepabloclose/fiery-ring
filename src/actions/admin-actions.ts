'use server'

import { db } from '@/lib/db'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

async function checkAdmin() {
    const session = await auth()
    if (!session || session.user.role !== 'ADMIN') {
        redirect('/')
    }
}

export async function getAdminUsers() {
    await checkAdmin()
    return await db.user.findMany({
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            rank: true,
            createdAt: true,
            affiliationCode: true
        }
    })
}

export async function getInvitationCodes() {
    await checkAdmin()
    return await db.invitationCode.findMany({
        orderBy: { createdAt: 'desc' }
    })
}

export async function generateCode(code: string, maxUses: number) {
    await checkAdmin()
    try {
        await db.invitationCode.create({
            data: {
                code,
                maxUses
            }
        })
        return { success: true }
    } catch (e) {
        return { error: 'Error creando código. ¿Quizás ya existe?' }
    }
}
