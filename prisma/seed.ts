import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Create Admin User
    const admin = await prisma.user.upsert({
        where: { email: 'admin@legado.com' },
        update: {},
        create: {
            email: 'admin@legado.com',
            name: 'Admin Legado',
            password: 'admin', // In production use hashed password
            role: 'ADMIN',
        },
    })

    // Seed Trending Videos (VOD)
    const vods = [
        // Section: Nuevos Lanzamientos
        { title: 'La Familia Es Primero', image: 'https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
        { title: 'Nuestra Fe Inquebrantable', image: 'https://images.unsplash.com/photo-1507643179173-39dbda0139b8?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
        { title: 'El Campo No Se Vende', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },

        // Section: Actualidad y Política
        { title: 'La Verdad Sobre la Educación', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
        { title: 'Economía: Mitos y Realidades', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' },
        { title: 'Inseguridad en las Fronteras', image: 'https://images.unsplash.com/photo-1455383533810-6c70014a04ab?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4' },

        // Section: Historia y Cultura
        { title: 'Raíces Olvidadas', image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' },
        { title: 'Arquitectura Sagrada', image: 'https://images.unsplash.com/photo-1548625361-bd86d99b244d?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' },
        { title: 'Música de Nuestros Abuelos', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4' },

        // Section: Entrevistas
        { title: 'Voces de Libertad #1', image: 'https://images.unsplash.com/photo-1576158676284-475fdef66e74?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
        { title: 'El Futuro de la Nación', image: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4' },
        { title: 'Conversaciones Sin Censura', image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4' },

        // Extras
        { title: 'Documental: Tierra Fértil', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80', video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4' },
    ]

    for (const v of vods) {
        await prisma.video.create({
            data: {
                title: v.title,
                thumbnail: v.image,
                url: v.video,
                userId: admin.id,
                published: true,
                views: Math.floor(Math.random() * 50000) + 1000,
                description: `Una mirada profunda a ${v.title}. Descubre la verdad que otros no quieren contar. Únete a la conversación en los comentarios.`
            }
        })
    }

    // Seed Shorts (Vertical Content)
    const shorts = [
        {
            description: 'El valor del trabajo duro. 💪 #Tradición',
            src: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        },
        {
            description: 'Defendamos la inocencia. 🚫📚 #Familia',
            src: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
        },
        {
            description: 'No olvides de dónde vienes. 🌳 #Raices',
            src: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
        {
            description: 'La fe mueve montañas. 🙏 #Esperanza',
            src: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        },
        {
            description: 'Libertad de expresión ante todo. 🗣️ #Libertad',
            src: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        }
    ]

    for (const s of shorts) {
        await prisma.video.create({
            data: {
                title: 'Legado Short',
                description: `${s.description} #Familia`, // Ensure tag for filtering
                url: s.src,
                thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
                userId: admin.id,
                published: true,
                views: Math.floor(Math.random() * 100000)
            }
        })
    }

    // Seed News (InfoWar Style)
    const newsItems = [
        {
            title: 'ALERT: The Cashless Society is Here',
            content: 'They want to track every penny you spend. Learn how to protect your assets before it is too late.',
            slug: 'alert-cashless-society',
            image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=800&q=80'
        },
        {
            title: 'Hidden History: What They Didnt Teach You',
            content: 'The history books have been rewritten. We uncover the truth about our nations founding and the values that made it great.',
            slug: 'hidden-history-revealed',
            image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&q=80'
        },
        {
            title: 'Survival Guide: Preparedness for 2026',
            content: 'Supply chains are fragile. Here is the ultimate guide to stocking up on essentials for the coming storm.',
            slug: 'survival-guide-2026',
            image: 'https://images.unsplash.com/photo-1534237710431-e2fc698436d5?w=800&q=80'
        }
    ]

    for (const item of newsItems) {
        await prisma.news.upsert({
            where: { slug: item.slug },
            update: {},
            create: item
        })
    }

    // Seed Products (Nucleo Nacional - Ultra Invicta)
    const products = [
        {
            name: 'Camiseta Oficial "Núcleo Nacional"',
            description: 'Camiseta de algodón premium con el escudo oficial. Viste la identidad.',
            price: 24.95,
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
            stock: 100
        },
        {
            name: 'Sudadera Oficial Núcleo Nacional',
            description: 'Sudadera negra con capucha y diseño táctico. Protección contra el frío y el olvido.',
            price: 49.95,
            image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
            stock: 75
        },
        {
            name: 'Bandera de Núcleo Nacional (150x90 cm)',
            description: 'Bandera oficial de gran formato. Símbolo de unidad y resistencia.',
            price: 19.95,
            image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&q=80',
            stock: 50
        },
        {
            name: 'Balaclava Táctica',
            description: 'Máscara táctica transpirable. Identidad protegida, misión clara.',
            price: 14.95,
            image: 'https://images.unsplash.com/photo-1543536448-d209d2d159d4?w=800&q=80',
            stock: 200
        },
        {
            name: 'Polo Oficial - Núcleo Nacional',
            description: 'Polo negro bordado. Elegancia y firmeza en cada detalle.',
            price: 29.95,
            image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80',
            stock: 80
        }
    ]

    for (const p of products) {
        await prisma.product.create({
            data: p
        })
    }

    // Seed Gifts (Donations)
    const gifts = [
        { name: 'Botiquín', cost: 100, icon: '💊', animation: 'heal-effect' },
        { name: 'Munición', cost: 500, icon: '📦', animation: 'ammo-drop' },
        { name: 'Granada', cost: 1000, icon: '💣', animation: 'explosion' },
        { name: 'Ataque Aéreo', cost: 5000, icon: '✈️', animation: 'airstrike' },
        { name: 'Bandera Legado', cost: 10000, icon: '🚩', animation: 'flag-wave' }
    ]

    for (const g of gifts) {
        await prisma.gift.create({ data: g })
    }

    console.log('Seeding finished with extended library (News & Shop - Nucleo Nacional & Gifts).')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
