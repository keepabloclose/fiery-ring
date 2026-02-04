'use client'

import { VideoPlayer } from '@/components/ui/video-player'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CircleDot, Volume2 } from 'lucide-react'
import Link from 'next/link'

export function LiveHero({ settings }: { settings: any }) {
    return (
        <div className="relative w-full aspect-video md:h-[85vh] bg-black border-b-4 border-red-600">
            {/* Player Container */}
            <div className="absolute inset-0">
                {settings.liveUrl ? (
                    <VideoPlayer src={settings.liveUrl} autoPlay />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-white font-mono bg-zinc-900">
                        Esperando señal de video...
                    </div>
                )}
            </div>

            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none">
                <div className="max-w-4xl space-y-4 pointer-events-auto">
                    <div className="flex items-center gap-3">
                        <Badge className="bg-red-600 text-white border-none animate-pulse px-3 py-1 font-bold tracking-wider uppercase text-sm font-mono">
                            <CircleDot className="w-3 h-3 mr-2 fill-current" />
                            Transmisión en Vivo
                        </Badge>
                        <span className="text-red-500 font-mono text-sm font-bold uppercase tracking-widest">
                            Señal Prioritaria
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-black text-white uppercase leading-tight font-mono tracking-tighter drop-shadow-2xl">
                        {settings.liveTitle || "Transmisión Oficial de Legado"}
                    </h1>

                    <div className="flex gap-4 pt-2">
                        <Link href="/recharge">
                            <Button className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold uppercase rounded-none border-2 border-yellow-400 font-mono">
                                Enviar Suministros
                            </Button>
                        </Link>
                        <Button variant="outline" className="text-white border-white hover:bg-white/10 uppercase font-mono rounded-none font-bold">
                            <Volume2 className="mr-2 w-4 h-4" /> Activar Audio
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
