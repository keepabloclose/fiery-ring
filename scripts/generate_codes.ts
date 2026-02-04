
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const codes = [
        { code: 'FUNDADOR2026', maxUses: 100 },
        { code: 'RESISTENCIA', maxUses: 50 },
        { code: 'LIBERTAD', maxUses: 25 },
        { code: 'VIP-ACCESS', maxUses: 5 }
    ]

    console.log('Generating Invitation Codes...')

    for (const item of codes) {
        try {
            await prisma.invitationCode.upsert({
                where: { code: item.code },
                update: { maxUses: item.maxUses },
                create: {
                    code: item.code,
                    maxUses: item.maxUses
                }
            })
            console.log(`[OK] Code Generated: ${item.code} (Max uses: ${item.maxUses})`)
        } catch (e) {
            console.error(`[ERROR] Failed to generate ${item.code}:`, e)
        }
    }
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
