
import { db } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

export const dynamic = 'force-dynamic'

export default async function NewsArticlePage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params
    const news = await db.news.findUnique({
        where: { slug: params.slug }
    })

    if (!news) return notFound()

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Image */}
            <div className="relative w-full h-[60vh]">
                <img
                    src={news.image || '/placeholder.png'}
                    alt={news.title}
                    className="w-full h-full object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute top-24 left-6 md:left-12">
                    <Link href="/news">
                        <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-black uppercase font-mono font-bold rounded-none flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" /> Volver a InfoWar
                        </Button>
                    </Link>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-5xl mx-auto">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="bg-primary text-white font-black uppercase px-3 py-1 font-mono text-sm tracking-wider">
                            Informe Confidencial
                        </span>
                        <div className="flex items-center gap-2 text-zinc-300 font-mono text-sm uppercase">
                            <Clock className="h-4 w-4" />
                            {format(new Date(news.createdAt), "d MMMM yyyy", { locale: es })}
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase font-mono leading-tight tracking-tighter shadow-black drop-shadow-lg">
                        {news.title}
                    </h1>
                </div>
            </div>

            {/* Content */}
            <article className="max-w-4xl mx-auto px-6 py-12 md:py-20">
                <div className="prose prose-invert prose-lg md:prose-xl font-serif leading-relaxed text-zinc-300 prose-headings:font-mono prose-headings:font-bold prose-headings:uppercase prose-p:mb-6 prose-strong:text-white">
                    {/* Simple rendering for now, assuming plain text or basic markdown */}
                    <p className="whitespace-pre-wrap first-letter:text-7xl first-letter:font-black first-letter:text-white first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
                        {news.content}
                    </p>
                </div>

                {/* Footer Actions */}
                <div className="mt-16 pt-8 border-t border-zinc-800 flex justify-between items-center">
                    <div className="text-zinc-500 font-mono uppercase text-sm">
                        Fin del Informe
                    </div>
                    <div className="flex gap-4">
                        <Button variant="secondary" className="font-mono uppercase font-bold rounded-none">
                            <Share2 className="mr-2 h-4 w-4" /> Difundir
                        </Button>
                    </div>
                </div>
            </article>

            {/* Related/More News (Mockup) */}
            <div className="border-t-4 border-zinc-900 bg-zinc-950 py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-2xl font-black text-zinc-700 uppercase font-mono mb-8 tracking-widest">
                        Otros Informes Clasificados
                    </h3>
                    {/* We could fetch more news here, for now static link back */}
                    <Link href="/news" className="text-primary hover:underline font-mono uppercase text-lg font-bold">
                        &rarr; Ver todos los archivos
                    </Link>
                </div>
            </div>
        </div>
    )
}
