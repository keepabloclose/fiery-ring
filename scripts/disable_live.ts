
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Disabling Live Mode...')
    await prisma.systemSettings.update({
        where: { id: 'settings' },
        data: { isLive: false }
    })
    console.log('[OK] Live Mode Disabled. Layout should return to Normal Hero.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
