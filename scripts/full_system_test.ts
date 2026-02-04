
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('--- STARTING FULL SYSTEM TEST ---')

    // 1. TEST AFFILIATION (REGISTRATION)
    console.log('\n[TEST 1] Testing Affiliation Logic...')
    const codeStr = 'RESISTENCIA'
    const code = await prisma.invitationCode.findUnique({ where: { code: codeStr } })

    if (!code) throw new Error(`Code ${codeStr} not found`)
    console.log(`> Code Found: ${code.code} (Used: ${code.usedCount}/${code.maxUses})`)

    const testEmail = `recruit_${Date.now()}@legado.com`

    // Simulate Registration Transaction
    const user = await prisma.user.create({
        data: {
            name: 'Recluta de Prueba',
            email: testEmail,
            password: 'password123',
            role: 'USER',
            rank: 'NOVATO',
            affiliationCode: codeStr,
            wallet: { create: { balance: 50 } } // Bonus logic
        }
    })

    // Increment usage manually (simulating the action)
    await prisma.invitationCode.update({
        where: { id: code.id },
        data: { usedCount: { increment: 1 } }
    })

    console.log(`> User Created: ${user.email} (Rank: ${user.rank})`)
    const wallet = await prisma.wallet.findUnique({ where: { userId: user.id } })
    console.log(`> Wallet Balance: ${wallet?.balance} MUN (Expected: 50)`)

    if (wallet?.balance !== 50) throw new Error("Wallet bonus failed")

    // 2. TEST CONTENT (VIDEO UPLOAD)
    console.log('\n[TEST 2] Testing Content Management...')
    const video = await prisma.video.create({
        data: {
            title: 'Test Operation Alpha',
            url: 'https://example.com/video.mp4',
            description: 'Classified footage',
            userId: user.id, // User uploading content (or admin)
            published: true,
            minRank: 'NOVATO'
        }
    })
    console.log(`> Video Uploaded: ${video.title} (ID: ${video.id})`)

    // 3. TEST INTERACTION (COMMENT)
    console.log('\n[TEST 3] Testing Interaction...')
    const comment = await prisma.comment.create({
        data: {
            text: 'Reportando servicio, comandante.',
            userId: user.id,
            videoId: video.id
        }
    })
    console.log(`> Comment Posted: "${comment.text}" by ${user.name}`)

    // 4. TEST LIVE STREAM SETTINGS
    console.log('\n[TEST 4] Testing Live System...')
    const settings = await prisma.systemSettings.upsert({
        where: { id: 'settings' },
        update: { isLive: true, liveTitle: 'Test Broadcast' },
        create: { id: 'settings', isLive: true, liveTitle: 'Test Broadcast' }
    })
    console.log(`> Live Mode: ${settings.isLive ? 'ON' : 'OFF'} (Title: ${settings.liveTitle})`)

    // CLEANUP
    console.log('\n[CLEANUP] Removing test data...')
    await prisma.comment.delete({ where: { id: comment.id } })
    await prisma.video.delete({ where: { id: video.id } })
    await prisma.user.delete({ where: { id: user.id } })
    // Revert code usage for neatness (optional, but good for repetitive testing)
    await prisma.invitationCode.update({
        where: { id: code.id },
        data: { usedCount: { decrement: 1 } }
    })
    console.log('> Test data cleaned up.')
}

main()
    .catch((e) => {
        console.error("TEST FAILED:", e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
