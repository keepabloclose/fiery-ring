import { createVideo } from "@/actions/video-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { redirect } from "next/navigation"

export default function NewVideoPage() {
    return (
        <div className="max-w-xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Nuevo Video</h1>
                <p className="text-zinc-400 text-sm">Añade contenido a Legado desde fuentes externas.</p>
            </div>

            <form
                action={async (formData) => {
                    "use server"
                    await createVideo(formData)
                    redirect('/admin/videos')
                }}
                className="space-y-4"
            >
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Título</label>
                    <Input name="title" required placeholder="Ej: La Verdad Oculta" className="bg-zinc-900 border-white/10 text-white" />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">URL del Video (MP4/Stream)</label>
                    <Input name="url" required placeholder="https://cdn.example.com/video.mp4" className="bg-zinc-900 border-white/10 text-white" />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">URL de Portada (Thumbnail)</label>
                    <Input name="thumbnail" placeholder="https://source.unsplash.com/..." className="bg-zinc-900 border-white/10 text-white" />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Descripción</label>
                    <textarea
                        name="description"
                        rows={4}
                        className="flex w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Descripción del video..."
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Categoría</label>
                    <select
                        name="category"
                        className="flex h-9 w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-1 text-sm text-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                        <option value="VOD">VOD (Home)</option>
                        <option value="SHORTS">Shorts (Feed Vertical)</option>
                    </select>
                </div>

                <div className="pt-4 flex gap-4">
                    <Button type="submit" className="w-full">
                        Publicar Video
                    </Button>
                </div>
            </form>
        </div>
    )
}
