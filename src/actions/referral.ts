
import { db } from '@/lib/db'
import { auth } from '@/auth'
import { nanoid } from 'nanoid'

export async function getReferralCode() {
    const session = await auth()
    if (!session?.user?.email) return null

    const user = await db.user.findUnique({
        where: { email: session.user.email }
    })

    if (!user) return null

    if (user.referralCode) return user.referralCode

    // Generate new code if missing
    const newCode = nanoid(8).toUpperCase()
    await db.user.update({
        where: { id: user.id },
        data: { referralCode: newCode }
    })

    return newCode
}
