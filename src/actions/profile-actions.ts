'use server'

import { db } from '@/lib/db'
import { auth } from '@/auth'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
    const session = await auth()
    if (!session || !session.user.id) return { error: 'No autorizado' }

    const name = formData.get('name') as string

    if (!name || name.length < 3) {
        return { error: 'El nombre debe tener al menos 3 caracteres' }
    }

    try {
        await db.user.update({
            where: { id: session.user.id },
            data: { name }
        })
        revalidatePath('/profile')
        return { success: true }
    } catch (e) {
        return { error: 'Error al actualizar perfil' }
    }
}
