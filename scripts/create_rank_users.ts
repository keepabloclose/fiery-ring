
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const ranks = ['NOVATO', 'SOLDADO', 'VETERANO', 'COMANDANTE']
    const password = 'password123'

    console.log('Seeding Rank Users...')

    for (const rank of ranks) {
        const email = `test_${rank.toLowerCase()}@legado.com`
        const name = `Agente ${rank}`

        try {
            const user = await prisma.user.upsert({
                where: { email },
                update: { rank }, // Ensure rank is correct if user exists
                create: {
                    email,
                    name,
                    password,
                    role: 'USER',
                    rank,
                    wallet: {
                        create: {
                            balance: 1000 // Give them some ammo
                        }
                    }
                }
            })
            console.log(`[OK] User created/updated: ${email} (${rank})`)
        } catch (e) {
            console.error(`[ERROR] Failed to create ${email}:`, e)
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
