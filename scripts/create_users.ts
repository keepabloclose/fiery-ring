
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Creating Test Users...')

    // Comandante
    await prisma.user.upsert({
        where: { email: 'test_comandante@legado.com' },
        update: {},
        create: {
            email: 'test_comandante@legado.com',
            name: 'Comandante Test',
            password: 'password123',
            role: 'USER',
            rank: 'COMANDANTE',
            xp: 5000,
            affiliationCode: 'RESISTANCE_LEADER'
        },
    })
    console.log('Created: Comandante')

    // Novato
    await prisma.user.upsert({
        where: { email: 'test_novato@legado.com' },
        update: {},
        create: {
            email: 'test_novato@legado.com',
            name: 'Recluta Test',
            password: 'password123',
            role: 'USER',
            rank: 'NOVATO',
            xp: 0,
            affiliationCode: 'NEW_BLOOD'
        },
    })
    console.log('Created: Novato')

    // Invitation Codes for testing
    await prisma.invitationCode.upsert({
        where: { code: 'RESISTENCIA' },
        update: {},
        create: { code: 'RESISTENCIA', maxUses: 100 }
    })
    console.log('Created: Invitation Code RESISTENCIA')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
