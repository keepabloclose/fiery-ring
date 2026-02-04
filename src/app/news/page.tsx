
import { db } from '@/lib/db'
import Link from 'next/link'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export const dynamic = 'force-dynamic'

export default async function NewsPage() {
    let news: any[] = []
    try {
        news = await db.news.findMany({
            orderBy: { createdAt: 'desc' },
            where: { published: true }
        })
    } catch (error) {
        console.error("Error loading news:", error)
    }

    return (
        <div className="min-h-screen bg-black pt-24 px-6 md:px-12 pb-12">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header Brutalista */}
                <div className="border-b-4 border-white pb-6">
                    <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter font-mono">
                        INFOWAR
                    </h1>
                    <p className="text-xl text-primary font-mono mt-2 uppercase tracking-widest">
                        La verdad sin filtros
                    </p>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {news.map((item) => (
                        <Link href={`/news/${item.slug}`} key={item.id} className="group border-2 border-zinc-800 hover:border-primary bg-zinc-950 transition-colors duration-300 flex flex-col h-full cursor-pointer">
                            <div className="aspect-video w-full overflow-hidden border-b-2 border-zinc-800 group-hover:border-primary relative">
                                <img
                                    src={item.image || '/placeholder.png'}
                                    alt={item.title}
                                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                                />
                                <div className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 font-mono uppercase">
                                    CONFIDENCIAL
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <h2 className="text-2xl font-bold text-white mb-4 font-mono uppercase leading-tight group-hover:text-primary transition-colors">
                                    {item.title}
                                </h2>
                                <p className="text-zinc-400 font-mono text-sm line-clamp-3 mb-6 flex-1">
                                    {item.content}
                                </p>
                                <Button className="w-full rounded-none border-2 border-white bg-transparent text-white hover:bg-white hover:text-black font-bold uppercase font-mono group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">
                                    LEER INFORME COMPLETO
                                </Button>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}
