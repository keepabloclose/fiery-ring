
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const users = await prisma.user.findMany({
        select: { email: true, password: true, role: true, rank: true }
    })
    console.log('--- USERS IN DB ---')
    users.forEach(u => console.log(`${u.email} | ${u.password} | ${u.role} | ${u.rank}`))
    console.log('-------------------')
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())
