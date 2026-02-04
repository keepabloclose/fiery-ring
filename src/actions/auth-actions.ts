'use server'

import { db } from '@/lib/db'
import { redirect } from 'next/navigation'

export async function registerUser(prevState: any, formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const code = formData.get('code') as string

    if (!name || !email || !password || !code) {
        return { error: 'Todos los campos son obligatorios.' }
    }

    try {
        // 1. Validate Invitation Code
        const invitation = await db.invitationCode.findUnique({
            where: { code }
        })

        if (!invitation) {
            return { error: 'Código de afiliación inválido.' }
        }

        if (!invitation.active) {
            return { error: 'Este código ha sido desactivado por el mando.' }
        }

        if (invitation.usedCount >= invitation.maxUses) {
            return { error: 'Este código ha alcanzado su límite de reclutamiento.' }
        }

        // 2. Check if user already exists
        const existingUser = await db.user.findUnique({ where: { email } })
        if (existingUser) {
            return { error: 'Ya existe un afiliado con este correo.' }
        }

        // 3. Create User & Update Code Usage (Transaction)
        await db.$transaction([
            db.user.create({
                data: {
                    name,
                    email,
                    password, // Note: In a real app, hash this!
                    role: 'USER',
                    rank: 'NOVATO',
                    affiliationCode: code,
                    wallet: {
                        create: {
                            balance: 50 // Signing bonus
                        }
                    },
                    transactions: {
                        create: {
                            amount: 50,
                            type: 'REWARD',
                            status: 'COMPLETED',
                            reference: 'JOIN_BONUS'
                        }
                    }
                }
            }),
            db.invitationCode.update({
                where: { id: invitation.id },
                data: { usedCount: { increment: 1 } }
            })
        ])

    } catch (error) {
        console.error("Registration error:", error)
        return { error: 'Error interno del sistema de afiliación.' }
    }

    redirect('/api/auth/signin?callbackUrl=/profile')
}
