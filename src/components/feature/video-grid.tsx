'use client'

import { Play, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface Video {
    id: string
    title: string
    thumbnail: string | null
    url: string
}

interface VideoGridProps {
    title: string
    videos: Video[]
}

export function VideoPoster({ id, title, image }: { id: string; title: string; image: string }) {
    return (
        <Link href={`/watch/${id}`} className="block group">
            <div className="relative cursor-pointer transition-all duration-300 group-hover:scale-105 group-hover:z-10 h-40 w-72 flex-shrink-0 bg-zinc-900 overflow-hidden border-2 border-transparent group-hover:border-primary">
                <img
                    src={image || '/placeholder.png'}
                    alt={title}
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-black via-black/40 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end">
                    <h3 className="text-sm font-bold text-white mb-2 line-clamp-2 uppercase tracking-wide">{title}</h3>
                    <div className="flex gap-2">
                        <Button size="sm" variant="default" className="h-8 w-8 p-0 border-2 border-white">
                            <Play className="h-4 w-4 fill-current" />
                        </Button>
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 border-2 border-white">
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export function VideoGrid({ title, videos }: VideoGridProps) {
    return (
        <section>
            <h2 className="mb-4 text-xl font-semibold text-white">{title}</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {videos.map((video) => (
                    <VideoPoster
                        key={video.id}
                        id={video.id}
                        title={video.title}
                        image={video.thumbnail!}
                    />
                ))}
            </div>
        </section>
    )
}
