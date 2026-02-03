import { getShorts } from '@/actions/video-actions'
import { ShortPlayer } from '@/components/shorts/short-player'

export default async function ShortsPage() {
    const shorts = await getShorts()

    return (
        <div className="flex justify-center bg-black min-h-screen pt-4 pb-20">
            <div className="w-full max-w-md space-y-8 snap-y snap-mandatory h-[calc(100vh-80px)] overflow-y-scroll scrollbar-hide">
                {shorts.map((short) => (
                    <ShortPlayer
                        key={short.id}
                        id={parseInt(short.id) || 1} // Hack for ShortPlayer expecting number id for now
                        user="user_legado" // Placeholder user
                        description={short.description || short.title}
                        src={short.url}
                        likes="1.2K"
                        comments="100"
                    />
                ))}

                {shorts.length === 0 && (
                    <div className="h-full flex items-center justify-center text-white">
                        <p>No hay shorts disponibles aún.</p>
                    </div>
                )}

                {/* Loader at bottom */}
                <div className="h-20 flex items-center justify-center text-muted-foreground snap-center">
                    <p className="text-sm">Legado - Fin del feed</p>
                </div>
            </div>
        </div>
    )
}
