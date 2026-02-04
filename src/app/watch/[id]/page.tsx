
import { VideoPlayer } from '@/components/ui/video-player'
import { getVideoById, getRelatedVideos, getComments } from '@/actions/video-actions'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ThumbsUp, MessageCircle, Share2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CommentsSection } from '@/components/feature/comments-section'
import { auth } from '@/auth'
import { db } from '@/lib/db'
import { getGifts } from '@/actions/gift-actions'

export default async function WatchPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params
    const video = await getVideoById(params.id) as any // Quick type cast for include
    if (!video) return notFound()

    const relatedVideos = await getRelatedVideos(params.id)
    const comments = await getComments(params.id)
    const gifts = await getGifts()

    // Auth & Permissions Check
    const session = await auth()
    let userRank = 'NOVATO'
    let userWallet = null

    if (session?.user?.email) {
        const user = await db.user.findUnique({
            where: { email: session.user.email },
            include: { wallet: true }
        })
        userRank = user?.rank || 'NOVATO'
        userWallet = user?.wallet
    }

    // Rank Hierarchy Map
    const ranks = ['NOVATO', 'SOLDADO', 'VETERANO', 'COMANDANTE', 'ADMIN']
    const videoRankIndex = ranks.indexOf(video.minRank || 'NOVATO')
    const userRole = session?.user?.role || 'USER'
    const userRankIndex = ranks.indexOf(userRole === 'ADMIN' ? 'ADMIN' : userRank)
    const isAdmin = userRole === 'ADMIN'

    // If Access Denied
    if (!isAdmin && userRankIndex < videoRankIndex) {
        return (
            <div className="min-h-screen bg-black pt-24 px-6 flex flex-col items-center justify-center text-center">
                <div className="border-4 border-red-600 p-12 max-w-2xl bg-red-950/20">
                    <h1 className="text-6xl font-black text-red-600 uppercase font-mono mb-6">ACCESO DENEGADO</h1>
                    <p className="text-white font-mono text-xl mb-8 uppercase tracking-widest">
                        Este contenido está clasificado para rango <span className="font-bold text-red-500">{video.minRank}</span>.
                    </p>
                    <div className="bg-black border border-red-900 p-4 mb-8 font-mono text-zinc-500 text-sm">
                        Tu Rango Actual: <span className="text-white font-bold">{userRank}</span>
                    </div>
                    <Link href="/ranks">
                        <Button className="bg-red-600 hover:bg-red-700 text-white font-bold uppercase font-mono px-8 py-6 rounded-none border-2 border-red-400 text-lg">
                            MEJORAR RANGO
                        </Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-black pt-20 pb-10 px-4 md:px-12">
            <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-4">
                    {/* Player Container */}
                    <div className="aspect-video w-full overflow-hidden shadow-2xl border-2 border-white bg-zinc-900">
                        <VideoPlayer src={video.url} poster={video.thumbnail!} autoPlay />
                    </div>

                    {/* Desktop Title & Actions */}
                    <div className="space-y-4">
                        <h1 className="text-xl md:text-2xl font-bold text-white max-w-4xl leading-tight font-mono uppercase tracking-tight">
                            {video.title}
                        </h1>

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-primary flex items-center justify-center text-white font-bold border-2 border-white">
                                    {video.user?.name?.charAt(0).toUpperCase() || 'L'}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-sm md:text-base font-mono uppercase">{video.user?.name || 'Legado'}</h3>
                                    <p className="text-xs text-zinc-400 font-mono">120K soldados</p>
                                </div>
                                <Button variant="secondary" className="ml-4 bg-white text-black hover:bg-white/90 font-bold h-9 border-2 border-white">
                                    UNIRSE
                                </Button>
                            </div>

                            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                                <Button variant="secondary" className="bg-zinc-800 text-white hover:bg-zinc-700 border-2 border-white h-9">
                                    <ThumbsUp className="mr-2 h-4 w-4" />
                                    HONOR
                                </Button>
                                <Button variant="secondary" className="bg-zinc-800 text-white hover:bg-zinc-700 border-2 border-white h-9">
                                    <Share2 className="mr-2 h-4 w-4" />
                                    DIFUNDIR
                                </Button>
                                <Button variant="secondary" className="bg-zinc-800 text-white hover:bg-zinc-700 border-2 border-white h-9">
                                    <Plus className="mr-2 h-4 w-4" />
                                    ARCHIVAR
                                </Button>
                            </div>
                        </div>

                        {/* Description Box */}
                        <div className="bg-zinc-900/50 p-4 text-sm text-white/90 hover:bg-zinc-900 transition-colors cursor-pointer border-2 border-zinc-800 hover:border-white font-mono">
                            <div className="flex gap-4 mb-2 font-medium text-white/70">
                                <span>15K vistas</span>
                                <span>hace 2 horas</span>
                            </div>
                            <p className="whitespace-pre-wrap leading-relaxed">
                                {video.description || 'Sin descripción disponible.'}
                            </p>
                        </div>
                    </div>

                    {/* Comments */}
                    <div className="pt-6 border-t border-white/5">
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            {comments.length} Comentarios
                        </h3>
                        {/* Correctly passing props now */}
                        <CommentsSection videoId={video.id} initialComments={comments} wallet={userWallet} gifts={gifts} />
                    </div>
                </div>

                {/* Sidebar (Related) */}
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="text-lg font-bold text-white mb-4 lg:hidden">Sugerencias</h3>
                    {relatedVideos.map((related: any) => (
                        <Link key={related.id} href={`/watch/${related.id}`} className="flex gap-2 group cursor-pointer border border-transparent hover:border-zinc-800 hover:bg-zinc-900/50 p-2 transition-all">
                            <div className="relative w-40 h-24 flex-shrink-0 overflow-hidden border-2 border-transparent group-hover:border-primary">
                                <img src={related.thumbnail!} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                <span className="absolute bottom-1 right-1 bg-black px-1 text-[10px] text-white font-bold font-mono">4:20</span>
                            </div>
                            <div className="flex-1 min-w-0 py-1">
                                <h4 className="text-sm font-bold text-white line-clamp-2 leading-tight uppercase font-mono group-hover:text-primary transition-colors">
                                    {related.title}
                                </h4>
                                <p className="text-xs text-zinc-400 mt-1 font-mono uppercase">{related.user?.name || 'Legado'}</p>
                                <div className="flex items-center gap-1 text-[10px] text-zinc-500 mt-0.5 font-mono">
                                    <span>5K vistas</span>
                                    <span>•</span>
                                    <span>hace 1 día</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </div>
    )
}
