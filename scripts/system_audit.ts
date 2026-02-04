
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const BASE_URL = 'http://localhost:3000'

async function checkRoute(path: string, name: string) {
    try {
        const start = performance.now()
        const res = await fetch(`${BASE_URL}${path}`)
        const duration = (performance.now() - start).toFixed(2)

        if (res.status === 200) {
            console.log(`[PASS] Route ${name} (${path}) is UP (${duration}ms)`)
            return true
        } else {
            console.error(`[FAIL] Route ${name} (${path}) returned ${res.status}`)
            return false
        }
    } catch (error) {
        console.error(`[FAIL] Route ${name} (${path}) failed to connect:`, error)
        return false
    }
}

async function auditDatabase() {
    console.log('\n--- DATABASE INTEGRITY AUDIT ---')

    // 1. Users
    const userCount = await prisma.user.count()
    if (userCount > 0) {
        console.log(`[PASS] Users Found: ${userCount}`)
    } else {
        console.error(`[FAIL] No Users found in DB. Seeding missing?`)
    }

    // 2. Videos
    const videoCount = await prisma.video.count()
    if (videoCount > 0) {
        console.log(`[PASS] Videos Found: ${videoCount}`)
    } else {
        console.error(`[FAIL] No Videos found in DB.`)
    }

    // 3. News
    const newsCount = await prisma.news.count()
    if (newsCount > 0) {
        console.log(`[PASS] News Articles Found: ${newsCount}`)
    } else {
        console.warn(`[WARN] No News Articles found. Section might be empty.`)
    }

    // 4. Products
    const productCount = await prisma.product.count()
    if (productCount > 0) {
        console.log(`[PASS] Products Found: ${productCount}`)
    } else {
        console.warn(`[WARN] No Products found. Store might be empty.`)
    }

    // 5. System Settings
    const settings = await prisma.systemSettings.findUnique({ where: { id: 'settings' } })
    if (settings) {
        console.log(`[PASS] System Settings initialized. Live Mode: ${settings.isLive}`)
    } else {
        console.error(`[FAIL] System Settings NOT initialized. Admin panel might crash.`)
    }

    // 6. Relationships
    const orphanedVideos = await prisma.video.count({ where: { userId: 'non-existent' } }) // Should be 0 checking logically but here checking valid FK is handled by prisma usually. 
    // Let's check for videos without user (should be impossible due to schema but good to check via Relation count)
    // Actually simpler: Check if we have comments
    const commentCount = await prisma.comment.count()
    console.log(`[INFO] Total Comments: ${commentCount}`)

    const txCount = await prisma.transaction.count()
    console.log(`[INFO] Total Transactions: ${txCount}`)
}

async function auditRoutes() {
    console.log('\n--- ROUTE AVAILABILITY AUDIT ---')
    await checkRoute('/', 'Home Page')
    await checkRoute('/news', 'News Section')
    await checkRoute('/shop', 'Shop Section')
    await checkRoute('/ranks', 'Ranks Page')
    await checkRoute('/admin', 'Admin Login/Dashboard') // might redirect
}

async function main() {
    console.log('STARTING SYSTEM AUDIT...')
    console.log('Target: ' + BASE_URL)

    try {
        await auditDatabase()
        await auditRoutes()
    } catch (e) {
        console.error("Audit Fatal Error:", e)
    } finally {
        await prisma.$disconnect()
        console.log('\nAUDIT COMPLETE.')
    }
}

main()
