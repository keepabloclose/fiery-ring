import { getAllVideos, deleteVideo } from "@/actions/video-actions"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Trash2, ExternalLink } from "lucide-react"

export default async function AdminVideosPage() {
    const videos = await getAllVideos()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Gestión de Videos</h1>
                    <p className="text-zinc-400 text-sm">Administra el catálogo de VOD y Shorts</p>
                </div>
                <Link href="/admin/videos/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Nuevo Video
                    </Button>
                </Link>
            </div>

            <div className="rounded-md border border-white/10 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-zinc-900/50 text-zinc-400 font-medium">
                        <tr>
                            <th className="px-4 py-3">Video</th>
                            <th className="px-4 py-3">Título</th>
                            <th className="px-4 py-3">Estado</th>
                            <th className="px-4 py-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {videos.map((video) => (
                            <tr key={video.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3 w-16">
                                    <div className="h-10 w-16 rounded bg-zinc-800 overflow-hidden relative">
                                        {video.thumbnail && <img src={video.thumbnail} alt="" className="h-full w-full object-cover" />}
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-white font-medium max-w-xs truncate">
                                    {video.title}
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${video.published ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                        {video.published ? 'Publicado' : 'Borrador'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link href={video.url} target="_blank">
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white">
                                                <ExternalLink className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <form action={async () => {
                                            "use server"
                                            await deleteVideo(video.id)
                                        }}>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500/70 hover:text-red-500 hover:bg-red-500/10">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {videos.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-zinc-500">
                                    No hay videos encontrados. Crea el primero.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
